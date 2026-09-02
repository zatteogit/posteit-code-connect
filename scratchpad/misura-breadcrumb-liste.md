# Sei variabili: ancora nel kit sì/no — misura dal DOM (28/08)

Compito di sola misura. Metodo: `grep` sul markup e su `core.css`, poi misura dal DOM
renderizzato con `tools/gate/sonda_dom.mjs` (protocollo del progetto: `eager`, niente
scroll, carosello fermato). Nessuna scrittura in Figma, nessuna modifica al repo oltre
questo file.

---

## 1. `component/breadcrumb/item/max-width`

**ANCORA TROVATA.** `.breadcrumb.breadcrumb-md-trim-b li + li:not(:last-child)
span[data-trim=trim] { max-width: 60px }` — `core.css:14224`, dentro
`@media (min-width: 992px) and (max-width: 1199px)` (apertura banda: `core.css:14029`).
È una banda **chiusa**: si applica solo a **md**, non a lg.

Markup: `class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b"`
su 39 pagine (unica combinazione di classi in uso: nessuna pagina usa `breadcrumb-trim-a`/
`-trim-b` senza infisso di banda — quelle due regole bare, `core.css:8934` e `:8963`, sono
**CSS morto**, mai raggiunte dal markup delle 39 pagine).

Il `max-width` morde solo sull'elemento `<span data-trim="trim">` di un `<li>` **di mezzo**
(non l'ultimo, non il primo, cioè non l'`<a>` intero: lo `span` interno). Serve una pagina
con **almeno 3** voci di breadcrumb e `data-trim="trim"` sulla voce di mezzo — `gamma` (2
voci) non lo mostra mai. Usata `approfondimento` (3 voci, `data-trim` sulla seconda).

Misura — `.breadcrumb li + li:not(:last-child) span[data-trim=trim]`, pagina `approfondimento`:

| larghezza | maxWidth | w | h | note |
|---|---|---|---|---|
| 414 | none | 0 | 0 | non renderizza (vedi variabile 2: colonna `hidden-xs`) |
| 768 | none | 0 | 0 | non renderizza (colonna `hidden-sm`) |
| **1024** | **60px** | **60** | 24 | trim-b attivo, testo troncato con ellissi |
| 1334 | none | 80.39 | 17 | fuori banda: testo naturale, nessun trim |

Comando:
```
node tools/gate/sonda_dom.mjs --pagina=approfondimento --larghezze=414,768,1024,1334 \
  --sel='.breadcrumb|@|.breadcrumb li + li:not(:last-child) span[data-trim]' \
  --stili=maxWidth,minHeight,marginBottom,fontSize,lineHeight,paddingBottom
```

---

## 2. `component/breadcrumbs/responsive-show`

**ANCORA TROVATA** — ma è un pattern di markup (Bootstrap `hidden-xs`/`hidden-sm`), non
una regola CSS specifica al breadcrumb. Su **32 pagine su 39** il contenitore del
breadcrumb porta `col-sm-7 hidden-sm hidden-xs` (o `col-sm-12 hidden-sm hidden-xs` sui
form): il breadcrumb **non rende affatto sotto 992** e appare solo da md. Su **7 pagine**
(`bacheca`, `profilo`, `conti`, `carte`, `bacheca-messaggio` e simili — tutte MyPoste) il
contenitore non ha `hidden-*` e il breadcrumb rende a **tutte** le larghezze.

Verificato sulle due pagine simmetriche:

| pagina | banda | w×h del breadcrumb | render? |
|---|---|---|---|
| `approfondimento` (con `hidden-xs hidden-sm`) | 414 | 0×0 | **no** |
| `approfondimento` | 768 | 0×0 | **no** |
| `approfondimento` | 1024 | 538,33×34,19 | sì |
| `approfondimento` | 1334 | 655×33 | sì |
| `bacheca-messaggio` (senza `hidden-*`) | 414 | 390×33 | sì |
| `bacheca-messaggio` | 768 | 410×33 | sì |
| `bacheca-messaggio` | 1024 | 538,33×33 | sì |
| `bacheca-messaggio` | 1334 | 655×33 | sì |

