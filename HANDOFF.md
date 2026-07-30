# Passaggio di consegne — dalla mediazione all'internalizzazione

Documento di raccordo per chi riprende il lavoro sulla libreria Figma
**UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`). Sostituisce il precedente, che
riguardava il passaggio dal Code Connect al lavoro su Figma ed è stato assorbito.

---

## La regola che governa tutto

> **Il kit HTML in `kit_posteit_current/` è la sorgente e non si tocca.** Ma non è la
> misura di tutto: la libreria Figma porta esigenze che il kit non ha e non può avere —
> l'impianto a token. Dove i due divergono, prima di correggere si stabilisce **chi ha
> ragione**.

E la regola operativa aggiunta in questa sessione:

> **Icone e illustrazioni restano librerie esterne. Tutto il resto deve essere interno.**

---

## I cinque documenti, in ordine di lettura

| Documento | A cosa serve |
|---|---|
| `DIVERGENZE-FIGMA.md` | L'inventario originale, scritto guardando Figma **dal codice**. Utile, ma con un assunto sbagliato — **non leggerlo da solo** |
| `MEDIAZIONE-FIGMA.md` | Lo rilegge con tre verdetti — *errore*, *contratto*, *decisione* — e ne **ribalta tre voci** |
| `PROPOSTA-TEMA.md` | La struttura delle collection. **Piano eseguito**, con le correzioni emerse strada facendo |
| `INTERNALIZZAZIONE.md` | Cosa è ancora esterno, cosa esiste già internamente, e perché quasi nessuno scambio è meccanico |
| `code-connect/pagine/README.md` | Lo scheletro di pagina e la composizione delle otto famiglie |

---

## Stato al passaggio di consegne

### Fatto e verificato

| Ambito | Esito |
|---|---|
| Tre component set in stato di errore | riparati |
| Modo `lg` pendente su 11 componenti | corretto e riverificato |
| Quattro template che non producevano nulla | corretti |
| Collection `Theme` / `Semantic` | create, otto token su tre modi |
| Famiglia bottoni | 7 set su 7 migrati ai token di tema |
| Primo piano su tutte le page | 856 layer migrati |
| `.atom/button-group/chip/single` | internalizzato, 15 istanze |
| Famiglia breadcrumb | internalizzata, 33 istanze, **5 componenti esterni eliminati** |
| Verifiche codice | `tsc --noEmit` pulito, `figma connect parse` 274 componenti |

### **Niente è stato pubblicato in Figma.**

Tutte le modifiche sono salvate nel file ma **non raggiungono chi consuma la libreria**
finché qualcuno non decide di pubblicare. È una decisione umana e va presa con
consapevolezza: la sessione ha toccato token, componenti e istanze.

### Non fatto, di proposito

- **Il ritiro dei componenti `on-dark`.** I sette set bottoni sono ora funzionalmente
  equivalenti a coppie (`on-light` + modo `dark` = `on-dark`), ma i componenti duplicati
  esistono ancora. Ritirarli è **l'unica operazione distruttiva** per chi consuma la
  libreria, e va fatta dopo aver migrato le istanze nei file dei consumatori, come
  operazione annunciata.
- **Lo scambio della famiglia liste** — vedi sotto: il verso è opposto a quanto sembrava.

---

## Le quattro trappole tecniche, apprese sul campo

Chi lavora sugli slot dentro le istanze le incontrerà tutte.

1. **Scambio e modifica dello slot non stanno nella stessa chiamata.** Subito dopo
   `swapComponent` i figli dello slot non sono materializzati: leggerli solleva
   `Node ... not found`.
2. **`componentProperties` non è leggibile sui figli di uno slot dentro un'istanza**, ma
   `setProperties` **funziona**. Il dato che serve si legge da `getMainComponentAsync()`.
3. **Rimuovere un figlio invalida i riferimenti ai fratelli.** Il bersaglio va identificato
   *prima* e va rimosso **solo quello**: con un `catch` silenzioso attorno
   all'identificazione si finisce per rimuovere il nodo sbagliato.
4. **Scrivere su un figlio invalida gli id degli altri figli**, e fallisce **in silenzio**.
   Catturare tutti gli id in anticipo e scriverli in sequenza lascia le voci successive col
   valore di default. Va ri-risolto l'id **prima di ogni singola scrittura**.

E una regola di metodo che ha pagato più di tutte:

> **Confronta sempre l'esito atteso con quello reale, per numero.** Due difetti seri di
> questa sessione sono stati trovati da un conteggio che non tornava — 32 binding migrati
> contro 17 a parità di struttura, e dieci breadcrumb che dicevano "Foglia" invece di
> "PosteDelivery Standard". Entrambi sembravano plausibili a occhio.

---

## Da dove ripartire

### 1. ~~Il bollino della lista~~ — fatto il 29 luglio 2026

`family=check` di `.building-blocks/list/item` rende ora il cerchio giallo `#eedc00` con
sopra l'icona `010a-check-m`, come `core.css` 10847-10853. Il dettaglio delle due modifiche
e delle verifiche è in `INTERNALIZZAZIONE.md`, sezione «La lista».

