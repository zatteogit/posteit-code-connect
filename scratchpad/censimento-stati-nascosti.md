# Censimento degli stati nascosti e degli stati d'interazione (20/08)

> ⚠ **RIMISURATO IL 26/08 — tre voci di questo documento sono smentite.** Il giro che le ha
> trovate, e il join col lato Figma, stanno in
> [`stati-figma-join.md`](stati-figma-join.md); la sonda che questo censimento chiedeva a
> §Riproducibilita' ora esiste ed e' `tools/gate/sonda_stati.mjs`.
>
> 1. **«`forcePseudoState` basta per `:focus`, non per `:hover`» e' falso**: il forzato muove
>    il controllo positivo esattamente come il mouse. A fallire col mouse era il controllo,
>    perche' `.stretched-link::after` gli sta sopra e intercetta il puntatore.
> 2. **`.fedbar-object` su `:hover` cambia colore** (`#1A1C1E` → `#0047BB`, core.css:8264),
>    dove la tabella §3.1 dice «nessuna».
> 3. **`.pi-targetarea` non muove nessuna geometria** su hover/active: solo l'anello di
>    focus, dove la tabella §3 la elenca fra le voci `GEO`.

**Perché.** Ogni misura di questo progetto — le 196 altezze, il diff a blocchi, le fasce —
guarda il DOM **come nasce**. Tutto ciò che il kit dichiara ma non rende al primo paint è
invisibile a tutti e tre i cancelli insieme. I cinque drawer erano in questa classe; questo
rapporto cerca gli altri, misurandoli.

**Metodo.** (1) Elenco delle classi di stato ricavato dal **JS**, non dal CSS — `poste-it.js`,
`utilita.js`, `start-script.js`, 2213 righe, grep su `addClass|removeClass|toggleClass|
classList.(add|remove|toggle)|.show(|.hide(|aria-hidden`. (2) Per ogni candidato, la **regola
dell'ancora sui due lati**: la regola in `core.css` **e** il selettore nel markup delle **50
pagine assemblate con SSI** (non negli include: un include non incluso non è markup).
(3) Misura dal DOM con `tools/gate/sonda_dom.mjs --js=…`, protocollo del progetto
(`loading=eager` prima del parse, niente scroll, carosello fermo, transizioni spente).
(4) Per gli stati d'interazione, sonda dedicata con **mouse vero** per `:hover` e
`CSS.forcePseudoState` per `:focus`/`:active`, con **caso positivo di controllo** — perché
`forcePseudoState` non attiva `:hover` e un «non esiste» ottenuto senza aver attivato niente
non è una prova.

> Il controllo positivo che valida ogni «hover: nessuna differenza» qui sotto è
> **`.list-arrow li a`**: col mouse vero passa da `#0047BB` a `#4270E4`. Il meccanismo è
> attivo, quindi i negativi sono negativi veri.

---

## 1. Tabella — stati che nascono spenti/chiusi/nascosti

| famiglia | classe / selettore | ancora CSS | pagine (di 50) | come si accende | misurato |
|---|---|---|---|---|---|
| **drawer** | `.side-offcanvas.side-offcanvas-close` | `core.css:11997` · `:12026` · `:12031` · `:12843` | **50** — 103 istanze, 4 id | `classList.remove('side-offcanvas-close')` | ✅ |
| **overlay** | `#overlay` — **creato dal JS, zero markup** | `core.css:12121` | **49** (tutte tranne `posteid`) | `overlayOn({concealable:true,bdNoOverflow:true})` | ✅ |
| **backdrop modale** | `.modal-backdrop` — creato da Bootstrap | `bootstrap.css` | 2 | `jQuery('#id').modal('show')` | ✅ |
| **modale** | `.modal.fade` + `role="dialog"` | `core.css:9764-9805` | **2** (`login`, `cerca-spedizioni`) | `jQuery('#loginModal').modal('show')` | ✅ |
| **accordion chiuso** | `.collapse:not(.in)` (`.panel-collapse`) | `bootstrap.css` + `core.css:10660` · `:10712` · `:12605` | **50** — **325 pannelli chiusi**, 58 aperti | `classList.add('in')` | ✅ |
| **tab non attiva** | `.tab-pane:not(.active)` | `bootstrap.css:4140` | **6** — **45 su 51** | `classList.add('active')` | ✅ |
| **barra CTA sticky** | `.sticky-wrap.hide` + `#content-header-extra` | `core.css:8391-8414` · `:12728-12735` | **14** | `removeClass('scrollDown sticky-mid hide')` | ✅ |
| **header scrolled** | `.sticky-wrap.sticky-mid` / `.scrollDown` | `core.css:8400-8414` | 44 (`header.sticky`) | idem (JS su `scroll`) | ✅ |
| **pannello drilldown lv1** | `.offcanvas-panel-hide` | `core.css:12449` · `:12457` | **31** — 1 per pagina | ⛔ **irraggiungibile** (§4) | ✅ (forzato a mano) |
| **back button drawer** | `button.back-side-panel.hide` | `core.css` (`.hide` = `bootstrap.css:6506`) | **31** | ⛔ **irraggiungibile** (§4) | ✅ (forzato a mano) |
| **filetto di scorrimento** | `.table-overflow-start` / `-end` | `core.css:11796` · `:11800` | **2** (`approfondimento`, `cerca-risultati-luoghi`) | `classList.add('table-overflow-start','table-overflow-end')` | ✅ |
| **skip link** | `.skip-link.sr-only-focusable-abs` | `core.css:1472` · `:1484` | **50** — **151 istanze** | `:focus` | ✅ |
| **fedbar spenta** | `#content-fedbar.hide` | — (`.hide`) | **2** (`landing`, `premium`) | mai — è una scelta di pagina | ✅ (già in Figma: `show-top-bar`) |
| **fedbar solo da sm** | `#content-fedbar.hidden-xs` | utility | **1** (`banner`) | breakpoint | — |
| **barra carrello** | `#content-cart.hide` | `core.css` (cart) | **1** (`vol-01`) — **e è nascosta** | mai nelle 50 pagine | ⚠ §5 |
| **blocco `media` spento** | `div.media.hide` | — | 2 (`home`, `assistenza-chiamaci`) | mai | — |
| **voci di lista spente** | `li.hide` | — | 2 (`carte`, `conti`) — 2 ciascuna | mai | — |
| **sezione drilldown spenta** | `.drilldown-section-obj.hide` | `core.css:12177` | 1 (`menu`) | mai | — |
| **`mode-ctaset` a xs** | `.myp-mixedcard.mode-ctaset` | `core.css:9154` | **1** (`myposte-index`, 3 nodi) | il JS la **toglie** a xs | ✅ |
| **`nojs-*`** | `nojs-block` ecc. | `core.css` | **50** — 367 occorrenze | il JS le **toglie** al load | ✅ (§6) |
| **frecce/puntini slick** | `.slick-prev/.slick-next/.slick-dots` | `slick-theme.css:34` · `accessible-slick-theme.css` | 50 | generati dal JS, **zero markup** | ✅ |

