# Contratto della modale del kit — misure dal DOM (05/08)

Verità = **DOM renderizzato con la modale APERTA DAVVERO**, non lettura del CSS. Le ancore
`file:riga` sono state ricavate **dopo** la misura, per la descrizione Figma.

**Metodo.** `tools/ssi_inline.py` su **tre** pagine (`/pages/ui-elements-form.shtml`,
`/pages/posteit-area/cerca/cerca-spedizioni.shtml`, `/pages/posteit-area/login/login.shtml`)
→ `python3 -m http.server 8077` dentro `kit_posteit_current/` → Playwright
(`playwright-core`, Chromium `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) →
apertura reale (clic sul `[data-toggle="modal"]` dove esiste, altrimenti
`$('#id').modal('show')`), **attesa dell'evento `shown.bs.modal` + 900 ms + 2 rAF**, poi
`getComputedStyle` + `getBoundingClientRect` su tutta la catena, pseudo-elementi compresi,
screenshot d'elemento a `deviceScaleFactor: 4` con scansione pixel.

**Font verificati**: `document.fonts` riporta Inter **300/400/600/700 `loaded`**, `body` =
`Inter, sans-serif`, `html` = 16px, e «Modale base Sottotitolo» misura **180.55px in Inter
contro 167.22px in sans-serif** → i font sono serviti davvero.
**JS verificato**: jQuery **3.7.1**, Bootstrap **3.4.1**
(`$.fn.modal.Constructor.VERSION`), zero `pageerror`, zero `requestfailed`. Senza questi la
modale non si apre e non ce ne si accorge.

**Larghezze**: 375, 414, 768, 900, 992, 1100, 1200, 1400 (due per breakpoint), viewport 900
di altezza salvo dove indicato.

---

## 0. Quante forme sono davvero: **quattro esemplari, tre forme, due sole sorgenti di header**

| # | esemplare | classi radice | dialog | header | footer | dove |
|---|---|---|---|---|---|---|
| 1 | **base** | `.modal.fade` | `.modal-dialog` | sì, **giallo** `#EEDC00`, con `h2.modal-title` | sì (2 bottoni) | `pills-light-genericform-modal.html:46-72` — **demo** |
| 2 | **large** | `.modal.fade` | `.modal-dialog.modal-lg` | sì, **giallo**, con `h2.modal-title` | sì (2 bottoni), dentro un `<form>` | `pills-light-genericform-modal.html:76-103` — **demo** |
| 3 | **basic** | `.modal.modal-basic.fade` | `.modal-dialog.modal-lg` | sì, **trasparente**, con `span.kind` (nessun `.modal-title`) | **no** | `cerca-spedizioni.shtml:1110-1203` — **produzione** |
| 4 | **senza header** | `.modal.fade` | `.modal-dialog` | **assente** | sì (1 bottone) | `login.shtml:230-246` — **produzione** |

**1 e 2 sono lo stesso componente**: differiscono per la sola classe `.modal-lg` sul dialog
(che è larghezza, §8) e per il contenuto del body. Diff completo delle proprietà calcolate su
`.modal`, `.modal-content`, `.modal-header`, `.close`, `.modal-title`, `.modal-footer` e i
due bottoni: **zero differenze** a tutte e 8 le larghezze tranne le `width` (che discendono
dal dialog). `.modal-lg` **non è una variante di forma: è un valore di larghezza.**

**Le forme vere sono tre**, e si distinguono per l'header: **header giallo** (1-2), **header
trasparente `.modal-basic`** (3), **nessun header** (4).

> **L'header giallo non è reso da nessuna pagina di produzione.** `#EEDC00` compare solo nei
> due esemplari della demo. La modale che una pagina di produzione rende davvero ha l'header
> trasparente (`cerca-spedizioni`) oppure non ce l'ha (`login`). Per la direttiva del 04/08
> la demo è la fonte di verità e l'header giallo si modella — ma è **un'ancora debole, e va
> dichiarata**, non un fatto di produzione.

---

## 1. Dove sta il markup, chi lo include, e la forza dell'ancora

| | |
|---|---|
| `class="modal"` in **tutto** il kit | **4** occorrenze, quelle della tabella §0 |
| chi include `pills-light-genericform-modal.html` | **una sola pagina**: `pages/ui-elements-form.shtml:129` |
| `[data-toggle="modal"]` in tutto il kit | **6**, in 4 file |
| trigger sulla pagina che ospita `#modal-up-01` | **zero** — misurato: `document.querySelectorAll('[data-toggle="modal"]').length` = **0** su `cerca-spedizioni`, con **1** `.modal` nel DOM |
| chi include `cards-default-up.html` (dove stanno i 2 trigger di `#modal-up-01`) | **nessuno** — zero direttive `#include` che lo nominino |
| regole CSS che nominano `.modal*`, contate **dal browser** su tutti i fogli | **bootstrap.min.css: 25** · **core.min.css: 9** · slick/accessible-slick/inline: **0** |

Il conteggio 25/9 è identico sulle **tre** pagine: nessun CSS d'app (`cerca.css`, `myp.css`,
`milano-cortina.css`, `posteid.css`) tocca la modale — verificato anche per `grep`: zero
occorrenze di `.modal` in tutti e quattro.

Le **9** regole del kit sono, per intero:

```
core.css:9764-9768   .modal                       { border-radius: 8px }
core.css:9770-9776   .modal-header                { padding:16px 24px; background:#eedc00; border-radius:8px 8px 0 0 }
core.css:9778-9780   .modal-header .modal-title   { font-size: 1.625rem }
core.css:9782-9784   .modal-header .close         { margin-top: 8px }
core.css:9786-9789   .modal-header .close:focus,:hover { opacity: 1 }
core.css:9791-9794   .modal-body, .modal-footer   { padding: 16px 24px }
core.css:9796-9798   .modal-footer                { border-top: none }
core.css:9800-9804   .modal-basic .modal-header   { border-bottom:none; background:transparent; padding-bottom:8px }
core.css:9806-9808   .modal-basic .modal-body     { padding-top: 8px }
```

più **una decima riga che non nomina `.modal`** ma cambia la modale:
`core.css:8088-8091 .close, .close:hover, .close:focus { opacity: 1 }` — che annulla
l'`opacity: 0.2 / 0.5` di Bootstrap (`bootstrap.css:5824-5841`).

> **Tutto il resto della modale è Bootstrap 3.4.1 non sovrascritto**: posizione, backdrop,
> ombra, raggio del `.modal-content`, larghezze responsive, transizioni, `z-index`,
> scroll-lock, gestione del focus. Chi diverge in Figma su una di quelle proprietà non sta
> divergendo dal kit: sta divergendo da Bootstrap, e la responsabilità è diversa.

---

## 2. La catena DOM comune, e chi porta cosa

