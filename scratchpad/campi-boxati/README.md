# Campi «boxed» — prova di fattibilità (30/09)

Bozza di partenza: file Figma `test-form` (`Kze7HM3YamkQdhAWe3rV2Q`), frame `LH-Form` e `XS-Form`,
componente `draft_input v1` (remoto, da **Zenit · Libreria · Fondamenti App e Web**: token
`radius/md`, `card-ticket/neutral/top`, `border/neutral/soft`, stili `App/Body/*`). Ricostruita
nella page **WIP** della UI Library (branch `ML60V51le35kRiRZKb0O2u`, page `24459:1303`) con
componenti, variabili e stili della library, e prototipata sul kit HTML.

## 1. Il kit: si fa con solo CSS, sullo stesso markup

**Fatto misurato.** Il kit ha già l'etichetta flottante in CSS puro
(`core.css:4896-4910`, `label:has(+ .form-control:not(:placeholder-shown))`), e la usa in
produzione (`.form-group-abs`). Il boxed è quindi un **modificatore** di `.form-group-abs`:

```html
<div class="form-group form-group-abs form-group-boxed">
  <label class="control-label" for="x">Quantità</label>
  <input type="text" class="form-control" id="x" placeholder="">
</div>
```

- nessun markup nuovo: select (`.select-wrapper`), addon in coda (`€`), addon in testa
  (icona calendario), nota (`.note`) e OTP (`.form-otp .input-group-otp`) sono quelli del kit;
- nessun JS nuovo: il riposizionamento dell'etichetta dopo l'icona, che il kit fa in JS
  (`utilita.js:738 labelrePosition`), qui lo fa un `:has()`;
- il foglio è `boxed.css` (≈ 150 righe), in coda a `core.min.css`. Il nome `boxed` c'è già nel
  kit (`.form-check.form-boxed`, le radio in riquadro), quindi il vocabolario è coerente.

Due trappole trovate mettendolo in piedi, tutte e due di Bootstrap 3:
`.input-group-addon` ha `width: 1%` (è una table-cell) e in flex collassa a 16 px — va rimesso
a `width: auto`; e il gruppo `.form-otp .form-group` è 24 px più stretto della colonna (412 su
436), quindi le caselle vanno allargate a mano (`width: 100%`).

**Misura** (`sonda.mjs`, 360 · 414 · 767 · 768 · 1024 · 1440, vuoto e compilato, `misure-kit.json`):
scatola **66** a tutte le larghezze; etichetta a riposo 16/24 a `17,21` dal box, alzata 14/20 a
`17,9` (`57,9` dopo l'icona); valore a 33 dalla cima; caselle OTP 66 di altezza che si dividono
la colonna (58,33 a 414, 66 a lg). Il focus da tastiera accende bordo blu 2 px **più** l'anello
arancio 3 px del kit (`focus-qta-1440.png`), che segue il raggio.

## 2. Figma: quattro componenti nella page WIP

| set | varianti | property |
|---|---|---|
| `text-field_boxed` | state default·active·disabled × feedback none·error × content placeholder·value (5) — **dal 01/10 notte 16, come `text-field`, v. §7** | label, value, has-supporting-text, supporting-text, has-prefix-icon + Icon Type (dal §7 `Prefix Icon Type`), has-suffix + suffix |
| `select_boxed` | state default·active·disabled | label, value, has-supporting-text, supporting-text |
| `.input-otp_boxed` (atom) | status default·active × content placeholder·value (3) | digit |
| `text-field-otp_boxed` | — | label, has-supporting-text, supporting-text |

Ricetta della superficie di questo file: `strokeAlign INSIDE` + `strokesIncludedInLayout`,
`stroke/default` (1) o `stroke/strong` (2), `radius/large` (16), fondo `color/neutral/97`,
bordo `color/neutral/60` (disabled `neutral/80` tratteggiato) / `interaction/default/border/enabled` / `feedback/border/error`;
padding `spacing/padding/small`·`medium`, gap `spacing/gap/large` e `extrasmall`; stili
`body/medium/regular`, `body/small/regular`, `.component/form/supporting-text`,
`.component/form/label`. Icone **remote** dalla library illustrazioni (`dettaglio/012a-calendar-month-m`,
`base/007a-expand-more-m`). ⚠ Negli stati active ed error il bordo a 2 cresce dentro, quindi il
padding scende a 7/15 per tenere la scatola a 66 (letterale, dichiarato nella descrizione).

Due schermate, `form-boxed · Prova campi boxed — xs` (compilata) e `— lg` (vuota), clonate dalle
bande `form-01` di Pages: il guscio (header `area=vol`, `abstract-funnel`, stepper, `panel
tone=xs-basic`, `form-row`, `divider-separator`, `toggle-group`, `button-group`, footer) è tutto
istanze della library.

## 3. Kit ⇄ Figma alla stessa larghezza

| | kit | Figma | Δ |
|---|---:|---:|---:|
| lg 1440, pannello | 670 | 670 | **0** |
| lg, dal titolo del pannello all'OTP (ogni blocco) | — | — | **0** |
| lg, pagina | 1341 | 1339 | −2 |
| xs 414, pannello | 914 | 914 | **0** |
| xs, pagina (senza le barre Safari, 148) | 1602 | 1601 | −1 |

Il −2 / −1 sta **fuori** dal pannello, ed è del guscio: `abstract-funnel` senza breadcrumb
rende 168 contro 169 a lg, e lo stacco stepper → pannello è 1 px corto a entrambe le bande.
Non tocca i campi (RESIDUI §134-c). Affiancati a scala 1: `scatti/affianca-lg.png`,
`scatti/affianca-xs.png`; l'unica differenza visibile è il logo «Crescere sostenibili»,
censurato di proposito in Figma.

Tre margini del kit che la composizione deve portare, e che la bozza non aveva: 8 fra titolo e
testo del pannello (`area-heading` mb 8 → gap dello slot), 8 fra testo e prima riga (`row.mt-2`
→ `paddingTop` della riga), **20** sopra l'`hr.separator` (margine di Bootstrap → `paddingBottom`
della riga che precede, letterale).