### Non sono stati nascosti (verificato, e la voce serve a chiudere il sospetto)

| candidato | esito |
|---|---|
| `.toast`, `.alert-float`, `.snackbar` | **0 occorrenze** nel markup e **0 regole** nel CSS — la famiglia non esiste in questo kit |
| `.popover`, `.tooltip`, `[data-toggle=popover|tooltip]` | **0 occorrenze** nel markup delle 50 pagine (il JS le gestisce: `start-script.js:506`) |
| `.dropdown-menu`, `[data-toggle=dropdown]` | **0 occorrenze** nel markup |
| `<template>`, `<noscript>` | **0 occorrenze** in tutte e 50 |
| `.dialogs`, `.modal-iframe` | **0 occorrenze** (il JS ha un ramo dedicato a `.modal-iframe`, `start-script.js:288-300`) |
| `.box-messages` | **visibile**: 5 pagine, `box-advice box-danger|box-success|box-info`. Non è effimero |
| `.collapse-filter` | 0 occorrenze (ma `collapseObjectOnMobile('.collapse-filter')` gira a ogni resize) |
| `.self-contentblock` | 0 occorrenze — v. §4 |

---

## 2. I numeri, famiglia per famiglia

Larghezze `414 / 768 / 1024 / 1334`. Le altezze `1000` sono l'altezza del viewport della
sonda: gli elementi `position: fixed` con `top/bottom: 0` valgono **100 vh**, non 1000.

### 2.1 Drawer aperto — `.side-offcanvas` (50 pagine, 103 istanze)

Quattro id distinti, non cinque:

| id | pagine | ambito |
|---|---|---|
| `assistenza-side` | **50** | tutte |
| `siti-navigazione` (`left-side-offcanvas menu-navigazione`) | **31** | pubbliche |
| `menu-profilo` | **14** | MyPoste + Form |
| `bacheca-side` | **8** | MyPoste |

Classi in markup: 72 × `side-offcanvas right-side-offcanvas side-offcanvas-close`,
31 × `side-offcanvas left-side-offcanvas side-offcanvas-close menu-navigazione`.
**103 su 103 nascono chiuse** — non c'è una sola istanza aperta in tutto il kit.

| nodo | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| radice `.side-offcanvas` (w × h) | **414** × 100vh | **548** × 100vh | 548 | 548 |
| — `x` (bordo sinistro, drawer destro) | 0 | 220 | 476 | 786 |
| — padding `t/r/b/l` | **60 / 0 / 24 / 24** | **84 / 24 / 24 / 48** | 84/24/24/48 | 84/24/24/48 |
| — fondo · z-index · position | `#FFFFFF` · 1041 · fixed | idem | idem | idem |
| `.close-side-offcanvas` | 24 × 27 a (370, 20) | 24 × 27 a (722, 36) | (978, 36) | (1288, 36) |
| `.side-offcanvas-content` | 414 × … · `margin-left −24` · `padding-right 24` | 500 | 500 | 500 |
| `.side-offcanvas-content-wrap` | **342** · margin `0 24` | **428** · margin `0 24` | 428 | 428 |
| `h2.title-large` | 28/42 · `margin-bottom` **24** | 28/42 · `margin-bottom` **32** | idem | idem |

A xs il drawer è **fluido** (= larghezza banda); da sm è **fisso a 548**.
Il chiuso è `transform: translateX(±488px)` (`core.css:12026`/`:12031`), quindi il drawer
**occupa lo stesso spazio**: cambia solo la traslazione.

Dentro il drawer c'è altro materiale mai misurato: `.side-offcanvas .panel-collapse` sono
**3 accordion per pagina**, che aperti valgono **144 a xs** e **96 da sm** ciascuno.

### 2.2 `#overlay` — l'elemento senza markup (49 pagine)

Non esiste in nessuna delle 50 pagine: lo **crea `overlayCreate()`** (`utilita.js:421-443`)
con `document.createElement('div')`, id `overlay`, classe `overlay`. La regola è viva
(`core.css:12121`) e i trigger sono 49 pagine su 50 (`button.offcanvas-toggle`; l'unica senza
è `posteid`).