Due cose apprese lì che valgono oltre questo caso:

- **Il difetto stava in un solo puntamento di variabile.** La catena
  `component/` → `semantic/` → `primitive/` era già ben costruita: il semantico era
  puntato al blu. Ripuntarlo ha sistemato tutti i nodi senza toccarne nessuno. Vale la pena
  cercare *sempre* prima il puntamento sbagliato, e solo dopo il nodo sbagliato.
- **La descrizione del difetto era imprecisa in un modo che contava.** Non era un «`✓` blu`»:
  il glifo era già del colore giusto, era la superficie a essere azzurra. Il censimento l'ha
  corretta in un passaggio; la descrizione a memoria avrebbe portato a cambiare la cosa
  sbagliata.

**Lo scambio è fatto.** Su Section restano zero istanze di `list/container` e zero di
`.atom/list/item-container`: gli otto contenitori sono `List/Default` `family=check` con
quattro voci, la quarta su `link=yes`. Tutti e 32 i testi identici a prima, e tutte e otto le
altezze invariate.

Lungo la strada è emerso un secondo prerequisito che nessuno aveva visto: la quarta voce di
ogni contenitore è un **link**, e non lo modellava nessuno dei due componenti — era un
override a mano con `#0047bb` scritto come letterale, mentre il token
`component/list/label/link` esisteva già con quel valore esatto, mai consumato. Da lì l'asse
`link=no|yes` su `.building-blocks/list/item`. Dettaglio in `INTERNALIZZAZIONE.md`.

**Le cinque trappole di questo giro, tutte da rileggere prima di toccare slot o varianti:**

1. `clone()` **perde i `componentPropertyReferences`** — la label clonata non è più pilotata
   dalla property. Va riagganciata, e fuori da uno slot si può.
2. Gli **`styledTextSegments` sono condivisi** fra i nodi che referenziano la stessa property
   TEXT: sottolineare una variante sottolinea anche l'altra. Il `fill`, che sta sul nodo,
   resta indipendente. La decorazione va portata da un **text style**.
3. **Uno slot non può contenere un layer legato a una property**: `Cannot set component
   property references on slot sublayer`. Slot e property TEXT si escludono.
4. **Una scrittura per sottoalbero per chiamata.** Scrivere su un figlio invalida i fratelli,
   e ri-risolverli nella stessa chiamata non basta. Batchare lo stesso indice su radici
   diverse è la forma che funziona.
5. **`stretchChildOnInsert` non vale per un `appendChild` da script** — il figlio entra a
   larghezza fissa. Trovato da un'altezza che non tornava, invisibile a schermo.

**Anche i 17 contenitori di Display sono scambiati**, con lo stesso zero-shift verificato.
Lì erano nodi diretti dentro le Card, contenuto tutto segnaposto e nessun link; uno aveva
`items-number=2` e la terza voce di default dello slot è stata rimossa.

