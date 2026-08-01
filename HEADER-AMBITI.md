# Gli ambiti header non coperti — misure dal DOM e verdetti (31/07)

Chiude la voce «4 ambiti header da modellare (carrello, landing, iniziative,
app/registrazione)» e i «pixel-diff residui» aperti in `CLAUDE.md`.

Metodo: quello di `PIANO.md` — **verità = DOM renderizzato**. Pagine di
produzione inlinate con `tools/ssi_inline.py`, servite su `:8077`, misurate con
Playwright (`getComputedStyle` + `getBoundingClientRect`) a **375 · 768 · 992 ·
1200 · 1334**. Niente valori dedotti leggendo il CSS: dove la lettura statica e
il DOM hanno dato risposte diverse, **ha vinto il DOM** (§5).

---

## 1. I «4 ambiti» sono 2 componenti nuovi, 1 estensione e 1 non-cosa

Il censimento delle pagine (`grep` degli include su tutto il kit) più il diff
degli include cambia il conto prima ancora di disegnare:

| Ambito | Cosa dice il kit | Cosa serve in Figma |
|---|---|---|
| **iniziative** | `navbar-content-iniziative.html` è **byte-identico** a `navbar-content-landing.html` (md5 `20873df9baed27114a2f8335d9e1acb8` per entrambi) e **nessun file del kit lo include** — `iniziative/premium/premium.shtml` include *landing*. | **Niente.** Un solo header copre landing e iniziative. Il file duplicato va segnalato al kit (§6). |
| **landing** | navbar sola: Menu + logo + lente. Fedbar presente nel markup ma su `div.content.hide` → **altezza 0**. Header `sticky`. | **Nuovo**: `header/landing`. |
| **app / registrazione** | `navbar-content-app.html` differisce da `navbar-content-app-flusso.html` (già modellato come `header/VOL-dispositive-preventivi`) in **3 righe**: id del `<nav>`, attributo `title`, e la label «Chiudi» che porta `sr-xs-only sr-sm-only` invece di `sr-xs-only`. | **Estensione** della famiglia esistente, non una famiglia nuova (§3). |
| **carrello** | Non è una navbar: è `#content-cart`, una **barra blu** sotto la navbar, presente **solo** in `vol-01.shtml` e lì **nascosta** (`class="content hide"`). | **Nuovo**: barra carrello (§4). |

> La riduzione da 4 a 2+1 non è una scorciatoia: è la **regola dell'ancora**
> applicata al contrario. Creare `header/iniziative` significherebbe inventare
> una distinzione che il kit non fa, e creare `header/app` accanto a
> `header/VOL` ripeterebbe l'errore di `button/href` — due famiglie identiche in
> cui ogni correzione si paga due volte.

### Composizione degli header, per pagina (misurata)

| Pagina | `<header>` | fedbar | navbar | extra CTA | cart |
|---|---|---|---|---|---|
| `posteit/home.shtml` | `.sticky` | `header-content-fedbar` **visibile** | `default` | — | — |
| `landing/landing.shtml` | `.sticky` | presente ma `.hide` → **h0** | `landing` | `.sticky-wrap.hide` | — |
| `iniziative/premium/premium.shtml` | `.sticky` | presente ma `.hide` → **h0** | `landing` | — | — |
| `form-generic/form-{01,02,privacy,esito-01}` | **nessuna classe** | assente | `app` | — | — |
| `form-generic/vol-01.shtml` | **nessuna classe** | assente | `app-flusso` | — | `#content-cart.hide` |
| `login/login.shtml` | **nessuna classe** | assente | `app-flusso` | — | — |

Conseguenza registrata dal JS (`utilita.js:908-948`, chiamata con il selettore
letterale `'header.sticky .sticky-wrap'` in `start-script.js:99,489,521`): sulle
**5 pagine form-generic e vol-01 lo sticky è un no-op totale** — nessuna classe
`scrollDown`/`sticky-mid`, nessun `padding-top` sul body. Quegli header **non
hanno stato scrolled**: non è una lacuna del modello Figma, è il kit.

---

## 2. `header/landing` — misure

Navbar gialla `#EEDC00`, **h52 a xs · h64 da sm**. Container 1164 a lg
(pad 12), `content-navbar-wrap` con margin `0 -6px`.

| Elemento | xs (375) | sm (768) | md (992) | lg (1200) |
|---|---|---|---|---|
| `#content-navbar` altezza | 52 | 64 | 64 | 64 |
| bottone Menu (`button#mn-ctrl.navbar-object`) | 44×44, pad 6 | 95.5×44, pad 6 | 95.5×44 | 95.5×44 |
| cerchio Menu (`.icon-round-yellow.icon-round-xs-trasparent`) | 32×32 **trasparente** | 32×32 **#FFF47E** | idem | idem |
| label «Menu» (`.sr-xs-only`) | **nascosta** (1×1) | 43.5×20, 16/32 **600**, ml 8 | idem | idem |
| logo `img#logo` | **150×19.33** | **194×25** | 194×25 | 194×25 |
| posizione logo | x18 (sinistra) | centrato | centrato | centrato |
| lente (`a.navbar-object`) | 48×47, pad 6 | 48×47 | 48×47 | 48×47 |
| cerchio lente (`.icon-round-yellow`) | 32×32 **#FFF47E** | 32×32 #FFF47E | idem | idem |
| svg interni | 24×24, fill `#1A1C1E` | idem | idem | idem |