| | valore |
|---|---|
| scatola | **100 vw × 100 vh**, `position: fixed`, `top/right/bottom/left: 0` |
| fondo | **`#1A1C1E`** con **`opacity: 0.5`** |
| z-index | **1040** (il drawer sta a 1041) |
| effetto collaterale | `body` e `html` vanno a `overflow: hidden` (`_options.bdNoOverflow`) |

> **Due scrim diversi nello stesso kit, e nessuno dei due lo sa.** `#overlay` è
> `#1A1C1E @ .5`; il `.modal-backdrop` di Bootstrap, che compare sulle stesse pagine quando
> si apre una modale, è **`#000000 @ .5`**. Stesso z-index (1040), stesso ruolo, due colori.
> È un difetto del kit da segnalare, non da modellare due volte.

### 2.3 Modali (2 pagine)

`#loginModal` (`login`, `.modal.fade`) e `#modal-up-01` (`cerca-spedizioni`,
`.modal.modal-basic.fade` con `.modal-dialog.modal-lg`). Nessuna delle due è mai stata
misurata. Il `.modal-dialog` è **centrato in verticale**: `margin-top = (vh − h)/2`.

| nodo | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| `.modal-dialog` (larghezza) | **394** (= banda − 20) | **600** | 600 | 600 |
| `.modal-dialog.modal-lg` | **394** | **600** | **900** | **900** |
| margine orizzontale | 10 | 84 | (centrato) | (centrato) |
| margine inferiore | 10 | 30 | 30 | 30 |
| `.modal-content` | fondo `#FFFFFF`, raggio **6**, bordo 1px | idem | idem | idem |
| ombra `.modal-content` | `0 3px 9px rgba(0,0,0,.5)` | **`0 5px 15px rgba(0,0,0,.5)`** | idem | idem |
| `.modal-header` padding | **16 / 24 / 8 / 24**, raggio `8 8 0 0`, alto 56,27 | idem | idem | idem |
| `.modal-body` padding | **16 / 24 / 16 / 24** (`login`) · **8 / 24 / 16 / 24** (`modal-basic`) | idem | idem | idem |
| `.modal-footer` padding | **16 / 24 / 16 / 24**, alto **76** | idem | idem | idem |
| `.modal-header .close` | **24 × 24,27**, `margin-top: 8`, a 24 dal bordo destro | idem | idem | idem |
| `.modal-backdrop` | 100vw × 100vh, `#000000 @ .5`, z **1040** | idem | idem | idem |
| `#loginModal` z-index | **1050** | idem | idem | idem |

L'ombra cambia col breakpoint (3/9 a xs, 5/15 da sm): è Bootstrap, ed è una **partizione
`xs | sm-md-lg`** che una famiglia Figma dovrebbe portare.

### 2.4 Accordion chiuso — 325 pannelli su 50 pagine

Il markup è `class="collapse nojs-block panel-collapse"` (**309 occorrenze**) e
`class="collapse in nojs-block panel-collapse"` (**58**). Con JS attivo `nojs-block` viene
tolta, quindi i 309 sono `display: none`; **senza JS il kit renderebbe tutto aperto**.

| nodo | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| `footer .panel-collapse` (aperto) | **132** ciascuno, ×5 | **132** ×5 | **0 × 0** | **0 × 0** |
| `footer … .panel-body` padding | **8 / 0 / 16 / 0** | idem | — | — |
| `footer … .panel-body a` | 14 / 22 — 25 link | idem | — | — |
| `.side-offcanvas .panel-collapse` | **144** ×3 | **96** ×3 | 96 | 96 |

L'accordion del footer **non renderizza da md in su** (il footer lì è a colonne): quindi il
contenuto sepolto è **5 × 132 = 660 px per pagina a xs e sm**, su tutte e 50.
`.panel-body` `8/0/16/0` conferma il numero già scritto in `CLAUDE.md` per `scheda-default`.

### 2.5 Tab non attive — 6 pagine, 45 pannelli su 51

Misurato su `glossario` (26 pannelli, 25 nascosti), con **controllo a variabile singola**:
stessa pagina, stesse quattro bande, una volta senza `--js` e una volta con.

| | 414 | 1334 |
|---|---|---|
| `.tab-content` **come nasce** | **944** | **512** |
| `.tab-content` con tutte le `.tab-pane` attive | **1928** | **1688** |
| contenuto sepolto | **+984** | **+1176** |

Le altre cinque: `brand` 16, `scheda-default` 16, `carte` 3, `conti` 3, `documentale` 3.
La voce attiva del navigatore (`.nav-tabs > li.active > a`): **49,38 × 46,84**, padding
`12/20/12/20`, `16 / 22,857`, colore **`#0047BB`**, bordo inferiore `#0047BB`.

### 2.6 Barra CTA sticky — 14 pagine

Markup: `<div class="sticky-wrap hide">` che contiene solo `#content-header-extra`.
**⚠ Il `.hide` non è il meccanismo**: `stickyHeader()` gira al load (`start-script.js:99`) e
lo **toglie subito**; a nascondere la barra è la traslazione.

| | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| `.sticky-wrap` come nasce (`scrollDown sticky-mid`) | `translateY(**−96**)` | `translateY(**−108**)` | −108 | −108 |
| `.sticky-wrap` a scroll > header + 500 | `translateY(0)` | `translateY(0)` | 0 | 0 |
| solo `.sticky-mid` (pagine senza barra extra) | `translateY(−44)` | −44 | −44 | −44 |
| `#content-header-extra` | **414 × 52** | **768 × 64** | 1024 × 64 | 1334 × 64 |
| — fondo | **`#EEDC00`** | idem | idem | idem |
| `.content-header-extra-wrap` | 390 × 52 | 720 × 64 | 940 × 64 | **1140 × 64** |
| titolo `span.fs-medium.fw-semibold.ellipsis` | **16 / 24 · peso 600**, largo 183 | 186,52 | idem | idem |
| `.btn` (`hidden-xs`) | `display: none` | **155,53 × 36** | idem | idem |
| `.btn` (`visible-xs btn-xs-expand`) | **183 × 36** | `display: none` | none | none |
| — padding · corpo · fondo | `2/20/2/20` · **14 / 30** · `#0047BB` | idem | idem | idem |
| — margine | `0 12` | `0 12` | idem | idem |

Conferma e precisa quanto già scritto in `CLAUDE.md` (`state=scrolled-cta`): l'altezza è
**52 a xs / 64 da sm**, la traslazione **−96 a xs / −108 da sm** (cioè `fedbar 44 + navbar`).

### 2.7 Pannello drilldown di livello 1 — 31 pagine, e non si apre

`.offcanvas-panel-hide`: `transform: translateX(488px)`, `height: 0`, `padding: 0`,
`overflow: hidden`, **`visibility: hidden`** (`core.css:12449`). Forzandolo a
`.offcanvas-panel-show`:

| pannello | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| `#panel-default-sites` (lv 0, già visibile) | 390 × **298** | 476 × **314** | 476 × 314 | 476 × 314 |
| `#panel-business` (lv 1, **nascosto**) | 390 × **214** | 476 × **230** | 476 × 230 | 476 × 230 |
| `button.back-side-panel` (`.hide`) | **100,36 × 36** a (18, 14) | a (48, 30) | idem | idem |
| — padding · corpo | `2 / 0 / 2 / 0` · **14 / 30** · peso 600 · `margin-bottom 8` | idem | idem | idem |

### 2.8 Filetto di scorrimento tabella — 2 pagine

`.table-responsive.table-overflow-start` → `border-left: 2px solid #E47701`;
`-end` → `border-right`. Misurato acceso su `approfondimento`: **2px `#E47701`** su entrambi
i lati **a 414 e a 1334**. Confermato: è **stato JS, non breakpoint**, come già scritto in
`CLAUDE.md`. ⚠ Il bordo **superiore** del wrapper invece è di banda: 1px a 414, 0 a 1334.

### 2.9 Skip link — 50 pagine, 151 istanze

Il pezzo nascosto più diffuso del kit, e l'unico che appare **solo con la tastiera**.

| | a riposo | `:focus` |
|---|---|---|
| scatola | **239,55 × 40** | invariata |
| `opacity` | **0** | **1** |
| `z-index` | **−1** | **1044** |
| posizione | `absolute`, `top: 10`, `margin-left: 7` | idem |
| padding | `7 / 8 / 7 / 8` | idem |
| fondo · bordo · raggio | `#FFFFFF` · 1px `#46474A` · **3** | idem |
| colore | `#0047BB` | **`#4270E4`** + `underline` |
| outline | nessuno | **3px solid `#E47701`** |

Essendo `position: absolute`, **non occupa flusso**: nessuna altezza di pagina cambia.
È esattamente la classe «difetto che nessuna misura può trovare».

### 2.10 `mode-ctaset` — lo stato che il JS TOGLIE

`mypMixedCardHeight()` (`utilita.js:384-399`) toglie `mode-ctaset` a xs e prova a rimetterla
sopra. Misurato leggendo la lista di classi **nel DOM reso** su `myposte-index`:

| | 414 | 768 | 1334 |
|---|---|---|---|
| `mode-ctaset` presente sui 3 `.myp-mixedcard` | **no** | **sì** | **sì** |
| altezza della card | **363** | **188** | **188** |

`.panel-cards.mode-ctaset .panel-wrap` è `display: flex; flex-direction: column;
min-height: 160px !important; height: 100%` (`core.css:9154`) — quindi **è geometria**.

> **Un censimento per sottostringa conta un'altra popolazione.** Avevo scritto
> «`.myp-mixedcard` su 2 pagine, 7 occorrenze»: la classe sta su **1 sola pagina**
> (`myposte-index`, 3 nodi); le altre occorrenze sono `equalize-myp-mixedcard`, che è lo
> **scope dell'equalizzazione**, non la card. E `mode-ctaset` in markup sta su 4 pagine e
> 35 nodi, ma il JS ne tocca **3**.

---

## 3. Tabella — stati d'interazione dichiarati nel CSS

Estratte **422 regole** con una pseudo-classe o un attributo di stato
(`:hover` 235, `:focus` 203, `.active` 110, `:active` 52, `.disabled` 42, `[disabled]` 41,
`.open` 37, `:checked` 31, `.has-error` 21, `:focus-visible` 17, `:disabled` 11,
`::-webkit-input-placeholder` 5, `:visited` 1, `.in` 1). Ripartizione per foglio:
`core.css` **200**, `bootstrap.css` 179, `bootstrap-theme.css` 28, i tre fogli slick 15.

**Filtrate con la regola dell'ancora** (l'elemento deve esistere nel markup delle 50 pagine).
`GEO` = lo stato muove padding / bordo / dimensione / corpo del testo; `col` = solo colore,
`outline` o decorazione (che non spostano il layout).