**Ripulita anche la superficie a token della lista.** Tutti e 15 i token `*/list/*` erano su
`ALL_SCOPES`, che li faceva comparire in ogni picker: ora sono scopati per tipo
(`TEXT_FILL` per le etichette, `FRAME_FILL`/`SHAPE_FILL` per il bollino, `STROKE_COLOR` e
`STROKE_FLOAT` per il filetto, `GAP`, `WIDTH_HEIGHT`, `FONT_SIZE`). Quattro hanno ora una
descrizione con la riga di CSS che li giustifica. Altezze invariate su tutte e 15 le
varianti e su tutti i contenitori.

Agganciate anche le property scollegate: `icon=card` e `icon=shipping` avevano `Label` e
`Meta` con `componentPropertyReferences` **vuoti**, cioè impostare `label` su un'istanza di
quelle due varianti non faceva nulla. Ora tutti e 22 i testi del set sono agganciati.

### Le indentazioni ora combaciano col kit, famiglia per famiglia

Il criterio, dato da Matteo il 29 luglio 2026 ed esteso a tutto il lavoro: **ogni decisione
ha come obiettivo la resa grafica identica a quella del kit.** Sotto questo criterio la
divergenza di 4px sull'indentazione non era una cosa «da decidere» — era un difetto.

**Perché divergeva.** Nel kit il marcatore è sempre un `::before` o un `background-image` in
`position: absolute` a `left: 0`: **non occupa spazio**, e il testo è indentato dal
`padding-left` del `<li>`. In Figma il marcatore è un fratello in auto-layout, che lo spazio
lo occupa. Perché le due rese coincidano deve valere `gap = padding-left − larghezza
marcatore`, e il kit dà valori **diversi per famiglia**:

| famiglia | marcatore | testo a | gap | sorgente |
|---|---|---|---|---|
| check | 16 | 24 | **8** | `.list-check li` padding-left 1.5rem, `::before` 1rem |
| arrow | 24 | 24 | **0** | `.list-arrow li` padding-left 1.5rem, `::before` 1.5rem |
| file | 24 | 35 | **11** | `.list-file li a` padding 3px 0 3px 35px, background-size 24px |
| icon | 24 | 35 | **11** | `.list-icon li` idem |

Un token `gap` unico per tutte e sette le famiglie era quindi **esso stesso il difetto**: non
esiste un valore giusto per tutte. È stato spezzato in `component/list/item/gap/check`,
`/arrow`, `/media` (file e icon condividono la stessa regola CSS), più `/default` — il
vecchio, rinominato — per le tre famiglie senza marcatore, dove il gap è inerte.

Sono serviti due gradini nuovi al livello semantico e uno primitivo: `semantic/spacing/gap/none`
→ `primitive/spacing/0`, e `semantic/spacing/gap/media` → `primitive/spacing/11-8` = **11**.
Undici è fuori dalla scala tonda, ma è quello che il kit rende, e il nome segue la
convenzione in ottavi già presente (`3-8` = 3, `5-4` = 10). Nessuna catena salta un tier.

Verificato: tutte e 11 le varianti con marcatore hanno ora `marcatore + gap` uguale al
`padding-left` del kit, e **zero** scostamenti di altezza sui 25 contenitori di Section e
Display — la correzione non ha causato riflussi.

Il `padding-y` era già corretto per famiglia (3 per file/icon via `compact-padding-y`, 4 per
le altre).

### Creata l'icona che mancava, e resta un solo passo

`dettaglio/066a-credit-card-m` non esisteva nella libreria icone `wh4cIS4loTocyflgpCl1ce`,
pur essendo nello sprite e **usata in 3 file reali** del kit. Creata il 29 luglio 2026
(`15094:151`) **dall'SVG del kit** con `createNodeFromSvg`, così la geometria non è
ricopiata a mano: Vector 19,9×15,95 a (2, 4), esattamente i valori del file. Struttura
verificata campo per campo contro le sorelle. Aggiunto anche il template Code Connect
mancante — il repo passa a 93 icone.