Comandi:
```
node tools/gate/sonda_dom.mjs --pagina=approfondimento --larghezze=414,768,1024,1334 \
  --sel='.breadcrumb' --stili=maxWidth,minHeight,marginBottom,fontSize,paddingBottom

node tools/gate/sonda_dom.mjs --pagina=bacheca-messaggio --larghezze=414,768,1024,1334 \
  --sel='.breadcrumb' --stili=maxWidth,minHeight,marginBottom,fontSize,paddingBottom
```

Nota: **`w=0,h=0` per il `<ol>` a 414/768 non è un `getComputedStyle` da riportare** —
l'elemento non renderizza (l'antenato è `display:none`), quindi non è misurabile in
quello stato, coerentemente con la regola del compito.

---

## 3. `component/list-file/item-min-height`

**NESSUNA ANCORA.** Cercato: `min-height` in tutte le regole `.list-file`/`.list-file li`/
`.list-file li a`/`.box-rack` di `core.css` (righe 11062-11145, 11148-11200, 11270-11276).
Nessuna dichiara `min-height`.

Sul markup di produzione (`documentale`, 4 pagine con `list-file`) il `<li>` porta
**anche** la classe grid `col-sm-6` (`<li class="list-file-pdf col-sm-6">`), e Bootstrap
dà a **ogni** `.col-*` un `min-height: 1px` (`bootstrap.css:1625`) — è quello che la
misura riportava, **non** una proprietà di `list-file`. Prova per contrasto: su `bacheca`,
dove il `<li class="list-file-excel">` **non** ha classe `col-*`, `minHeight` misura
**0px** a tutte e quattro le larghezze.

| pagina | selettore | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| `documentale` | `.list-file li` (con `col-sm-6`) | `minHeight: 1px` | 1px | 1px | 1px |
| `bacheca` | `.list-file li` (senza `col-*`) | `minHeight: 0px` | 0px | 0px | 0px |