## 4. Dove la bozza diverge dalla library (scelte da fare)

Nei componenti ho usato **la library**, non i valori della bozza, che viene da un altro
design system. Le differenze, da decidere:

| elemento | bozza (Zenit) | usato qui (library / kit) |
|---|---|---|
| fondo del box | `#F9F9FA` | `color/neutral/97` `#F5F5F7` |
| bordo | `#CACCCE` — **1,61:1 sul bianco, non passa WCAG 1.4.11** | `color/neutral/60` `#909194`, il bordo della `.form-control` del kit: **3,15:1** |
| etichetta | `#62656A`, Medium a riposo | `color/text/hint` `#5D5E61`, Regular |
| valore | `#000000` Medium | `color/text/default` `#1A1C1E` Regular (è la `.form-control` del kit) |
| nota sotto il campo | 14/20 regular, 8 sotto | nota del kit 12/18 **corsivo** (`.note`), 8 sotto |
| icona data | a sinistra | a sinistra (nel kit la data ha l'icona a **destra**, come bottone) |
| footer | slim (VOL dispositive) | quello di `form-01` del kit (`footer area=privata`) |

⚠ **Il bordo è l'unica correzione di sostanza alla bozza**: il contorno di un controllo deve fare 3:1
contro ciò che gli sta attorno (WCAG 2.2, 1.4.11), e il fondo `#F5F5F7` sul bianco fa 1,1:1, quindi
il box lo delimita solo il bordo. Con `#CACCCE` (bozza) o `#C6C6C9` il campo non si vede come campo.

Tre cose restano da provare prima di portarlo in libreria: il focus dentro un `.input-group`
(l'anello del kit sta sull'`<input>` interno e l'`overflow: hidden` del box lo taglia), il
colore del testo sul fondo `#F5F5F7` (`#5D5E61` su `#F5F5F7` = 5,95:1, AA per il testo) e
gli stati warning/valid, che nel CSS ci sono e in Figma no.

## Come si rilancia

```
python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
python3 scratchpad/campi-boxati/costruisci.py
(cd kit_posteit_current && python3 -m http.server 8077 &)
NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda.mjs
```

La sonda cancella gli artefatti `__*` dal kit nel `finally`.

---

## 5. Secondo giro (01/10): i form dello stress test VOL, a campi boxed

Ricostruiti in WIP, coi componenti locali della library, i form di `provamatteoVOL`
(page «🧪 Stress test», composizione con la library pubblicata): **05.02 Dati del minore**
(lg + xs), **10.02 Documento del minore**, **09.03 Codice SMS**, **11.01 QAV genitore**,
**04.01.02 Password** (solo il pannello con il campo: il secondo è di soli consensi). Guscio
`content-panel column=narrow` come nello stress test; specifica di partenza serializzata dal
file VOL (struttura, varianti, testi, override di slot).

### Cosa è cambiato nei componenti

| | |
|---|---|
| `text-field_boxed` | stati **warning** e **valid**; riga etichetta con `.input-state` (8 di stacco, come `text-field`); icona **in coda** (`has-trailing-icon` + `Trailing Icon Type`); **prefisso testuale** (`has-prefix` + `prefix`) sulla riga del valore, con l'etichetta che resta a 17 |
| `select_boxed` | invariato |
| `.input-otp_boxed` | asse `feedback` (none · warning · error) |
| `text-field-otp_boxed` | diventa un set: `feedback` × **`digits=6|8`** (era il booleano `show-digits-7-8`: l'angolo tondo va sull'ULTIMA casella visibile, e un booleano non sa quale); caselle **max 48**, che si stringono solo se la colonna non basta; **angoli tondi solo all'esterno** della fila; stacco **4** a ogni banda |
| nota (tutti) | **14/20 regolare** `#5D5E61` invece di 12/18 corsivo |
| `avatar-minore` | asset nuovo in `Image assets` (60×60), dalla tavola dei colleghi dove era incollato come vettori: non è in library (cascata, direttiva del 19/08) |
| variabile | `component/form/boxed/align-offset` (Responsive: 0 · 28 · 28 · 28) |

### Decisioni, con la misura

- **Etichetta lunga → do/don't, NON cambio dell'asset.** Lo stress test (`stress.mjs`,
  `stress-kit.json`) dà i caratteri visibili prima dei puntini: alzata, campo nudo, 41 a 320
  (Reflow WCAG 1.4.10, zoom al 400%) e 63 a lg; con icona o freccia **34** a 320 e 38 a sm (la mezza
  colonna è più stretta di xs). **A riposo, con icona, 30 caratteri entrano interi anche a 320.**
  Quindi la regola «etichetta ≤ 30 caratteri; la domanda lunga va fuori, come legenda o testo» garantisce
  zero troncamenti a ogni larghezza e zoom, e l'asset tiene i puntini come rete di sicurezza. Farla andare a
  capo avrebbe rotto la scatola da 66 e l'allineamento di riga. Il troncamento a una riga è già il
  comportamento del kit (`white-space: nowrap; text-overflow: ellipsis`, `core.css:4851`).
- **Il campo riempie la colonna, la colonna si sceglie sul contenuto**: data, CAP, quantità in colonne
  strette. **L'OTP no**: caselle da 48 al massimo, perché una cifra in 69-138 px si perde e la forma
  «codice» cambierebbe a ogni larghezza.
- **In una riga si allineano le scatole, non le etichette**: accanto a un controllo con l'etichetta fuori
  (OTP) il campo boxed scende di 28 (= `margin-top` di `.form-group-abs`), solo da sm.
- **Vicinanza** (rilievo dell'utente sulla leggibilità): misurato l'inchiostro su 05.02, gli stacchi erano
  tutti 25-33 px, dentro i gruppi come fra i gruppi. Ora: domanda → opzioni **15**, campi → domanda **38**,
  opzioni → campi **34**; blocco PEP stretto (8) con le radio a 16. Nel CSS è limitato ai form con campi boxed.
- **Prima riga di campi dopo un titolo: 8 sopra** (il `row.mt-2` del kit): senza la banda d'etichetta da 28
  la scatola attaccava il titolo.

### Accessibilità, misurata

| coppia | contrasto |
|---|---:|
| valore `#1A1C1E` su `#F5F5F7` | 15,7 |
| etichetta / nota `#5D5E61` su `#F5F5F7` · su bianco | 5,95 · 6,48 |
| errore `#BA1B1B` · successo `#006D36` su `#F5F5F7` | 5,92 · 5,95 |
| bordo `#909194` sul pannello bianco (1.4.11) | 3,15 |
| bordo del fuoco `#0047BB` · anello `#E47701` | 8,02 · 3,03 |
| **etichetta in attenzione `#DF7400`** (kit) | **3,16 — non passa 1.4.3** |
| disabilitato `#909194` su `#F5F5F7` | 2,89 (esente) |

**Proposta per il kit**: in attenzione l'etichetta resta neutra, l'arancio va su bordo e icona (che
passano 1.4.11). Fatto così in Figma e nel CSS boxed. Caselle OTP ≥ 36,88 × 66 (2.5.8, minimo 24).

### Difetti trovati dallo stress test nel MIO CSS, corretti

- la larghezza dell'etichetta non sottraeva icone e freccia: un'etichetta lunga finiva sotto l'icona, o
  fuori dal box con l'icona in testa;
- la regola più specifica dell'etichetta boxed spegneva i colori di stato del kit (`.has-error .control-label`);
- `.row:has(.form-otp-boxed)` agganciava la riga che avvolge l'intero form: +28 a ogni campo;
- l'OTP è anche `.form-inline`: la regola del ritmo dei radio lo spostava di 8.

### Residui nominati

- prefisso testuale: il JS del kit (`labelrePosition`, `utilita.js:738`) scrive un `left` inline; nel
  boxed lo batte l'`!important`. Da allineare nel JS se il boxed entra nel kit;
- il `toggle-group` di libreria ha ritmo e stacchi del kit: nelle schermate WIP il ritmo boxed è un
  override di composizione, da decidere se diventa una variante/densità o una regola di form.

---

## 6. Terzo giro (01/10, sera): stress completo, motion, documentazione

- **Il kit non si tocca** (direttiva dell’utente): `boxed.css` resta un foglio di studio, le pagine `__*` sono
  temporanee. Indicazioni per chi adeguerà il kit: `docs/campi-boxati-adeguamento-kit.md`, pubblicate anche come
  pagina (`pagina.py` → `pagina.html`).
- **Inventario di tutte le differenze** (campi, addon, OTP, layout del modulo, motion, accessibilità, decisioni
  aperte): `INVENTARIO.md`, 60 voci con riferimento al kit, proposta, misura e carrier.
- **Strumenti nuovi**: `stress-vetrina.mjs` (vetrina o matrice, `SRC`, `W`, `ZOOM`, `TESTO`), `combinazioni.py`
  (256 campi), `provino.py` (provini), `sonda-motion.mjs` (transizioni campionate, con e senza riduci movimento).
- **Figma, page WIP**: casi nuovi sui set, `text-area_boxed`, OTP a slot, descrizioni, anatomie, guida e tavola
  delle differenze. Gli id sono in `DIARIO.md` (01/10 (2)).

## 7. Quarto giro (01/10, notte): i due set in parallelo

Indicazione dell'utente: *«i due set di campi devono poter viaggiare parallelamente»*. Lo scambio d'istanza di
Figma conserva i valori **per nome** di property e di variante: provato prima di scrivere, su istanze usa-e-getta.
Erano rotte tre cose, e una era un errore vero: `Icon Type` nel set a filetto è l'icona **in coda**, nel boxed era
quella **in testa**. Con lo stesso nome lo scambio avrebbe spostato l'icona dall'altra parte. Poi `content`:
`placeholder` nel boxed voleva dire il `none` del set a filetto (etichetta a riposo), e il `placeholder` vero
(`.stable` + segnaposto, il secondo pattern del kit) mancava. Infine i centesimi: `decimals` «,30» contro
`cents` «30».

Fatto, solo in WIP (dettaglio in `INVENTARIO.md` §L): rinomine con id conservati (`Prefix Icon Type`, `Icon Type`,
`has-cents-field`, `cents`); virgola fissa nel gruppo `cents`; `content` none·placeholder·value e property
`placeholder`; `text-field_boxed` 7 → **16** varianti e `text-area_boxed` 7 → **15**, le stesse combinazioni dei set
a filetto; `Focus Ring` sui tre set; OTP con `valid` (caselle e campo) e `disabled` (caselle), 21 → 33 caselle.
Lo scambio è provato nei due versi sulle quattro coppie. `content=placeholder` è provato nel kit con
`sonda-placeholder.mjs`, senza CSS nuovo. Consumatori in WIP invariati: altezze dei frame identiche, 4 importi
ripuliti dalla virgola doppia, zero istanze su main morte.

## 8. Commenti di Marina (01/10, notte)

Quattro commenti sul branch, letti con la REST. Esiti in `RESIDUI.md` §134-m; in breve: due set paralleli
(confermato), **OTP con caselle tutte uguali** (applicato: raggio 16 come la bozza, asse `position` tolto; stacco
riportato a 4 dall'utente; rovescia la proposta del 01/10, quindi resta fra le decisioni aperte), **«manca la €»** (istanza in
`content=none` dove serviva `placeholder`: corretta, ed era l'unica), **icone in testa come sull'app** (applicato su
indicazione dell'utente: calendario in testa, coda alla «i»). Centesimi fissi sempre «,00». Kit: `boxed.css` § OTP aggiornato; vetrina, zoom e matrice di nuovo puliti; caselle
misurate a 320 (46 × 66 con 6, 33,5 × 66 con 8) e a 1440 (48 × 66).

