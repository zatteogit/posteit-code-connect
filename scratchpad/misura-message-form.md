# Misura di due variabili sospette (sola misura, 28/08)

Metodo: DOM renderizzato con `tools/gate/sonda_dom.mjs`, protocollo del progetto
(loading eager, niente scroll, carosello fermato su slide 0, transizioni spente).
Nessuna scrittura su Figma, nessuna modifica al repo oltre questo file.

## 1. `component/feedback/message/max-width` (xs 607 · sm 397 · md 615 · lg 620)

**Nessuna ancora: cercato un `max-width` su `.box-messages` (e sue varianti
`-small`/`-medium`/`-large`, e sui suoi discendenti `.box-body`) in
`core.css`, e non esiste in nessuna delle 39 occorrenze della classe.**

Comandi di ricerca:

```
grep -n "\.box-messages" kit_posteit_current/assets-da/core/css/core.css   # 39 righe, nessuna con max-width
grep -n "max-width" kit_posteit_current/assets-da/core/css/core.css | grep -i "message"   # 0 risultati
find kit_posteit_current -iname "*.css" -exec grep -ln "max-width" {} \;   # nessuno dei file trovati contiene una
                                                                            # regola su .box-messages o affini
```

Le uniche regole di `.box-messages` che toccano dimensione/spaziatura sono
`padding`, `min-height`, `margin-bottom` (core.css:11280-11310, 11333-11344,
13094, 13642) — mai `max-width`, mai `width`.

### Misura dal DOM — `maxWidth` calcolato e larghezza resa

Comando (ripetuto su cinque pagine: `posteid`, `form-01`, `vol-01`, `conti`,
`scheda-default`):

```
node tools/gate/sonda_dom.mjs --pagina=<slug> --larghezze=414,768,1024,1334 \
  --sel='.box-messages' --stili=maxWidth,width
```

| pagina | varianti presenti | `maxWidth` (tutte le bande) |
|---|---|---|
| `posteid` | 2× `box-messages-small` (affiancati) | **`none`** |
| `form-01` | `box-messages-medium` | **`none`** |
| `vol-01` | `box-messages-medium` | **`none`** |
| `conti` | `box-messages-medium` | **`none`** |
| `scheda-default` | `box-messages-small` | **`none`** |

`maxWidth: none` su **ogni** istanza, a tutte e quattro le larghezze, su
tutte e cinque le pagine. Il messaggio non ha mai un tetto: la sua larghezza
resa è sempre quella della colonna che lo contiene (fluida), mai un valore
proprio.

### Larghezze rese (per completezza — nessuna coincide coi valori dichiarati)

`posteid` (due box affiancati sulla stessa riga da `y=768` in su):

| banda | box 1 | box 2 |
|---|---|---|
| 414 | 356 | — (impilato) |
| 768 | 670 | — (impilato) |
| 1024 | 488,33 | 327,66 |
| 1334 | 605 | 411 |

`form-01` / `vol-01` / `conti` (un solo box, largo quanto la colonna):
414→390, 768→720, 1024→940, 1334→946 (o 1140 su `conti`, colonna piena a
12 col). `scheda-default`: 414→390, 768→720, 1024→779,33, 1334→946.

Nessuna di queste rese coincide con 607 / 397 / 615 / 620, né in valore né
in forma (i valori dichiarati non sono nemmeno monotoni — sm 397 < xs 607 —
mentre ogni resa misurata **cresce** con la banda). Il sospetto della nota
è confermato: **i valori dichiarati non corrispondono a niente di
misurabile nel kit.**

**Esito: NESSUNA ANCORA.** `.box-messages` esiste, ha molte varianti
(small/medium/large × info/warning/danger/success), ma **nessuna di esse
dichiara un `max-width`**, e la resa è coerentemente fluida su cinque
pagine e quattro larghezze. La variabile va trattata come priva di
copertura kit-side: o si ritira, o si dichiara come scelta editoriale
Figma-side (mai come misura del kit).

---

## 2. `component/form/row/gap` (xs 0 · sm 24 · md 24 · lg 24)

