# Le tre famiglie residue del perimetro demo — misure dal DOM (05/08)

Verità = **DOM renderizzato**, non lettura del CSS. Le ancore `file:riga` sono state ricavate
**dopo** la misura. Ogni «non esiste» di questo documento ha un **controllo positivo nella
stessa passata**, dichiarato accanto.

**Metodo.** `tools/ssi_inline.py` su cinque pagine (`/pages/ui-elements-cards.shtml`,
`/pages/ui-elements-form.shtml`, `/pages/posteit/home.shtml`,
`/pages/posteit-area/private/myposte/index.shtml`,
`/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml`) → `python3 -m http.server 8077`
dentro `kit_posteit_current/` → Playwright (`playwright-core`, Chromium
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) → `getComputedStyle` +
`getBoundingClientRect` su tutta la catena (73 proprietà + pseudo-elementi), screenshot
d'elemento a `deviceScaleFactor: 4` con scansione pixel run-length.

**Larghezze**: **375, 414, 768, 900, 992, 1200** — sempre **due per banda**, perché una sola
misura non distingue una regola di modo da un riflusso di testo.

**Ambiente verificato** (stessa passata, tutte le pagine): `document.fonts` riporta Inter
**300/400/600/700 `loaded`**; `body` = `Inter, sans-serif`; `html` = **16px**; la stringa di
prova misura **291.89px in Inter contro 274.81px in sans-serif** → i font sono serviti davvero.
jQuery **3.7.1**, Bootstrap **3.4.1**, zero `pageerror`, zero `requestfailed`.
Fogli caricati: `slick.min.css` 18 regole, `accessible-slick-theme.min.css` 42,
`bootstrap.min.css` **1182**, `core.min.css` **1575**.

---

# 1. `.pattern/card/wizard` — la card wizard

## 1.0 Dove sta il markup, chi lo include, e **la card wizard è in produzione**

Cercato `cards-wizard`, `card-wizard`, `panel-cards-wizard` in **include, pagine, CSS e JS**.
Risultato completo:

| dove | quante | forza dell'ancora |
|---|---|---|
| `includes-da/object/cards-wizard-01.html:1` | 1 card | **demo** |
| `includes-da/navigation/right-side-offcanvas.html:112, 155, 198` | **3 card**, inline | **produzione** |
| occorrenze in **tutti** i CSS del kit | **0** (§1.1) | — |
| occorrenze nei JS | 0 | — |

**Chi include cosa:**

| include | pagine che lo includono | di produzione? |
|---|---|---|
| `object/cards-wizard-01.html` | **una sola**: `pages/ui-elements-cards.shtml:1278` | **no**, è la demo delle card |
| `navigation/right-side-offcanvas.html` | **~50 pagine** — `posteit/home.shtml:459`, `private/myposte/index.shtml:1150`, `myposte/bpol/conti.shtml:1393`, `myposte/bpol/carte.shtml:1510`, `cerca/*.shtml` (6), `posteit-area/form-generic/*.shtml` (5), `assistenza/*` (3), `landing.shtml:377`, `login.shtml:207`, `scheda-*.shtml` (11), `iniziative/posteid`, `iniziative/premium`, `documentale`, `brand`, `glossario`, `gamma`, `banner`, `menu`, `approfondimento`, `milano-cortina`, `index.shtml:672` … | **sì**, quasi tutto il kit |

> **Risposta secca alla domanda: la card wizard è di produzione.** L'ancora dichiarata
> (`cards-wizard-01.html`) è la più debole delle due: è la copia da vetrina, inclusa da una
> pagina sola, ed è quella *senza* `panel-cards-basic`. La copia che **il kit rende davvero,
> su cinquanta pagine**, è quella dentro il pannello Assistenza — con `panel-cards-basic`, che
> **cambia sette proprietà su otto** dell'aspetto (fondo, bordo, ombra, padding del wrap).
> Verificato aprendo l'offcanvas per davvero su `myposte/index.shtml` (§1.5).

**Nella stessa passata, il controllo di conteggio dal DOM renderizzato**:
`document.querySelectorAll('.panel-cards-wizard').length` = **4** su `ui-elements-cards`
(1 demo + 3 offcanvas), **3** su `home.shtml` (solo offcanvas).

## 1.1 Censimento delle regole, fatto dal browser — e **`.panel-cards-wizard` non ne ha nessuna**