**Pubblicata e agganciata: `icon=card` punta ora alla carta di credito.** Tutte e tre le
varianti `family=icon` corrispondono all'icona che il template dichiara — `sim`→`064a`,
`card`→`066a`, `shipping`→`070a` — con maschera, dimensione e rettangolo del colore
verificati invariati dopo lo swap.

**Due cose imparate sulla pubblicazione, che valgono per la prossima icona.** La prima
pubblicazione **non ha incluso il componente nuovo**: le sorelle leggevano `CURRENT` e lui
`UNPUBLISHED`, perché nel dialogo i componenti nuovi stanno in una sezione da spuntare a
parte. E finché un componente è `UNPUBLISHED`, `importComponentByKeyAsync` risponde
`Component with key ... not found` dagli altri file — quindi l'aggancio non è tentabile.
Verificare sempre con `getPublishStatusAsync()` prima di dare per fatto un aggancio.

### La didascalia in basso delle tabelle

Il punto 4 della lista di priorità di `DIVERGENZE-FIGMA.md` era **già stato fatto** in una
sessione precedente — il documento era la parte stantia, non la libreria. L'atomo
`.atom/table/figcaption` è un component set con `placement=top|bottom` e la variante `bottom`
porta già fondo, filetto e padding legati a token.

Il residuo, chiuso il 30 luglio, era l'**interlinea**: il kit dà `1.375rem` = 22px, Figma ne
aveva 24 ereditati dal `line-height/medium` condiviso con tutto il corpo. La scala non aveva
un gradino da 22, quindi sono nati `primitive/typography/line-height/2-5` e
`semantic/typography/body/line-height/compact`.

**Chiuse anche `figure-table-bordered` e `figcaption-light`.** Le combinazioni sono state
**contate** nel kit invece che dedotte: dei 7 `<figcaption>` dentro una `.figure-table` ne
esistono 5 distinte, e `plain+default` non compare mai. L'atomo passa da 2 a **5** varianti,
con gli assi `placement`, `bordered` e `surface` dichiarati su tutte e realizzati solo dove
il kit li usa; `Figure/Table` prende una BOOLEAN `bordered` (default `true`, la maggioranza).

Il confronto col CSS ha fatto emergere **due errori di resa preesistenti** che nessun
documento segnalava: la variante in basso aveva il filetto **solo in alto**, l'esatto inverso
del kit (che vuole sinistra, destra e basso e mai in alto), e la variante in alto non aveva
il suo `padding-bottom: 0.5rem`. Corretti.

Tre note tecniche nuove: `editComponentProperty` **rifiuta la `description` sulle property
BOOLEAN** (funziona sugli slot); un peso di bordo maggiore di zero **senza paint** non
disegna nulla, quindi un censimento che legge solo i pesi dà falsi positivi — vanno letti
peso *e* presenza del paint; e le varianti clonate in un set con `layoutMode: NONE` atterrano
**sopra** la sorgente, alle stesse coordinate, quindi vanno disposte a mano.

Chiusa anche la contabilità degli id dello sprite: dei 7 ancora senza template, 5 sono i
social, bloccati da una **collisione** di numerazione (`503a`-`507a` sono facebook…linkedin
nello sprite e `myposte/503a-conti`…`507a-posta-pacchi` in Figma — stessi numeri, altri
significati), e 2 — `060a-pin-drop-m`, `500a-cap-c` — non sono una lacuna: compaiono solo in
`sprite-viewer.html` e nessuna pagina li rende. Dettaglio in `DIVERGENZE-FIGMA.md` A7.

**Cosa resta sulle liste:**

- **Pagine: 60 contenitori e 135 voci.** Il conteggio nel documento — 8 e 32 — copriva la
  sola Section: il totale reale nel file è Section 8, Display 17, **Pagine 60**. È cinque
  volte quanto fatto finora, su una page che per decisione deve diventare **frame** anziché
  componenti. Lo scambio non sarebbe sprecato, ma va deciso se farlo prima o dopo.
- **Quale dei due componenti ritirare.** L'orfano `604:4343` è quello **pubblicato**,
  l'interno è `UNPUBLISHED`. Ritirare un pubblicato è l'unica operazione distruttiva per chi
  consuma la libreria, e va annunciata.

