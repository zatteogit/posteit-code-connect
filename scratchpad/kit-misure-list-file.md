# `ul.list-file` e gli stati incrociati di `.form-check` — misure dal DOM (05/08)

Verità = **DOM renderizzato**, non lettura del CSS. Le ancore `file:riga` sono state ricavate
**dopo** la misura, per la descrizione Figma; il CSS che il browser esegue è **minificato**
(`core.min.css` / `bootstrap.min.css`), le righe citate sono quelle delle sorgenti non
minificate corrispondenti.

**Metodo.** `python3 tools/ssi_inline.py …` su 5 pagine → `python3 -m http.server 8077` dentro
`kit_posteit_current/` → Playwright (`playwright-core`, Chromium
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) → `getComputedStyle` +
`getBoundingClientRect` + `Range` per carattere sui nodi di testo + screenshot d'elemento a
`deviceScaleFactor: 4` con istogramma pixel + hover reale (`page.hover()`, mai
`forcePseudoState`).

**Larghezze**: 375, 414, **767, 768**, 900, 992, 1200, 1400 — due per breakpoint, più la
**coppia a cavallo della soglia** (767/768), che è ciò che dimostra dove sta lo scalino.

**Pagine**: `/pages/ui-elements-form.shtml` (demo; direttiva 04/08: qui la demo è la verità) e
le **quattro pagine di produzione** richieste — `bacheca.shtml`, `bacheca-messaggio.shtml`,
`documentale.shtml`, `form-privacy.shtml`.

**Font verificati**: `document.fonts` riporta **Inter 300/400/600/700 `loaded`**,
`body = Inter, sans-serif`, `html = 16px`, e «Tessera sanitaria - fronte.pdf» misura
**219.64px in Inter contro 202.77px in sans-serif** → i font sono serviti davvero.

**Scarti dell'estrattore**: nessuno. Ogni catena `li → .box-rack → .box-wrap → .box-body → a`
è stata risolta per intero su 7 + 15 liste × 8 larghezze; le liste senza `.box-rack` sono state
riconosciute come tali e misurate sul ramo alternativo (`bare`), non registrate come scarto.

---

# (A) La riga del file **caricato** — `ul.list-file`

## A0. Quante rese ha `.list-file`: **quattro**, e solo due stanno in produzione

| # | resa | struttura | dove nel markup | in **produzione**? |
|---|---|---|---|---|
| 1 | **caricato** (azione «elimina») | `li > .box-rack.flex.flex-column.flex-sm-row.box-cyan.my-3 > 2 × .box-wrap` | `includes-da/object/pills-light-genericform.html:719-760` | **no** — un solo include, reso da `pages/ui-elements-form.shtml:108` |
| 2 | **download** (azione bottone) | idem, ma `.box-rack` **senza `my-3`** e wrap azione con `align-items-center mt-2 mt-sm-0` | `includes-da/object/pills-light-genericform-list.html:83-121` | **no** — reso da `pages/ui-elements-form.shtml:149` |
| 3 | **griglia di box** (nessuna azione) | `li.col-sm-6 > .box-rack.box-cyan > .box-body > a` — **niente `.box-wrap`, niente flex** | `pills-light-genericform-list.html:130-166` e **`documentale.shtml:233-270`** | **sì**, `documentale.shtml` |
| 4 | **link nudo** | `li > a` diretto, nessun `.box-rack` | `bacheca.shtml:285`, `bacheca-messaggio.shtml:195`, `form-privacy.shtml:107/152/200`, `right-side-offcanvas-bacheca.html:130/215` | **sì**, tutte e quattro le pagine chieste |

> **La terza resa è un *contesto*, non una variante — e la quarta non è nemmeno la stessa
> famiglia.** La griglia di `documentale` è la stessa `.box-rack.box-cyan` della riga caricata,
> ma senza `.box-wrap` e senza azione: quello che cambia è **il markup del contesto**
> (`li.col-sm-6`, `.equalize-wrap`, `fs-small`), non una regola CSS di `.list-file`. Il link
> nudo non ha nemmeno il box: è `li > a` con l'icona come `background-image`.

**Forza dell'ancora, dichiarata.** La riga **caricato** — quella che serve per Figma — sta nel
kit **in un solo posto**, in un include reso da **una sola pagina demo**. Come per l'upload
(`kit-misure-upload.md` §1): non è un motivo per non modellarla, è un motivo per non
inventarci sopra stati che nessuna pagina chiede.

---

## A1. La riga «caricato» — struttura DOM e chi porta cosa