L'altezza reale della voce (78/98/78 px a seconda del testo) è interamente derivata dal
contenuto (`padding: 3px 0 3px 35px` sull'`<a>`, `line-height` del testo), non da un
minimo dichiarato.

Comando:
```
node tools/gate/sonda_dom.mjs --pagina=documentale --larghezze=414,768,1024,1334 \
  --sel='.list-file:first-of-type li|@|.list-file:first-of-type li a|@|.list-file:first-of-type .box-rack' \
  --stili=minHeight,marginBottom,fontSize,lineHeight,paddingTop,paddingBottom,paddingLeft,paddingRight

node tools/gate/sonda_dom.mjs --pagina=bacheca --larghezze=414,768,1024,1334 \
  --sel='.list-file li' --stili=minHeight,marginBottom,height
```

---

## 4. `component/list/file/item/margin-bottom`

**ANCORA TROVATA.** `.list-file li { margin-bottom: 1.1rem }` — `core.css:11069` — con
`.list-file li:last-child { margin-bottom: 0 }` a `core.css:11072`. **Costante a tutte e
quattro le larghezze**, nessuna media query la tocca (nessun `.list-file` nelle sezioni
`@media` di `core.css`).

Misura, `documentale`, `.list-file:first-of-type li` (voci 1-4 su 4, prima colonna):

| larghezza | marginBottom voce 1-3 | marginBottom ultima voce |
|---|---|---|
| 414 | 17,6px | 0px |
| 768 | 17,6px | 0px |
| 1024 | 17,6px | 0px |
| 1334 | 17,6px | 0px |

`1.1rem × 16 = 17,6` — combacia al centesimo, nessun residuo di arrotondamento.

Comandi: gli stessi della variabile 3, più:
```
node tools/gate/sonda_dom.mjs --pagina=documentale --larghezze=414 \
  --sel='.list-file:first-of-type li:last-child' --stili=marginBottom
```

---

## 5. `component/list-item/font-size`

**NESSUNA ANCORA.** Cercato: una classe letterale `.list-item` in `core.css` e nel
markup — non esiste (l'unica occorrenza di quella stringa è `.abstract-advantage-list-item`,
un componente diverso: la riga della tabella spec `advantage-detail-spec`, non una lista).
Cercato poi `font-size` dentro TUTTE le famiglie di lista del kit
(`.list-spaced`, `.list-bordered`, `.list-icon`, `.list-inline-basic`, `.list-applfunction`,
`.list-check`, `.list-arrow`, righe 10723-10960 di `core.css`): **zero dichiarazioni**.
Nessuna di queste classi fissa un corpo testo proprio — il font-size è sempre **ereditato**
dal contesto (body 16px di default, o dall'utility `.fs-small`/`.fs-medium` del contenitore,
o dalla rampa `.display-pop` a lg).

Prova per misura — `.list-check li` su `scheda-default` (unica lista `list-check` di
produzione con più voci):

| larghezza | fontSize | lineHeight |
|---|---|---|
| 414 | 16px | 24px |
| 768 | 16px | 24px |
| 1024 | 16px | 24px |
| **1334** | **18px** | 24px |

Il salto 16→18 a lg non viene da `.list-check`: è la rampa `.display-pop` scoperta su un
`.box-editable-area p, .list-check li` altrove nel foglio (già documentata nel repo). La
stessa lista, spostata in un contesto senza `.display-pop` o con `.fs-small`, renderebbe
un altro corpo. **Non c'è un valore di font-size proprio della "voce di lista": varia con
l'antenato**, quindi nessuna delle famiglie di lista del kit è l'ancora univoca di
`component/list-item/font-size`.

Comando:
```
node tools/gate/sonda_dom.mjs --pagina=scheda-default --larghezze=414,768,1024,1334 \
  --sel='.list-check li' --stili=fontSize,lineHeight,paddingTop,paddingBottom,paddingLeft
```

---

## 6. `component/message/panel-padding`

**ANCORA TROVATA — ma il kit ha DUE forme, non una.** `.box-messages` base:
`core.css:11306-11312` → `padding: 1.5rem 3.5rem 1.5rem 3.5rem` (24/56/24/56),
`min-height: 4.35rem` (69,6px) — vale per le varianti `box-messages-medium` e
`box-messages-large` (nessuna delle due ha un override di padding proprio). La variante
`.box-messages.box-messages-small` (`core.css:11399-11412`) **sovrascrive** a
`padding: 0.5rem 0.5rem 0.5rem 3.15rem` (8/8/8/50,4, asimmetrico per l'icona), `border: 0`,
`min-height: 3.35rem` (53,6px). **Costante a tutte le larghezze** in entrambe le forme —
nessuna media query tocca il padding di `.box-messages`.

Misura, `form-01` (`box-messages-medium`):

| larghezza | paddingTop | paddingRight | paddingBottom | paddingLeft | minHeight |
|---|---|---|---|---|---|
| 414 | 24px | 56px | 24px | 56px | 69,6px |
| 768 | 24px | 56px | 24px | 56px | 69,6px |
| 1024 | 24px | 56px | 24px | 56px | 69,6px |
| 1334 | 24px | 56px | 24px | 56px | 69,6px |

Misura, `scheda-default` (`box-messages-small`, usata anche da `posteid`):

| larghezza | paddingTop | paddingRight | paddingBottom | paddingLeft | minHeight |
|---|---|---|---|---|---|
| 414 | 8px | 8px | 8px | 50,4px | 53,6px |
| 768 | 8px | 8px | 8px | 50,4px | 53,6px |
| 1024 | 8px | 8px | 8px | 50,4px | 53,6px |
| 1334 | 8px | 8px | 8px | 50,4px | 53,6px |

Nota su dove il kit usa `.box-messages`: NON tutte le 5 pagine indicate nel prompt lo
contengono direttamente nel proprio `.shtml` — `vol-01` e `conti` sì (`box-messages-medium`),
`form-01` sì (`box-messages-medium`), `scheda-default` e `posteid` sì
(`box-messages-small`, `box-success` su posteid).

Comandi:
```
node tools/gate/sonda_dom.mjs --pagina=form-01 --larghezze=414,768,1024,1334 \
  --sel='.box-messages' --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,minHeight,marginBottom

node tools/gate/sonda_dom.mjs --pagina=scheda-default --larghezze=414,768,1024,1334 \
  --sel='.box-messages' --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,minHeight,marginBottom
```

⚠ Se `component/message/panel-padding` è pensata come **una** variabile per **tutte** le
forme di `.box-messages`, non ha un'ancora unica: il kit ne rende almeno due valori
distinti e non responsivi (medium/large 24/56/24/56, small 8/8/8/50,4), scelti per
**variante**, non per breakpoint.