E un ritrovamento che apre una voce nuova: **`.atom/list/item-container` non è un componente
esterno.** `604:4343` è locale (`remote: false`, key propria, `publishStatus: "CHANGED"`) ma
ha `parent: null` e non sta su nessuna page — è un **main orfano**, pubblicato e assente
dalla tela. Contiene il bollino già corretto. Quindi i due bollini erano due implementazioni
locali della stessa cosa, non una interna e una esterna, e il caso va nella categoria
«componenti duplicati». Da decidere quale dei due sopravvive.

### 2. `single-button/on-light` — 81 istanze, ma prima una decisione

L'esterno è **un** component set da 56 varianti; internamente le stesse cose sono **tre**
componenti (`button/default`, `button/icon`, `button/text`). Lo scambio è un
*instradamento*, non una sostituzione.

**Va deciso prima** se l'interno debba restare diviso in tre o unificarsi come l'esterno —
che su quell'asse è più sensato. Le property principali (`Label Text`, `Has Icon`,
`Icon Type`) hanno già lo stesso nome, quindi gli override sopravvivono comunque.

### 3. `button/href` — da costruire, e conviene farlo dopo

102 varianti, con `style: button | link` e **`Color: On Light | On Dark`** — il tema
modellato come variante, esattamente lo schema che la collection `Theme` sostituisce.
Costruirlo **dopo** aver adottato i modi significa farne uno con la metà delle varianti.

### 4. Le decisioni che restano al team

- **`header/pubblica` non è raggiungibile dal tema**: i suoi colori vengono da
  `color/interactive/background/light`, uno dei token di uno **schema di nome estraneo**
  (`color/primary/90`, `color/interactive/…`) che arriva da un'altra libreria. Va risolto
  prima, e ricade sotto la stessa regola dell'internalizzazione.
- **Gli stati `hover`, `pressed`, `disabled` non hanno controparte invertita.** Oggi un
  bottone su fondo scuro usa gli stessi colori di hover di uno su fondo chiaro. Non è un
  difetto introdotto dalla migrazione — c'era già — ma ora è visibile.
- **Le convenzioni di nome**: ~30 casi che non sono refusi ma scelte. Separatore spazio
  contro trattino nei booleani (oggi lo spazio è maggioritario, quindi passare al trattino
  *cambierebbe* la maggioranza), maiuscole della page Action, italiano/inglese misti.
- **`button/text/on-white` e `on-light` vanno rinominati.** Non sono due contesti di
  superficie: il primo ha l'etichetta blu, il secondo neutra. È **enfasi**, non tema — e i
  nomi dicono il contrario. **Non vanno unificati.**
- **Le varianti `secondary, disabled` dei set scuri** hanno riempimento bianco su pagina
  scura: sembra un residuo copiato dai set chiari, ma correggerlo è un cambio di resa.
- **`CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`**: non è chiaro
  se abbiano un equivalente interno o vadano costruiti.

---

## Cose da sapere prima di toccare Figma

- **MCP Figma** autenticato come `matteo.sgambato@posteitaliane.it`, seat Full sull'org
  enterprise `POSTE ITALIANE SPA`.
- **Prima di ogni chiamata a `use_figma` va caricata la skill `/figma-use`** — è
  obbligatorio.
- **I template Code Connect si legano al `node-id`, non al nome.** Rinominare un componente
  non rompe nulla; eliminarlo sì; ricrearlo da zero gli dà un id nuovo e va aggiornato il
  commento `url=` del template.
- **I nomi di property sono case-sensitive** e i template li leggono come stringhe:
  rinominarli in Figma richiede di aggiornare i template **nello stesso passaggio**.
- **Gli script `use_figma` sono atomici**: se uno fallisce, non viene applicato nulla. È
  successo più volte in questa sessione ed è ciò che ha evitato danni.

---

## Il repo

Verifiche da rieseguire dopo ogni modifica ai template:

```
npx tsc --noEmit
npx figma connect parse
```

274 componenti attesi, nessun errore, nessun `node-id` duplicato.