Il `<nav>` non ha fondo proprio (`#content-navbar .navbar{background:transparent}`,
`core.css:8444-8449`): il giallo è di `#content-navbar`.

**Differenza da `header/pubblica`**: la fedbar non c'è (è nel markup ma
`.hide`), e la riga azioni della navbar ha **solo** Menu e lente — niente
«Assistenza», niente bollino utente.

---

## 3. `header/app` — misure, e perché è la famiglia VOL

`navbar-content-app.html` vs `navbar-content-app-flusso.html`, diff completo:

```
4,5c4,5   <nav … id="nav-def-app">        →  id="nav-def-flux"
30c30     title="Chiudi"                  →  title="lorem Chiudi"
36c36     <span class="sr-xs-only sr-sm-only">Chiudi</span>
                                          →  <span class="sr-xs-only">Chiudi</span>
```

Solo la terza riga ha un effetto visivo. Né `.navbar-flow` né `#nav-def-app` né
`#nav-def-flux` hanno una sola regola CSS in tutto il kit (assenza verificata su
core, min, myp, cerca, milano-cortina, bootstrap, bootstrap-theme, posteid).

Misure (le stesse per app e app-flusso salvo la label «Chiudi»):

| Elemento | xs (375) | sm (768) | md (992) | lg (1200) |
|---|---|---|---|---|
| `#content-navbar` | 52 | 64 | 64 | 64 |
| logo | 150×19.33 a **x18** | 194×25 **centrato** | 194×25 centrato | 194×25 centrato |
| Assistenza (`button.navbar-object`) | 44×44, pad **6/10** | 44×44 | 137.4×44 | 137.4×44 |
| icona Assistenza | `span.icon` **24×24 senza cerchio**, svg `#028a-help-m`, fill `#1A1C1E` | idem | idem | idem |
| label «Assistenza» (`.sr-xs-only.sr-sm-only`) | **nascosta** | **nascosta** | 85.4×20, 16/32 **600**, ml 8 | idem |
| Chiudi (`a.navbar-object`) | 36×47, pad **6** | 36×47 | 93.9×47 | 93.9×47 |
| icona Chiudi | 24×24 senza cerchio, svg `#009a-close-m` | idem | idem | idem |
| label «Chiudi» — **app** | nascosta | **nascosta** | visibile | visibile |
| label «Chiudi» — **app-flusso (VOL)** | nascosta | **visibile** | visibile | visibile |
| margine fra i due `<li>` | 4+4 | idem | idem | idem |

**La centratura del logo non è una regola di centratura**: emerge da
`.navbar-wrap{max-width:calc((100% - 194px)/2)}` (`core.css:8451-8461`) sul wrap
destro `w-100` più `justify-content:end` sul `.navbar-header`. Il wrap sinistro
è commentato nel markup e il logo resta comunque al centro. In Figma si
riproduce con una riga a tre celle: spaziatore FILL · logo HUG · gruppo azioni
FILL allineato a destra.

`.justify-content-sm-end` esiste **solo** in `@media (min-width:768px) and
(max-width:991px)` (`core.css:2680-2682`): a md/lg la centratura viene dal
`max-width` dei wrap, non dalla utility.

---

## 4. La barra carrello — misure

`#content-cart` in `vol-01.shtml`, riga **sotto** la navbar. Nel kit parte
`hide`; le misure sotto sono state prese togliendo la classe nel browser (stesso
principio dello scroll simulato per gli stati sticky: lo stato esiste, il markup
e il CSS sono quelli del kit).

| | xs (375) | sm (768) | lg (1200) |
|---|---|---|---|
| `section.cart.cartbar-cart` | x12, **351**×61 | x24, **720**×41 | x30, **1140**×41 |
| fondo | `#0047BB` | idem | idem |
| raggio | **0 / 0 / 10 / 10** | idem | idem |
| padding-x | **14** | 14 | 14 |
| `.panel-heading` | padding-y **6** | idem | idem |
| `a.accordion-toggle` | padding **4 / 24 / 4 / 0**, 16/20 | idem | idem |
| testo | «Stai acquistando: » 16/20 **400** bianco + `<strong>` **700** | idem | idem |
| altezza chiusa | **61** (il titolo va a capo) | **41** | **41** |
| glifo del toggle (`::after`) | **«+»** 30px, box 19.56×12, absolute top 6 right 0, bianco | idem | idem |

Stato **aperto** (lg): barra **97** di altezza; `::after` diventa **«−»** a
40px (box 18.13×12); `.panel-body` padding-top 8 / bottom 16;
`ul.cart-prices` è **`display:flex`** con margin-top 8 e h24 — le tre voci
finiscono **in riga**, non incolonnate («Costo emissione carta € 100,00Canone
annuo € 100,00…»). È la resa vera del kit, non un errore di misura: va
riprodotta così e annotata.