```
li.list-file-excel                        list-item  margin-bottom 17.6 (1.1rem)          core.css:11067-11070
│                                         :last-child → 0                                 core.css:11072-11074
└─ div.box-rack .flex .flex-column                                                        core.css:11148-11156
   │        .flex-sm-row .box-cyan .my-3   display FLEX
   │                                       fd column < 768  →  row ≥ 768                  core.css:2650 (@768)
   │                                       padding 16 su 4 lati                           core.css:11151
   │                                       border-radius 8 (0.5rem)                       core.css:11152-11155
   │                                       background #F2F8FF                             core.css:11242-11244
   │                                       margin 16/0 (`.my-3` !important)               core.css:1861-1864
   │                                       ← batte `.list-file .box-rack{margin:0}`       core.css:11270-11272
   ├─ div.box-wrap .flex .justify-content-sm-start .flex-sm-grow-1     ← IL TITOLO
   │  │                                    flex-grow 0 < 768  →  1 ≥ 768                  core.css:2665 (@768)
   │  └─ div.box-body                      block, nessuna geometria propria
   │     └─ a                              block  padding 3/0/3/**35**                    core.css:11076-11085
   │                                       color #0047BB  •  16/24/400
   │                                       background-image `076a-description-m-primary33.svg`
   │                                       size 24  •  position `left 2px`  •  no-repeat  core.css:11131-11133
   └─ div.box-wrap .flex .justify-content-end                          ← L'AZIONE
      └─ a                                 block  padding 3/0/3/**0**  ← niente 35!
         │                                 background-image **none**                      core.css:11274-11277
         ├─ span.icon.hidden-xs            inline-block 24×24                             core.css:7799-7804
         │  └─ svg 24×24 fill **#0047BB** (currentColor)  →  `use` glyph **16.53 × 18.05**
         │     `#036a-delete-m`
         └─ span[.visible-xs].fs-small.fw-semibold   «elimina»  14/20/**600** #0047BB     core.css:407-411, 392-394
```

**La regola che rende l'azione diversa dal titolo è una sola, ed è un `:has()`**:

```
.list-file .box-rack .box-wrap:has(.icon) a { background-image: none; padding: 3px 0; }
                                                                       core.css:11274-11277
```

> **Il discriminante fra i due link della riga è la *presenza dell'icona nel DOM*, non la
> posizione.** `:has(.icon)` non guarda il `display`: a xs lo `span.icon` è
> `display:none` per `.hidden-xs`, e la regola **si applica lo stesso** — misurato, il link
> «elimina» a 375 ha `padding 3px 0` e `background-image: none`. Chi in Figma modella lo stato
> xs come «variante senza il nodo icona» riproduce la resa ma perde il **meccanismo**: nel kit
> l'icona c'è sempre, è solo nascosta.

### Geometria misurata (le due sponde della soglia)

| nodo | @375 / @414 / @767 | @768 / @900 / @992 / @1200 / @1400 |
|---|---|---|
| `li` (= `.box-rack`) | **88** | **63.64** |
| `.box-rack` direzione | `column` | `row` |
| wrap titolo | `W×30`, grow 0 | `(W−24)×31.64`, grow 1 |
| `.box-body a` | `254.64 × 30` | `254.64 × 30` |
| wrap azione | `W×26`, pieno, allineato a destra | **`24 × 31.64`**, incollato al padding destro |
| `a` azione | `50.5 × 26` (la **parola**) | `24 × 31.64` (l'**icona**) |
| `span.icon.hidden-xs` | `0×0`, `display:none` | `24 × 24` |
| `span.visible-xs` «elimina» | `50.5 × 20`, **`display:block`** | `0×0`, `display:none` |

**Aritmetica che chiude** (nessun numero è stimato):
`63.64 = 16 + 31.64 + 16` a sm+; `88 = 16 + 30 + 26 + 16` a xs — **fra i due wrap non c'è
nessun gap**: `.box-wrap` non ha `margin-top` (è il download che ce l'ha, §A3).
Il 31.64 è l'altezza della line-box del link azione (padding 3+3 + inline-block da 24 sulla
baseline), non 24 e non 30.
Altezza della `ul` @1200 = `63.64 + 17.6 + 63.64 = 144.88` ✔ — @375 = `88 + 17.6 + 92 = 197.6` ✔.

### Colori e tipografia (istogramma pixel a 4x, riga intera)

| | valore | prova |
|---|---|---|
| fondo riga | **#F2F8FF** | `caricato_li0_1200.png` (4360×256): `#f2f8ff` × 1 097 035 px |
| inchiostro | **#0047BB** | stesso scatto: `#0047bb` × 13 138 px, `#ffffff` × 820 (l'interno del glifo cestino) |
| titolo | 16 / 24 / 400 `#0047BB`, rientro **35** | `Range` sulla riga: testo a x = link.x + 35 |
| «elimina» | 14 / 20 / **600** `#0047BB`, largo **50.5** | `Range`, identico alle 8 larghezze |
| raggio | **8** | computed `border-radius` su `.box-rack` |

### Stati resi davvero (hover con mouse vero, controlli negativi e positivo)

| bersaglio | cosa cambia |
|---|---|
| link **titolo** | solo `text-decoration: underline` — colore invariato `#0047BB` — `core.css:11087-11091` |
| link **elimina** | **stesso**: solo `underline`. È `.list-file li a`, non ha regole proprie |
| `.box-rack` (la riga) | **niente**: `background-color` invariato, `cursor: auto`. **Non esiste un hover di riga** |
| controllo positivo | il `.btn-primary` della lista download passa `#0047BB → #4270E4` nella **stessa** passata |

Ogni hover è stato riletto anche sugli **altri** bersagli: zero variazioni incrociate. Gli
«zero» sopra sono misure, non silenzi.

---

## A2. La trappola dentro la riga caricato: **i due `li` non sono uguali**

`pills-light-genericform.html:735` e `:755` — stesso blocco, **una classe di differenza**:

| | `li[0]` (riga 735) | `li[1]` (riga 755) |
|---|---|---|
| markup dello span | `<span class="visible-xs fs-small fw-semibold">` | `<span class="fs-small fw-semibold">` — **manca `visible-xs`** |
| resa @375 | parola sola, `display:block` 50.5×20 → riga alta **88** | parola sola, `display:**inline**` 50.5×17 → riga alta **92** |
| resa @768+ | **solo icona**, azione larga **24** | **icona + parola**, azione larga **79** (24 + 4.5 di spazio inline + 50.5) |
| conferma pixel @768 | `#0047bb` × 13 139 | `#0047bb` × **15 346** |

> **Il difetto non si vede leggendo il CSS, perché non è nel CSS: è una classe mancante nel
> markup del secondo esempio.** E produce due rese diverse *dentro la stessa lista*, a
> **entrambi** i breakpoint — 4px di altezza a xs, 55px di larghezza a sm+. È un'incoerenza
> interna, cioè il segnale più forte: non richiede nessun riferimento esterno per essere
> qualificata come errore.
> **Per Figma la riga canonica è `li[0]`** — quella con `visible-xs`, cioè quella che
> *alterna* icona e parola. Il `li[1]` non è una variante: è un refuso della demo.

---

## A3. Caricato ⇄ download: cosa cambia **esattamente**, e cosa è identico

Confronto nodo per nodo, `pills-light-genericform.html:719-760` contro
`pills-light-genericform-list.html:83-121`.

### Identico (misurato, non dedotto)

| | valore comune |
|---|---|
| `ul.list-file` | `padding 0`, `margin-bottom 16` — `core.css:11062-11065` |
| passo fra due `li` | **17.6** (1.1rem), ultimo a 0 — `core.css:11067-11074` |
| `.box-rack` | `display:flex`, `padding 16`, `border-radius 8` — `core.css:11148-11156` |
| `.box-cyan` | **#F2F8FF** — `core.css:11242-11244` |
| direzione | `column` < 768 → `row` ≥ 768 (`.flex-column` + `.flex-sm-row`) |
| wrap titolo | classi identiche; `.box-body > a` identico: 16/24/400 `#0047BB`, padding 3/0/3/35, icona `076a-description-m-primary33.svg` 24px a `left 2px` |
| `li.list-file-excel` | stessa classe, stessa icona |
| soglia | **767 → 768** in entrambe, senza eccezioni |

### Diverso

| | **caricato** | **download** | conseguenza misurata |
|---|---|---|---|
| classi del `.box-rack` | `… box-cyan **my-3**` | `… box-cyan` | margine 16/0 contro 0/0 — ma **non cambia il passo fra le righe** (v. sotto) |
| classi del wrap azione | `.box-wrap .flex .justify-content-end` | `… **.align-items-center .mt-2 .mt-sm-0**` | download: **8px** fra titolo e azione a xs, 0 a sm+ (`core.css:1894-1896`, `2886`); caricato: **0 a tutte le larghezze** |
| contenuto dell'azione | **`<a>`** con `span.icon` (`036a-delete-m`) + `span` testo | **`<button class="btn btn-xs btn-primary m-0">Scarica»** (e nel 2° `li`: `.tag.tag-success` + `.btn-xs.btn-default` «Scarica di nuovo») | vedi altezze |
| altezza dell'azione | **31.64** (link, line-box) a sm+, **26** a xs | **36** (bottone) a tutte le larghezze | — |
| **altezza della riga** | **63.64** ≥768 / **88** <768 | **68** ≥768 / **106** <768 | Δ **4.36** a sm+, Δ **18** a xs |
| stato «esito» | **non esiste** | **esiste**: `.tag.tag-success` 133.69×24, fondo **#EFF9EC**, raggio **16**, padding 3/10, 12/18/600 `#1A1C1E`, `img` 18×13 dentro `span.icon` 24 (`core.css:10421`, `10459`) | è la lista download ad avere il feedback, non la caricata |
| bottone secondario | — | `.btn-xs.btn-default` 113.59×36, raggio **10**, padding **2/0**, fondo e bordo trasparenti | è la firma di `button/text/*` dell'atto 16, non di `link/default` |
| `.box-cyan` | **presente in entrambe** — non discrimina | | |

> **`my-3` è misurabilmente inerte sul passo della lista.** Il margine 16 del `.box-rack` e il
> `margin-bottom: 1.1rem` del `li` **collassano**: il vuoto fra due box ciano è **17.6 in
> entrambe le liste**, e l'altezza della `ul` è esattamente `Σ(li) + 17.6` in entrambe
> (144.88 e 157.59 @1200). I 16 escono *fuori* dalla `ul` — sopra la prima riga e sotto
> l'ultima. In Figma **non va modellato come spazio della lista**: se lo si mette come
> `itemSpacing`, il passo diventa 33.6 invece di 17.6.

> **La differenza che conta per la famiglia Figma è una sola: l'azione.** Tolto quello, le due
> righe sono lo stesso componente. `state = downloaded | ready` e il nuovo stato «caricato»
> **non sono tre stati dello stesso slot**: `downloaded`/`ready` variano il *contenuto* di un
> box-wrap che ospita un **bottone** (36 alto, allineato al centro, con 8px di stacco a xs),
> «caricato» ne ospita un **link icona/parola** (31.64 alto, senza allineamento, senza stacco).
> Sono due **forme** dell'azione, e portano con sé due geometrie di riga diverse.

---

## A4. La terza resa (`documentale.shtml`) — è un **contesto**, non una variante

`documentale.shtml:233-270` — `ul.list-file.list-black.list-tailback.fs-small.m-0` con
`li.list-file-pdf.col-sm-6 > .box-rack.box-cyan > .box-body > a`.

| cosa | valore misurato | da dove viene |
|---|---|---|
| `.box-rack` | `display: **block**` (nessuna utility flex nel markup), padding 16, raggio 8, `#F2F8FF` | `core.css:11148-11156`, `11242` |
| struttura | **niente `.box-wrap`**, un solo `.box-body` figlio | markup |
| `list-black` | link `#1A1C1E` (hover `#0047BB`) e icona **`076a-description-m.svg`** invece della `-primary33` | `core.css:11093-11101`, `11107-11109` |
| `fs-small` | `a` a **14 / 20** invece di 16 / 24 | `core.css:407-411` — **è del contesto**: il gemello demo (`pills-light-genericform-list.html:130`) **non** ce l'ha e rende 16/24 |
| `list-tailback` | `::before`/`::after` `display:table` + `clear:both` — **è solo un clearfix** | `core.css:11037-11045` |
| `col-sm-6` | < 768 blocco a piena larghezza; ≥ 768 `float:left`, 50% | `bootstrap.css` @768 |
| altezza della riga | **non è del componente**: 98 @375, 58/78 @767, 98 @768-900, 78 @1200 | riflusso del testo **+ equalize JS** |

> **L'altezza di questa resa la decide il jQuery, non il CSS.** `start-script.js:29` chiama
> `equalizeCycle('.equalize-wrap', '.box-rack .box-body')`, che costruisce il selettore
> `.equalize-wrap-**N** .box-rack .box-body` e ne pareggia le altezze
> (`utilita.js`, `equalize()` → `doEqualize()`). Prova diretta: l'attributo `style` inline sui
> quattro `.box-body` misurato alle sei larghezze —
>
> | 375 | 414 | 767 | 768 | 900 | 1200 |
> |---|---|---|---|---|---|
> | `min-height: auto` | `auto` | `auto` | **`102px`** | **`102px`** | **`54px`** |
>
> A xs `doEqualize` rimette `auto` (`if (mq_Detect == 'xs' && !parents('.equalize-forced'))`).
> Il numero cambia con la larghezza perché è **il più alto dei fratelli dopo il riflusso**:
> non è un token, non è una regola di modo, non è una proprietà del componente.

**Verdetto**: è la **stessa** `.box-rack.box-cyan`, senza wrap e senza azione, dentro una
griglia a due colonne. In Figma non è una variante nuova della riga: è la riga **senza slot
azione**, messa in un contenitore che la mette in colonna e le pareggia l'altezza da fuori.

---

## A5. Cosa varia col breakpoint — e cosa no, con la prova

**Censimento dal browser** (non `grep`): camminate tutte le `document.styleSheets`, raccolte
**4175** regole, e tenute solo quelle **dentro una `@media`** che matchano almeno un nodo dei
tre sottoalberi. Elenco completo:

| resa | regole in `@media` | quali |
|---|---|---|
| **caricato** | **9** | 4 di `@print`; `.visible-xs{display:block!important}` e `.hidden-xs{display:none!important}` a `max-width:767`; `.flex-sm-row`, `.flex-sm-grow-1`, `.justify-content-sm-start` a `min-width:768` |
| **download** | **10** | le stesse, **meno** le due `*-xs` (non ha `visible-xs`/`hidden-xs`), **più** `.mt-sm-0` |
| **griglia** | **6** | 4 di `@print` + `.col-sm-6` |

> **Zero regole `@media` nominano `.list-file`, `.box-rack`, `.box-cyan`, `.box-body` o
> `.box-wrap`.** Tutto il comportamento responsive della famiglia arriva da **utility del
> markup**. Conseguenza per Figma: il breakpoint non è una proprietà della *famiglia*, è una
> proprietà di **come la riga è stata composta** — e l'unica regola di modo vera del componente
> è la coppia `hidden-xs` / `visible-xs` sull'azione (§A6).

**Quello che non cambia mai** (verificato su tutte e 8 le larghezze): `#F2F8FF`, raggio 8,
padding 16, `margin-bottom` 17.6 del `li`, il rientro 35 del titolo, la dimensione 24
dell'icona di file, i colori `#0047BB` / `#1A1C1E`, la tipografia 16/24 e 14/20/600.

---

## A6. `visible-xs` / `hidden-xs` — **è una regola di modo vera**, misurata sulla soglia

`bootstrap.css:6531-6535` (`.visible-xs{display:none!important}` di base), `:6552-6554`
(`@media (max-width:767px){.visible-xs{display:block!important}}`), `:6672-6674`
(`@media (max-width:767px){.hidden-xs{display:none!important}}`).

| larghezza | `span.icon.hidden-xs` | `span.visible-xs` «elimina» | `a` azione | riga |
|---|---|---|---|---|
| **375** | `display:none`, 0×0 | **`display:block`**, 50.5 × 20 | 50.5 × **26** | 88 |
| **414** | `none`, 0×0 | `block`, 50.5 × 20 | 50.5 × 26 | 88 |
| **767** | `none`, 0×0 | `block`, 50.5 × 20 | 50.5 × 26 | 88 |
| **768** | **`inline-block`, 24 × 24** | **`none`**, 0×0 | **24 × 31.64** | 63.64 |
| 900 / 992 / 1200 / 1400 | `inline-block`, 24 × 24 | `none`, 0×0 | 24 × 31.64 | 63.64 |

**Due larghezze per breakpoint hanno pagato**: 375 e 414 danno lo **stesso** identico risultato
(nessun riflusso), 767 e 768 danno risultati **diversi** — quindi lo scalino è una regola,
non un riflusso, e cade **esattamente** sulla soglia del kit.

**Due dettagli che si perdono se si modella «icona ↔ testo» come semplice scambio:**

1. `.visible-xs` è `display:**block**`, non `inline`. Dentro un `<a>` block dentro un
   `.box-wrap` con `justify-content:end`, questo dà un link alto **26** (3+20+3) e largo
   **50.5** incollato al bordo destro — 4px più basso di quanto darebbe uno span inline
   (30, come si vede nel `li[1]` difettoso, §A2).
2. Il link azione **non riacquista** il rientro 35 e l'icona di file a xs, pur essendo un
   `.list-file li a`: glielo toglie `:has(.icon)`, e l'icona c'è nel DOM anche quando è
   nascosta.

---

## A7. Trappole trovate (A)

**`:has()` guarda il DOM, non il render.** `.box-wrap:has(.icon) a` (`core.css:11274-11277`)
distingue il link azione dal link titolo. A xs l'icona è `display:none` e la regola **vale lo
stesso**. Chi in Figma costruisce la variante xs *rimuovendo* il nodo icona ottiene la stessa
resa per la ragione sbagliata — e il giorno che il kit toglie `hidden-xs` le due cose divergono.

**Un margine `my-3` che non sposta niente.** 16 di `margin-top`/`bottom` sul `.box-rack`
collassano con il `margin-bottom: 1.1rem` del `li`: il passo misurato fra due righe è **17.6
in entrambe le liste**, e `ul.height == Σ(li) + 17.6` in entrambe. La differenza di classe fra
caricato e download **c'è nel markup e non nella lista**; si vede solo *sopra la prima* e
*sotto l'ultima* riga. Sommare i margini a occhio dà 33.6 e sbaglia di 16.

**Un'altezza che non appartiene al componente, e lo dice l'attributo `style`.** La griglia di
`documentale` ha `min-height` inline pilotato da jQuery (`start-script.js:29`), `auto` a xs e
un numero variabile a sm+ (102 a 768/900, 54 a 1200). Misurare l'altezza a **una sola**
larghezza avrebbe prodotto un token che non esiste. **Prima di attribuire un'altezza a un
componente, guarda se c'è un `style` inline e chi glielo scrive.**

**Il conteggio delle liste non è il conteggio delle forme.** `ul.list-file` compare **15 volte**
sulle cinque pagine misurate, ma le forme sono **quattro**, e le due che servono alla famiglia
Figma compaiono **una volta ciascuna**, entrambe in demo. È la lezione dell'atto 24 in forma
nuova: contare gli esemplari misura la demo, non il contratto.

**Un refuso di markup produce una variante fantasma.** Il secondo `li` della lista caricata non
ha `visible-xs` e rende **diversamente dal primo a entrambi i breakpoint**. Chi misura solo il
secondo esemplare descrive un componente che il kit non ha.

**`.list-black` e `fs-small` sono del contesto, non della famiglia.** Il gemello demo della
griglia (`pills-light-genericform-list.html:130`) e la resa di produzione
(`documentale.shtml:233`) differiscono **solo** per `fs-small` (16/24 contro 14/20). Stesso
componente, due tipografie, decise dal markup che lo ospita.

---

# (B) Gli stati incrociati di `.form-check` — **disabilitato + errore**

## B0. Come sono state prodotte le 8 combinazioni

Non esistono nel kit: sono state **costruite nel DOM**. Clonato un `.form-check` pulito della
demo (`#radio2`, `pills-light-genericform.html:854`), reinserito nel **suo stesso**
`.form-group` (perché il contesto CSS resti identico), e per ciascun clone impostati
`input.type`, `input.checked`, `input.disabled` come **proprietà** (non attributi) e
`has-error` sul wrapper. 800ms di assestamento prima della rilettura, poi rilettura in
`page.evaluate` separata.

**16 casi** (le 8 richieste + le 8 di riferimento, che fanno da **controllo positivo nella
stessa passata**), × **8 larghezze** = 128 letture.

---

## B1. Il risultato, in una riga

> **La coppia non è una terza resa: è il segno del `disabled` con il testo dell'`error`.**
> Il segno perde ogni traccia di rosso (grigio `#C6C6C9` / `#E2E2E6`, identico al disabled
> puro), l'etichetta resta **`#BA1B1B`**.

## B2. Le 8 combinazioni, misurate @1200 (e a tutte e 8 le larghezze)

| # | tipo | error | disabled | checked | bordo del segno | fondo del segno | pallino / spunta | **testo** | cursor |
|---|---|---|---|---|---|---|---|---|---|
| 1 | radio | ✔ | ✔ | ✔ | **#C6C6C9** | **#E2E2E6** | disco **#C6C6C9** Ø5.4 (`scale(.3)` di 18) | **#BA1B1B** | not-allowed |
| 2 | radio | ✔ | ✔ | ✘ | **#C6C6C9** | **#E2E2E6** | assente (`scale(0)`) | **#BA1B1B** | not-allowed |
| 3 | checkbox | ✔ | ✔ | ✔ | **#C6C6C9** | **#E2E2E6** | spunta **#C6C6C9** (bordo dx/basso 2px, 6.39×11.19, `rotate(40°)`) | **#BA1B1B** | not-allowed |
| 4 | checkbox | ✔ | ✔ | ✘ | **#C6C6C9** | **#E2E2E6** | assente (0×0, `border-color: transparent`) | **#BA1B1B** | not-allowed |

Le altre quattro (`error+enabled`) sono i **controlli positivi**, e sono rosse:

| # | tipo | error | disabled | checked | bordo | fondo | segno | testo |
|---|---|---|---|---|---|---|---|---|
| 5 | radio | ✔ | ✘ | ✔ | **#BA1B1B** | transparent | **#BA1B1B** | **#BA1B1B** |
| 6 | radio | ✔ | ✘ | ✘ | **#BA1B1B** | transparent | assente | **#BA1B1B** |
| 7 | checkbox | ✔ | ✘ | ✔ | **#BA1B1B** | **#BA1B1B** | spunta **bianca** | **#BA1B1B** |
| 8 | checkbox | ✔ | ✘ | ✘ | **#BA1B1B** | transparent | assente | **#BA1B1B** |

**Il segno delle 4 combinazioni incrociate è identico, pixel per pixel, al `disabled` puro.**
Istogramma sul ritaglio del solo segno (33 × 33 CSS a 4x, il testo comincia a x = 36 ed è
escluso):

| caso | `#e2e2e6` | `#c6c6c9` | `#ba1b1b` |
|---|---|---|---|
| `radio` disabled+checked, **senza** error | 2696 | 927 | **0** |
| `radio` disabled+checked, **con** error | 2698 | 928 | **0** |
| `checkbox` disabled+checked, **senza** error | 3476 | 1231 | **0** |
| `checkbox` disabled+checked, **con** error | 3476 | 1231 | **0** |
| `radio` **enabled**+checked+error (controllo) | 0 | 0 | **880** |
| `checkbox` **enabled**+checked+error (controllo) | 0 | 0 | **4363** |

E il testo, sulla stessa immagine, nella fascia oltre x = 150 subpixel:

| caso | `#1a1c1e` | `#ba1b1b` |
|---|---|---|
| `radio` disabled+checked **senza** error | 9683 | 0 |
| `radio` disabled+checked **con** error | 0 | **9506** |
| `checkbox` disabled+checked **senza** error | 10962 | 0 |
| `checkbox` disabled+checked **con** error | 0 | **10818** |

> Non è «non ho trovato il rosso»: è «il rosso c'è, a 40 pixel di distanza, sullo **stesso**
> screenshot, e nel segno non compare mai».

---

## B3. Quale regola vince, e **perché** — e le due famiglie vincono per motivi diversi

Cascata ricostruita **dal browser** (4175 regole camminando `document.styleSheets`, filtrate
per `label.matches(selettore-senza-pseudo)` e per `@media` attiva), con l'ordine di sorgente
reale e la specificità calcolata.

### Radio — vince per **specificità**

| ordine | specificità | selettore | dichiarazione |
|---|---|---|---|
| 2634 | (0,3,2) | `.form-check [type=radio]:checked + label::before` | `border-color:#0047bb` |
| 2638 | **(0,3,2)** | `.form-check.has-error [type=radio] + label::before` | `border-color:#ba1b1b` — `core.css:5417-5419` |
| **2641** | **(0,4,2)** ✔ | `.form-check [type=radio]:disabled:checked + label::before` | `border-color:#c6c6c9; background-color:#e2e2e6` — `core.css:5431-5434` |

Idem su `::after` (2639 vs **2640**, `core.css:5421-5424` vs `5426-5429`) e sul caso unchecked
(2638/2639 vs **2642**, `core.css:5436-5439`).

> `.has-error` è **una classe in più ma zero pseudo-classi**; `:disabled:checked` ne aggiunge
> **due**. 3 contro 4: il disabled vince **a prescindere dall'ordine nel file**. Se qualcuno
> spostasse il blocco `has-error` in fondo, il radio si comporterebbe **uguale**.

### Checkbox — vince per **ordine di sorgente**, a parità di specificità

| ordine | specificità | selettore | dichiarazione |
|---|---|---|---|
| 2650 | **(0,4,2)** | `.form-check.has-error [type=checkbox]:not(:checked) + label::after` | `border-color:#ba1b1b` — `core.css:5510-5512` |
| **2653** | **(0,4,2)** ✔ | `.form-check [type=checkbox]:disabled:not(:checked) + label::after` | `border-color:#c6c6c9; background-color:#e2e2e6` — `core.css:5523-5526` |
| 2651 | **(0,4,2)** | `.form-check.has-error [type=checkbox]:checked + label::after` | `border-color:#ba1b1b; background-color:#ba1b1b` — `core.css:5514-5517` |
| **2654** | **(0,4,2)** ✔ | `.form-check [type=checkbox]:disabled:checked + label::after` | `border-color:#c6c6c9; background-color:#e2e2e6` — `core.css:5528-5531` |

> `:not(:checked)` porta la specificità del **suo argomento** (`:checked`, una classe), quindi
> il selettore `has-error` del checkbox ha **quattro** pesi di classe come quello disabled:
> **è un pareggio**, e lo rompe soltanto il fatto che il blocco disabled sta **18 righe più
> sotto** nel foglio. **Basta riordinare due blocchi di `core.css` perché il checkbox
> disabilitato in errore diventi rosso e il radio no.**

### La spunta del checkbox (`::before`) — nessun conflitto, e un problema di contrasto

| ordine | specificità | selettore | dichiarazione |
|---|---|---|---|
| 2646 | (0,3,2) | `.form-check [type=checkbox]:checked + label::before` | `border-color: transparent #fff #fff transparent` |
| **2652** | **(0,4,2)** ✔ | `.form-check [type=checkbox]:disabled:checked + label::before` | `border-color: transparent #c6c6c9 #c6c6c9 transparent` — `core.css:5519-5521` |

`.has-error` **non tocca affatto** il `::before` del checkbox. Risultato misurato: spunta
**#C6C6C9 su fondo #E2E2E6** — contrasto **≈ 1.32 : 1**. Nell'istogramma del segno la spunta
c'è (1231 px di `#c6c6c9`) ma è **quasi invisibile**. È un difetto del kit, non un design, e va
riportato tale e quale in Figma: la fedeltà è il criterio.

### Il testo — **non c'è nessun conflitto da risolvere**

| ordine | specificità | selettore | dichiarazione |
|---|---|---|---|
| 783 | (0,2,0) | `.has-error .control-label` | `color:#a94442` (Bootstrap) |
| **2588** | (0,2,0) ✔ | `.has-error .control-label` | `color:#ba1b1b` — `core.css:5027 → 5035-5037` |
| 2632 | (0,2,1) | `.form-check [type=radio] + label` | `cursor:pointer; …` |
| 2655 | (0,3,1) | `.form-check [type=radio]:disabled + label` | **`cursor: not-allowed`** — `core.css:5533-5536` |

> **Il `disabled` del kit non ha *niente* da dire sul testo**: l'unica regola che matcha
> l'etichetta disabilitata dichiara `cursor`. Le due «regole in conflitto» agiscono su
> **proprietà diverse** — il colore lo decide solo `.has-error`, e vince perché è l'unico a
> parlare. (Fra i due `.has-error .control-label` omonimi vince il secondo, `#BA1B1B` del kit,
> per ordine: Bootstrap è caricato prima.)
> Nota che il rosso arriva perché il `<label>` porta `.control-label`: **una `.form-check` con
> un label senza quella classe non renderebbe il testo rosso**, né in errore né nella coppia.

---

## B4. Cosa varia col breakpoint: **niente**

Diff completo dei 16 casi × 8 larghezze (rect del wrapper, rect del label, 10 proprietà del
label, 20 proprietà per `::before` e per `::after`, 2 dell'input), rispetto al riferimento
@1200:

| proprietà che cambia | occorrenze |
|---|---|
| `wrapperRect.width` | 96 |
| **tutte le altre** | **0** |

La larghezza del wrapper è quella della colonna Bootstrap che lo ospita (533 → 317 a xs).
**Nessun colore, nessuna dimensione del segno, nessun padding, nessun `transform`, nessun
cursore, nessuna metrica del testo cambia fra 375 e 1400.**

---

## B5. Cosa serve a Figma — la forma dell'asse

Oggi `toggle/single/checkbox-radio` ha `state = enabled | disabled | error` come asse **unico**,
che è la forma sbagliata perché mette sullo stesso asse due domande indipendenti. Misurato:

- **`disabled` è un booleano** (tocca segno + cursore),
- **`error` è un booleano** (tocca il colore del segno **e** il colore del testo),
- e la loro **combinazione non è una quarta voce**: è `segno = disabled`, `testo = error`.

Cioè, in forma di regola derivabile e non da enumerare:

```
bordo/fondo/segno  =  disabled ? grigio : (error ? rosso : blu)
testo              =  error    ? #BA1B1B : #1A1C1E
cursore            =  disabled ? not-allowed : pointer
```

Due booleani ortogonali (`disabled`, `error`) × l'asse `checked` × l'asse `type` coprono le 16
combinazioni con **quattro domande**, e la coppia esce da sola. Un asse `state` a 4 voci
(`…|disabled-error`) rende la stessa cosa ma **non** esprime che `disabled` domina il segno e
`error` domina il testo: alla prossima combinazione (focus, readonly) va rifatto.

---

## B6. Trappole trovate (B)

**Due famiglie, due meccanismi, stesso esito — ed è una coincidenza fragile.** Il radio vince
per specificità (3 contro 4), il checkbox per ordine di sorgente (pareggio 4-4 rotto da 18
righe di distanza). Chi documenta «vince il disabled» senza dire *perché* documenta un
comportamento che per il checkbox dipende dall'ordine delle righe in `core.css`.

**`:not(:checked)` non è gratis.** Porta la specificità del suo argomento: è quello che fa
salire il selettore `has-error` del checkbox da 3 a 4 pesi di classe, ed è l'unica ragione per
cui lì c'è un pareggio e nel radio no. Una specificità calcolata «a occhio» sbaglia proprio qui.

**Un conflitto che non è un conflitto.** Sul testo le due regole non si contendono niente:
`disabled` dichiara solo `cursor`. La domanda giusta non è «chi vince», è «**chi parla**» — e
prima di cercare la regola vincente conviene elencare **tutte** le regole che toccano quella
proprietà. Su `label.color` sono due, entrambe `.has-error .control-label`, e la seconda è la
versione del kit di quella di Bootstrap.

**Il controllo positivo va nella stessa passata, e va scelto perché *può* fallire.** Le 8
combinazioni `error+enabled` misurate insieme alle 8 incrociate rendono rosso: senza di loro,
«il rosso non compare nel segno» sarebbe compatibile con un rig che non applica `has-error`.

**L'istogramma va ritagliato dove si vuole misurare.** La finestra 33×33 CSS contiene *solo* il
segno (il testo comincia a 36); una finestra più larga avrebbe mostrato `#ba1b1b` e fatto
concludere l'opposto. **Il perimetro del campione è parte della misura.**

**Il modo di forzare lo stato cambia il risultato.** `input.checked = true` (proprietà) fa
scattare `:checked`; `setAttribute('checked','')` no, se l'elemento è già stato toccato. E per
i radio serve rinominare il `name` di ogni clone, altrimenti si deselezionano a vicenda e metà
delle combinazioni non esistono.

**La resa è servita da CSS minificato.** `document.styleSheets` riporta `core.min.css` e
`bootstrap.min.css`: le ancore `core.css:NNNN` sono corrette come riferimento sorgente, ma
l'ordine che decide la cascata è quello del **file minificato** — e va verificato lì, non
sull'ordine dei blocchi che si legge nel sorgente (qui coincidono; non è garantito).

---

### File di lavoro (fuori dal repo)

`/tmp/claude-0/-home-user-posteit-code-connect/470f47d8-ec71-52dd-a80e-a9735448bedd/scratchpad/lotto5/`
— `probeA.js` (inventario 15 liste × 5 pagine × 8 larghezze), `probeA2.js` (tutti gli `li`,
catene complete, righe di testo con `Range`), `probeA3.js` (display del rack, `min-height`
inline dell'equalize, fill dell'icona, screenshot d'elemento a 4x), `probeA4.js` (censimento
`@media` dal browser), `probeA5.js` (hover reale con controlli), `probeB.js` (16 casi × 8
larghezze + screenshot 4x), `probeB2.js` (cascata: 4175 regole, ordine + specificità),
`anA.js` / `anB2.js` (analisi), `pix.py` (decoder PNG),
`listfile.json`, `listfile2.json`, `listfile3.json`, `media-census.json`, `hover.json`,
`formcheck.json`, `cascade.json`, `shotsA/` (11 ritagli), `shotsB/` (16 ritagli).