```
div.modal.fade[.modal-basic]            position:fixed  inset 0  z-index 1050          bootstrap.css:5853-5864
│                                       display:none → block all'apertura
│                                       overflow: hidden → hidden auto quando c'è .modal-open  bootstrap.css:5880-5883
│                                       opacity 0 → 1 in 0.15s linear (.fade / .fade.in)   bootstrap.css:3450-3458
│                                       **border-radius: 8px** ← KIT, e non si vede (§14.1)  core.css:9764-9768
└─ div.modal-dialog[.modal-lg]          position:relative  ← NON è il riquadro bianco: è solo il posizionatore
   │                                    width auto + margin 10  a xs                     bootstrap.css:5884-5888
   │                                    width 600 + margin 30 auto  da 768               bootstrap.css:5955-5959
   │                                    width 900 (.modal-lg)      da 992                bootstrap.css:5968-5971
   │                                    transform translateY(−25%) → 0 in 0.3s ease-out  bootstrap.css:5865-5879
   │                                    **margin-top riscritto INLINE dal JS del kit**    utilita.js:161-177
   └─ div.modal-content                 ← IL RIQUADRO BIANCO
      │                                 background #FFFFFF  •  border 1px **rgba(0,0,0,0.2)**
      │                                 **border-radius 6px**  •  background-clip: padding-box
      │                                 box-shadow 0 3px 9px rgba(0,0,0,.5) a xs, 0 5px 15px da 768
      │                                 tutto **BOOTSTRAP**                               bootstrap.css:5889-5900, 5960-5963
      ├─ div.modal-header               padding 16/24 (kit) • bg #EEDC00 (kit) • radius 8/8/0/0 (kit)
      │  │                              **border-bottom 1px #E5E5E5 ← BOOTSTRAP, il kit NON lo toglie**  bootstrap.css:5918-5921
      │  │                              ::before/::after clearfix `display:table`         bootstrap.css:6470-6494
      │  ├─ button.close                float:right  •  margin-top 8 (kit)  •  opacity 1 (kit)
      │  │  └─ span.icon > svg > use    24×24 • glifo nero 13.25×13.25 • `009a-close-m`
      │  └─ h2.modal-title              26 / **37.14** / 700  •  margin 0  •  block a piena larghezza
      ├─ div.modal-body                 padding 16/24 (kit; 8/24/16/24 se `.modal-basic`)  core.css:9791-9794, 9806-9808
      └─ div.modal-footer               padding 16/24 (kit) • text-align:right (bootstrap) • **border-top: none** (kit)
         └─ .btn + .btn                 margin-left 5  •  margin-bottom 0                 bootstrap.css:5938-5941
```

**Quattro strati, e ognuno porta una cosa diversa** — è la trappola strutturale principale:

| cosa | quale nodo | attenzione |
|---|---|---|
| la **posizione a schermo** (fixed, z-index 1050) | `.modal` | in Figma non esiste: è il livello che copre il viewport |
| il **raggio 8px del kit** | `.modal` | **inerte**: sta sul livello trasparente a schermo intero (§14.1) |
| la **centratura orizzontale** e la larghezza | `.modal-dialog` | è un `margin: … auto`, non un flex |
| la **centratura verticale** | `.modal-dialog`, ma via **JS del kit** | `margin-top` inline ricalcolato, non CSS (§10) |
| il **riquadro bianco**: fondo, bordo, **raggio 6px**, ombra | `.modal-content` | il raggio del riquadro è **6**, non 8 |
| il **giallo e il raggio 8** | `.modal-header` | 8 > 6 ⇒ agli angoli alti si vede una **falce bianca** (§13.1) |
| la **riga grigia sotto l'header** | `.modal-header` `border-bottom` | è di **Bootstrap**, `#E5E5E5`, tolta solo da `.modal-basic` |
| lo **spazio fra i due bottoni del footer** | `.btn + .btn { margin-left: 5px }` | è **5**, non 8 — ed è Bootstrap |

---

## 3. Geometria misurata — forma 1 (base, header giallo)

@1200 (identica a 768/900/992/1100/1400 salvo la larghezza del dialog):