Camminando `document.styleSheets` e contando le regole il cui `selectorText` contiene il token
(non `grep`: il browser vede le `@media`, i vendor minificati, l'ordine di cascata):

| token | regole che lo nominano, in **tutti** i fogli |
|---|---|
| **`panel-cards-wizard`** | **0** |
| `slider-item` | **0** |
| `panel-cards` | 196 |
| `panel-cards-picture` | 44 |
| `panel-cards-basic` | 13 |
| `cards-text-heading` | 6 |
| `media-wizard` | 11 — **un altro componente**, `core.css:9866` e sgg. |

> **La classe `panel-cards-wizard` non porta niente: è un'etichetta.** Lo zero è misurato con
> lo stesso strumento che nella stessa chiamata ha trovato 196, 44, 13 e 6 — non è un
> «non trovato». L'unico `wizard` nel CSS del kit è `.media-wizard`, che è la famiglia media
> object, non una card.
>
> Ne discende che **la «card wizard» non è un tipo di card**: è una `.panel.panel-cards`
> (variante default nella demo, variante `basic` in produzione) con dentro una griglia 7/5 →
> 8/4 e un'immagine. Se in Figma è una **famiglia a sé**, sta modellando un contenuto, non un
> componente.

Regole che matchano almeno un nodo del sottoalbero della card, per foglio:
**bootstrap.min.css 39 · core.min.css 40 · slick/accessible-slick 0.**
Dentro una `@media`, escluse `print`, sono **6 in tutto**:

```
@(min-width: 768px)                    [bootstrap] .col-sm-8 { width: 66.6667% }
@(min-width: 768px)                    [bootstrap] .col-sm-4 { width: 33.3333% }
@(min-width: 768px)                    [bootstrap] .col-sm-* { float: left }
@(max-width: 767px)   core.css:13156   .panel-cards, .row-group .panel-cards { margin-bottom: 16px }
@(max-width: 767px)   core.css:13160   .panel-cards:not(.panel-cards-basic), .row-group .panel-cards:not(.panel-cards-basic)
                                       { box-shadow: none; border: 1px solid #e2e2e6 }
@(max-width: 767px)   core.css:13168   .panel-cards .panel-wrap { padding: 16px }
@(max-width: 767px)   core.css:12744   .btn-container { margin-bottom: 8px }
@(min-width: 768px) and (max-width: 991px)  core.css:13785  .panel-cards { margin-bottom: 24px }
```

## 1.2 La catena DOM, e chi porta cosa

```
div.panel.panel-cards[.panel-cards-basic].panel-cards-wizard
│   IL RIQUADRO. padding 0 (non è lui a rientrare)                       core.css:8999-9021
│   bg #FFFFFF · bordo 1px #F3F3F3 (→ #E2E2E6 a xs) · raggio 8
│   box-shadow 2px 2px 8px 8px rgba(0,0,0,.05) (→ none a xs)
│   margin-bottom 32 / 24 / 16 (TRE bande, §1.4)  ← è un MARGIN, non un gap
│   transition: all .25s  ·  overflow: visible (l'`overflow:hidden` è commentato in core.css:9019)
│   `.panel-cards-basic` azzera bordo, fondo e ombra                     core.css:9038-9046
└─ div.panel-wrap
   │   **è QUESTO a portare il padding**: 24 (→ 16 a xs)                 core.css:9034-9036
   │   con `.panel-cards-basic` il padding è **0 a ogni larghezza**      core.css:9048-9050
   ├─ div.panel-heading            padding 0 · border-bottom none · raggio 0   core.css:9052-9055, 9066-9071
   │  └─ h3.cards-text-heading     **20 / 30 / 600** #1A1C1E · margin 0 0 8 0
   │                               margin-top 0 e color inherit dal kit  core.css:9073-9076
   │                               size/lh/peso dagli stili h3           core.css:272-281, 309-315
   ├─ div.panel-body               padding 0                             core.css:9052-9055
   │  └─ div.row (margin 0 −12)    → div.col-xs-12 (pad 0 12)
   │     └─ div.row (margin 0 −12)
   │        ├─ div.col-xs-7.col-sm-8   (pad 0 12) — **7/12 a xs, 8/12 da 768**
   │        │  └─ div.cards-content
   │        │     ├─ p                  16 / 24 / 400 · margin 0 0 8 0   core.css:7795-7797
   │        │     └─ div.btn-container.clearfix   margin-top 0 · **margin-bottom 8 SOLO a xs**
   │        │        │                                                   core.css:9885-9887, 12744-12746
   │        │        └─ a.btn.btn-xs.btn-default.btn-link
   │        │              **24** di altezza · raggio **0** · padding 2/0 · 16/24/600 #0047BB
   │        │              **margin-top 8** (`.btn-container .btn:first-child:nth-last-child(1)`, core.css:9118-9120)
   │        │              inline-flex · overflow hidden · `gap: normal`
   │        │              icona 24×24 (`001b-arrow-forward-m`), poi **4px di spazio inline**
   │        │              (misurato: icona finisce a x=53, il testo comincia a **57**)
   │        └─ div.col-xs-5.col-sm-4   (pad 0 12) — **5/12 a xs, 4/12 da 768**
   │           └─ img.img-responsive[.m-auto]   naturale **200×120**, `max-width:100%`, `height:auto`
   └─ (nessun panel-footer nel markup)
```

**Due differenze di markup fra demo e produzione**, oltre a `panel-cards-basic`:

| | demo (`cards-wizard-01.html`) | produzione (`right-side-offcanvas.html`) |
|---|---|---|
| classi radice | `panel panel-cards panel-cards-wizard` | `panel panel-cards **panel-cards-basic** panel-cards-wizard` |
| classi immagine | `img-responsive **m-auto**` | `img-responsive` |
| immagine | `ico-cloud-consulente.png` | `ico-cloud-chatbot.png` (×1), `ico-cloud-consulente.png` (×2) |
| titolo | «Ti chiamiamo noi» | «Chiedi aiuto all'assistente digitale», «Ti chiamiamo noi», … |

## 1.3 Geometria misurata — variante **default** (demo, `ui-elements-cards`)

| | 375 | 414 | 768 | 900 | 992 | 1200 |
|---|---|---|---|---|---|---|
| `.panel-cards` w × h | 351 × 216 | 390 × 216 | 472 × 200 | 472 × 200 | **458** × 200 | 558 × 179.98 |
| **bordo** | 1px **#E2E2E6** | 1px **#E2E2E6** | 1px **#F3F3F3** | #F3F3F3 | #F3F3F3 | #F3F3F3 |
| **box-shadow** | **none** | **none** | `2px 2px 8px 8px rgba(0,0,0,.05)` | idem | idem | idem |
| **margin-bottom** | **16** | **16** | **24** | **24** | **32** | **32** |
| `.panel-wrap` **padding** | **16** | **16** | **24** | **24** | **24** | **24** |
| `.panel-heading` h | 30 | 30 | 30 | 30 | 30 | 30 |
| `.btn-container` margin-bottom | **8** | **8** | **0** | 0 | 0 | 0 |
| `a.btn` w × h | 159.3 × 24 | 159.3 × 24 | 159.3 × 24 | 159.3 × 24 | 159.3 × 24 | 159.3 × 24 |
| `img` w × h | 118.06 × 70.84 | 134.31 × 80.59 | 124.63 × 74.78 | 124.63 × 74.78 | 119.97 × 71.98 | 153.30 × 91.98 |

Il **458 a 992** non è una regola della card: è il contenitore della demo che passa da
`col-sm-8` a `col-md-6`. Le altezze 216/200/179.98 sono **riflusso del `<p>`** (4/3/2 righe).

**Verifica al pixel, screenshot d'elemento a 4x** (`wizard_demo_1200.png` 2232×720 = 558×180 ✔,
`wizard_demo_375.png` 1404×868 = 351×217): colonna a x=100 e riga a y=40, run-length —
@1200 `4 subpixel #f3f3f3` ai due bordi, @375 `4 subpixel #e2e2e6`. **Il cambio di colore del
bordo a 767 si vede al pixel, ed è di un gradino solo.**

## 1.4 Cosa varia col breakpoint — **e la risposta alle due domande del piano**

Diff completo: per **ogni** nodo della catena, tutte le 73 proprietà calcolate confrontate sulle
6 larghezze. Le proprietà che cambiano e **non** sono funzione della larghezza del contenitore
o riflusso di testo sono **cinque, tutte a soglia 767/768, più una a 991/992**:

| proprietà | nodo | soglie | prova (due larghezze per banda) |
|---|---|---|---|
| `padding` | `.panel-wrap` | **768** | 375:16 · 414:16 \| 768:24 · 900:24 · 992:24 · 1200:24 |
| `border-color` | `.panel-cards` | **768** | 375:#E2E2E6 · 414:#E2E2E6 \| 768:#F3F3F3 · 900:#F3F3F3 · 1200:#F3F3F3 |
| `box-shadow` | `.panel-cards` | **768** | 375:none · 414:none \| 768:`2 2 8 8 /5%` · 900:idem · 1200:idem |
| `margin-bottom` | `.panel-cards` | **768 e 992** | 375:16 · 414:16 \| 768:24 · 900:24 \| 992:32 · 1200:32 |
| `margin-bottom` | `.btn-container` | **768** | 375:8 · 414:8 \| 768:0 · 900:0 · 1200:0 |
| larghezza colonne | `.col-xs-7/5` → `.col-sm-8/4` | **768** | 7/12+5/12 a xs, 8/12+4/12 da 768 |

> **Il piano dice «il padding della famiglia card non è responsive, è per variante»: qui è
> falso, e la firma è netta.** `.panel-cards .panel-wrap` vale **24** e diventa **16** sotto
> 768 (`core.css:9034` vs `core.css:13168`). Le due cose sono entrambe vere e vanno tenute
> insieme: il padding **è responsive** (16/24 alla soglia 767) **ed è anche per variante**
> (`.panel-cards-basic` lo porta a **0 a ogni larghezza**, `core.css:9048-9050`, misurato a
> tutte e 6 le larghezze). La coppia «16/24» del rilievo precedente era la coppia giusta letta
> come se fosse un asse di variante: è un **asse di modo**, e la variante è un terzo valore.

> **`gap` non esiste: confermato, ed è misurato.** `gap`, `row-gap`, `column-gap` sono
> `normal` su **tutti** i nodi della catena, a tutte e 6 le larghezze — compreso l'`a.btn`, che
> è `inline-flex`. Lo spazio fra icona ed etichetta è lo **spazio inline del markup**
> (icona a x=[29,53], primo glifo a x=**57** → 4.00px), non un `gap`. Gli spazi verticali sono
> **margin**: 8 sotto l'`h3`, 8 sotto il `<p>`, **8 sopra** l'`a.btn`.

## 1.5 La variante di produzione: `.panel-cards-basic`, misurata con l'offcanvas **aperto davvero**

L'offcanvas nasce `side-offcanvas-close` con `aria-hidden="true"`, `visibility: hidden` e
`transform: translate(548px, 0)` — misurato. L'apertura è pura CSS: `utilita.js:564-600`
(`offcanvasToggle`) toglie la classe `side-offcanvas-close`. Tolta la classe e riletta la
geometria dopo 500 ms:

| | 375 | 414 | 768 | 900 | 992 | 1200 |
|---|---|---|---|---|---|---|
| `.side-offcanvas` w | **375** | **414** | **548** | 548 | 548 | 548 |
| card w × h | 303 × 236 | 342 × 182 | **428 × 150** | 428 × 150 | 428 × 150 | 428 × 150 |
| fondo | `rgba(0,0,0,0)` | idem | idem | idem | idem | idem |
| bordo / ombra | **0 / none** | 0 / none | 0 / none | 0 / none | 0 / none | 0 / none |
| `.panel-wrap` padding | **0** | 0 | 0 | 0 | 0 | 0 |
| margin-bottom | 16 | 16 | 24 | 24 | **32** | 32 |
| raggio | 8 (**inerte**: fondo trasparente e niente bordo) | | | | | |