**Ancora trovata**: non è `.form-inline` (che nel kit non contiene mai due
`.form-group` affiancati nelle pagine di produzione — vedi sotto) ma la
combinazione **`.form-group` dentro `.row > .col-sm-6 + .col-sm-6`**, cioè
il gutter standard di Bootstrap. Ancora di CSS:

```
kit_posteit_current/assets-da/vendor/bootstrap/css/bootstrap.css:1623-1626
  .col-xs-*, .col-sm-*, .col-md-*, .col-lg-* { padding-right: 12px; padding-left: 12px; }
```

12px + 12px = 24px di gutter fra due colonne adiacenti, per costruzione
Bootstrap — nessuna dichiarazione di `.form-group` stesso ci mette sopra
niente (`core.css:4809-4813`: solo `position/margin-bottom/padding-bottom`).
A **xs** le colonne non hanno l'infisso `col-xs-*` (solo `col-sm-6`), quindi
sono full-width e **si impilano** — gap orizzontale inapplicabile, cioè 0.

Markup: `kit_posteit_current/includes-da/object/forms-vol-example-00.html`
(incluso da `form-01.shtml:119`), righe 8-21:
```html
<div class="row">
    <div class="col-sm-6"><div class="form-group form-group-abs">…</div></div>
    <div class="col-sm-6"><div class="form-group form-group-abs">…</div></div>
</div>
```

`.form-inline` invece **non è l'ancora**: nelle pagine di produzione
(`form-privacy.shtml`, `bacheca.shtml`) non contiene mai due `.form-group`
affiancati — porta `.form-check` (radio/checkbox) o un `<p>` singolo. La
coppia di `.form-group` affiancati dentro `.form-inline` esiste **solo**
nella pagina di galleria `pills-light-genericform.html` (righe 500-517,
demo dei campi "affiancati"), non misurata qui perché fuori dal perimetro
richiesto (form-01/02/form-privacy/vol-01), ma coerente con la stessa
regola CSS (`.form-inline .form-group { margin-right: 1.5rem }` da
767px, `core.css:6673-6676` — anch'essa dà 24, non un `gap` di riga).

### Misura dal DOM

Comando:
```
node tools/gate/sonda_dom.mjs --pagina=form-01 --larghezze=414,768,1024,1334 \
  --sel='.form-group.form-group-abs' --stili=maxWidth,width --json=/tmp/form01.json
```
(distanza fra colonne calcolata come `b.x − (a.x + a.width)` sui pair sulla
stessa `y`, da `x`/`width` letti dal JSON — `columnGap` risulta `normal`
per costruzione Bootstrap, come previsto dall'incarico).

Risultato — quattro coppie sulla pagina (`forms-vol-example-00` e
`forms-vol-example-01`, due righe ciascuna), tutte concordi:

| banda | gap misurato | note |
|---|---|---|
| 414 (xs) | **nessuna coppia sulla stessa riga** | i due `.form-group` sono impilati (stessa `x`, `y` diverse) → gap orizzontale **0** |
| 768 (sm) | **24 / 24** | su entrambe le righe |
| 1024 (md) | **24 / 24 / 24** (compresa una riga a tre colonne) | |
| 1334 (lg) | **24 / 24 / 24** | |

**Coincide esattamente con i valori dichiarati (0 · 24 · 24 · 24).**

**Esito: ANCORA TROVATA E CONFERMATA.** `component/form/row/gap` è il
gutter Bootstrap (`bootstrap.css:1623-1626`, 12+12px) applicato a righe di
`.form-group` dentro `.row > .col-sm-6` (o equivalenti).

Confermato su un **secondo consumatore indipendente**, `vol-01` (stesso
comando, stesso protocollo):

| banda | gap misurato (`vol-01`) |
|---|---|
| 414 (xs) | nessuna coppia sulla stessa riga → **0** |
| 768 (sm) | 24, 24, 24 |
| 1024 (md) | 24, 24, 24 |
| 1334 (lg) | 24, 24, 24 |

Identico a `form-01`: fedele a **0 · 24 · 24 · 24** su due pagine, quattro
bande, sette coppie di colonne in tutto.