| nodo | rect | verifica aritmetica |
|---|---|---|
| `.modal` | 1200 × 900 | = viewport |
| `.modal-dialog` | **600 × 338.14** | width da `@media(min-width:768)`; margin `280.93 / 300 / 30 / 300` |
| `.modal-content` | 600 × 338.14 | stesso box del dialog: il dialog **non ha padding** |
| `.modal-header` | **598 × 70.14** | = 16 + 37.14 + 16 + **1** di border-bottom; 598 = 600 − 1 − 1 |
| `.modal-body` | 598 × **174** | = 16 + **24** (margin-top dell'`h3`) + 30 + 8 + 72 + 8 + 16 |
| `.modal-footer` | 598 × **92** | = 16 + **60** + 16, dove 60 = bottone 52 + il suo `margin-bottom: 8` |
| `button.close` | **24 × 24.27** @(851, +24 dal bordo alto dell'header) | 24.27 = box di riga di uno `span.icon` 24 `vertical-align:middle` su `line-height:21` |
| `h2.modal-title` | **550 × 37.14** @(325, +16) | 550 = 598 − 24 − 24 |
| `.btn.btn-default` «Close» | **94.06 × 52** @y 542.06 | |
| `.btn.btn-primary` «Save changes» | **157.91 × 52** @y **546.06** | **4px più in basso del fratello** (§12.3) |

Ai due breakpoint bassi cambia **solo** ciò che discende dalla larghezza:

| | 375 | 414 | 768 | 900 | 992 | 1100 | 1200 | 1400 |
|---|---|---|---|---|---|---|---|---|
| `.modal-dialog` w | **355** | **394** | 600 | 600 | 600 | 600 | 600 | 600 |
| `.modal-dialog` h | 410.14 | 386.14 | 338.14 | 338.14 | 338.14 | 338.14 | 338.14 | 338.14 |
| `.modal-header` h | **70.14** | **70.14** | **70.14** | **70.14** | **70.14** | **70.14** | **70.14** | **70.14** |
| `.modal-footer` h | **92** | **92** | **92** | **92** | **92** | **92** | **92** | **92** |
| `.modal-body` h | 246 | 222 | 174 | 174 | 174 | 174 | 174 | 174 |

355 = 375 − 20 e 394 = 414 − 20: **a xs il dialog è fluido** (`width:auto` + `margin:10px`),
esattamente come il container (nota del 01/08). L'altezza del **body** cambia solo per
riflusso del testo; **header e footer non si muovono di un pixel a nessuna larghezza.**

### Tipografia e colori (forma 1)

| elemento | valore misurato | ancora |
|---|---|---|
| `h2.modal-title` | **26 / 37.1429 / 700**, `letter-spacing 0.16px`, `#1A1C1E`, `margin 0` | size: `core.css:9778-9780`; peso e spaziatura: `core.css:265-270, 301-307`; **line-height e margin: `bootstrap.css:5925-5928`** |
| fondo header | **`#EEDC00`** (misurato al pixel: `#eedc00` pieno) | `core.css:9772` |
| riga sotto l'header | **1px `#E5E5E5`** (misurata: 4 subpixel a 4x) | `bootstrap.css:5920` — **Bootstrap** |
| bordo del riquadro | **1px `rgba(0,0,0,0.2)`** — su backdrop rende `#575757`, su bianco renderebbe `#CCCCCC` | `bootstrap.css:5894` |
| raggio del riquadro | **6px** | `bootstrap.css:5895` |
| raggio dell'header | **8px 8px 0 0** | `core.css:9773-9775` |
| ombra | `rgba(0,0,0,0.5) 0 3px 9px` a xs, **`0 5px 15px` da 768** | `bootstrap.css:5896-5897` / `5960-5963` |
| icona di chiusura | glifo **13.25 × 13.25** `#000000` a (5, 6) dentro un box 24×24 | sprite `009a-close-m` (`viewBox 0 0 24 24`); box: `core.css:7799-7809` |
| `h3` nel body | 20 / 30 / 600, margin 24 sopra / 8 sotto | `core.css:272-281, 309-315` |
| `p` nel body | 16 / 24 / 400, `margin: 0 0 8px` | `core.css:7795-7797` |
| bottoni del footer | `.btn.btn-default` e `.btn.btn-primary`, **52** di altezza, raggio **30**, padding 2/24, 16/46/600 | famiglia bottoni |

> **Il `line-height` del titolo è un numero che nel kit non esiste.** Il kit porta l'`h2` a
> 24/36; `.modal-header .modal-title` cambia **solo** la `font-size` a 1.625rem = 26 e lascia
> a Bootstrap il moltiplicatore `1.42857143`, che ricalcola **37.1429**. Nella scala tipografica
> del kit non c'è nessun gradino 26/37.14: è un valore **derivato**, non scelto. In Figma va
> scritto così com'è e **dichiarato come derivato**, altrimenti al primo riallineamento allo
> stile `h2` l'header cambia altezza (70.14 → 69).

---

## 4. Geometria misurata — forma 2 (`.modal-basic`, header trasparente, produzione)

@1200. Le differenze rispetto alla forma 1 sono **tutte e sole** quelle prodotte dalle due
regole `core.css:9800-9808`.

| nodo | rect | note |
|---|---|---|
| `.modal-dialog.modal-lg` | **900 × 472.27** | `.modal-lg` da 992 |
| `.modal-header` | **898 × 56.27** | = 16 + 32.27 + **8** — nessun border-bottom |
| » `background-color` | **`rgba(0,0,0,0)`** | trasparente: il bianco del `.modal-content` passa |
| » `padding` | **16 / 24 / 8 / 24** | il solo `padding-bottom` cambia |
| » `border-radius` | **8px 8px 0 0** | resta, ed è **inerte** (fondo trasparente) |
| `button.close` | 24 × 24.27 | identico alla forma 1 |
| `span.kind.text-note.mt-2.block` | **850 × 24**, 16/24/400 `#5D5E61`, `margin-top 8` | `.text-note` `core.css:440-442`; **non** è un `.modal-title` |
| `.modal-body` | 898 × 414, **padding 8 / 24 / 16 / 24** | `core.css:9806-9808` |
| `.modal-footer` | **assente** | il markup non ne ha uno |

> **`.modal-basic` non è «l'header senza il giallo»: è l'header con 8px in meno di
> padding-bottom, senza riga di separazione, e con 8px in meno di padding-top nel body.**
> Le tre cose viaggiano insieme e sono una regola sola in due punti. Modellarne una senza le
> altre sfasa il corpo di 8px.

---

## 5. Geometria misurata — forma 3 (senza header, produzione `login`)

| nodo | rect @1200 | note |
|---|---|---|
| `.modal-dialog` | 600 × **396** | dialog normale, non `-lg` |
| `.modal-content.text-center` | 600 × 396 | il `text-align: center` viene **dal markup**, non dalla famiglia modale |
| `.modal-body` | 598 × **318** | primo figlio del content: il raggio 6 in alto è quello del content, non c'è nessun header |
| » `h2` | 550 × 36, **24 / 36 / 700** | è un `h2` normale (24), **non** un `.modal-title` (26) |
| » `p` | 550 × 48 | |
| » `img` | **218 × 162** | dimensione da attributo `width`/`height` nel markup |
| `.modal-footer.text-center` | 598 × **76** | = 16 + 44 (btn 36 + `margin-bottom` 8) + 16 |
| » `.btn.btn-xs.btn-secondary` | **93.06 × 36**, 14/30/600, `#0047BB` su `#FFFFFF`, bordo 1px `#0047BB`, raggio 30, padding 2/20 | |

---

## 6. Cosa varia col breakpoint — e a quale soglia, con la prova delle due larghezze

Prova costruita così: su tutte e 8 le larghezze, per **ogni** nodo di **tutte e quattro** le
catene, si contano le proprietà calcolate (73 + i due pseudo-elementi + il rect) che cambiano
valore. Risultato completo, non un campione:

| proprietà | soglia | prova (le due larghezze per banda) |
|---|---|---|
| `.modal-dialog` **width** | **768** | 375:355 · 414:394 → **fluido, = viewport − 20** \| 768:600 · 900:600 · 1200:600 |
| `.modal-dialog.modal-lg` **width** | **768 e 992** (due soglie) | 375:355 · 414:394 \| 768:**600** · 900:**600** \| 992:**900** · 1100:900 · 1200:900 · 1400:900 |
| `.modal-dialog` **margin left/right** | **768** | 375:10 · 414:10 (letterali) → 768+ : `auto` risolto (84/150/196/250/300/400) |
| `.modal-dialog` **margin-bottom** | **768** | 375:**10** · 414:10 \| 768:**30** · … · 1400:30 |
| `.modal-content` **box-shadow** | **768** | 375:`0 3px 9px` · 414:`0 3px 9px` \| 768:`0 5px 15px` · 900:… · 1400:`0 5px 15px` |
| `.modal-dialog` **margin-top** | **non è una regola di breakpoint** | è scritto inline dal JS: dipende da `window.height` e dall'altezza del dialog (§10) |

**Nient'altro.** Nessun padding, nessun colore, nessun bordo, nessun raggio, nessuna
`font-size`, nessuna altezza di header o footer cambia con la larghezza — su tutte e quattro
le forme. Tutte le altre `width`/`height` che si muovono sono **funzioni della larghezza del
dialog o riflusso di testo**.

**Secondo controllo, indipendente e più forte**: camminando `document.styleSheets` si sono
elencate **tutte** le regole dentro una `@media` che matchano almeno un nodo delle catene.
Sono **quattro**, tutte di Bootstrap:

```
@(min-width: 768px)  .modal-dialog { width: 600px; margin: 30px auto }     bootstrap.css:5956-5959
@(min-width: 768px)  .modal-content { box-shadow: 0 5px 15px rgba(0,0,0,.5) }  bootstrap.css:5960-5963
@(min-width: 768px)  .modal-sm { width: 300px }                             bootstrap.css:5964-5967
@(min-width: 992px)  .modal-lg { width: 900px }                             bootstrap.css:5969-5971
```

> **Il kit non ha NESSUNA regola responsive sulla modale.** Le due soglie sono **768 e 992**,
> e sono entrambe di Bootstrap. La soglia 1200 del kit **non esiste** per la modale: 1100,
> 1200 e 1400 danno la stessa identica resa.

### La misura che *sembra* una regola di modo, e non lo è

`h2.modal-title` ha `text-align: **center**` a 375 e 414, `start` da 768. Sembra una regola
responsive dell'header. **Non lo è.** Cascata interrogata dal browser a 375: **una sola**
regola con `text-align` matcha il nodo —

```
core.min.css  @(max-width: 767px)   .main-pills h2, .main-pills .h2 { text-align: center }
```

cioè `core.css:13375-13378`, che è una regola del **contenitore della pagina demo**. Prova
diretta: spostando il nodo `#myModal` in fondo al `<body>`, fuori da `.main-pills`, e
rimisurando **alla stessa larghezza**, `textAlign` torna **`start`**.

> Il titolo della modale è centrato a xs **perché la demo mette la modale dentro
> `.main-pills`**, non perché la modale lo preveda. Su una pagina di produzione l'effetto non
> ci sarebbe. Questo è il rovescio esatto della lezione del container: **prima di attribuire
> un numero a un componente, guarda se il numero cambia perché è cambiato il contenitore.**

---

## 7. `.modal-sm`: esiste in Bootstrap, **zero volte nel kit**

| | |
|---|---|
| occorrenze di `modal-sm` in tutti gli `.shtml`/`.html` del kit | **0** |
| regola vendor | `bootstrap.css:5964-5967` — `width: 300px` da 768 |
| resa se la si aggiunge a mano (misura sintetica) | dialog **600 → 300** |

Il controllo positivo nella stessa passata: `modal-lg` ha **2** occorrenze nel markup, e sono
quelle di §0. `modal-sm` non è «non trovato»: è **cercato con lo stesso strumento che ha
trovato l'altro**, e non c'è.

---

## 8. Il backdrop, misurato

Bootstrap lo **crea a runtime** come **ultimo figlio del `<body>`**, non dentro la modale.

| proprietà | valore misurato | ancora |
|---|---|---|
| nodo | `div.modal-backdrop.fade.in`, `parentElement` = **BODY** | `bootstrap.js` (`backdrop`) |
| geometria | `position: fixed`, `inset: 0` → **1200 × 900 @(0,0)**, cioè tutto il viewport | `bootstrap.css:5901-5909` |
| colore | **`#000000`** | `bootstrap.css:5908` |
| opacità | **0.5** a regime; `0` in `.fade`, `0.5` in `.fade.in` | `bootstrap.css:5910-5917` |
| transizione | `opacity 0.15s linear` | `bootstrap.css:3450-3455` |
| `z-index` | **1040** (la modale è **1050**) | `bootstrap.css:5905` / `5857` |
| resa al pixel | il grigio piatto del backdrop è **`#7E7E7E`** = 0.5 × `#FDFDFD` (fondo pagina `core.css`) | scansione di `base-full.png` |

Il backdrop **è distrutto alla chiusura**: `document.querySelectorAll('.modal-backdrop').length`
= 0 prima dell'apertura e 0 dopo ognuna delle quattro chiusure (§12.4). Nulla di tutto questo
è del kit.

---

## 9. L'effetto sul `<body>` — e perché il blocco dello scorrimento **non funziona**

| | misurato |
|---|---|
| classe aggiunta al `body` all'apertura | **`modal-open`** (e tolta alla chiusura) |
| `padding-right` del `body` | **`0px`**, prima e dopo |
| `overflow` calcolato del `body` | **`visible`**, prima e dopo l'apertura |
| **la pagina scorre dietro la modale?** | **SÌ.** `window.scrollTo(0, 400)` → `scrollY` passa da 0 a **400**, con la modale aperta, su **tutte e 8 le larghezze e tutte e 4 le modali** |

Bootstrap prevede `.modal-open { overflow: hidden }` (`bootstrap.css:5850-5852`). Nel kit non
ha effetto, e le cause sono **due, indipendenti**:

1. **uno `style` inline sul `body` e sull'`html`.** `start-script.js:432` chiama
   `overlayOff('overlay')` a ogni caricamento; quella funzione (`utilita.js:467-477`) esegue
   `document.body.style.overflow = 'inherit'` e lo stesso sull'`html` (righe **474-475**). Uno
   `style` inline batte `.modal-open`. Misurato: `body.getAttribute('style')` = `"overflow:
   inherit;"` **già prima** di aprire la modale, su tutte e tre le pagine;
2. **`core.css:644-646` — `html { overflow: overlay }`.** Rimuovendo a mano i due `style`
   inline, `body` torna a `overflow: hidden` (Bootstrap vince) ma **l'`html` risulta `auto`**,
   e la propagazione al viewport prende quella dell'`html`: la pagina **continua a scorrere**
   (misurato: 0 → 500 anche senza gli inline).

> **Il difetto non è uno solo, e toglierne uno non basta.** Una diagnosi che si fermasse allo
> `style` inline proporrebbe una correzione che non corregge niente: il controllo — rimuovere
> l'inline e **rimisurare nella stessa passata** — mostra il secondo. È la forma forte della
> prova negativa: non «non si blocca», ma «non si blocca nemmeno dopo aver tolto la causa che
> sembrava esserlo».

**Limite dichiarato, sul `padding-right`.** Bootstrap compensa la scrollbar solo se
`document.body.clientWidth < window.innerWidth` (`bootstrap.js:916-924`) e scrive
`padding-right: bodyPad + scrollbarWidth` (`:926-941`). In questo ambiente headless la
scrollbar è **in sovraimpressione**: misurato `window.innerWidth − documentElement.clientWidth
= 0` e `measureScrollbar()` (`bootstrap.js:951-958`, riprodotto con la stessa
`.modal-scrollbar-measure`) = **0**, anche lanciando Chromium con
`--disable-features=OverlayScrollbar`. Quindi **la compensazione qui non è osservabile**, e
non la dichiaro né presente né assente: dichiaro che su un desktop con scrollbar classica
Bootstrap scriverebbe `padding-right` sul `body` **mentre la pagina continua a scorrere** —
cioè lo spostamento orizzontale del contenuto ci sarebbe, il blocco no.

---

## 10. Il JS: la centratura verticale è **del kit**, e non è CSS

`assets-da/core/js/utilita.js:161-177` (commento `/* Modal ricalcolo posizione (al centro) */`):

```js
function reposition() {
    var modal = $(this), dialog = modal.find('.modal-dialog');
    modal.css('display', 'block');
    dialog.css("margin-top", Math.max(0, ($(window).height() - dialog.height()) / 2));
}
$('.modal').on('show.bs.modal', reposition);
$(window).on('resize', function () { $('.modal:visible').each(reposition); });
```

Misurato, sull'attributo `style` del `.modal-dialog` dopo l'apertura:

| modale | viewport | `margin-top` inline | verifica |
|---|---|---|---|
| base | 1200 × 900 | **280.929px** | (900 − 338.14) / 2 = 280.93 ✔ |
| base | 375 × 900 | **244.929px** | (900 − 410.14) / 2 = 244.93 ✔ |
| large | 1200 × 900 | **139.929px** | (900 − 620.14) / 2 = 139.93 ✔ |
| large | 768 × 900 | **127.929px** | (900 − 644.14) / 2 = 127.93 ✔ |
| large | **375 × 800** | **0px** | dialog 1016.14 > 800 → `Math.max(0, …)` = 0 ✔ |
| basic | 1200 × 900 | 213.867px | (900 − 472.27) / 2 = 213.87 ✔ |

> **Il `margin: 30px auto` di Bootstrap sopravvive solo a metà.** Il JS del kit riscrive il
> **solo `margin-top`**; `margin-bottom` resta **30** (≥768) o **10** (xs) e i laterali restano
> `auto`. In Figma la modale è **centrata verticalmente**, non a 30px dall'alto — e sotto ha
> comunque 30 di respiro quando scorre.

L'altro JS del kit è cosmetico per l'accessibilità: `start-script.js:275-283` toglie
`aria-hidden` su `shown.bs.modal` e lo rimette su `hidden.bs.modal`. Nessun effetto visivo.

---

## 11. Il pulsante di chiusura, misurato

| | valore | ancora |
|---|---|---|
| box | **24 × 24.27** | il .27 è il box di riga: `span.icon` `inline-block` `vertical-align:middle` dentro `line-height: 21px` |
| posizione | `float: right`, `margin-top: **8**` → parte a **+24** dal bordo alto dell'header (16 di padding + 8) | `core.css:9782-9784` (Bootstrap dava **−2px**, `bootstrap.css:5922-5924`) |
| padding / bordo / fondo | 0 / 0 / trasparente, `appearance: none` | `bootstrap.css:5842-5849` |
| opacità | **1** in ogni stato | `core.css:8088-8091` (Bootstrap: 0.2 e 0.5) |
| colore del glifo | **`#000000`** pieno — misurato al pixel | è il `fill` **iniziale** dell'SVG, non `#1A1C1E` del kit: nessuna regola imposta `fill` |
| glifo | **13.25 × 13.25** a **(5, 6)** dentro il box 24×24 | sprite `009a-close-m`, `viewBox 0 0 24 24` |
| box dell'icona | `span.icon` 24×24, `svg` 24×24 | `core.css:7799-7809` (`1.5rem`) |
| `text-shadow` | **`rgb(255,255,255) 0 1px 0`** — ancora attivo | `bootstrap.css:5830` — Bootstrap, il kit non lo toglie |
| cursore | `pointer` | `bootstrap.css:5843` |

**Non è centrato verticalmente sul titolo.** Il titolo occupa 16 → 53.14 (centro ottico
34.57), il close 24 → 48.27 (centro 36.13): **1.56px di scarto**. È l'effetto di due
allineamenti indipendenti (`margin-top: 8` contro il box di riga dell'`h2`), non di un
allineamento voluto.

**Il titolo è un blocco a piena larghezza sotto un float.** `h2.modal-title` misura 550 (=
598 − 48) e parte da x=325, cioè **passa sotto il close**. Con un titolo lungo (prova: testo
sostituito a 375) l'header cresce **70.14 → 181.56** e le righe successive alla prima si
estendono per tutta la larghezza; il close resta comunque cliccabile
(`elementFromPoint` sul suo centro restituisce il `<use>` dell'SVG). In Figma **non è un
auto-layout orizzontale titolo + icona**: è un testo che scorre attorno a un elemento
flottante.

---

## 12. Gli stati che il kit rende davvero

### 12.1 Apertura — la transizione, campionata

| t | classi `.modal` | `display` | `opacity` `.modal` | `transform` del dialog | backdrop |
|---|---|---|---|---|---|
| prima | `modal fade` | **none** | 0 | none | **assente** |
| ~0 ms | `modal fade` | block | 0 | `translateY(**−84.54**)` = −25% di 338.14 | `fade in`, opacity **0** |
| ~30 ms | `modal fade` | block | 0 | −84.54 | opacity 0.111 |
| ~80 ms | `modal fade` | block | 0 | −84.54 | opacity 0.389 |
| ~150 ms | `modal fade **in**` | block | **0.667** | −43.23 | opacity **0.5** |
| ~300 ms | `modal fade in` | block | **1** | **0** | 0.5 |
| ≥600 ms | invariato | | | | |

> **La modale è stabile solo dopo ~300 ms**, e il backdrop arriva a regime **prima** del
> dialog (0.15s contro 0.3s). Misurare a 150 ms dà un `opacity` di 0.667 e un dialog ancora
> traslato di 43px: sarebbe il fotogramma intermedio della trappola del lotto precedente.
> Tutte le misure di questo documento sono prese dopo `shown.bs.modal` **+ 900 ms + 2 rAF**.

### 12.2 Hover — **non esiste**, e la prova ha il suo controllo positivo

Mouse vero (`page.hover()` + 600 ms), rileggendo anche i nodi non toccati come controllo
negativo:

| mouse su | `.close` | `.close svg` | `.btn-default` | `.btn-primary` | backdrop |
|---|---|---|---|---|---|
| `.close` | **zero differenze** | zero | zero | zero | zero |
| `.btn-primary` *(controllo positivo)* | zero | zero | zero | **`background-color` e i 4 bordi `#0047BB` → `#4270E4`** | zero |

Le due regole `:hover` che *nominano* la modale — `core.css:9786-9789` e
`bootstrap.css:5834-5841` — toccano entrambe **solo l'`opacity` del `.close`**, che il kit ha
già portato a **1** in ogni stato (`core.css:8088-8091`). Sono quindi **inerti**: il valore
di partenza e quello di arrivo coincidono. **Sull'header e sul riquadro non esiste nessun
hover.** Lo zero è una misura, non un silenzio: nella stessa passata, con lo stesso mouse, il
bottone primario è cambiato.

### 12.3 Focus

| | misurato |
|---|---|
| chi riceve il focus all'apertura | **il `div.modal` stesso** (`activeEl` = `DIV.modal fade in`) — Bootstrap `enforceFocus` |
| primo Tab | **`button.close`** |
| anello di focus | **`outline: rgb(228,119,1) solid 3px`** = **`#E47701`**, `core.css:1429-1443` |
| secondo Tab | `button.btn.btn-default` del footer, stesso anello 3px `#E47701` |
| altezza/geometria sotto focus | **invariata** (24 × 24.27; il bottone del footer resta 94.06 × 52): l'`outline` non occupa spazio |
| chi riceve il focus dopo la chiusura | **BODY** (in questa prova il trigger era stato invocato via API) |

L'anello arancione è **del kit** ed è l'unico segnale di focus: la modale non ha nessuno stato
di focus proprio.

### 12.4 Chiusura — quattro vie, tutte funzionanti e tutte con lo stesso esito

| via | classi finali | `display` | `aria-hidden` | backdrop | `body` |
|---|---|---|---|---|---|
| **Esc** | `modal fade` | none | **true** | **0** | classe rimossa |
| **clic sul backdrop** (20,20) | `modal fade` | none | true | 0 | rimossa |
| **clic sul `.close`** | `modal fade` | none | true | 0 | rimossa |
| **clic sul `.btn-default` «Close»** del footer (`data-dismiss="modal"`) | `modal fade` | none | true | 0 | rimossa |

Il ripristino di `aria-hidden="true"` è del kit (`start-script.js:277-279`); tutto il resto è
Bootstrap.

### 12.5 I due bottoni del footer **non sono allineati**

Misurato: `.btn-default` a y **542.06**, `.btn-primary` a y **546.06** — **4px di scarto**, a
tutte e 8 le larghezze.

La causa è misurata sulle proprietà: il **primo** bottone conserva il `margin-bottom: 8px`
della famiglia bottoni, il **secondo** lo ha azzerato da
`bootstrap.css:5938-5941` (`.modal-footer .btn + .btn { margin-bottom: 0; margin-left: 5px }`).
Essendo `inline-flex` con `vertical-align: middle`, l'allineamento centra il **box dei
margini**: 60 contro 52, cioè 4px di scarto. Da qui anche l'altezza del footer, **92 = 16 + 60
+ 16**, che è 8 più alta di quanto suggerirebbe il bottone.

> **Uno scarto di 4 px può nascere da un `margin-bottom` che qualcuno ha tolto a metà.** Il
> difetto è di Bootstrap che azzera solo sul secondo, non del kit che mette 8 su tutti — ma il
> risultato è del kit, ed è quello che va riprodotto o corretto **consapevolmente**.

---

## 13. Dettagli sub-pixel (screenshot d'elemento a `deviceScaleFactor: 4` + scansione pixel)

### 13.1 La falce bianca agli angoli alti — **il raggio dell'header (8) è maggiore di quello del riquadro (6)**

Ritaglio dell'angolo alto-sinistro del `.modal-content` a 4x (240×240 subpixel, il bordo del
content parte al subpixel 48). Larghezza della banda `#ffffff` fra il bordo 1px e il giallo,
riga per riga:

| y (px dal bordo) | 0 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 7 | 8+ |
|---|---|---|---|---|---|---|---|---|---|---|
| bianco (subpixel) | — | 4 | **7** | **7** | 5 | 4 | 2 | 2 | 0 | 0 |

Cioè: dal bordo del riquadro fino a circa **7px** di altezza si vede una **falce di bianco
larga fino a 1.75px** fra il bordo scuro e il giallo; da 8px in giù il giallo tocca il bordo
(`#eedc00` che comincia al subpixel 52, subito dopo i 4 subpixel = 1px di bordo). Lo stesso
sull'angolo alto-destro.

Controllo negativo nella stessa passata: sugli angoli di `.modal-basic` e di `loginModal` —
che **non hanno header giallo** — la falce **non c'è**: dopo il bordo 1px comincia subito il
bianco pieno.

> **Non è un artefatto dell'antialiasing: è la differenza fra due raggi.** `.modal-content`
> ha **6** (Bootstrap, `bootstrap.css:5895`), `.modal-header` ha **8** (kit, `core.css:9773`),
> e il `.modal-content` **non ha `overflow: hidden`**, quindi non ritaglia il figlio: il figlio
> rientra da solo, e lascia vedere il bianco sotto. **In Figma questo è il punto in cui è più
> facile "aggiustare" il kit senza accorgersene**, mettendo lo stesso raggio ai due strati.
> Il censimento diceva «raggio dialog 8/6»: la misura conferma i due numeri e aggiunge **quale
> sta su quale nodo, e che il disallineamento si vede**.

### 13.2 Sezione verticale del riquadro (colonna centrale, 4x)

```
subpixel 4-7      #575757   ← bordo 1px rgba(0,0,0,0.2) sopra il backdrop
subpixel 8-283    #eedc00   ← 276 subpixel = 69px di giallo
subpixel 284-287  #e5e5e5   ← 1px di border-bottom dell'header (Bootstrap)
subpixel 288+     #ffffff   ← il body
```
69 + 1 = **70** ≈ 70.14 ✔ — **l'altezza dell'header include il suo border-bottom.**

### 13.3 L'ombra, misurata

Scansione verticale sotto il bordo inferiore: da `#3e3e3e` subito sotto il riquadro si risale
progressivamente fino al grigio piatto del backdrop `#7e7e7e` in **~20px** (blur 15 + offset
5). Sopra il bordo alto la stessa scansione trova l'ombra solo per **~13px** e più chiara:
l'offset `+5` in y la spinge in basso. Coerente con `0 5px 15px rgba(0,0,0,0.5)` — che è
**Bootstrap**, non il kit.

### 13.4 Il glifo di chiusura

Scansione del PNG a 4x del `button.close` (96 × 104 subpixel): la croce nera occupa
x[20,72] y[24,76] subpixel → **13.25 × 13.25 px**, con origine a **(5.00, 6.00)** dentro un
box da 24. Colore pieno **`#000000`** su `#EEDC00`, nessun grigio intermedio se non
l'antialiasing di 1 subpixel.

---

## 14. Esiste nel markup, nel CSS o nel JS, ma **non nel render** — non si modella

1. **`core.css:9764-9768` — `.modal { border-radius: 8px }`.** Sta sul livello `position:
   fixed` a schermo intero, **trasparente e senza fondo**: nessun pixel ne risente. È
   probabilmente il raggio che l'autore voleva sul `.modal-content` (che ne ha **6**, di
   Bootstrap, mai sovrascritto). **La regola c'è, l'intenzione si legge, l'effetto no.**
2. **`border-radius: 8px 8px 0 0` su `.modal-basic .modal-header`.** L'header è trasparente:
   il raggio non ritaglia niente. Inerte.
3. **`.modal-header .close:focus, :hover { opacity: 1 }`** (`core.css:9786-9789`): il valore
   di partenza è già 1 per `core.css:8088-8091`. **Due regole che si ripetono**, nessuna resa.
4. **`.modal-sm`** (`bootstrap.css:5964-5967`): zero occorrenze nel markup del kit (§7).
5. **`.modal-iframe`, `.modal-nocdn`, `.modal-cdn`, `.start-modal-iframe`,
   `.start-modal-cdn`**: **~60 righe di JS** in `start-script.js:289-350` che gestiscono video
   e iframe dentro le modali, con **zero occorrenze nel markup di tutto il kit**. È un
   handler senza bersaglio, la stessa classe di difetto di `ctrl-btn-*` (`CENSIMENTO.md`).
6. **`#modal-up-01` non è apribile dalla sua pagina.** La modale sta in
   `cerca-spedizioni.shtml`, ma i suoi due trigger stanno in `cards-default-up.html`, che
   **nessuna pagina include**. Misurato sul DOM renderizzato: 1 `.modal`, **0**
   `[data-toggle="modal"]`.
7. **Il trigger del `loginModal` naviga invece di aprire la modale.** È un
   `<button type="submit" form="form-id090909" formaction="#">` (`login.shtml:152-155`), e
   Bootstrap fa `preventDefault()` **solo sugli `<a>`** (`bootstrap.js:1003`). Prova diretta,
   con controllo positivo nella stessa passata:

   | pagina | trigger | url dopo il clic | modale |
   |---|---|---|---|
   | `login` | `BUTTON[type=submit]` | `…__render_login.html**?#**` — **navigato** | `display: none` |
   | demo | `A[href="#"]` | invariato | **`display: block`** |

   La prima volta questo si è manifestato come un errore dell'automazione («Execution context
   was destroyed»): **l'errore era la misura.**
8. **Il `text-shadow` bianco del `.close`** (`bootstrap.css:5830`): su fondo giallo `#EEDC00`
   è invisibile al campionamento (nessun pixel bianco attorno al glifo). Esiste, non si vede.
9. **`.modal-header::before/::after`** (`bootstrap.css:6470-6494`): clearfix `display: table`
   con `content: " "`. Servono a contenere il float del `.close`; non aggiungono altezza
   (l'aritmetica 16+37.14+16+1 = 70.14 chiude senza di loro).
10. **`aria-hidden` sulla modale aperta**: `start-script.js:281-283` lo **rimuove**; è corretto
    e non ha resa.

---

## 15. Trappole trovate

**Una modale chiusa non si misura, e «renderla visibile» non è aprirla.** Bootstrap non si
limita a mettere `display: block`: aggiunge `.in` su due nodi diversi con due transizioni di
durata diversa, **crea il backdrop come figlio del `<body>`**, sposta il focus, aggiunge
`.modal-open` al `body` e — nel kit — fa scattare un `reposition()` che riscrive il
`margin-top` del dialog. Nessuna di queste sei cose si ottiene togliendo una classe a mano.

**Il fotogramma intermedio esiste anche qui, e dura 300 ms.** Il backdrop finisce in 0.15 s,
il dialog in 0.3 s: misurando a 150 ms si legge `opacity: 0.667` sul `.modal` e un dialog
traslato di 43px. Aspettare `shown.bs.modal` **non basta** — l'evento scatta a fine
transizione del dialog, ma solo se `$.support.transition` è attivo; la guardia vera è
l'attesa esplicita più due `requestAnimationFrame`.

**Il raggio di un componente può stare su quattro nodi e valere quattro cose diverse.** Qui:
8 sul livello invisibile (inerte), 6 sul riquadro (Bootstrap, è quello che si vede), 8 sull'header
(kit, e produce una falce bianca), 8 sull'header trasparente di `.modal-basic` (inerte). Una
lettura del CSS che cercasse «il raggio della modale» troverebbe **8** e sarebbe sbagliata di
due modi diversi.

**Quando due cause producono lo stesso sintomo, toglierne una non prova niente.** Lo
scroll-lock non funziona per lo `style` inline **e** per `html { overflow: overlay }`.
Rimuovere il primo e rimisurare **nella stessa passata** ha mostrato il secondo. Una
correzione basata sulla prima diagnosi non avrebbe cambiato nulla, e sarebbe sembrata
inspiegabile.

**Un errore dell'automazione può essere la misura.** «Execution context was destroyed» sul
trigger del `loginModal` non era un problema di Playwright: era la prova che quel trigger è un
`submit` e naviga. Prima di aggirare un fallimento, leggilo (è la stessa trappola del `label`
che intercettava il puntatore nel lotto upload).

**Il conteggio delle regole va fatto dal browser, e diviso per foglio.** «25 di Bootstrap, 9
del kit, 0 di tutto il resto», identico su tre pagine, è un dato che nessun `grep` produce con
la stessa fiducia: `document.styleSheets` vede le `@media`, i vendor minificati e l'ordine
reale di cascata. Ed è **il** numero che decide di chi è la responsabilità di ogni divergenza.

**Una proprietà che varia col breakpoint può appartenere al contenitore.** Il `text-align`
del `.modal-title` cambia a 767 per una regola su `.main-pills`, cioè per **dove la demo ha
messo la modale**. La prova che chiude il caso non è la cascata (che può avere più regole): è
lo **spostamento del nodo** fuori dal contenitore, misurato alla stessa larghezza.

**`.modal-lg` non è una variante: è un valore, con due soglie.** 768 (fluido → 600) e 992
(600 → 900). Chi la modella come «taglia large» con un solo numero perde la banda 768-991, in
cui una `.modal-lg` è **larga esattamente quanto una modale normale**.

**Il `line-height` più importante dell'header non è del kit.** Il kit cambia solo la
`font-size` a 26 e lascia che il moltiplicatore `1.42857143` di Bootstrap produca 37.1429.
Il numero non esiste nella scala tipografica del kit: è derivato. Riallinearlo «allo stile h2»
in Figma cambia l'altezza dell'header.

---

## 16. Divergenze che mi aspetto sul lato Figma

Non ho aperto Figma. Ipotesi ordinate per costo, sulle due famiglie citate — `Modal` (4
varianti `breakpoint`) e `.atom/modal-header` (2 varianti `breakpoint`).

1. **L'asse `breakpoint` a 4 valori su `Modal` è sovradimensionato, e quello a 2 valori su
   `.atom/modal-header` è di troppo.** Misurato: l'header **non cambia di un pixel** a nessuna
   delle 8 larghezze (§6) — cambia solo la sua `width`, che discende dal dialog. Le soglie
   reali sono **due sole, 768 e 992**, ed entrambe toccano **solo la larghezza del dialog** e
   **il `box-shadow` del content**. Le bande da rappresentare sono **tre**, non quattro:
   *fluido* (xs), *600* (768-991), *900 solo se `-lg`* (992+) — e a 1200 non succede niente.
   `.atom/modal-header` dovrebbe essere **senza asse breakpoint**, a larghezza FILL.
2. **Le 4 varianti `breakpoint` potrebbero star modellando cose diverse fra loro.** Il
   discriminante misurato è: `.modal-lg` a 768-991 rende **600, uguale a una modale normale**.
   Se in Figma la variante `md` di una modale large è larga 900, è **la divergenza più
   probabile e la meno visibile**.
3. **A xs il dialog è fluido**: 355 a 375 e 394 a 414, cioè `viewport − 20` (`margin: 10px`
   su entrambi i lati). Qualunque numero congelato per il breakpoint xs è sbagliato per
   costruzione — è esattamente la regola già scritta per il container e per la griglia.
4. **I due raggi sono diversi e devono restarlo**: `.modal-content` **6**, `.modal-header`
   **8**. Se in Figma sono uguali, la resa è più pulita del kit — cioè **infedele**. La falce
   bianca di §13.1 è misurata, larga fino a 1.75px, e va riprodotta (header con raggio 8 dentro
   un riquadro con raggio 6 **non ritagliato**).
5. **La riga grigia sotto l'header giallo.** `border-bottom: 1px solid #E5E5E5`, di Bootstrap,
   presente su `.modal-header` e assente solo su `.modal-basic`. È facilissimo dimenticarla: è
   grigio chiaro sotto un giallo saturo. **Fa parte dei 70.14 di altezza.**
6. **L'header modellato come auto-layout orizzontale «titolo | icona».** Non lo è: il close è
   un **float a destra** e il titolo è un **blocco a piena larghezza** che gli scorre sotto.
   Con un titolo lungo l'header cresce (70.14 → 181.56 misurato) e le righe dopo la prima
   arrivano fino al bordo destro. Un auto-layout a due colonne dà un comportamento diverso al
   primo cambio di contenuto.
7. **Il close centrato verticalmente sul titolo.** Nel kit **non lo è**: 1.56px di scarto,
   perché il suo `margin-top: 8` (`core.css:9782`) è indipendente dal box di riga dell'`h2`.
8. **Il colore del glifo di chiusura**: **`#000000`**, non `#1A1C1E`. È il `fill` iniziale
   dell'SVG, non un colore scelto — e non c'è nessuna regola che lo imposti. Se in Figma è
   legato al token del testo, diverge di un gradino.
9. **La tipografia del titolo**: **26 / 37.1429 / 700 / +0.16**, non 24/36 (l'`h2` del kit) e
   non 26/36. È un valore **derivato** da un moltiplicatore di Bootstrap: va scritto letterale
   e **descritto come derivato**, non legato a uno stile `h2`.
10. **Il footer modellato con `itemSpacing` 8 e bottoni allineati.** Nel kit lo spazio fra i
    due bottoni è **5** (`bootstrap.css:5939`), e i due bottoni sono **disallineati di 4px** in
    verticale (§12.5). L'altezza del footer è **92** proprio per quel `margin-bottom: 8` del
    primo bottone.
11. **La modale posizionata a 30px dall'alto.** No: il kit la **centra verticalmente** con JS
    (§10), e va a 0 quando il contenuto supera la finestra. In Figma il numero fedele non è
    30: è «centrata, con 30 di margine sotto (10 a xs)».
12. **Il backdrop**: `#000000` all'**opacità 0.5**, a schermo intero, `z-index` **1040** contro
    i **1050** della modale. Se in Figma è un nero all'80%, o un grigio pieno, diverge. È
    interamente Bootstrap.
13. **L'ombra**: `0 3px 9px rgba(0,0,0,0.5)` a xs e **`0 5px 15px rgba(0,0,0,0.5)` da 768**. È
    l'**unica** altra proprietà, oltre alla larghezza, che cambia con il breakpoint — e
    scommetto che in Figma è una sola ombra per tutte le varianti.
14. **Il bordo del riquadro**: **1px `rgba(0,0,0,0.2)`**, cioè un nero al 20% in *alpha*, non
    un grigio pieno. Sopra il backdrop rende `#575757`, su fondo bianco renderebbe `#CCCCCC`:
    un colore pieno sbaglierebbe in uno dei due casi.
15. **Uno stato `hover`** sull'header, sul riquadro o sul close: **non esiste** (§12.2).
    L'unico stato interattivo che il kit rende è il **focus**, con l'anello `outline: 3px
    #E47701` — che non occupa spazio.
16. **Una variante `small`**: `.modal-sm` esiste in Bootstrap e ha **zero** occorrenze nel kit.
17. **La forma `.modal-basic` mancante o modellata come «header senza fondo».** È tre cose
    insieme: fondo trasparente, **niente border-bottom**, `padding-bottom` **8** invece di 16 —
    e **il body sopra guadagna la stessa asimmetria** (`padding-top: 8`). Altezza header
    **56.27** contro 70.14. È l'unica forma di header che una pagina di **produzione** renda
    davvero, e non ha `.modal-title`: porta uno `span.kind.text-note` 16/24 `#5D5E61`.
18. **La forma senza header** (login) probabilmente non esiste come variante: il `.modal-body`
    diventa il primo figlio e prende il raggio 6 in alto. Serve almeno un booleano
    `show-header`.
19. **Un `overflow: hidden` sul riquadro.** Il kit **non** ce l'ha: quando il contenuto supera
    il viewport, a scorrere è il livello `.modal` (misurato: `.modal` con `overflow-y: auto`,
    `scrollHeight` 1026 contro `clientHeight` 800 a 375×800, `scrollTop` massimo **226**, e il
    dialog che si sposta con lo scroll), **non** il body della modale. In Figma un body
    scrollabile con header e footer fissi sarebbe una struttura diversa da quella del kit.

---

### File di lavoro (fuori dal repo)

`/tmp/claude-0/-home-user-posteit-code-connect/470f47d8-ec71-52dd-a80e-a9735448bedd/scratchpad/modal/`
— `lib.js` (walker condiviso, 73 proprietà + pseudo), `sanity.js` (ambiente: font, jQuery,
Bootstrap, apertura), `rules.js` (censimento delle regole dal browser, per foglio e per
`@media`), `probe1.js` (4 modali × 8 larghezze, catene complete + backdrop + stato del body +
scroll-lock), `probe2.js` (timeline della transizione, hover reale con controllo positivo,
focus, 4 vie di chiusura, scrollbar), `probe3.js` (ritagli d'elemento a 4x + scrollbar
simulata), `probe4.js` (cascata del `text-align`, `.modal-sm` sintetica, overflow del
contenuto alto, titolo lungo), `trig.js` (prova del trigger che naviga), `sheets.js`
(25/9/0 per foglio), `an1.js`/`an2.js`/`an3.js` (analisi), `pix.py` (decoder PNG e scansione
run-length), `shots/` (19 ritagli d'elemento a 4x), `modal-measures.json`,
`modal-states.json`, `modal-extra.json`, `scrollbar-sim.json`.