| elemento | pagine | stati dichiarati | quali cambiano geometria | riga |
|---|---|---|---|---|
| **`*` / `a` / qualunque focusabile** | 50 | `:focus`, `:focus-visible`, `:focus:not(:focus-visible)` | **outline 3px** (fuori flusso) | `core.css:1367-1400` |
| `.btn-primary` / `.btn-secondary` | 50 / 18 | `:hover :focus :active .active .disabled [disabled]` | **no** — solo colore | `bootstrap-theme.css:18`, `core.css:10124` |
| `.btn.btn-xs.btn-default` (= `button/text`) | 50 | `:hover :focus :active .active` | **no** (focus aggiunge `underline`) | `core.css:6232`, `:10275` |
| `.btn-responsive.btn-default` | 27 | `:hover :focus :active .active` | no | `core.css:13504` |
| `.btn` (base) | 50 | `:focus :active .active .disabled [disabled]` | **outline-width/offset**, `transform` | `bootstrap-theme.css:62`, `bootstrap.css:3030` |
| **`.form-control`** | 21 | `:focus`, `.has-error`, `[disabled]`, `[readonly]`, `::-webkit-input-placeholder` | **✅ `border-bottom` 1px → 2px** | `bootstrap.css:2584`, `core.css:4947` |
| `label` (flottante) | 27 | `.active`, `.has-error` | **✅ `font-size`, `padding`, `transform`, `width`** | `core.css:4866`, `:4893` |
| `[type=checkbox]` / `[type=radio]` | 11 / 4 | `:checked :disabled :focus :focus-visible :active .has-error` | **✅ `border-width`, `height`, `left`, `top`, `transform`** | `core.css:1367`, `:5880`, `:5557` |
| `.lever` (switch) | 4 | `:checked :hover` | **✅ `border-radius`** | `core.css:5854`, `:5875` |
| **`.link-lever`** | 5 | `:hover`, **`.active`** | **✅ `border-radius`** | `core.css:5933-5949` |
| **`.keybtn`** | 5 | `:hover`, `:focus` | **✅ `::after` 64→72 / 80→88 / 108→116** | `core.css:12536-12557` |
| `.stretched-link` | 4 | `:hover :focus :focus-visible :active` | **✅ `::after` +2 × +1**; `outline-offset` 0 → −2 | `core.css:1354`, `:1447` |
| `.pi-targetarea` | 37 | `:hover :focus .active` | **✅ `border`, `bottom`, `height`, `left`, `padding`** | `core.css:8291` |
| `.fedbar-object` | 37 | `:hover :focus` | no — colore `#1A1C1E` → `#0047BB` | `core.css:8264` |
| `.navbar-object` | 49 | `:hover` | **✅ `bottom, height, position, right, width`** | `core.css:8556` |
| `.accordion-toggle` / `[aria-expanded]` | 50 | `:focus` | no (l'apertura è `.in`, §2.4) | `core.css:9728`, `:9741` |
| `.list-arrow li a` / link di contenuto | 50 | `:hover :focus` | no — `#0047BB` → `#4270E4` | `bootstrap.css:3975` |
| `.slick-prev` / `.slick-next` | 50 | `:hover :focus`, **`.slick-disabled`** | **✅ `font-size` 16 → 32**, `border` | `slick-theme.css:34`, `accessible-slick-theme.css:220` |
| `.slick-autoplay-toggle-button` | 50 | `:hover :focus` | no | `slick-theme.css:181` |
| `.nav-tabs > li.active > a` | 6 | `.active :hover :focus` | **✅ `border`** | `bootstrap.css:4053`, `:4121` |
| `.pagination > .active > a` | 3 | `.active :hover :focus` | no | `core.css:11504` |
| `.tab-content > .active` | 6 | `.active` | **✅ `display`** | `bootstrap.css:4140` |
| `.level-value` | 1 | `.active` | **✅ `border-radius, display, font-weight, height, left`, `padding-x`** | `core.css:10966`, `:13467` |
| `span[data-trim=trim]` | 50 (markup) | `:hover :focus :focus-visible` | **✅ `max-width`** | `core.css:8971` |
| `.carousel-indicators .active` | 1 | `.active` | **✅ `height, margin, width`** | `bootstrap.css:6393` |
| `.form-group:not(…)` | 28 | `:focus`, `.has-error` | **✅ `border-width`** | `core.css:4947` |
| `tr` / `td` / `th` | 2 | `:hover`, `.active` | no | `bootstrap.css:2341-2358` |

### 3.1 I numeri misurati (mouse vero + `forcePseudoState`)

**Il ring di focus è UNO SOLO, e vale per tutto il kit**: `outline: 3px solid #E47701`
(`core.css:1367-1391`) — misurato identico su `.btn`, `.fedbar-object`, `.navbar-object`,
`.pi-targetarea`, `.accordion-toggle`, `.nav-tabs a`, `.form-control`, `.slick-*`,
`.skip-link`, `label`. In Figma è **uno stile d'effetto solo**, non uno stato per famiglia.

> **E si accende solo con la tastiera.** Ogni selettore è `:not(.focus-mouse)`, e
> `.focus-mouse` la mette il JS al `mousedown` (`utilita.js:699-701`), togliendola al
> `keydown`. Il ramo `*:focus:not(:focus-visible)` (`core.css:1394`) spegne l'outline al
> click. Chi modella «focus» copiando il click non vede nulla.

| elemento | `:hover` | `:focus` (tastiera) | `:active` |
|---|---|---|---|
| `.btn-primary` (52 alto) | testo → `#FFFFFF`, fondo `#FFFFFF` → **`#4270E4`**, bordo idem | come hover **+ outline 3px `#E47701`** | fondo → **`#00297A`** |
| `.btn-secondary` (36 alto) | testo → `#FFFFFF`, fondo → **`#4270E4`**, bordo `#0047BB` → `#4270E4` | come hover + outline | fondo → **`#00297A`** |
| `.btn.btn-xs.btn-default` | **nessuna differenza** | **`underline`** + outline | testo `#0047BB` → **`#00297A`** |
| `.form-control` | **nessuna differenza** | **`border-bottom` 1 → 2 px**, colore `#909194` → **`#0047BB`**, outline | — |
| `.form-group.has-error .form-control` | — | outline | base già **2px `#BA1B1B`** |
| `.list-arrow li a` *(controllo positivo)* | `#0047BB` → **`#4270E4`** | idem + outline | — |
| `.fedbar-object` | **nessuna** | `#1A1C1E` → **`#0047BB`** + outline | nessuna |
| `.navbar-object` | **nessuna** | outline | nessuna |
| `.pi-targetarea` | **nessuna** | outline | nessuna |
| `.accordion-toggle` | **nessuna** | outline | nessuna |
| `.keybtn` | testo → **`#4270E4`** + `underline`; **anello `::after` 80 → 88** | idem + outline | nessuna |
| `.stretched-link` | testo → `#4270E4` + `underline`; **`::after` 362×144,5 → 364×145,5** | idem, **`outline-offset` 0 → −2** | testo → **`#00297A`** |
| `.slick-prev` | nessuna | colore → `#0047BB`, **`font-size` 16 → 32**, outline | nessuna |
| `.slick-autoplay-toggle-button` | nessuna | outline | nessuna |
| `.skip-link` | nessuna | **`opacity` 0 → 1**, `z-index` −1 → 1044, colore → `#4270E4`, `underline`, outline | nessuna |
| `.nav-tabs > li > a` | **nessuna** | outline | nessuna |
| `.link-lever` — **`.active` è lo stato, non una pseudo-classe** | nessuna | outline | nessuna |

**`.link-lever`**, i due stati affiancati (misurati su `conti`, 1334):

| | non attivo | `.active` |
|---|---|---|
| scatola | 253,02 × **31,27** | 253,06 × **31,27** |
| fondo | `#FFFFFF` | **`#0047BB`** |
| testo | `#0047BB` | **`#FFFFFF`** |
| raggio · padding · corpo | 30 · `0,125 / 20` · 14 / 29,008 peso 600 | identici |

La geometria non cambia: è uno **stato a costo zero sul layout**. `CLAUDE.md` dice che
`.link-lever` **non ha una famiglia Figma**: quando la si costruirà, l'asse è già misurato.

**La palette degli stati è chiusa e piccola** — tre valori spiegano tutto il kit:

| ruolo | colore |
|---|---|
| riposo (interattivo) | `#0047BB` |
| `:hover` / `:focus` | **`#4270E4`** |
| `:active` (pressione) | **`#00297A`** |
| ring di focus | **`#E47701`** 3px |
| errore | `#BA1B1B` |

**Toggle, checkbox, radio, switch e boxed** hanno già la misura completa in
`scratchpad/kit-misure-toggle.md` (31 esemplari × 8 larghezze) e `CLAUDE.md` dice
esplicitamente di non ri-derivarla: **non ri-misurati qui**. Il fatto da tenere: su radio,
checkbox, boxed e switch **`:hover` e `:active` non esistono**, e lo switch spento-e-disabilitato
è pixel-identico a spento.

---

## 4. CSS morto — regole senza markup

Ancora **assente da tutte e 50 le pagine assemblate**. Il numero è quello delle regole con
stato che le puntano.

| selettore | regole | dove | nota |
|---|---|---|---|
| `.btn-success` · `.btn-info` · `.btn-warning` · `.btn-danger` (+ `.focus`) | 36 ×4, 5 ×4 | `bootstrap-theme.css:18-293` | palette Bootstrap mai usata |
| `.list-group-item` (+ 8 varianti colore) | 31 + 40 | `bootstrap-theme.css:509`, `bootstrap.css:5320-5407` | |
| `.open >` · `.dropdown-toggle` · `.dropdown-menu > .active` · `.btn-group` | 14 + 5 + 2 + 3 | `bootstrap.css` | **nessun dropdown nel kit** |
| `.navbar-toggle` · `.navbar-default .navbar-nav > .open` | 8 + 2 | `bootstrap.css:4288` | |
| `.radio` · `.checkbox` · `.radio-inline` · `.checkbox-inline` | 3 ×4 | `bootstrap.css:2655`, `:2691` | il kit usa `.form-check` |
| `a.thumbnail` | 3 | `bootstrap.css:5000` | |
| **`input[type=range]` / `.form-range`** | 14 | `core.css:1455`, `:6377` | `rangeBar()` gira a ogni load; **0 occorrenze** nelle 50 pagine (vive solo nelle demo) |
| **`.ctrl-btn` / `.ctrl-btn-default`** | 9 + 3 | `core.css:6086`, `:6111` | conferma `CENSIMENTO.md`: handler JS senza bersaglio (`utilita.js:866`) |
| **`.btn-filter`** | 3 | `core.css:10033` | conferma l'atto 24: morta |
| `.btn-xs-responsive.btn-default` · `.btn-sm-responsive.btn-default` | 6 + 6 | `core.css:13504`, `:13715` | |
| `.keybtn-extralarge` (`:hover`/`:focus`) | 3 + 3 | `core.css:12551` | il kit usa solo `keybtn` e `keybtn-large` |
| `.slick-prev.slick-disabled` / `.slick-next.slick-disabled` | 2 + 2 | `accessible-slick-theme.css:220` | lo stato esiste, i caroselli del kit sono in loop |
| `#overlay-sustainability` (+ 10 regole) | — | `core.css:12632-12695`, `:13556` | markup solo in `includes-da/object/sustainability.html`, **non incluso da nessuna delle 50** |
| `.self-contentblock` | — | — | il ramo `else` di `start-script.js:176-181` non ha bersaglio |
| `.collapse-filter` | — | — | `collapseObjectOnMobile('.collapse-filter')` gira a ogni resize, su 0 elementi |

**Regole CSS commentate via che descrivono uno stato** — sono **due**, e vanno lette come
stati che il kit **non rende**:

1. `core.css:5559` — `.box-rack:has(.form-check.form-boxed input[type=radio]:checked:focus) .box-wrap::before { border: 2px solid $color_primary_33 }` — è commentata **e** porta una variabile SCSS non risolta (`$color_primary_33`): non sarebbe comunque valida.
2. `core.css:6377` — `.form-range input[type=range]:focus::-webkit-slider-thumb { box-shadow: 0 0 0 1px #fff, 0 0 0 .25rem orange }` — doppiamente morta: commentata, e `.form-range` non esiste nel markup.

### 4-bis. JS commentato via — e qui costa 31 pagine

> **Le quattro funzioni che aprono il secondo livello del drawer sono commentate.**
> `navSideMenu` (`utilita.js:496-501`), `menuPanelOpn` (`:504-520`), `menuBack` (`:523-541`),
> `menuReset` (`:544-559`), e con loro le due chiamate superstiti (`:581`, `:622`).
> Conseguenza misurabile: `.offcanvas-panel-hide` (31 pagine) **non può diventare
> `-show`**, e `button.back-side-panel.hide` (31 pagine) **non può perdere `.hide`**.
> CSS vivo, markup vivo su 31 pagine, **comportamento assente**.
> Va segnalato al kit, non modellato come stato raggiungibile — è il gemello esatto della
> lezione «le regole commentate nel CSS descrivono stati che il kit non rende», qui in
> forma di JavaScript.

### 4-ter. Handler JS senza bersaglio (né markup né CSS)

`.panel-cards-opacity` e `.extra-info`: **cinque handler** in `start-script.js:404-424`
(`role="region"`, `aria-expanded`, `.focus` su focus/mouseover), **zero occorrenze nel
markup** e — verificato su tutti i CSS del kit — **zero regole CSS**. È `ctrl-btn` in forma
più pura: non c'è nemmeno lo stile.

---

## 5. Markup senza regola

| markup | pagine | perché è senza regola |
|---|---|---|
| **`aria-controls="drilldown-menu"`** sul bottone del menu principale | **37** | l'elemento `#drilldown-menu` esiste su **1 pagina sola** (`menu`). Su 36 pagine il bottone comanda un id che non c'è |
| `#content-cart` | **1** (`vol-01`) e porta `.hide` | in Figma c'è `header/cart-bar` (set 11465:333, 4 token + 2 stili): **il kit non lo rende su nessuna delle 50 pagine** |
| `span[data-trim="trim"]` | 17 istanze | `core.css:8971` gli dà `max-width` su `:hover`/`:focus`; le istanze stanno tutte in contenitori `hidden-sm hidden-xs` (già misurato in `CLAUDE.md`) e a 1334 su `home` e `brand` il selettore **non trova nulla** |
| `.select-cyan` + `.self-select` | 1 (`brand`) | resi **0 × 0 a 1334**: è il selettore che sostituisce i tab sotto una certa banda |
| `li.hide` ×2 su `carte` e `conti`, `div.media.hide` su `home` e `assistenza-chiamaci` | 4 | contenuto spento a mano, nessun meccanismo che lo riaccenda |
| `.modal-iframe`, `.toast`, `.popover`, `.tooltip`, `.dropdown-menu`, `.carousel-indicators` | 0-1 | il JS li gestisce, il markup non li ha (v. §1) |

---

## 6. `nojs-*` — il verso opposto, e va detto perché è facile sbagliarlo

**367 occorrenze su tutte e 50 le pagine**, 15 classi (`nojs-block`, `nojs-xs-inline`, …).
`start-script.js:262-266` le **toglie tutte** al load. Non sono uno stato nascosto: sono il
contrario — servono a rendere *visibile* qualcosa **quando il JS è assente**. Con JS attivo
non hanno alcun effetto e **non vanno modellate**.
L'unico fatto da tenere: 309 accordion su 50 pagine sono `collapse nojs-block`, cioè
**senza JS il kit renderebbe tutti i pannelli aperti**. È lo stato che vede un crawler.

---

## 7. Ordine di attacco — per quante pagine lo rendono

| # | famiglia | pagine | istanze | costo in Figma | perché |
|---|---|---|---|---|---|
| 1 | **ring di focus `#E47701` 3px** | **50** | ~tutte | **uno stile d'effetto** | un valore solo copre ogni famiglia interattiva del kit; è la voce col rapporto copertura/costo più alto |
| 2 | **accordion aperto** (`.collapse.in`) | **50** | **325 chiusi** | asse `open` su famiglie esistenti | 660 px per pagina solo nel footer; `.panel-body 8/0/16/0` già noto |
| 3 | **drawer aperto** | **50** | **103** | famiglia + asse `area` (4 id) | 548 fisso da sm, fluido a xs; padding `60/0/24/24` → `84/24/24/48` |
| 4 | **`#overlay`** | **49** | 1 per pagina | un rettangolo + un token | `#1A1C1E @ .5`, z 1040 — **e va deciso il conflitto col `.modal-backdrop` nero** |
| 5 | **skip link** | **50** | **151** | 1 componente, 2 stati | non muove un pixel: solo il cancello visivo può vederlo |
| 6 | **stati dei bottoni** (`hover`/`focus`/`active`) | **50** | — | 3 varianti a **costo zero sul layout** | `#4270E4` / `#00297A`, nessuna geometria |
| 7 | **`.form-control:focus`** | **21** | — | **geometria: +1 px** | `border-bottom` 1 → 2; con `strokesIncludedInLayout` sposta l'altezza del campo |
| 8 | **pannello drilldown lv1 + back button** | **31** | 31 + 31 | — | ⛔ **prima va segnalato**: il JS che lo apre è commentato (§4-bis) |
| 9 | **barra CTA sticky** | **14** | 14 | già modellata (`state=scrolled-cta`) | qui ci sono i numeri per verificarla: 52/64, `#EEDC00`, `−96/−108` |
| 10 | **tab non attive** | **6** | **45 su 51** | asse `active` | 984 px sepolti a xs su `glossario` sola |
| 11 | **`.link-lever` default/active** | **5** | 18 | famiglia **da costruire** | `CLAUDE.md`: non ha ancora una famiglia Figma; l'asse è misurato qui |
| 12 | **`.keybtn` hover/focus** | **5** | 13 | anello `::after` 80 → 88 | geometria decorativa, non di layout |
| 13 | **modali** | **2** | 2 | famiglia nuova | 394 / 600 / 900; ombra `xs \| sm-md-lg` |
| 14 | **filetto tabella** | **2** | 3 | già modellato (`position=start`) | confermato stato JS, non breakpoint |
| 15 | **`mode-ctaset` a xs** | **1** | 3 | booleano per modo | `min-height: 160 !important` — è geometria |

---

## 8. Cose che questo giro ha corretto a sé stesso

> **Un lettore che si ferma alla prima banda vuota generalizza un'assenza legittima.** Avevo
> concluso che `mode-ctaset` fosse tolta a **tutte** le bande: il mio script di lettura andava
> in `KeyError` sulla banda `414` — dove la classe è assente **per progetto** — e ho letto
> l'eccezione come «zero ovunque». Rileggendo la lista di classi dal DOM, la verità è
> l'opposto: assente a 414, presente a 768 e 1334, cioè esattamente ciò che il JS dichiara.

> **Un censimento per sottostringa e uno per token di classe contano popolazioni diverse.**
> `grep myp-mixedcard` dà 7 occorrenze su 2 pagine; `class` token dà **3 su 1**. La differenza
> è `equalize-myp-mixedcard`, che è lo scope dell'equalizzazione. Stessa cosa per
> `drilldown-menu`: **37 pagine** per sottostringa, **1** per elemento — le altre 36 sono un
> `aria-controls` che punta a un id inesistente. È il difetto §5, ed è emerso solo perché i
> due conteggi non tornavano.

> **`.hide` sembrava il meccanismo della barra CTA e non lo era.** `bootstrap.css:6506` dà
> `display: none !important`, e il markup è `<div class="sticky-wrap hide">`: la deduzione
> ovvia è «la barra è spenta». Il DOM dice `display: block` — perché `stickyHeader()` gira al
> load e toglie `.hide` prima di qualunque scroll. A nascondere la barra è il
> `translateY(−96/−108)`. Modellare `.hide` avrebbe prodotto una variante che il kit non ha.

> **Il conteggio dei drawer è 4, non 5.** `CLAUDE.md` dice «i cinque drawer»: gli id distinti
> nelle 50 pagine sono **quattro** (`assistenza-side` 50, `siti-navigazione` 31,
> `menu-profilo` 14, `bacheca-side` 8 = 103 istanze). Il quinto, se c'era, non è nel markup
> reso: va ri-censito prima di eseguire qualunque voce che parta da quel numero.

---

### Riproducibilità

Pagine assemblate con `tools/ssi_inline.py` (50 su 50), misure con
`tools/gate/sonda_dom.mjs --js=…` alle larghezze `414, 768, 1024, 1334`. Comandi tipo:

```
node tools/gate/sonda_dom.mjs --pagina=home --larghezze=414,768,1024,1334 \
  --js="document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'))" \
  --sel='#assistenza-side|@|#assistenza-side .side-offcanvas-content-wrap' --stili=width,height,paddingTop

node tools/gate/sonda_dom.mjs --pagina=home --js="overlayOn({concealable:true,bdNoOverflow:true})" --sel='#overlay' ...
node tools/gate/sonda_dom.mjs --pagina=login --js="jQuery('#loginModal').modal('show')" --sel='#loginModal .modal-dialog' ...
node tools/gate/sonda_dom.mjs --pagina=glossario --js="document.querySelectorAll('.tab-pane').forEach(e=>e.classList.add('active'))" --sel='.tab-content' ...
```

Gli stati d'interazione sono stati misurati con una sonda usa-e-getta (mouse reale per
`:hover`, `CSS.forcePseudoState` per `:focus`/`:active`, stesso protocollo eager/no-scroll).
⚠ **Non è stata committata**: se il ciclo per schermata vorrà un cancello sugli stati,
va scritta come strumento in `tools/gate/`, non riscritta ogni volta — una sonda parallela è
un secondo protocollo che diverge in silenzio dal primo.