### 4-bis. Ri-misurato il 01/08: i 61px **non sono una regola di breakpoint**

La riga «xs (375) → 61» qui sopra è una misura giusta a **una larghezza sola**, e
letta come «variante xs» avrebbe cementato un modello falso. Sonda
`probe_cart.js` (DOM, Inter verificato) su 375 · 414 · 767 · 768 · 992 · 1200:

| viewport | 375 | **414** | 767 | 768 | 992 | 1200 |
|---|---|---|---|---|---|---|
| altezza chiusa | **61** | **41** | 41 | 41 | 41 | 41 |
| altezza aperta | **165** | **145** | 97 | 97 | 97 | 97 |
| righe del titolo | 2 | 1 | 1 | 1 | 1 | 1 |
| righe dei prezzi | 3 | 3 | 1 | 1 | 1 | 1 |

**414 e 375 stanno nello stesso breakpoint e si comportano in modo diverso.**
Non esiste alcuna regola CSS per xs: `grep` di `@media (max-width:767)` /
`(min-width:768)` su `core.css` non tocca `cart`, `cartbar`, `panel-title`,
`accordion-toggle`, `panel-heading` o `panel-body`, e il sorgente
`_base-element.scss:1164-1207` non ha media query annidate. I 61px sono solo il
titolo che va a capo: il testo chiede **325.45px** e ne ha `viewport − 76`
(24 container + 28 padding barra + 24 padding destro del toggle), quindi va a
capo **sotto ~401px** — non «a xs».

Due conseguenze che il modello Figma deve rispettare:

- **la riga si spezza dentro lo `<strong>`**: riga 1 = «Stai acquistando:
  Postepay Digital € » (277px), riga 2 = «10,00» (44.77). Andare a capo *fra*
  etichetta e prodotto darebbe l'altezza giusta e il testo sbagliato;