`ancora`: `.side-offcanvas` 548 fisso (`core.css:11997-12012`), a xs **piena larghezza del
viewport**. La card **non ha una larghezza propria**: è FILL del contenuto dell'offcanvas
(428 = 548 − 48 − 24 − 24 − 24 di padding/wrap). Nella demo è FILL della colonna.

**Tre pagine di produzione controllate** (`home`, `myposte/index`, e per conteggio tutte quelle
che includono l'offcanvas): il render è identico — l'include è lo stesso file, byte per byte.

## 1.6 Stati che esistono davvero — **la card non ha hover**

Mouse vero (`page.mouse.move` + 600 ms), rileggendo anche i nodi non toccati:

| mouse su | `.panel-cards` | `h3` | `a.btn` |
|---|---|---|---|
| **il riquadro** (centro, +20) | **zero differenze** su fondo, bordo, ombra, transform | zero | zero |
| **l'`a.btn`** *(controllo positivo)* | zero | zero | **`color` #0047BB → #4270E4, `text-decoration` none → underline, `border-color` → trasparente** |

`.panel-cards` ha `transition: all .25s` (`core.css:9020`) ma **nessuna regola `:hover` la
riguarda**: le uniche `:hover` che nominano la famiglia sono
`.panel-cards-trendy … .btn-default:hover` (`core.css:10241`) e
`.panel-cards .cards-content .list-arrow.list-bordered a:hover` (`core.css:10926`), che questa
card non ha. **Lo zero è una misura, non un silenzio**: nella stessa passata, con lo stesso
mouse, il link è cambiato.

L'unico stato interattivo è il **focus del link**, che è della famiglia bottoni.

## 1.7 Esiste nel markup o nel CSS ma **non nel render** — non si modella

1. **La classe `panel-cards-wizard` stessa**: zero regole, in tutti i fogli (§1.1). Non produce
   nessun pixel. Esiste solo per essere agganciabile.
2. **`overflow: hidden` su `.panel-cards`**: è **commentato** in `core.css:9019`
   (`/*overflow: hidden;*/`). Misurato: `overflow: visible`. Chi lo mette in Figma ritaglia
   qualcosa che il kit non ritaglia.
3. **Il `border-radius: 8px` sulla variante `basic`**: resta calcolato ma il nodo non ha né
   fondo né bordo → **inerte**.
4. **`.panel-footer`**: le regole ci sono (`core.css:9057-9064`), nel markup della wizard no.
5. **`</span>` di troppo** in `cards-wizard-01.html:25` (chiude uno `span.icon` già chiuso a
   riga 24): il parser lo scarta, nessun effetto sul render. Difetto del kit, da segnalare.

## 1.8 Divergenze che mi aspetto sul lato Figma — `.pattern/card/wizard`, 4 varianti `breakpoint`

Non ho aperto Figma. Ordinate per costo.

1. **L'asse `breakpoint` a 4 valori è sovradimensionato di uno, ma non di due.** Le soglie vere
   sono **767/768** (padding, bordo, ombra, colonne, `btn-container`) e **991/992** (solo il
   `margin-bottom` della card, 24 → 32). **A 1200 non succede assolutamente niente**: 992 e
   1200 hanno resa identica su tutte le 73 proprietà di tutti i nodi. Le bande da rappresentare
   sono **tre**: xs, 768-991, 992+.
2. **Manca — quasi certamente — la variante `basic`, che è l'unica di produzione.** Se in Figma
   c'è un'unica forma con bordo, ombra e padding 24, quella è la **copia da vetrina**: le 50
   pagine vere rendono una card **senza fondo, senza bordo, senza ombra e con padding 0**.
   Serve un asse `variant = default | basic` (o un booleano `elevated`), non un breakpoint in più.
3. **Il padding modellato come costante 24.** È **16 sotto 768** nella variante default e **0
   sempre** nella variante basic. Tre valori, due assi.
4. **Il bordo modellato come un colore solo.** È **#E2E2E6 a xs** e **#F3F3F3 da 768** — e
   `#F3F3F3` è già il valore di `semantic/elevation/responsive/border-color`, il token che il
   ciclo Containment ha lasciato in footer dopo aver rimosso `component/card/default/border-color`.
   **Questa card va legata a quel token, non a un letterale.**
5. **L'ombra modellata come una sola ombra su tutte le varianti.** A xs **non c'è**; da 768 è
   `2px 2px 8px 8px rgba(0,0,0,0.05)` — offset **asimmetrico** (2/2) e **spread 8**, che in
   Figma è un `DROP_SHADOW` con `spread` valorizzato: se lo spread è a 0 la card sembra più
   piccola di 8px per lato.
6. **La spaziatura verticale interna modellata con `itemSpacing`.** Nel kit sono **margin**:
   8 sotto l'`h3` (`core.css:313`), 8 sotto il `<p>` (`core.css:7797`), **8 sopra** l'`a.btn`
   (`core.css:9118-9120`) — e a xs si aggiunge **8 sotto** il `.btn-container`
   (`core.css:12744`). Un auto-layout con gap unico perde l'asimmetria e la regola di xs.
7. **Il `margin-bottom` della card modellato come parte della card.** È un margine esterno a
   **tre valori** (16/24/32): in Figma è spaziatura del contenitore, non altezza del componente.
   Ma è **responsive con una soglia che le altre proprietà non hanno** (992), quindi non si può
   nemmeno appiattire.
8. **La griglia 7/5 → 8/4.** Le due colonne cambiano rapporto a 768: `col-xs-7`+`col-xs-5`
   diventano `col-sm-8`+`col-sm-4`. Se in Figma è un layout 2 colonne a proporzione fissa, la
   banda xs è sbagliata. E i gutter sono i soliti **12+12** del `.row`/`.col` di Bootstrap, resi
   con `margin: 0 -12` sulla riga — la cosa che Figma non sa fare (nota del 01/08).
9. **L'immagine come dimensione fissa.** È `img-responsive` (`max-width:100%`, `height:auto`) su
   una sorgente **200×120**: rende 118.06 a 375 e 153.30 a 1200. È FILL della colonna con
   proporzione bloccata 5:3, non un numero. E nella demo ha in più `m-auto` (centrata), in
   produzione no.
10. **Il pulsante modellato come `button/text/*` o con altezza 28.** È `.btn.btn-xs.btn-default.btn-link`,
    cioè esattamente il caso di `link/default` chiuso il 01/08: **24** di altezza, raggio **0**,
    padding **2/0**, 16/24/600 `#0047BB`. La voce aperta «`link/default` è 28 dove il kit rende
    24» **si applica anche qui**: se la card usa quell'istanza, eredita il difetto.
11. **Uno stato `hover` sulla card.** Non esiste (§1.6).
12. **`overflow: hidden` sul riquadro.** Non c'è: è commentato nel kit.
13. **Una famiglia `wizard` a sé.** La classe non porta nessuna regola: se in Figma è un main
    separato dalla famiglia card, ogni fix alla card si paga due volte — è la lezione di
    `button/href` in miniatura.

---

# 2. `.atom/slider-item` — l'`<option>` del `<datalist>`

## 2.0 Risposta secca: **l'`<option>` NON renderizza. Zero pixel, e la prova ha il suo controllo positivo.**

Misura diretta su tutti e **15** gli `<option>` dei 3 `<datalist>`, a tutte e 6 le larghezze:

| misura | valore, su tutti e 15, a tutte e 6 le larghezze |
|---|---|
| `getBoundingClientRect()` | **0 × 0 @ (0,0)** |
| `getClientRects().length` | **0** |
| `offsetWidth` / `offsetHeight` | **0 / 0** |
| `checkVisibility()` | **false** |
| `getComputedStyle().display` | `block` — *e non serve a niente: il genitore è `display:none`* |
| il `<datalist>` genitore | `display: **none**`, rect **0×0**, 5 `option` ciascuno |

**Controllo positivo nella stessa passata, sulla stessa pagina, con lo stesso strumento**: un
`<option>` costruito a runtime e appeso a un `<div>` — cioè **fuori** da `<datalist>` e da
`<select>` — misura **14.28 × 25**, `getClientRects().length` = **1**. Quindi non è
l'elemento `option` a non essere misurabile: è **quell'** `option`, perché sta dentro un
`<datalist>` che l'UA stylesheet porta a `display: none`.

Controllo aggiuntivo: un `<option>` dentro un `<select>` chiuso della stessa pagina
(`#phone-prefix01`) misura anch'esso **0×0** — mentre il `<select>` che lo contiene misura
**91.59 × 40**. Le option renderizzano solo nel popup nativo, che non è DOM.

**Screenshot d'elemento a 4x dell'area dello slider** (`shots/range0_1200.png`, 4360×132 =
1090×33): l'istogramma dei colori dell'intera area contiene **tre** valori sopra la soglia del
rumore — `#ffffff` 491 381, `#adb5bd` 51 120, `#0047bb` 32 592 — e nient'altro. **Nessun
tick, nessuna tacca, nessuna etichetta**: dei cinque valori `0/25/50/75/100` del datalist non
c'è traccia in nessun pixel.

> **E c'è un secondo motivo, indipendente dal primo, per cui quei marcatori non potrebbero mai
> rendere: due `<datalist>` su tre non sono nemmeno collegati.** Misurato su
> `HTMLInputElement.list`:
>
> | input | attributo `list` | `id` del datalist accanto | `input.list` risolto |
> |---|---|---|---|
> | `#range-microstep` | `marcator0` | `marcatori0` | **null** |
> | `#range-macrostep` | `marcator1` | `marcatori1` | **null** |
> | `#range-disabled` | `marcatori2` | `marcatori2` | `marcatori2` ✔ |
>
> `pills-light-genericform-otherelements.html:723, 739` — manca la **i** finale. È un refuso del
> kit, ed è la classe di difetto di `milano-cortina.shtml:49` (include inesistente) del
> `CENSIMENTO.md`. Anche se Chromium rendesse i tick dei datalist (non lo fa: non li disegna per
> `appearance: none`), su due slider su tre non ne avrebbe nemmeno la lista.

## 2.1 Cosa rende il kit **al posto** dei marcatori

Niente al posto loro. Ma la famiglia che li ospita rende quattro cose, tutte misurate:

```
div.container-range-slider[.mb-3]     ← nessuna regola CSS in tutto il kit (0 occorrenze)
│                                       81 di altezza = label 24 + mb-4 24 + form-range 32
├─ label.control-label.mb-4            **14 / 24 / 400** #1A1C1E · margin-bottom **24** (.mb-4)
│                                      core.css (.control-label) — il 24 è la classe .mb-4, non il componente
└─ div.form-range[.form-range-disabled]   position: relative · **width 100%** · height **2em = 32**
   │                                   margin: 0 auto **3rem** (48 sotto)      core.css:6462-6465
   ├─ input[type=range]                width 100% · height **1.5rem = 24** · padding 0
   │  │                                background transparent · appearance none  core.css:6363-6371
   │  ├─ ::-webkit-slider-runnable-track   **la traccia grigia**: height 0.2rem, bg **#ADB5BD**,
   │  │                                    radius 1rem                          core.css:6406-6414
   │  │                                    misurata al pixel: **4px** di altezza, top a **10** dal box
   │  └─ ::-webkit-slider-thumb           **il pomello**: 24 × 24, bg **#0047BB**, radius 1.5rem,
   │                                       margin-top −0.45rem, transition .15s  core.css:6389-6400
   │                                       misurato al pixel: disco **24×24 #0047BB**
   ├─ output.form-range-rangeBubble    **l'etichetta del valore**: absolute, top **−32** (=−100%),
   │                                   left scritto **inline dal JS**, transform translateX(−50%)
   │                                   **14 / 20 / 600** #0047BB · padding 4/12 · radius 4 · bg **none**
   │                                   box misurato **41.56 × 28**              core.css:6471-6481
   └─ div.form-range-track             **la parte riempita**: absolute, bg **#0047BB**,
      │                                height 0.4rem, radius 0.4rem, top calc(50% − 0.4rem)
      │                                width scritta **inline dal JS**          core.css:6483-6489
      │                                misurata al pixel: **6px** di altezza, top a **10** dal box
      └─ ::after (solo `.form-range-disabled`)   disco **24×24 #ADB5BD**, radius 50px,
                                       right −1.25rem, top −0.65rem, z-index 3  core.css:6491-6503
```

**Il JS che li muove è del kit**, `utilita.js:973-1005` (`rangeBar()`), e scrive **due stringhe
inline** a ogni `input` e al caricamento:

```js
rangeBubble.style.left  = 'calc(' + newVal + '% + ' + (8 - newVal*0.25) + 'px)';   // :997
track.style.width       = 'calc(' + range.value + '% + ' + (-(value/100)) + 'rem)'; // :1003
```

Misurato, `style` letto dal DOM: `#range0` → `width: calc(25% - 0.25rem)` e
`left: calc(25% + 1.75px)`; `#range1` → `calc(75% - 0.75rem)` / `calc(75% - 10.75px)`;
`#range2` → `calc(50% - 0.5rem)` / `calc(50% - 4.5px)`. Il commento del kit dice
«calcoli basati empiricamente sulle dimensioni della thumb»: **la correzione è empirica, non
geometrica** — è una retta `8 − 0.25·v` che approssima il rientro del pomello.

## 2.2 Geometria e resa al pixel, misurate

Scansione run-length del PNG a 4x, `range0_1200.png` (valore 25):

```
riga y=66 (centro del pomello):   x[0..1067] #ffffff | x[1068..1163] 96 subpx **#0047bb** | x[1164..] #ffffff
colonna x=400 (zona riempita):    y[0..39] #ffffff | y[40..63] 24 subpx **#0047bb** | y[64..] #ffffff
colonna x=3000 (zona vuota):      y[0..39] #ffffff | y[40..55] 16 subpx **#adb5bd** | y[56..] #ffffff
colonna x=1115 (centro pomello):  y[0..11] #ffffff | y[12..107] 96 subpx **#0047bb** | y[108..] #ffffff
```

| elemento | misura al pixel | ancora |
|---|---|---|
| pomello | **24 × 24** pieno `#0047BB`, tondo | `core.css:6389-6400` |
| traccia riempita (`.form-range-track`) | **6** di altezza, `#0047BB`, top a **10** dal bordo alto del `.form-range` | `core.css:6483-6489` |
| traccia vuota (`::-webkit-slider-runnable-track`) | **4** di altezza, `#ADB5BD`, stesso top **10** | `core.css:6406-6414` |
| bolla | 41.56 × 28, `top: −32` (tutta **sopra** il box dello slider) | `core.css:6471-6481` |

> **Le due tracce non hanno la stessa altezza e non sono concentriche.** La riempita è **6**, la
> vuota è **4**, e **condividono il bordo alto** (entrambe a y=10), non il centro: la parte
> riempita sporge di 2px **solo in basso**. È l'effetto di due meccanismi indipendenti — `top:
> calc(50% - 0.4rem)` su un box da 32 contro il centraggio automatico dello pseudo-elemento
> dentro un input da 24. Chi in Figma disegna una traccia sola con un riempimento sopra ottiene
> due rettangoli concentrici, che è **più pulito del kit e quindi infedele**.

## 2.3 Cosa varia col breakpoint — **niente**

| proprietà | 375 | 414 | 768 | 900 | 992 | 1200 |
|---|---|---|---|---|---|---|
| `.form-range` **width** | 317 | 356 | 670 | 670 | 890 | 1090 |
| `.form-range` height | **32** | 32 | 32 | 32 | 32 | 32 |
| `input` height | **24** | 24 | 24 | 24 | 24 | 24 |
| `.form-range-track` height | **6.39** | 6.39 | 6.39 | 6.39 | 6.39 | 6.39 |
| bolla w × h | **41.56 × 28** | idem | idem | idem | idem | idem |
| `label` height | **24** | 24 | 24 | 24 | 24 | 24 |
| `.container-range-slider` height | **81** | 81 | 81 | 81 | 81 | 81 |

La `width` è **fluida** (`width: 100%`) e segue il contenitore: 317 e 356 a xs sono la colonna
della demo, non un numero del componente. La `width` del `.form-range-track` è una **percentuale
del valore**, non una misura.

**Secondo controllo, indipendente e più forte**: camminando `document.styleSheets` e
raccogliendo **tutte** le regole dentro una `@media` che matchano almeno un nodo della catena,
ne restano **due**:

```
@print                                 [bootstrap] *, ::before, ::after { … }
@(prefers-reduced-motion: reduce)      core.css:6515-6520   .form-range … ::-webkit-slider-thumb { transition: none }
```

> **Lo slider non ha NESSUNA regola responsive di larghezza, in nessun foglio.** Le due `@media`
> che lo toccano sono `print` e `prefers-reduced-motion`. Un asse `breakpoint` su questa famiglia
> non ha niente da rappresentare.

## 2.4 Stati che esistono davvero

| stato | misurato | ancora |
|---|---|---|
| **default** | pomello `#0047BB` 24×24, traccia riempita `#0047BB` 6, vuota `#ADB5BD` 4 | §2.2 |
| **focus** | **`box-shadow: 0 0 0 1px #fff, 0 0 0 0.25rem #E47701`** sul pomello. Misurato a 4x: **1px di bianco** poi **3px di `#E47701`** attorno al disco (subpixel: bianco 3, arancio 12) — e `outline` resta **`none`**, quindi **non occupa spazio** | `core.css:1457-1460` |
| **hover** | **niente**: solo `cursor: pointer`. Confronto pixel prima/dopo un `mouse.move` reale sul pomello: gli istogrammi coincidono (3589 `#0047bb`, `#e47701` assente) | `core.css:6456-6459` |
| **active** (`:active`) | `background-color: #0047bb` — **identico al default**: regola **inerte** | `core.css:6402-6404` |
| **disabled** | `pointer-events: none`; pomello nativo **`#ADB5BD`**; **il `.form-range-track` resta BLU** e sopra al pomello compare il disco grigio `::after` 24×24. Misurato: riga y=66 di `range2_1200.png` dà `#adb5bd` da x=2132 a 2227 (96 subpixel = 24px) e la colonna x=400 dà `#0047bb` | `core.css:6442-6453`, `6491-6503` |
| **cambio di valore** | tastiera `ArrowRight` su `#range0`: valore 25 → **50**, `track.style.width` → `calc(50% - 0.5rem)` (537px), `bubble.style.left` → `calc(50% - 4.5px)`, testo bolla → «50». Il JS del kit reagisce all'evento `input` | `utilita.js:981-983` |

> **Il disabilitato del kit è incoerente, e va riprodotto così com'è.** Il pomello diventa
> grigio ma **la parte riempita resta `#0047BB`**: nessuna regola tocca `.form-range-track`
> quando c'è `.form-range-disabled`, che si limita ad aggiungere il disco `::after`. Il
> risultato è uno slider grigio-sul-blu. Chi in Figma «sistema» la traccia a grigio nello stato
> disabled diverge dal kit.

## 2.5 Esiste nel markup, nel CSS o nel JS, ma **non nel render**

1. **I 15 `<option>` dei `<datalist>`** — §2.0. Zero pixel, zero box, con controllo positivo.
2. **Due `<datalist>` su tre non sono nemmeno agganciati** (`list="marcator0"`, `"marcator1"`):
   `input.list` = **null**. Difetto del kit.
3. **`.form-range-rangeBubble::after`** — 10 righe **commentate** in `core.css:6505-6514`: un
   triangolino/puntino sotto la bolla che l'autore ha tolto. Non rende.
4. **Il blocco `:focus::-webkit-slider-thumb` di `core.css:6378-6384`** è **commentato**
   (`box-shadow … orange`); quello che rende davvero è il gemello **non** commentato di
   `core.css:1457-1460`, in un'altra sezione del foglio. **Due regole quasi identiche, una sola
   viva.**
5. **Tutte le regole `-moz-*`** (`::-moz-range-thumb`, `::-moz-range-track`,
   `::-moz-focus-outer`, `core.css:6416-6440`, `6451-6453`): duplicano le `-webkit-` e in
   Chromium non rendono. Non sono un secondo stato.
6. **`.container-range-slider`**: **zero regole CSS** in tutto il kit — è un contenitore di
   markup puro. Le sue misure (81 di altezza) sono somme dei figli e delle utility `.mb-3`/`.mb-4`.
7. **`getComputedStyle(el, '::-webkit-slider-thumb')` è inutilizzabile**: Chromium restituisce
   il box dell'host (1090 × 24), non quello dello pseudo-elemento. Le misure del pomello di
   questo documento vengono **tutte** dalla scansione pixel.

## 2.6 Divergenze che mi aspetto sul lato Figma — `.atom/slider-item`, 4 istanze

1. **`.atom/slider-item` non ha un'ancora nel kit, e va ritirato.** L'`<option>` non rende
   (§2.0), i tick non esistono, e su due slider su tre il datalist non è nemmeno collegato.
   Se le 4 istanze sono i quattro marcatori `0/25/50/75` di uno slider Figma, stanno disegnando
   **qualcosa che nessun browser mostra**. Prima del ritiro vale la regola dell'ancora al
   contrario: cercare se quelle istanze rendono un **tick di un altro componente** (progress,
   stepper) — dentro `.form-range` non c'è.
2. **Un asse `breakpoint` sullo slider.** Non ha niente da rappresentare: **zero** regole
   responsive in tutti i fogli (§2.3), e le sole due `@media` sono `print` e
   `prefers-reduced-motion`. La larghezza è **FILL**, non quattro numeri.
3. **Le due tracce disegnate concentriche.** Sono **6** e **4** e condividono il **bordo alto**,
   non il centro (§2.2).
4. **Il pomello con un bordo bianco.** Non ce l'ha: `border: 0`. Il cerchio bianco che si vede
   attorno al pomello **in stato focus** è la prima delle due ombre
   (`0 0 0 1px #fff`), non un bordo — quindi in default non c'è.
5. **La bolla con un fondo.** `background: none`, **trasparente**: è solo testo **14/20/600
   `#0047BB`** con padding 4/12 e un `border-radius: 4` che **non si vede**. Se in Figma ha una
   pillola blu o bianca, diverge.
6. **La bolla posizionata dentro lo slider.** È `top: -100%` su un box da 32 → **−32**, cioè
   **interamente sopra** il box del `.form-range`, e sborda nello spazio del `label`. In Figma è
   uno strato `layoutPositioning: 'ABSOLUTE'` dentro il genitore auto-layout, non una riga.
7. **Lo stato disabled con la traccia grigia.** Nel kit la parte riempita **resta blu** (§2.4).
8. **Un `hover`.** Non esiste: solo `cursor`.
9. **Il focus come `outline`.** È un `box-shadow` a **due strati** (1px `#FFFFFF` + 4px
   `#E47701`, di cui **3 visibili**), che non occupa spazio. E la regola viva sta in
   `core.css:1457`, non nella sezione `.form-range`: chi cerca il focus dello slider vicino allo
   slider trova la copia **commentata**.
10. **L'etichetta `label.control-label`**: **14 / 24 / 400**, non 16. Il `margin-bottom: 24` viene
    dalla classe `.mb-4` del **markup**, non dal componente.

---

# 3. `.atom/table/caption` — la didascalia della tabella

## 3.0 Risposta secca: **`caption-bottom` esiste, è del kit, e rende — su 4 delle 5 occorrenze**

| | |
|---|---|
| `caption-bottom` nel CSS | **6 regole** in `core.min.css` (0 in Bootstrap, 0 nei vendor) |
| `caption-bottom` nel markup | **8 nodi** sulla pagina renderizzata: **4 `<caption>`** + **4 `<figcaption>`** |
| rende? | **sì**: `caption-side: bottom` calcolato, e il box misurato **sotto l'ultima riga** |

Prova di posizione, misurata e non letta — confronto fra il rect della caption e il rect
dell'ultima `<tr>`, @1200:

| # | classi | `caption-side` | top caption | bottom ultima riga | verdetto |
|---|---|---|---|---|---|
| 0 | `caption caption-light caption-bottom` | **bottom** | 8205.98 | 8205.48 | **SOTTO** |
| 1 | `caption caption-light` | **top** | 8318.98 | (prima riga a 8431.48) | **SOPRA** |
| 2 | `caption caption-light caption-bottom fw-regular` | **bottom** | 8999.98 | 8999.48 | **SOTTO** |
| 3 | `caption caption-bottom` | **bottom** | 9410.91 | 9410.41 | **SOTTO** |
| 4 | `caption caption-light caption-bottom` | **bottom** | 11601.75 | 11601.25 | **SOTTO** |

**Controllo positivo/negativo nella stessa passata**: togliendo `caption-bottom` alla #0 e
aggiungendola alla #1, e rimisurando subito, le due si **scambiano** tutte e sei le proprietà —

| | `caption-side` | padding | bordi | altezza |
|---|---|---|---|---|
| #0 con `caption-bottom` | bottom | **16/24/16/24** | left/right/bottom **1px #C6C6C9** | 57 |
| #0 senza (dopo il toggle) | **top** | **8/0/8/0** | **nessuno** | **40** |
| #1 senza `caption-bottom` | top | 8/0/8/0 | nessuno | 112 |
| #1 con (dopo il toggle) | **bottom** | **16/24/16/24** | **1px #C6C6C9** | **129** |

> **`caption-bottom` non è «la caption in basso»: è un pacchetto di quattro cose che viaggiano
> insieme** — `caption-side: bottom`, padding 16/24 (invece di 8/0), fondo `#F5F5F7` (invece di
> trasparente), e i tre bordi 1px `#C6C6C9` che chiudono la cornice della tabella. Modellarne una
> senza le altre sposta il testo di 16px e lascia la cornice aperta.

## 3.1 Dove sta il markup, chi lo include

| | |
|---|---|
| `<caption class="caption">` in tutto il kit | **5** — `pills-light-genericform-table.html:20, 56, 92, 121, **554**` |
| `<caption>` senza classi | **1** — `cerca-risultati-luoghi.shtml:307`, **produzione** |
| `<figcaption>` con `caption-bottom` | **5** — stesso include, righe 351, 510, 548, 591 (+1) |
| chi include `pills-light-genericform-table.html` | **una sola pagina**: `pages/ui-elements-form.shtml:123` — **demo** |
| `caption-bottom` nei CSS d'app | **0** |

> **Il compito ne cita quattro (righe 20, 56, 92, 121): ce n'è una quinta, a riga 554**, in fondo
> allo stesso file, su una tabella con `<colgroup>` e intestazioni multiple. Il DOM renderizzato
> ne conta **5**, non 4. È la stessa forma della #4 con contenuto più lungo.

## 3.2 Sono cinque tabelle diverse o cinque rese della stessa?

**Cinque tabelle diverse, ma tre sole forme di caption**, e il discriminante è il **paio di
classi**, non la tabella:

| # | riga | classi caption | classi tabella | forma | contenuto |
|---|---|---|---|---|---|
| 0 | :20 | `caption caption-light caption-bottom` | `table table-hover table-bordered` | **A** bottom bianca | 1 riga, 600 |
| 1 | :56 | `caption caption-light` | `table table-hover table-bordered` | **B** top | titolo 600 + `<br>` + `<span class="fw-regular">` lungo |
| 2 | :92 | `caption caption-light caption-bottom **fw-regular**` | `table table-hover table-bordered` | **A**, peso 400 | 1 riga |
| 3 | :121 | `caption caption-bottom` *(senza `-light`)* | `table table-bordered` | **C** bottom **grigia** | 1 riga, 600 |
| 4 | :554 | `caption caption-light caption-bottom` | `table table-bordered` | **A** | `<strong>` + `<br>` + `<span class="fw-regular">` |

**Le tre forme, misurate @1200:**

| | **A** (`-light -bottom`) | **B** (solo `-light`) | **C** (`-bottom` senza `-light`) |
|---|---|---|---|
| `caption-side` | **bottom** | **top** | **bottom** |
| padding | **16 / 24 / 16 / 24** | **8 / 0 / 8 / 0** | 16 / 24 / 16 / 24 |
| `background-color` | **#FFFFFF** | **#FFFFFF** | **#F5F5F7** |
| bordo alto | 0 | 0 (**1px #C6C6C9 sotto 768**, §3.4) | 0 |
| bordi left/right/bottom | **1px #C6C6C9** | **nessuno** | 1px #C6C6C9 |
| altezza (1 riga) | **57** = 16+24+16+1 | **40** = 8+24+8 | **57** |
| tipografia | **16 / 24 / 600** `#1A1C1E` | 16 / 24 / 600 `#1A1C1E` | 16 / 24 / 600 `#1A1C1E` |
| `text-align` | **left** | left | left |
| `display` | `table-caption` | `table-caption` | `table-caption` |

**Sonda sintetica, nella stessa passata**: un `<caption>` **nudo** (nessuna classe) e lo stesso
nodo con `class="caption"` danno **misure identiche** — 40 di altezza, padding 8/0, fondo
**trasparente**, 16/24/**600** `#1A1C1E`.

> **La classe `.caption` non porta niente che l'elemento `caption` non abbia già.** La regola è
> `core.css:11805-11809` — `caption, .caption { color:#1a1c1e; font-weight:600 }` — cioè un
> selettore doppio in cui il primo termine copre già tutti i `<caption>`. **`class="caption"`
> serve solo ai `<figcaption>`, che non sono `caption`.** L'unica differenza fra il nudo e la
> forma A/B è il fondo bianco, che viene da **`.caption-light`** (`core.css:11849-11852`).

## 3.3 La catena, e chi porta cosa

```
div.table-wrap.table-responsive     overflow-x: **auto** — misurato a tutte e 6 le larghezze
│                                   a xs il wrap è 317 e la tabella 505/615/779/644: **scorre**
└─ table.table[.table-hover].table-bordered
   │   border-collapse: **collapse**  ·  bordo celle 1px #C6C6C9   core.css:11786-11794
   ├─ caption.caption[.caption-light][.caption-bottom][.fw-regular]
   │     display: table-caption  ·  width = **larghezza della TABELLA**, non del wrap
   │     UA + bootstrap.css: padding 8/0, color #777, text-align left
   │     core.css:11805-11809   caption, .caption            { color:#1a1c1e; font-weight:600 }
   │     core.css:11815-11822   caption.caption-bottom       { color:#1a1c1e; background:#f5f5f7;
   │                                                           caption-side:bottom;
   │                                                           border-top:none; border-top:1px solid #c6c6c9 }
   │     core.css:11824-11827   caption.caption-bottom       { padding: 16px 24px }
   │     core.css:11849-11852   caption.caption-light        { background-color: #fff }
   │     core.css:11854-11857   .table-bordered caption.caption-bottom
   │                                                         { border:1px solid #c6c6c9; border-top:0 }
   │     core.css:13562-13565   @(max-width:767)  .table-bordered caption
   │                                                         { border:none; border-top:1px solid #c6c6c9 }
   │     ├─ strong               700 (dal `b, strong` di Bootstrap)
   │     ├─ br                   box di riga 0 × 20
   │     └─ span.fw-regular      **400** (`core.css` .fw-regular, `!important`)
   ├─ thead > tr > th            padding **24** · bg #F5F5F7 · line-height 24    core.css:13550-13560
   └─ tbody > tr > td            padding **24** · border-top none
```

> **Il `border-top` della caption è scritto due volte di fila nella stessa regola**
> (`core.css:11819` `border-top: none;` poi `:11820` `border-top: 1px solid #c6c6c9;`), e poi
> **azzerato** dalla regola più specifica `core.css:11856` (`.table-bordered caption.caption-bottom`).
> Misurato: `border-top-width` = **0px**. La riga grigia che si vede fra la tabella e la caption
> **non è della caption**: è il `border-bottom` dell'**ultima cella** (misurato: 1px `#C6C6C9`
> a 1200, **0px a 375**). Chi la modella come bordo alto della didascalia sbaglia proprietario —
> e a xs disegna una riga che il kit non disegna.

## 3.4 Cosa varia col breakpoint — **una sola regola, e colpisce l'unica caption che non ha `caption-bottom`**

Censimento dal browser: le regole dentro una `@media` che matchano un `<caption>` o un
`<figcaption>` sono **due**, di cui una è `print`. La sola vera:

```
@(max-width: 767px)   core.css:13562-13565
   .table-bordered caption { border: none; border-top: 1px solid #c6c6c9 }
```

Diff completo su tutte e 5 le caption × 6 larghezze — le proprietà che cambiano sono:

| # | proprietà | 375 | 414 | 768 | 900 | 992 | 1200 |
|---|---|---|---|---|---|---|---|
| 0,2,3,4 | `width` | = larghezza tabella | | 670 | 670 | 890 | 1090 |
| 0,2,3 | **tutto il resto** | — | — | — | — | — | — |
| 4 | `height` (riflusso) | 129 | 129 | 129 | 129 | 105 | 105 |
| **1** | **`border-top`** | **1px solid #C6C6C9** | **1px** | **0 none** | 0 | 0 | 0 |
| **1** | `height` (riflusso + bordo) | 185 | 185 | 160 | 160 | 136 | 112 |

> **La sola regola responsive del kit sulle caption è inerte su 4 caption su 5.** Perché
> `@media` **non aggiunge specificità**: `.table-bordered caption` vale (0,2,1) e perde contro
> `.table-bordered caption.caption-bottom` (0,3,1) di `core.css:11854`, che non sta in nessuna
> `@media`. L'unica caption su cui la regola atterra è la **#1**, che è la sola **senza**
> `caption-bottom` — cioè quella in alto. Risultato misurato: **a xs, e solo a xs, la caption in
> alto guadagna una riga grigia sopra di sé**; le quattro in basso non cambiano di un pixel.
>
> È il rovescio esatto della trappola del `text-align` della modale: lì una proprietà che
> *sembrava* del componente era del contenitore; qui una regola che *sembra* per tutta la
> famiglia ne raggiunge una sola, e **il conteggio delle regole non basta: bisogna misurare su
> quale nodo atterrano**.

**Il secondo effetto di breakpoint non è della caption ma si vede su di lei**: a ≤767 l'ultima
riga della tabella perde il suo `border-bottom` (misurato: 1px `#C6C6C9` a 1200 → **0px** a 375),
per una regola di **Bootstrap** —
`@media screen and (max-width:767px) .table-responsive > .table-bordered > tbody > tr:last-child > td/th { border-bottom: 0 }`.
Quindi a xs **sparisce la riga di separazione fra tabella e caption in basso**, e la cornice
della caption resta aperta in alto.

**Larghezza: la caption è larga quanto la TABELLA, non quanto il contenitore.** Misurato:

| | 375 | 414 | 768 | 900 | 992 | 1200 |
|---|---|---|---|---|---|---|
| `.table-wrap` w | 317 | 356 | 670 | 670 | 890 | 1090 |
| `table` w (#0) | **505.17** | **505.17** | 670 | 670 | 890 | 1090 |
| `caption` w (#0) | **505.17** | **505.17** | 670 | 670 | 890 | 1090 |

A xs la tabella **sborda** e scorre dentro `.table-responsive` (misurato `overflow-x: auto`), e
**la caption scorre con lei** — non si accorcia, non va a capo diversamente.

## 3.5 I `<figcaption>`: stessa classe, **meccanismo completamente diverso**

`caption-bottom` compare anche su 5 `<figcaption>` dentro `.figure-table`. **`caption-side` non
esiste per un `<figcaption>`** (è una proprietà solo per tabelle): lì il «basso» lo fanno un
**margine negativo** e un `flex-direction: column-reverse` nel markup.

| # | classi | rect @1200 | padding | margin | fondo | bordo alto | tipografia |
|---|---|---|---|---|---|---|---|
| 0 | `figcaption caption-bottom` | 1090 × 121 | 16/24/16/24 | **−24 / 0 / 24 / 0** | **#F5F5F7** | 0 | 16 / **22** / **400** |
| 1 | `figcaption` | 1090 × 104 | 0/0/**8**/0 | 0 | trasparente | 0 | 16 / 24 / 400 |
| 2 | `figcaption figcaption-light caption-bottom` | 1090 × 77 | 16/**0**/16/**0** | −24 / 0 / 24 / 0 | #FFFFFF | 1px **trasparente** | 16 / 22 / 400 |
| 3 | + `.note` | 1090 × 77 | 16/0/16/0 | −24 / 0 / 24 / 0 | #FFFFFF | 1px trasparente | **12** / 22 / 400 |
| 4 | dentro `figure-table-bordered **flex flex-column-reverse**` | 1090 × 55 | 16/24/16/24 | −24 / 0 / 24 / 0 | #FFFFFF | 0 | 16 / 22 / 400 |

Ancore: `core.css:11811-11813` (`.figure-table .figcaption { padding-bottom: .5rem }`),
`11829-11832` (senza `-bordered`: padding `16px 0` e `border-top-color: transparent`),
`11838-11846` (`text-align:left; font-weight:400; line-height:1.375rem` **e** `margin-top:-24px;
margin-bottom:24px`), `11854-11857`.

> **Un `<figcaption>` con `caption-bottom` non ha 600 di peso e non ha 24 di interlinea: ha
> 400 e 22.** E il suo «attaccarsi alla tabella» è un **margin-top: −24** — un margine negativo,
> che come sempre *sposta e accorcia* (lezione dello stepper). In Figma la caption di tabella e
> la caption di figura **non sono la stessa cosa**, nonostante condividano la classe.

## 3.6 Stati ed elementi che non rendono

1. **`.caption` non fa niente** (§3.2): il selettore `caption, .caption` copre già tutti i
   `<caption>` per tag. La classe è ridondante su ogni `<caption>` del kit.
2. **Il `border-top: none` di `core.css:11819`** viene sovrascritto dalla riga **successiva**
   della stessa regola. Due dichiarazioni, una viva.
3. **`/*.caption.caption-bottom { text-align:right; font-style:italic }*/`** —
   `core.css:11834-11837`, **commentata**. Nessuna caption è a destra o in corsivo.
4. **`border-top-color: transparent`** sui figcaption di `.figure-table` non-bordered
   (`core.css:11831`): il bordo c'è (1px) ma è invisibile. **Occupa 1px di altezza senza
   colorarlo.**
5. **`</span>` di troppo** in `pills-light-genericform-table.html:121`
   (`…sanitari</span></caption>`) senza `<span>` aperto: scartato dal parser.
6. **Nessuno stato interattivo.** `.table-hover` colora le `<tr>`, **non la caption**: la caption
   non è dentro un `<tr>`. Nessuna regola `:hover`, `:focus` o `:active` in tutti i fogli nomina
   `caption`.
7. **La caption di produzione è nuda.** `cerca-risultati-luoghi.shtml:307` su una
   `table table-striped`: 1140 × **40**, padding **8/0**, `caption-side: **top**`, fondo
   **trasparente**, 16/24/600 `#1A1C1E`. È **la forma B senza `caption-light`** — cioè una
   sesta combinazione, che nella demo non c'è.

## 3.7 Divergenze che mi aspetto sul lato Figma — `.atom/table/caption`, 4 istanze

1. **Il template Code Connect dichiara una divergenza su `placement=bottom` (`caption-bottom`):
   la classe esiste, è del kit, ed è la forma dominante.** 6 regole in `core.min.css`, 8 nodi
   nel markup renderizzato, `caption-side: bottom` misurato e box sotto l'ultima riga su 4
   caption su 5, con toggle di controllo. **La divergenza va chiusa dal lato Figma, non dal
   lato kit.**
2. **Le forme sono tre (A/B/C), non due, e il discriminante è un paio di classi ortogonali.**
   `caption-bottom` (posizione + padding + bordi) e `caption-light` (fondo bianco contro
   `#F5F5F7`) sono **due domande indipendenti** → due assi, non quattro varianti enumerate.
   La combinazione «top + grigia» **non esiste nel markup** ma è la resa di default
   (`caption-bottom` porta il grigio, quindi senza di lui il fondo è **trasparente**, non grigio).
3. **Un asse `breakpoint` a 4 valori è quasi tutto vuoto.** Nulla cambia con la larghezza sulle
   4 caption `caption-bottom`. Sull'unica caption **top** cambia **una** proprietà a **767**:
   compare un `border-top: 1px #C6C6C9`. Le bande vere sono **due**, e riguardano **una forma
   su tre**.
4. **Il padding modellato come uno solo.** È **16/24** con `caption-bottom` e **8/0** senza —
   e gli 8/0 vengono da **Bootstrap**, non dal kit (`caption { padding-top:8; padding-bottom:8 }`).
5. **Il colore del testo.** **`#1A1C1E`** e peso **600**, che il kit impone sovrascrivendo il
   `#777777` di Bootstrap (`core.css:11806-11808`). Se in Figma è grigio, è il valore vendor.
6. **La riga grigia sopra la caption bassa modellata come bordo della caption.** Non lo è: è il
   `border-bottom` dell'**ultima cella**, e **a xs sparisce** (regola responsive di Bootstrap).
   Il `border-top` della caption è misurato **0**.
7. **I tre bordi laterali.** `caption-bottom` dentro `.table-bordered` porta **left, right e
   bottom** a 1px `#C6C6C9` e **top a 0**: è una cornice a U che chiude quella della tabella.
   Un bordo su quattro lati chiude due volte la stessa riga.
8. **Il fondo `#F5F5F7`.** È lo stesso grigio del `<th>` (`core.css:13560`): la caption bassa
   senza `-light` è **una fascia dello stesso colore dell'intestazione**. Con `.caption-light`
   diventa `#FFFFFF` — e **il bianco è il caso più frequente nel kit** (4 occorrenze su 5).
9. **La larghezza.** La caption è larga **quanto la tabella**, non quanto il contenitore: a xs
   sborda e **scorre** dentro `.table-responsive`. Un componente a larghezza FILL del wrap
   sbaglia la banda xs.
10. **`text-align`.** Sempre **left**, in tutte le forme, a tutte le larghezze. La regola che lo
    metteva a `right` in corsivo è **commentata**.
11. **Il peso del testo interno.** La caption è **600**, ma `<span class="fw-regular">` porta i
    figli a **400** e `<strong>` a **700**: nelle forme multi-riga convivono **tre pesi** nello
    stesso blocco. Se in Figma è un TEXT a peso unico, le forme B e #4 non si possono comporre.
12. **`<figcaption>` modellato con lo stesso componente.** È **16/22/400** (non 16/24/600), ha
    `margin-top: -24px` e `margin-bottom: 24px`, e in un caso è messo in basso da un
    `flex-column-reverse` nel markup. **Stessa classe, copertura diversa** — è la lezione di
    `.atom/accordion-header/VOL`.
13. **La classe `.caption` come portatrice di stile.** Non lo è: `caption, .caption` copre già
    ogni `<caption>` per tag. Se la descrizione Figma ancora il componente a `.caption`,
    l'ancora è corretta ma **debole**: il selettore che decide è il **tag**.

---

## 4. Trappole trovate (tutte e tre le famiglie)

**Un «non renderizza» vale solo se nella stessa passata qualcosa di simile renderizza.** Per
l'`<option>` del datalist ho costruito **due** controlli: un `<option>` dentro un `<select>`
(anche lui 0×0 — utile ma debole, perché anche lui è nascosto) e un `<option>` **appeso a un
`<div>`**, che misura **14.28 × 25**. Solo il secondo prova che l'elemento sa renderizzare, e
quindi che lo zero è del **contesto**, non del tipo.

**L'ancora dichiarata può essere la copia più debole delle due.** Per la card wizard l'include
citato è quello della demo — una pagina; quello che il kit rende davvero è **inline dentro
l'offcanvas**, su cinquanta pagine, **con una classe in più che ne cambia sette proprietà**.
Cercare per nome file avrebbe trovato solo il primo: la ricerca che conta è **per classe, nei
markup**, e poi «chi include chi» risalito fino alle pagine.

**Una classe può avere zero regole.** `panel-cards-wizard` e `slider-item`: zero, con
`panel-cards` a 196 e `panel-cards-basic` a 13 come controllo positivo nella stessa chiamata.
Una famiglia Figma costruita su una classe di questo tipo sta modellando **un contenuto**, non
un componente — ed è la forma più costosa di doppione, perché ogni fix si paga due volte.

**Una regola dentro `@media` può essere inerte perché `@media` non aggiunge specificità.**
`@(max-width:767) .table-bordered caption` perde contro `.table-bordered caption.caption-bottom`,
che non è in nessuna media query: la sola regola responsive delle caption atterra su **1 nodo su
5**. Contare le regole non basta; bisogna **misurare su quale nodo vincono**.

**Un bordo che si vede può appartenere al vicino.** La riga grigia fra tabella e caption bassa è
il `border-bottom` dell'ultima cella, non il `border-top` della caption (misurato **0**) — e a
xs **sparisce**, per una regola di Bootstrap sulle tabelle responsive. Chi la modella dalla parte
sbagliata la disegna anche dove il kit non la disegna.

**Due regole quasi identiche, una commentata.** Il focus dello slider esiste in due copie:
`core.css:6378-6384` è **commentata** (arancione generico) e sta **dentro la sezione
`.form-range`; `core.css:1457-1460` è viva e sta 5000 righe più su, in una sezione «focus
ad-hoc». Cercare il focus vicino al componente trova la copia morta. Lo stesso vale per
`.form-range-rangeBubble::after` (commentata) e per `overflow: hidden` di `.panel-cards`
(commentato in `core.css:9019`).

**Un difetto di ortografia nel markup è invisibile finché non si interroga il DOM.**
`list="marcator0"` contro `id="marcatori0"`: `input.list` = **null**. Nessun render cambia
(i tick non si disegnano comunque), ma la relazione che il componente Figma sta modellando
**non esiste nemmeno nel modello del documento**.

**`getComputedStyle` sugli pseudo-elementi dei form nativi mente.** Chiedere
`::-webkit-slider-thumb` restituisce il box dell'**host** (1090 × 24), non quello dello
pseudo-elemento. Tutte le misure del pomello e delle due tracce di questo documento vengono dalla
**scansione pixel di uno screenshot a 4x** — l'unico giudice.

**Il padding di una famiglia può essere insieme «per variante» e «per modo».**
`.panel-cards .panel-wrap`: **24 → 16 sotto 768** (modo) **e 0 con `.panel-cards-basic`**
(variante). Il rilievo precedente aveva visto la coppia 16/24 e l'aveva chiamata variante: erano
due assi sovrapposti, e la firma che li separa è che **16 e 24 hanno una soglia** mentre lo 0 non
ce l'ha.

---

### File di lavoro (fuori dal repo)

`/tmp/claude-0/-home-user-posteit-code-connect/470f47d8-ec71-52dd-a80e-a9735448bedd/scratchpad/lotto8/`
— `lib.js` (walker condiviso, 73 proprietà + pseudo + `Range` per riga), `sanity.js` (ambiente:
font, jQuery, Bootstrap, conteggi), `rules.js` (censimento delle regole dal browser, per foglio e
per `@media`), `cascade.js` + `cellcasc.js` (cascata per proprietà, con le shorthand),
`tok.js` (conteggio dei token di classe in tutti i fogli — i controlli positivi dello zero),
`probe_wizard.js` (demo + offcanvas aperto, 6 larghezze), `hov.js` (hover reale con controllo
positivo), `probe_range.js` / `probe_range2.js` / `probe_range3.js` (option, datalist, controlli
sintetici, stati, screenshot 4x), `probe_caption.js` + `junc.js` (5 caption × 6 larghezze,
toggle di controllo, sonda sintetica, produzione), `probe_shots.js`, `pix.py` (decoder PNG e
scansione run-length, senza dipendenze), `shots/` (43 ritagli d'elemento), `wizard.json`,
`range.json`, `range2.json`, `caption.json`, `rules.json`, `cascade.json`, `sanity.json`,
`last.json`.