- **anche i prezzi vanno a capo**: `#content-cart .cartbar-cart ul` è
  `display:flex; flex-wrap:wrap` (core.css:8621-8625) — a 375 e 414 le tre voci
  si impilano (24px l'una), da 767 stanno in riga.

E un difetto sistematico che spiegava un delta costante: `.panel` ha
`border: 1px solid transparent` (bootstrap.css:5436) che
`#content-cart .cartbar-cart .panel { border-bottom: none }` (core.css:8638)
**annulla solo sotto**. Restano 1px sopra e 1px per lato, trasparenti ma reali:
il kit è **41/97**, non 40/96, e il contenuto è 2px più stretto (toggle 321 a
375, 690 a 768). È il px che mancava in Figma a ogni breakpoint.

L'accordion è **Bootstrap 3 nativo** (nessun JS custom del kit); default
**chiuso** (`.collapsed`, `aria-expanded=false`). `.nojs-block` è solo il
fallback senza JS, rimosso a `document.ready`
(`start-script.js:261-265`).

---

## 5. I tre pixel-diff residui: risolti

Tutti e tre erano aperti in `CLAUDE.md`. Il DOM li chiude.

### 5.1 Logo — 185 (Figma) contro 194 (kit)

- `#content-navbar .navbar .navbar-brand { width: 194px }` — `core.css:8495-8500`.
- Il PNG ha **dimensioni intrinseche 194×25** (`logo-poste-italiane.png`, IHDR),
  con 2px di trasparenza per lato → **inchiostro 190×25**; l'`@2x` è 388×50 con
  inchiostro pieno.
- A **xs** (`@media max-width:767px`, `core.css:12786-12796`) la regola diventa
  `width:auto` + `max-width:9.375rem` → **150×19.33** misurati.
- Nessuna combinazione di regole produce 185 a nessun breakpoint.

In Figma le istanze del logo sono **185×25** (main `Type=transparent bg`
9390:4908) e **128.53×19** nella variante VOL xs. Il rapporto d'aspetto
dell'artwork Figma (7.40) **non è** quello del kit (7.76): allargare l'istanza a
194×25 stirerebbe il marchio.

**Fix scelto**: riprodurre il **box**, non deformare l'artwork — un frame
`navbar-brand` largo **194** (150 a xs) con l'istanza logo centrata dentro, come
fa il kit (`a.navbar-brand` 194 con `img{margin:0 auto}`). La geometria
orizzontale dell'header torna esatta; lo scarto residuo resta **dentro
l'asset**, ed è una questione di brand book, non di layout. Registrato come
tale.

### 5.2 Lente — 12 (Figma) contro 16 (kit) dal bordo destro

La lettura statica del CSS dà **12** (6 di `content-navbar-wrap` + 6 di padding
dell'`<a>`) e non sa spiegare i 4 mancanti. Il DOM sì:

```
a.navbar-object   x1128.02  w47.98   (padding 6/6)
  span.icon-round x1134.02  w32      → bordo destro 1166.02
  span.obj-label  x1170     w0
                            ^^^^ gapIconLabel = 3.98
```

I 4px sono il **nodo di testo bianco** fra `</span>` e `<span class="obj-label">`
nel markup: l'`<a class="navbar-object">` calcola `display:block` — la regola
Bootstrap `.nav > li > a{display:block}` (specificità 0,0,1,2) batte
`.navbar-object{display:flex}` (0,0,1,0) — quindi i due span sono **inline** e lo
spazio collassato del sorgente diventa un glifo largo 3.98px a Inter 16.

Il bottone Menu a **sinistra** è un `<button>`, che quel selettore Bootstrap non
prende: resta `display:flex`, niente spazio, cerchio a **12** dal bordo. **L'asimmetria
12/16 è reale ed è del kit.**

**Fix**: `paddingRight` 10 (6 + 4) sull'atomo della lente, con la ragione scritta
nella descrizione — altrimenti qualcuno la «aggiusta» a 6 fra sei mesi.

### 5.3 CTA post-scroll — 164 (Figma) contro 155.53 (kit)

Kit, misurato su `landing.shtml` con la barra extra mostrata:

```
a.btn.btn-xs.btn-primary   155.53 × 36
  padding 2 / 20         · border 1px #0047BB · radius 30
  Inter 14 / 30 / 600    · bg #0047BB · testo #fff · letter-spacing normal
  etichetta «Invia il tuo Pacco»   → testo = 155.53 − 40 − 2 = 113.53
```

Figma, istanza `button/default/on-light Size=xs Type=primary` (11423:80125):

```
164 × 36
  wrap esterno   padding 2/20 (spacing/padding/pill-inline)  + stroke 1  → 162 + 2
  wrap interno   padding 0/4  (spacing/padding/xs), gap 4              →  +8
  testo                                                                 → 122 − 8 = 114
```

**Il testo è giusto** (114 contro 113.53, differenza di sub-pixel). Gli 8px di
troppo sono un **secondo strato di padding** che il kit non ha, e che sta nel
`wrap` interno della **famiglia bottoni condivisa** — non nella barra CTA.
Correggerlo sull'istanza avrebbe nascosto il problema.

**Risolto il 31/07, e la diagnosi iniziale era sbagliata.** Sembrava un difetto
sistematico di tutta la famiglia; il censimento dice il contrario. Sommando i
**due** wrap:

| taglia | Figma outer + inner | totale | kit | |
|---|---|---|---|---|
| `default` | 16+16 &nbsp;+&nbsp; 8+8 | **48** | `.btn{padding:2px 24px}` = 48 | ✔ già giusto |
| `xs` | 20+20 &nbsp;+&nbsp; 4+4 | **48** | `.btn-xs{padding:2px 20px}` = 40 | ⛔ +8 |

Il difetto era **solo su `Size=xs`**. Su `default` i 48px sono corretti, solo
distribuiti fra i due contenitori. Un fix «rimuovi il padding interno ovunque»
avrebbe rotto la taglia default.

Il contratto del kit, verificato su **74 bottoni renderizzati** in quattro
pagine di produzione: per ogni bottone **senza icona** la larghezza è esattamente
`2×padding + 2×bordo + testo`, con **delta 0.00** su tutte le taglie; con
l'icona si aggiungono `icona 24 + gap 4` (caso decisivo: `pad 24 · bordo 1 ·
icona 24 · gap 4 · testo 170.5` = **248.5** esatti). Nessun secondo strato.

Eseguito: `paddingLeft`/`paddingRight` del `wrap` interno legati a
`Semantic:spacing/gap/none` su **24 varianti** — le 8 `Size=xs` di
`button/default/on-light`, le 8 di `on-dark`, le 4+4 di
`.atom/button-group/chip/{single,multiple}` (che hanno lo stesso contratto,
`.switch .lever` = `0.125rem 1.25rem`). Il `gap` di 4 fra icona e testo **resta**:
è quello giusto, ed è l'`itemSpacing`, non il padding.

Esito, con la variante `default` tenuta come controllo:

| | prima | dopo | kit |
|---|---|---|---|
| `button/default/*` Size=xs | 124 | **116** | 40 + 2 + 24 + 4 + testo |
| `button/default/*` Size=default *(controllo, non toccata)* | 130 | **130** | 48 + 2 + … ✔ |
| `.atom/button-group/chip/*` | 110 | **102** | idem xs |
| CTA `header-content-extra` | 164 | **156** | **155.53** → resta 0.47, cioè il testo |

La famiglia `button/text/*` è stata poi allineata anch'essa (v.
`ELIMINAZIONI.md`, nono e decimo atto): l'asse `Margin` si è rivelato la
modellazione del selettore fratello adiacente `.btn + .btn-xs.btn-default`
(`core.css:9974`), quindi era già giusto; la taglia `xs` era invece un ibrido
fra due classi del kit ed è stata portata su `.btn-link.btn-xs` — 16/24 peso
600, bordo 0 — per direttiva «comanda il kit».

### 5.4 Nota di metodo: il root font-size

La lettura statica trova `html{font-size:10px}` in
`vendor/bootstrap/css/bootstrap.css:1081-1084` e ne deduce che ogni `rem` del kit
valga 1/1.6 di quanto annotato (cerchio 20 invece di 32, bottone 8.75/18.75
invece di 14/30). **Il DOM dice `html` e `body` = 16px** su tutte le pagine
misurate, e il cerchio misura 32×32 con padding 4. La regola Bootstrap è
sovrascritta più avanti nella cascata. I valori di `CLAUDE.md` restano validi.

È la stessa lezione già in `SKILL.md` §0b, e vale la pena averla vista di nuovo:
**una lettura del CSS non può contraddire una misura del DOM.**

---

## 6. Eseguito in Figma (31/07), con le verifiche

Ogni scrittura è stata fatta dal loop principale, una alla volta, con la
verifica in una **call separata** e la chiusura su **screenshot a scala 1 della
board vera** contro il kit renderizzato alla stessa larghezza.

| Intervento | Numeri |
|---|---|
| **Doppione `menu-icon-bg` eliminato** | `component/header/slim/menu-icon-bg` (2993:2045) cancellata dopo aver riverificato **0 alias entranti** e valori per modo identici al gemello. 928 → **927** variabili; resta la sola `component/header/menu-icon/bg` (64 binding). |
| **Descrizioni corrette** | Entrambe dicevano «cerchio BIANCO da sm in su», in contraddizione col proprio valore (`yellow/95` = #FFF47E) e col DOM. Riscritte coi fatti misurati. |
| **`component/header/logo/width`** creata in `Responsive` | 150 · 194 · 194 · 194, scope `WIDTH_HEIGHT`, `$description` con le due regole del kit e la ragione del box. |
| **5 box `navbar-brand`** | Inseriti in pubblica `default` e `scrolled`, VOL `default`, VOL `xs`, `privata`; larghezza legata al token; logo centrato dentro, **non deformato**. Verifica: box 194, render 194, centro a **582** su un container di 1164 (= metà esatta). |
| **`Component:header/search/padding-right` = 10** | Legata alle due voci lente (`3018:13013`, `11415:49`): 6 → **10**. `$description` con la catena della cascata Bootstrap che produce i 3.98px. |
| **Geometria dopo i due fix** | cerchio Menu a **12** dal bordo container, cerchio lente a **16**: entrambi uguali al kit. |
| **Chiusura a scala 1** | Board `header/pubblica state=default` (1200×108) contro `home.shtml` a viewport 1200: **cerchi identici al pixel** — (30–61) e (1134–1165) in entrambe le immagini. Logo: inchiostro 507–690 in Figma contro 505–694 nel kit → il box è giusto, i 6px residui sono **dentro l'artwork**. |
| **Bug trovato e corretto** | `component/header/slim/show-label-help` valeva **`md: false`**: la label «Assistenza» spariva a md, dove il kit la mostra (`sr-xs-only sr-sm-only`). Ora false·false·**true**·true. `show-label-close` era già corretta. |
| **`header/landing` creato** | COMPONENT `11455:298`, 1200×64, modo **lg esplicito** (fuori da un set il modo va rimesso a mano, o rende al default della collection, che qui è `xs`), descrizione col riscontro kit. Riusa gli atomi esistenti. Chiusura a scala 1 contro `landing.shtml` a 1200: **cerchi identici** (30–61, 1134–1165), label «Menu» a x30–110 contro 30–112, stessa y. |
| **Tavola** | `header/landing` in fila con `header/privata`; sezione Headers riportata a 3239×728 con tutti i figli dentro i bordi (margine ≥ 40). |

### La barra carrello, costruita

`header/cart-bar` — COMPONENT_SET `11465:333`, asse `state = closed | open`,
property `label` e `product` (TEXT), modo **lg** esplicito sul set.

Fondamenta prima del componente, come vuole `figma-generate-library`:

| Token / stile | Valore | Perché letterale |
|---|---|---|
| `Component:cart/radius-bottom` | 10 | la scala semantica ha 8 e 16, nessun gradino a 10 |
| `Component:cart/panel-padding-x` | 14 | nessun gradino di spacing vale 14 |
| `Component:cart/heading-padding-y` | 6 | idem |
| `Component:cart/title/line-height` | 20 | l'ancora sovrascrive il 30 del `.panel-title` |
| `component/cart/title` | Inter 16/20/400 | 5 binding: family, size, line-height, letter-spacing, weight |
| `component/cart/title-strong` | Inter 16/20/**700** | il `<strong>` è bold, non semibold |

Tutto il resto lega token esistenti: fondo → `color/interaction/default/background/enabled`,
testo → `color/text/inverted`, padding container → `tech/grid/margin`,
larghezza container → `tech/container/{min,max}-width`, toggle → `spacing/padding/{xs,lg}`,
corpo → `spacing/padding/md`, gap → `spacing/gap/xs`, prezzi → stile `body/medium/regular`.

Verifica contro il kit, valore per valore:

| | kit | Figma |
|---|---|---|
| pannello `.cartbar-cart` | 1140, a 30 dal bordo | **1140, a 30** |
| raggio | 0/0/10/10 | **0/0/10/10** |
| padding pannello | 0/14/0/14 | **0/14/0/14** |
| padding toggle | 4/24/4/0 | **4/24/4/0** |
| glifo | `+` 30px / `−` 40px, box 19.56×12, top 6 right 0 | **`+` 30 / `−` 40, 20×12, ABSOLUTE top 6 right 0** |
| altezza chiusa · aperta | 41 · 97 | **40 · 96** |
| riga prezzi, estensione | 47–651 | **45–651** |

L'1px di differenza sulle altezze è arrotondamento del kit (`.cartbar-cart` misura
41 con un `.panel-heading` di 40); il componente hugga il contenuto invece di
dichiarare un'altezza che il contenuto non riempie.

Due cose riprodotte **di proposito**, non corrette:

- `ul.cart-prices` è `display:flex` senza direzione, quindi le tre voci vanno in
  riga e i testi si toccano. È la resa vera del kit ed è registrata come
  probabile refuso da segnalare (§7).
- il glifo `+`/`−` è un `::after` **absolute**, non un elemento in flusso: in
  Figma è `layoutPositioning = "ABSOLUTE"` con vincoli `MAX/MIN`, così resta
  ancorato a destra a qualunque larghezza.

Trappola incontrata due volte: **Figma tronca lo spazio finale di un TEXT che
hugga.** Nel kit lo spazio fra «Stai acquistando:» e il `<strong>` (e fra voce e
prezzo) è dentro la stringa; qui lo porta un `itemSpacing` di 4 legato a
`spacing/gap/xs` — 4px è la larghezza dello spazio a Inter 16.

### Non fatto, e perché

- **L'ambito app non ha un componente proprio, di proposito.** L'unica
  differenza visiva da `header/VOL-dispositive-preventivi` è il breakpoint in cui
  compare «Chiudi» (md invece di sm). Alle larghezze a cui le board rendono
  (lg) i due sono **identici al pixel**: un secondo set sarebbe un asse inerte —
  lo stesso difetto già corretto su `button-group/default` e la stessa
  duplicazione appena sciolta con `button/href`. La divergenza è scritta nella
  `$description` di `component/header/slim/show-label-close`. Se il team la vuole
  selezionabile, la forma giusta è un asse `ambito` sul set (costo S, in backlog).
- **`header/VOL state=default` rende 1192 contro un box di 1200.** Anomalia
  **preesistente**: il `row` ha `absoluteBoundingBox` 1200 e
  `absoluteRenderBounds` 1192, con `relativeTransform` identità. Non deriva dagli
  interventi di oggi — il container è `minWidth = maxWidth = 1164`, quindi la
  sostituzione del figlio logo non può toccarne la larghezza, e l'intervento
  identico su `header/pubblica` rende 1200 pieni. La riconciliazione documentata
  (FIXED → resize → FILL) **non converge**; per la regola della skill il rimedio
  è riclonare, sproporzionato per 8px. In backlog con le prove.

## 7. Trovate da segnalare al kit

- `includes-da/header/navbar-content-iniziative.html` — duplicato byte-identico
  di `navbar-content-landing.html`, **non incluso da nessuna pagina**. Da
  rimuovere (stessa categoria di `pills-light-accordion-more copia.html`).
- `#content-cart` è nel markup di `vol-01.shtml` ma con `class="content hide"` e
  **nessun JS del kit la toglie**: la barra carrello non è raggiungibile nel kit
  navigando. È l'unica incarnazione di `.cartbar-cart`/`.cart-prices`.
- `ul.cart-prices` è `display:flex` senza `flex-direction:column`: le voci
  prezzo si dispongono in riga e i testi si toccano. Probabile refuso del kit.
- Anomalia di cascata su `.navbar-object`: `display:flex` dichiarato ma
  `display:block` effettivo sugli `<a>` (Bootstrap `.nav > li > a` vince). È ciò
  che produce l'asimmetria 12/16 di §5.2.

---

## 8. Il set `header` rifatto dall'utente — verifica e correzioni (31/07, sera)

L'utente ha rifatto l'header come **set unico** `header` (`2889:15493`) con
`area` (public/my/vol) × `logged-user` × `sticky-cta`, più il booleano
`show-top-bar`. È un modello migliore di quello a famiglie separate: `landing`
non è più un componente ma `area=public` con `show-top-bar=false`, e non ci sono
più quattro alberi da tenere allineati a mano.

### Le anteprime, prima di tutto

Il set non aveva **nessun modo esplicito**, quindi rendeva al default della
collection — che qui è `xs`. Tutte le regole sm/md/lg esistevano ma **non erano
verificabili a schermo**.

Costruita una corsia di anteprime dentro la sezione Headers: **4 colonne**
(`xs 375 · sm 768 · md 992 · lg 1200`), ognuna con
`setExplicitVariableModeForCollection` e le 5 varianti istanziate dentro —
20 istanze. La sezione è cresciuta a 3595×1617.

**Hanno pagato subito, e hanno corretto due diagnosi sbagliate.** Guardando la
sola board a 767 avevo concluso che il contenuto fosse rientrato di 18px
*ovunque*. Falso: a **375** il container è 375 e il cerchio Menu sta a **12**,
identico al kit. Lo scarto esiste solo nella fascia **743–767**. E a sm/md/lg la
catena era già giusta:

| | container | logo | logo da sx | kit |
|---|---|---|---|---|
| sm 768 | 744 | 194 | 287 | ✔ tutti |
| md 992 | 964 | 194 | 399 | ✔ tutti |
| lg 1200 | 1164 | 194 | 503 | ✔ tutti |

### Correzioni fatte

| # | Cosa | Prima | Dopo | Prova dal kit |
|---|---|---|---|---|
| 1 | `component/header/main/show-search` | xs `false` | xs **`true`** | la lente c'è a 375 **e** a 767, su home e landing: cerchio `#FFF47E` 32×32 |
| 2 | `component/header/top/show-actions` | xs `false` | xs **`true`** | la fedbar mostra Assistenza e Area personale a 375 e 767 (icone senza label: quelle le governano già `show-label-*`, false a xs) |
| 3 | `tech/container/max-width` | xs `743` | xs **`767`** | sotto 768 Bootstrap non dà width al `.container`: è fluido e vale la viewport |
| 4 | **nuovo** `component/header/main/show-left-group` | — | `false` xs · `true` sm+ | in `navbar-content-default-logged.html` il wrap di sinistra porta **`hidden-xs`**, e in `navbar-content-app.html` è commentato: a xs il brand diventa il primo elemento e va a sinistra |
| 5 | titolo della barra CTA | HUG | **FILL + troncamento** | `.header-extra-wrap-left span` porta `.ellipsis` dentro un `col-xs-6`: tronca, non spinge il bottone |

Il 4 risolve un difetto **visibile**: a 375 la variante `area=my` centrava il
logo e «Posteitaliane» finiva sotto l'icona di aiuto. Ora il gruppo di sinistra
sparisce a xs e il brand va a sinistra, come il kit.

Verifica finale sulle 4 colonne: container 375/744/964/1164, logo a
113/287/399/503, lente e azioni fedbar presenti a ogni breakpoint — tutti i
valori uguali al kit misurato.

### Seconda tranche: il driver STRING, i ghost, la descrizione

**L'etichetta della CTA cambia per breakpoint.** Nel kit sono **due bottoni**:
«Invia il tuo Pacco» con `hidden-xs` e «Invia ora» con `visible-xs btn-xs-expand`
(`header-content-extra.html`) — a xs il primo è `display:none`. In Figma li
unifica un **driver per modo**: una variabile STRING
`Responsive:component/header/cta/label` (xs «Invia ora», sm+ «Invia il tuo
Pacco», scope vuoti) legata alla component property con
`setProperties({ "Label Text#120:0": figma.variables.createVariableAlias(v) })`.

È la stessa forma che il file usava già per pilotare un **asse variante**:
`component/button/group/responsive-size` (`xs·xs·default·default`) guida la
property `Size` di `button-group/default`. Vale per le property VARIANT e,
come qui, anche per le TEXT — la property resta nel pannello, ma il valore lo
detta il breakpoint.

Verifica sulle 4 colonne: «Invia ora» a xs (bottone 100), «Invia il tuo Pacco»
da sm (**156**, contro i 155.53 del kit), e il bottone resta dentro la barra a
ogni larghezza.

**Sei main ri-ancorati.** `header/landing`, `header/privata`,
`header/VOL-dispositive-preventivi` (+ xs), `.atom/main-menu-item`,
`.atom/top-menu-action` erano tutti `parent: null` — vivi solo perché delle
istanze li referenziano, e in quello stato append e slot non sono affidabili
(SKILL §6b). Riportati sulla tela in coda alla sezione Headers, ognuno con una
`description` che dice da cosa è superato e che va ritirato **dopo** la
migrazione delle istanze. Non cancellati: `.atom/main-menu-item` da solo ha 64
binding censiti su quattro pagine.

**Descrizione del set riscritta**: quella vecchia descriveva ancora il modello a
famiglie separate e dichiarava «ambiti ancora da modellare: carrello, landing,
iniziative, app/registrazione». Ora dichiara gli assi, il fatto che
`show-top-bar=false` copre landing, che iniziative non esiste come cosa
distinta, che il set **non ha modo esplicito** e vanno usate le colonne di
anteprima, e le tre divergenze note dal kit.

### Resta aperto sul set

- **Logo a 12 invece di 18 negli ambiti my e vol a xs** (6px). Nel kit la catena
  è container-padding 12 → wrap `margin 0 -6px` → 6 → `.navbar-brand{margin:0 12px}`
  → 18. Figma non ha né il wrap negativo né il margine del brand, e i due
  quasi si annullano: restano 6px. Servirebbe uno spaziatore per-variante — non
  vale un meccanismo, ma va saputo.
- **Barra CTA a xs — resta la larghezza.** L'etichetta è risolta col driver
  STRING (sopra); l'**espansione** no: il kit a xs dà al bottone
  `btn-xs-expand` (359.5 a 767) e `layoutSizingHorizontal` non è legabile a una
  variabile. Servirebbe una variante o un'istanza diversa per xs.
- **Landing e public divergono a xs sull'icona Menu**: `navbar-content-default.html`
  porta la classe extra `navbar-object-mainmenu`, che a xs (`core.css:12721`) fa
  `width:auto; padding:.25rem 0` → icona **24**. Landing non ce l'ha → **32**.
  Oggi `show-top-bar=false` dà 24 in entrambi i casi.
- **`.building-blocks/header/notifications-alert` non esiste più** (cancellato
  nel rifacimento). Gli altri sei ghost sono stati ri-ancorati, v. sopra.
- Minori: `component/header/main/logo-height` xs = 20 contro 19.33 misurati;
  `tech/container/min-width` xs = 336 dove il kit non ha minimo sotto 768;
  monogramma del bollino «A», nel kit «P».

## 9. La barra carrello riflette come il kit (01/08) — chiusa

La voce «variante **xs** della barra carrello» era **mal posta**: non serve una
variante, perché non c'è nessuna regola per xs (§4-bis). Serviva far **rifluire**
il testo come fa il flusso inline del kit. Fatto, e verificato a delta zero.

| Cosa | Prima | Dopo |
|---|---|---|
| `title-wrap` | `HUG`, non poteva stringersi | `FILL`, allineato in alto (`counterAxisAlignItems: MIN`) |
| `label` | HUG | HUG (invariato: è l'inizio del run, non si stringe mai) |
| `product` | `HUG` + `WIDTH_AND_HEIGHT` | **`FILL` + `HEIGHT`**: prende lo spazio restante e va a capo dentro di sé |
| `cart-prices` | riga fissa | **`layoutWrap: WRAP`**, `counterAxisSpacing 0` — è il `flex-wrap:wrap` del kit |
| `panel` | **non esisteva** | nodo nuovo col bordo 1px trasparente (`strokesIncludedInLayout: true`, top/left/right, bottom 0) |
| modo del set | pinnato a `Responsive=lg` | **nessun pin**: le istanze seguono il contesto, come l'header |

**Il pin era il difetto più grave dei sei**, e non era nella lista: con
`Responsive=lg` esplicito sul set e sulle due varianti, **ogni** istanza
risolveva `tech/viewport/min|max-width` a 1200/9999 in qualunque contenitore —
quindi la barra rendeva lg dappertutto e le anteprime non potevano funzionare.
L'header, che non ha pin, si comportava correttamente: è il confronto fra i due
che l'ha rivelato.

Le due varianti sono ora istanziate nelle **4 colonne di anteprima** della
sezione Headers, ognuna col proprio modo esplicito.

**Verifica** (istanze di anteprima contro `probe_cart.js`, delta su sei campi:
altezza chiusa, altezza aperta, larghezza barra, larghezza toggle, righe del
titolo, righe dei prezzi):

| | xs 375 | sm 768 | md 992 | lg 1200 |
|---|---|---|---|---|
| chiusa | 61 = 61 | 41 = 41 | 41 = 41 | 41 = 41 |
| aperta | 165 = 165 | 97 = 97 | 97 = 97 | 97 = 97 |
| barra | 351 = 351 | 720 = 720 | 940 = 940 | 1140 = 1140 |
| toggle | 321 = 321 | 690 = 690 | 910 = 910 | 1110 = 1110 |

**Delta zero su tutti e 24 i confronti.** Le dimensioni del PNG di
`get_screenshot` (375×165, 1200×97) confermano la geometria per via indipendente.

### La differenza che resta, ed è di modello

A xs il kit riporta «10,00» **a filo sinistro**; Figma lo **rientra** sotto
«Postepay». Il kit è un unico run inline (`Stai acquistando: <strong>…</strong>`)
e va a capo al margine; Figma sono due box affiancati, e la seconda riga del
secondo box comincia dove comincia il box.

Si vede **solo sotto ~401px** — cioè sulla board xs 375, non a 414.

L'alternativa esatta è **un solo nodo TEXT** con il grassetto come *range*, ma
costa le due property `label` e `product`: una property TEXT sola, e il range in
grassetto che si sposta appena qualcuno cambia la stringa del prodotto. Fra un
rientro di seconda riga a una larghezza e una property che mente a ogni modifica,
tengo le property. **Scelta, non svista** — in backlog se il team la ribalta.

Scartato anche `layoutWrap` su `title-wrap`: allineerebbe bene la seconda riga
ma spezzerebbe *fra* etichetta e prodotto, dando «Stai acquistando:» / «Postepay
Digital € 10,00» invece di «… Postepay Digital € » / «10,00» — la forma del
blocco di testo sarebbe molto più lontana dal kit di quanto non sia il rientro.
