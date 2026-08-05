# Contratto della famiglia upload del kit — misure dal DOM (05/08)

Verità = **DOM renderizzato**, non lettura del CSS. Le ancore `file:riga` in fondo a ogni
riga sono state ricavate **dopo** la misura, per la descrizione Figma.

**Metodo.** `tools/ssi_inline.py /pages/ui-elements-form.shtml __render_uiform.html` →
`python3 -m http.server 8077` dentro `kit_posteit_current/` → Playwright
(`playwright-core`, Chromium `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) →
`getComputedStyle` + `getBoundingClientRect` + `Range` sui nodi di testo + screenshot
d'elemento a `deviceScaleFactor: 4` con scansione pixel. Font verificati: `document.fonts`
riporta **Inter 300/400/600/700 `loaded`**, `body` = `Inter, sans-serif`, `html` = 16px, e
«Trascina qui il documento» misura **193.33px in Inter contro 181.72px in sans-serif** → i
font sono serviti davvero.

**Larghezze**: 375, 414, 768, 900, 992, 1100, 1200, 1400 (due per breakpoint).
**Pagina**: `/pages/ui-elements-form.shtml` — **è una demo, e qui la demo è la fonte di
verità** (direttiva utente 04/08). Non ci sono alternative: v. §1, nessuna pagina di
produzione rende l'upload.

**Scarti dell'estrattore**: la sonda registra ogni nodo della catena che non risolve. Sulle
due forme upload (3 + 2 esemplari × 8 larghezze) l'elenco è **vuoto**. Gli unici 20 scarti
per larghezza sono tutti nell'appendice `.list-file` (§9): sono i `box-rack` / `box-body` /
`box-body a` cercati dentro le **altre sei** `ul.list-file` della pagina, che sono liste di
**download** con una struttura diversa (`li > a` diretto, senza `.box-rack`). Non sono un
difetto della sonda: sono la prova che `.list-file` è una famiglia con due forme, e solo
una — `listFile[0]` — appartiene al blocco upload.

---

## 0. Quante forme sono davvero: **due**, e la terza non è una forma

| # | forma | selettore radice | ingombro | dove |
|---|---|---|---|---|
| 1 | **upload con trascinamento** | `.dragging-upload` | 533 × **311** @1200 | `pills-light-genericform.html:577, 602, 627` |
| 2 | **upload con input visibile** | `.form-group.form-group-abs > .input-upload` | 533 × **64** @1200 (campo 40) | `pills-light-genericform.html:664, 692` |

I **tre** blocchi `.dragging-upload` **non sono tre forme**: sono **un componente in due
stati** più un duplicato.

- `dragging[0]` e `dragging[1]` sono **identici al pixel**. Diff completo su 13 nodi ×
  (38 proprietà calcolate + 2 pseudo-elementi + rect): **zero differenze**. Cambia
  **una parola** nel testo: «**Trascina** qui il documento» contro «**Rilascia** qui il
  documento». È la copy del `dragover` messa in un secondo esempio statico, non uno stato:
  non c'è nessuna regola CSS `:hover`/`.dragover` che la produca, e **nel kit non esiste
  nessun handler drag&drop** (§5).
- `dragging[2]` è lo **stato di caricamento**, ed è reso da un **attributo `style` inline
  nel markup** (riga 628), non da una classe e non dal JS.

> **Il terzo blocco non ha un attributo in più «che non cambia la resa»: quell'attributo
> *è* lo stato.** `style="background: linear-gradient(90deg, #eef0ff 54%, #f6f6f6 54%)"` su
> `.dragging-upload-percentage` — è la barra di avanzamento, ed è l'**unico** meccanismo con
> cui il kit rappresenta l'avanzamento. La classe si chiama `-percentage` proprio perché è
> il nodo destinato a portare quel gradiente; a riposo non lo porta.

L'ipotesi che `.input-upload` sia ciò che Figma chiama `file-upload_small` **è verificata**:
è alta **40px** contro 311, è un campo di testo su una riga, e non ha nessuna delle parti
del box con trascinamento. Ma da qui segue subito un problema di assi: **lo stato
`uploading` appartiene alla forma grande, non alla piccola** (§8).

---

## 1. Dove sta il markup, chi lo include, e la forza dell'ancora

| | |
|---|---|
| `.dragging-upload` nel markup | **solo** `includes-da/object/pills-light-genericform.html:577, 602, 627` |
| `.input-upload` nel markup | **solo** `includes-da/object/pills-light-genericform.html:664, 692` |
| chi include quel file | **una sola pagina**: `pages/ui-elements-form.shtml:108` |
| pagine di **produzione** (`pages/posteit*`) che li rendono | **nessuna** — zero occorrenze in tutti gli `.shtml` e `.html` del kit |
| regole CSS in **tutto** il kit che nominano `upload` | **10** (più 2 `glyphicon-*-upload` di Bootstrap, mai usate) |
| righe di **JS** che toccano l'upload | **9**, in due funzioni (§5) |

Il censimento delle 10 regole non è un `grep`: è stato fatto **dal browser**, camminando
`document.styleSheets` (tutti i fogli, incluse le `@media` e i vendor minificati) e
filtrando `selectorText` per `/upload/i`. Sono, per intero:

```
core.css:6610-6614  .input-upload .control-label
core.css:6616-6621  .input-upload .control-label span
core.css:6623-6633  .input-upload .control-label::after
core.css:6635-6638  .input-upload input[type=text]
core.css:6640-6645  .dragging-upload
core.css:6647-6650  .dragging-upload input[type=file], .input-upload input[type=file]
core.css:6652-6656  .dragging-upload-percentage
core.css:6658-6661  .dragging-upload-percentage:hover
core.css:6663-6666  .dragging-upload-bordered
core.css:6668-6670  .dragging-upload:hover, .dragging-upload-percentage:hover
```

> **Ancora debole, dichiarata.** L'upload sta nel kit **solo** in un include reso da **una
> sola pagina demo**. È il quarto asse del censimento (`CENSIMENTO.md`): non è un motivo per
> non modellarlo — la direttiva del 04/08 dice che qui la demo è la verità — ma è un motivo
> per **non inventarci sopra stati che nessuna pagina chiede**.

---

## 2. `.dragging-upload` — struttura DOM

Tre `<div>` annidati, e **ognuno dei tre porta una cosa sola**. Nessuno di loro ha
`display:flex`: è flusso a blocchi puro, la centratura è `text-align`.

```
div.dragging-upload                     position:relative  display:block                    core.css:6640-6645
│                                       margin-top 24 (1.5rem)  ← è un MARGIN
│                                       padding-bottom 24 (1.5rem)  ← è un PADDING
│                                       margin-bottom 0  •  nessun bordo, nessun fondo
└─ div.dragging-upload-percentage.p-3   ← LO STRATO DEL FONDO E DELLA BARRA
   │                                    padding 16 (`.p-3`, core.css:2170)                  core.css:6652-6656
   │                                    background #F6F6F6 • border 1px solid #F6F6F6
   │                                    border-radius 6.4 (0.4rem)
   └─ div.dragging-upload-bordered.p-3  ← LO STRATO DEL TRATTEGGIO
      │                                 padding 16  •  border 2px DASHED #0047BB            core.css:6663-6666
      │                                 border-radius 6.4  •  background transparent
      ├─ p.text-center.mt-4    margin 24/0/8/0  •  h 48  →  img 62×48 (intrinseca)
      ├─ p.text-center         margin 0/0/8/0   •  h 48  →  due righe 16/24 400 #1A1C1E
      └─ p.text-center         margin 0/0/8/0   •  h 73
         └─ label              inline-block  font-weight 700  margin-bottom 5  cursor DEFAULT
            ├─ span.sr-only    1×1 clip  «seleziona il file»                     bootstrap.css:1153
            ├─ input[type=file] absolute  left −9999px                            core.css:6647-6650
            └─ button.btn.btn-xs.btn-primary.mt-4   85.80 × 36
```

**Chi porta cosa, per il rimontaggio in Figma**

| cosa | quale nodo | attenzione |
|---|---|---|
| il fondo grigio e il **raggio esterno** | `.dragging-upload-percentage` | ha **anche** un bordo 1px dello stesso colore del fondo: `#F6F6F6` su `#F6F6F6`, invisibile a riposo ma **è lo strato che cambia colore all'hover** |
| il **tratteggio** | `.dragging-upload-bordered` | 2px dashed, e ha **il suo raggio**, uguale (6.4) |
| il **respiro esterno** (24 sotto, 24 sopra) | `.dragging-upload` | sotto è **padding**, sopra è **margin** — due nodi diversi in Figma, e il margin collassa (§6) |
| i 16+16 di aria fra fondo e tratteggio, e fra tratteggio e contenuto | i due `.p-3` | sono **due padding distinti**, non uno solo da 32 |
| lo spazio fra i tre paragrafi | `p { margin: 0 0 8px 0 }` | è un **margin-bottom del paragrafo**, `core.css:7795-7797`: in Figma è `itemSpacing 8`, ma resta anche **sotto l'ultimo** paragrafo |
| i 24 sopra l'icona e sopra il bottone | `.mt-4` = `margin-top: 1.5rem !important` | `core.css:1902-1904` |

### Geometria misurata @1200 (e a tutte e otto le larghezze: v. §6)

| nodo | rect | verifica aritmetica |
|---|---|---|
| `.dragging-upload` | 533 × **311** | = 287 + 24 di padding-bottom |
| `.dragging-upload-percentage` | 533 × **287** | = 253 + 16+16 padding + 1+1 bordo |
| `.dragging-upload-bordered` | 499 × **253** | = 217 contenuto + 16+16 padding + 2+2 bordo |
| contenuto | **217** | 24 + 48 + 8 + 48 + 8 + 73 + 8 |
| `p` icona | 463 × **48** | mt 24, mb 8 |
| `img` | **62 × 48** | dimensione intrinseca di `ico-upload.png` (misurata sull'header PNG: 62×48; `@2x` è 124×96) — **nessuna regola CSS la dimensiona** |
| `p` testo | 463 × **48** | due righe da 24 |
| `p` bottone | 463 × **73** | = label 68 + margin-bottom 5 del `label` |
| `label` | 85.80 × **68** | = bottone 36 + mt 24 + mb 8 |
| `button` | **85.80 × 36** | padding 2/20 + bordo 1+1 + line-height 30 |

### Tipografia e colori

| elemento | valore | ancora |
|---|---|---|
| testo «Trascina qui il documento / oppure» | **16 / 24 / 400**, `#1A1C1E`, `text-align: center` | `.text-center` `bootstrap.css:1319`; il colore è quello di pagina |
| il ritorno a capo | è un **`<br>` del markup**, non un riflusso | `Range` per riga: `Trascina qui il documento` (193.33) e `oppure` (53.34) a tutte e 8 le larghezze |
| `label` | `font-weight: 700`, `margin-bottom: 5px`, `cursor: default` | **`bootstrap.css:2516-2521`** — il peso e i 5px non sono del kit, sono il default di `<label>` |
| bottone «Carica» | `.btn.btn-xs.btn-primary`: 14/30/600, `#FFFFFF` su `#0047BB`, bordo 1px `#0047BB`, **raggio 30**, padding 2/20 | `core.css:9953-9958` |
| bottone «Annulla» | `.btn.btn-xs.btn-default`: 14/30/600, `#0047BB`, bordo 1px **trasparente**, **raggio 10**, padding **2/0**, fondo trasparente → 53.06 × 36 | `core.css:9967-9973` |

> Il `label` **non ha `cursor: pointer`**: misurato `default`. L'affordance di click è il
> bottone (e l'`input[type=file]` a `left:-9999px`). Un `label` grande quanto il testo, con
> il puntatore normale, è il contrario di ciò che il nome «seleziona il file» suggerisce.

### Dettagli sub-pixel (screenshot d'elemento a 4x + scansione pixel)

| | misura | prova |
|---|---|---|
| tratteggio | **dash 6 / gap 4, periodo 10.00px** | 50 dash sul lato alto di un box da 499; periodo medio **40.00 subpixel** (min 39, max 46 per la fase), corpo pieno 23.04 subpixel = 5.76px + due bordi antialiasati ≈ 6.0 |
| spessore tratteggio | **2px** | scansione riga 540 di `pct2.png`: `#0047bb × 8` subpixel |
| raggio | **6.4px** | riga 0 di `bordered0.png`: il blu comincia a x=19 subpixel e diventa pieno a 26 ≈ 25.6 = 6.4 × 4 |
| bordo di `.dragging-upload-percentage` | **1px `#F6F6F6`** | riga 20 di `pct2.png`: `#f6f6f6 × 3` + 1 subpixel di transizione prima del gradiente |

> Il periodo del tratteggio è **calcolato da Chromium** (3× e 2× lo spessore del bordo), non
> scritto nel kit: `border: 2px dashed` non dice quanto è lungo un trattino. In Figma va
> **dichiarato**, e la coppia fedele è **6 / 4**.

---

## 3. Il terzo blocco: l'avanzamento, e perché non è né una classe né del JS

```
div.dragging-upload-percentage.p-3
   style="background: linear-gradient(90deg, #eef0ff 54%, #f6f6f6  54%)"      markup:628
```

| proprietà calcolata | valore | conseguenza |
|---|---|---|
| `background-image` | `linear-gradient(90deg, rgb(238,240,255) 54%, rgb(246,246,246) 54%)` | è un **gradiente a due stop coincidenti** = due bande piatte, non una sfumatura |
| `background-color` | **`rgba(0,0,0,0)`** | lo shorthand `background:` inline **azzera** il colore di fondo della regola `core.css:6653` |
| bordo | invariato: **1px `#F6F6F6`** | il bordo non fa parte dello shorthand inline |

**Dove cade lo stacco, misurato al pixel.** Ritaglio d'elemento a 4x (2132 × 1080 per un
box da 533 × 270). Sulla riga 20: `#eef0ff` fino al subpixel 1150, `#f6f6f6` dal 1151 →
confine a **287.75px** dal bordo sinistro. Le due aritmetiche possibili:

- sul **border-box**: `0.54 × 533 = 287.82`
- sul **padding-box** (`background-origin` di default): `1 + 0.54 × 531 = 287.74` ✔

Lo stacco è quindi al **54% del padding-box**, cioè della pista **interna ai bordi**. In
Figma la barra va dentro il box, non a cavallo del bordo.

**Geometria del blocco «uploading»** (533 × **294**, cioè **17px più basso** degli altri due):

| nodo | rect | differenza rispetto al blocco a riposo |
|---|---|---|
| `.dragging-upload` | 533 × **294** | −17 |
| `.dragging-upload-percentage` | 533 × **270** | −17 |
| `.dragging-upload-bordered` | 499 × **236** | −17 |
| `p.text-center.h2` «54%» | 463 × **36**, font **24 / 36 / 700**, `#1A1C1E`, mt 24, mb 8 | al posto del `p` con l'icona (48) → **−12** |
| `p` «Caricamento di Documento.pdf / in corso ...» | 463 × 48, 16/24/400 | identico |
| `p` bottone | 463 × **68** | non c'è il `label`, quindi manca il suo `margin-bottom: 5` → **−5** |
| `button` «Annulla» | 53.06 × 36 | `.btn-default` invece di `.btn-primary` |

Ancore della tipografia del «54%»: `.h2` → `font-size 1.5rem; line-height 2.25rem;
letter-spacing .16px` (`core.css:301-307`), `font-weight 700` (`core.css:265-270`),
`margin 24/8` (`core.css:248-257`) — e il `margin-top: 24` del `.h2` coincide con quello che
il `.mt-4` dà al `p` dell'icona: **nel blocco uploading l'aria sopra non viene da `.mt-4`,
viene dalla regola dei titoli**. In Figma è lo stesso numero ma **non lo stesso token**.

> **L'icona e la percentuale non convivono.** Nel kit lo stato uploading **sostituisce**
> l'immagine `ico-upload` con la cifra. Non c'è nessun markup in cui compaiano insieme.

---

## 4. `.input-upload` — struttura DOM

**Non è un widget di upload: è il campo di testo del kit** (label flottante «stable» +
`input-group` + addon con icona), con tre aggiunte e un input file nascosto.

```
div.form-group.form-group-abs           position:relative  margin-top 28 (1.75rem)          core.css:4809-4818
│                                       padding-bottom 24 (1.5rem)  margin-bottom 0
└─ div.input-upload                     NESSUNA geometria propria: 533 × 40, tutto a 0
   ├─ label.control-label.stable        position:absolute  top 3  left 0                    core.css:4851-4877
   │  │                                 transform: translateY(−116%) → matrix(…,−27.84)
   │  │                                 14 / 24 / 400  z-index 8  cursor TEXT
   │  │                                 transition 0.2s ease-out
   │  │                                 width 100% !important (517 = calc(100%−16))          core.css:6610-6614
   │  │                                 background transparent !important, overflow VISIBLE
   │  ├─ span                           background **#FFFFFF**, margin-left −4, padding 0 4  core.css:6616-6621
   │  │                                 ← porta il testo «Carica il documento», 139.72 × 17
   │  └─ ::after   ← IL BERSAGLIO DI CLICK, INVISIBILE                                       core.css:6623-6633
   │                display:block  position:absolute  content:" "
   │                left −12  width calc(100% + 16px) = **533**  top 16  height 3rem = **48**
   │                background transparent  •  **cursor: pointer**
   ├─ div.input-group                   display:TABLE  position:relative  533 × 40          core.css:5146-5150
   │  ├─ input[type=text].form-control  487 × 40  float:left  z-index 2
   │  │                                 border: none tranne **border-bottom 1px #909194**    core.css:5077-5095
   │  │                                 padding 0 8  •  background #FFFFFF  •  16 / 22.857
   │  │                                 **cursor: default** (non `text`)                     core.css:6635-6638
   │  └─ div.input-group-addon          46 × 40  display:table-cell  vertical-align middle  core.css:5152-5160
   │     │                              padding 0 8  •  background transparent
   │     │                              **border-bottom 1px #909194**  •  radius 0
   │     └─ span.icon                   **30 × 24** (width 30 forzata)                       core.css:5211-5213
   │        └─ svg                      **24 × 24**, `#022a-folder-open-m`, fill #1A1C1E     core.css:5215-5218
   └─ input[type=file].form-control     absolute  left −9999px  533 × 40                     core.css:6647-6650
```

### Geometria misurata @1200

| nodo | rect | note |
|---|---|---|
| `.form-group.form-group-abs` | 533 × **64** | = campo 40 + padding-bottom 24; **+28 di margin-top fuori dal box** |
| `.input-upload` | 533 × **40** | contenitore trasparente, nessun padding, nessun bordo |
| `label` | 517 × **24** | posizionata **24.84px sopra** il campo (top 3 + translateY −116% di 24 = −27.84) |
| `span` del label | **139.72 × 17** | fondo bianco, sporge 4px a sinistra del testo (`margin-left −4` + `padding-left 4`) |
| `label::after` | **533 × 48** a (−12, +16) dal label | copre il campo; **è ciò che intercetta il puntatore** |
| `input[type=text]` | **487 × 40** | sottolineatura misurata al 4x: `#909194 × 4` subpixel = **1px**, sull'ultima riga |
| `.input-group-addon` | **46 × 40** | = 30 (icona) + 8 + 8 di padding |
| `svg` | **24 × 24** | dentro uno `span.icon` largo **30**: l'icona è centrata con 3px per parte |

> **Il bordo del campo è una sola riga in basso, e sta su DUE nodi diversi.**
> `border-bottom: 1px #909194` è dichiarata sia sull'`input[type=text]` (`core.css:5088`)
> sia sull'`.input-group-addon` (`core.css:5155`): sono **due segmenti affiancati**, 487 + 46,
> che sembrano una riga sola. Modellarli come un unico bordo del frame fa perdere lo stato
> di focus, che li ingrossa **entrambi** a 2px ma per due regole diverse.

> **Lo spazio sopra il campo non appartiene al campo.** I 28px sono il `margin-top: 1.75rem`
> del `.form-group.form-group-abs` (`core.css:4816-4818`) e servono a fare posto alla label
> flottante, che è **fuori dal box** del form-group (y del label = y del form-group − 24.84).
> In Figma la label non è il primo figlio di un auto-layout: è uno **strato assoluto sopra**,
> e i 28 sono spazio del contenitore.

---

## 5. Il JS: due funzioni, e **nessuna** delle due muove la percentuale

`assets-da/core/js/utilita.js`, agganciate da `start-script.js:132-135`
(`/* Gestione Upload */`):

| funzione | ancora | cosa fa | scrive stili inline? |
|---|---|---|---|
| `checkFileNameUpload()` | `utilita.js:759-764` | su `change` di **qualsiasi** `input[type=file]`, scrive `e.target.files[0].name` nell'**attributo** `value` dell'`input[type=text]` fratello dentro `.input-upload` | **no** |
| `focusInputUpload()` | `utilita.js:766-774` | su `focus`/`focusout` dell'`input[type=file]` dentro `.form-group .input-upload`, aggiunge/toglie la classe **`.focus-siblings`** sull'input di testo e sull'addon | **no** — solo una classe |

**Ricerca esaustiva del contrario**: `drag`, `dragover`, `dataTransfer`, `drop`, `dropzone`,
`FileReader`, `XMLHttpRequest`, `progress` in **tutti** i `.js` non minificati fuori da
`vendor/` → **zero risultati** attinenti (le uniche due righe con «progress» sono i dots di
un carosello, `poste-it.js:409, 437`).

> **Non c'è nessun avanzamento pilotato da JS.** La percentuale è **un valore scritto a mano
> nel markup**, in due posti che vanno tenuti d'accordo: la cifra nel `<p class="h2">54%</p>`
> e la posizione dello stop nel `style` inline. In Figma questo si modella come **una
> proprietà di testo + una larghezza**, e le due **non sono legate da niente**: il kit non
> ha un meccanismo che le sincronizzi, e nemmeno un default.

`checkFileNameUpload()` usa `.attr('value', …)`, cioè cambia l'**attributo**, non la
proprietà: dopo che l'utente ha interagito col campo il valore mostrato può divergere.
Non cambia la resa iniziale, ma è la ragione per cui `.input-upload` ha
`cursor: default` sul campo di testo — **non lo si scrive, lo si legge**.

---

## 6. Cosa varia col breakpoint — e cosa no

**Regola generale, dichiarata per proprietà: NIENTE dell'upload varia col breakpoint.**

Prova costruita così: su tutte e 8 le larghezze, per ogni nodo delle due catene, si contano
le proprietà calcolate (38 + i due pseudo-elementi + il rect) che cambiano valore. Risultato
completo, **non un campione**:

| famiglia | proprietà che cambiano | quanti nodi |
|---|---|---|
| `.dragging-upload` (×3) | `width` | 22 |
| | `left`, `right` | 2 (lo `span.sr-only`, che è assoluto) |
| `.input-upload` (×2) | `width` | 12 |
| | `::after.width` | 2 (è `calc(100% + 16px)`) |

**Nessuna altezza, nessun colore, nessun padding, nessun bordo, nessun font, nessun raggio
cambia.** Le `width` che cambiano seguono la colonna `.col-sm-6`, e le due `left/right` e la
`::after.width` **sono funzioni della width**, non regole di modo.

**Secondo controllo, indipendente e più forte**: si sono elencate, camminando
`document.styleSheets`, **tutte** le regole dentro una `@media` che matchano almeno un nodo
dei due sottoalberi. Sono **cinque**:

```
@print   *, ::before, ::after   /  tr, img  /  img  /  p, h2, h3          ← stampa
@(max-width: 767px)  .main-pills h2, .main-pills .h2 { text-align: center }
```

L'unica regola di viewport è **inerte**: colpisce il `p.text-center.h2` del «54%», che ha
già `text-align: center` da `.text-center`. Misurato: `textAlign = center` a tutte e 8 le
larghezze.

### Le due misure che *sembrano* una regola di modo, e non lo sono

| misura | 375 | 414 | 768 | 900 | 992 | 1100 | 1200 | 1400 | che cos'è |
|---|---|---|---|---|---|---|---|---|---|
| `.dragging-upload` | 311 | 311 | 311 | 311 | 311 | 311 | 311 | 311 | il componente |
| **`.col-sm-6` che lo contiene** | 311 | 311 | **335** | **335** | **335** | **335** | **335** | **335** | +24 |
| `.form-group` dell'input-upload | 64 | 64 | 64 | 64 | 64 | 64 | 64 | 64 | il componente |
| **`.col-sm-6` che lo contiene** | 64 | 64 | **92** | **92** | **92** | **92** | **92** | **92** | +28 |

Il salto a 768 è il **collasso dei margini**: sotto sm la `.col-sm-6` è un blocco normale e
il `margin-top` del figlio (24 per il dragging, 28 per il form-group) **esce dalla colonna**;
da sm la colonna diventa `float: left` (`bootstrap.css:1785-1788`), che apre un BFC, e lo stesso
margine resta **dentro**. Il componente non cambia di un pixel.

> Le due larghezze per breakpoint hanno pagato di nuovo, ma **al contrario del solito**: qui
> non hanno smascherato un riflusso spacciato per regola, hanno mostrato che una differenza
> **c'è** (311→335) e **non appartiene al componente**. Prima di attribuire un numero a un
> componente, guarda se cambia il numero **del contenitore** o quello del contenuto.

L'unica vera regola di breakpoint della **composizione** (non del componente) è il bottone
«Carica» affiancato all'`.input-upload`, in un `.col-sm-6` a parte: `.mt-sm-3` gli dà
`margin-top: 0` sotto 768 e **16** da 768 in su. È un'utility del markup.

---

## 7. Gli stati che il kit rende davvero

### `.dragging-upload`

| stato | esiste? | resa misurata |
|---|---|---|
| **default** | sì | fondo `#F6F6F6`, bordo 1px `#F6F6F6`, tratteggio 2px `#0047BB`, icona + testo + bottone primary |
| **hover** | **sì** | `.dragging-upload-percentage`: **tutti e 4 i bordi** `#F6F6F6 → #EEF0FF` **e** `background-color #F6F6F6 → #EEF0FF`; `cursor: auto → grab` su `.dragging-upload`, sul `-percentage` **e**, per ereditarietà, sul `-bordered`. Il tratteggio **non cambia**. `core.css:6658-6661`, `6668-6670` |
| **uploading** | **sì**, ma solo come markup inline | gradiente `#EEF0FF`/`#F6F6F6` al 54%, «54%» in 24/36/700, testo diverso, bottone `btn-default` «Annulla» |
| **hover su uploading** | **sì, ed è diverso** | cambiano **solo i bordi** (→ `#EEF0FF`) e il cursore. Il **fondo resta il gradiente**: lo `style` inline batte la regola `:hover` del foglio |
| **dragover** | **no** | zero occorrenze di `drag*`, `dropzone`, `dataTransfer` in tutto il kit (CSS, JS, markup). La copy «Rilascia qui il documento» esiste, la **resa** no |
| **focus** | **no**, non visibile | v. §9 |
| **disabled / error / success** | **no** | v. §8 |

**Prova dell'hover con il mouse vero** (`page.hover()` + 700ms, non `forcePseudoState`), su
tutti e tre i blocchi, uno alla volta, con rilettura degli altri due come controllo negativo:

| mouse su | pct[0] | pct[1] | pct[2] |
|---|---|---|---|
| `pct[0]` | 4 bordi + `background-color` + cursor | zero | zero |
| `pct[1]` | zero | 4 bordi + `background-color` + cursor | zero |
| `pct[2]` | zero | zero | **4 bordi + cursor, `background-color`/`background-image` invariati** |

**Controllo positivo dello strumento**: hover sul `.btn` interno → `#0047BB → #4270E4` su
fondo e bordo. Lo strumento attiva davvero gli `:hover`, quindi gli «zero» sopra sono
misure, non silenzi.

### `.input-upload`

| stato | esiste? | resa misurata |
|---|---|---|
| **default** | sì | sottolineatura 1px `#909194` su input **e** addon; label flottante alta 14/24; icona cartella 24 `#1A1C1E` |
| **hover** | **no** | mouse reale al centro del campo, 700ms: **zero differenze** su tutte le proprietà, sia sul `.input-upload` sia sull'`input[type=text]` |
| **focus** | **sì** | `focus()` sull'`input[type=file]` → il JS aggiunge `.focus-siblings` a input e addon → `border-bottom: 2px #0047BB` su **entrambi** (`core.css:4949-4954`). Altezza invariata (40): il bordo cresce *dentro* |
| **con file scelto** | sì, ma è solo testo | il JS scrive il nome del file nel campo; nessun cambio di stile |
| **disabled** | **no** | nessuna regola, nessun markup |
| **error / success / warning** | **no come upload**, sì come `.form-group` | v. §8 |

---

## 8. Le quattro varianti sospette — risposta con la prova

`DIVERGENZE-FIGMA.md:426-427` elenca `file-upload`: `success`, `error`; `file-upload_small`:
`uploading`, `error`. Verifica **per valore e per resa**, non per nome.

### 8.1 La prova negativa più forte: i colori di stato

Il kit ha tre colori di stato, e **compaiono in abbondanza su questa stessa pagina**:

```
error    #BA1B1B  rgb(186, 27, 27)
success  #006D36  rgb(0, 109, 54)
warning  #DF7400  rgb(223, 116, 0)
```

Scansione di **tutti** i nodi dei sottoalberi `.dragging-upload` e `.input-upload` (elemento,
`::before`, `::after`) su `color`, `background-color`, i **quattro** `border-*-color`, `fill`,
`stroke`, `outline-color`:

| dove | occorrenze |
|---|---|
| dentro i 5 sottoalberi upload | **0** |
| altrove sulla stessa pagina | **213 elementi** |

> È la forma forte della prova: non «non l'ho trovato», ma «l'ho trovato 213 volte a due
> centimetri di distanza, e mai una volta dentro l'upload».

### 8.2 La prova negativa per nome

Zero occorrenze, in **tutti** i `.css`, `.js`, `.html`, `.shtml` del kit, di:
`uploading`, `upload-success`, `upload-error`, `upload-ko`, `dragover`, `dropzone`,
`drop-zone`. Le uniche 10 regole CSS che nominano `upload` sono elencate in §1: **nessuna
è uno stato**, tranne l'`:hover`.

### 8.3 La prova negativa per icona

`input-state-success.svg`, `-warning.svg`, `-error.svg` esistono
(`assets-da/app/generic/img/`) e il kit li usa in **13 punti** — tutti dentro `.form-group`
di campi di testo, o dentro `.tag`. **Nessuno dei 13 sta dentro un `.dragging-upload` o un
`.input-upload`.** Il più vicino è `pills-light-genericform-list.html:96` e `:114`, che dice
«**File scaricato** correttamente»: è un **download**, in un `.tag.tag-success` dentro un
`.list-file` — e **la prima delle due occorrenze è dentro un commento HTML**.

### 8.4 Verdetto, variante per variante

| variante Figma | esiste nel kit? | motivazione |
|---|---|---|
| **`file-upload` / `success`** | **NO** | Nessuna classe, nessun colore, nessuna icona, nessuna stringa. La cosa che nel kit *segue* un upload riuscito è la lista `ul.list-file` di `pills-light-genericform.html:719-760` — che è **un'altra famiglia** (in Figma `Box-Rack`, v. `DIVERGENZE-FIGMA.md` §A8) e vive **fuori** dal `.dragging-upload`, come blocco fratello. Se `success` serve, si compone: upload + lista. Non è una variante. |
| **`file-upload` / `error`** | **NO** | Idem. `.dragging-upload` non ha **nessun** aggancio a `.has-error`: non è un `.form-group`, e le sue 6 regole CSS non hanno varianti di stato. Non c'è nemmeno un nodo dove metterlo: il bordo tratteggiato è l'unico elemento colorato, ed è `#0047BB` fisso. |
| **`file-upload_small` / `uploading`** | **NO — ed è sulla famiglia sbagliata** | L'avanzamento nel kit esiste, ma **solo sulla forma grande**: è il gradiente inline su `.dragging-upload-percentage` (§3). Su `.input-upload` non c'è nessuna barra, nessuna percentuale, nessuna classe: è alto 40px e non ha un nodo che possa portarla. Se in Figma `file-upload_small` ha uno stato `uploading`, o è un'invenzione **oppure** — ed è l'ipotesi da controllare per prima, sulla lezione dell'atto 31 — **`file-upload_small` sta modellando il terzo blocco `.dragging-upload`** e il nome è sbagliato, non la variante. |
| **`file-upload_small` / `error`** | **NO come upload; SÌ come stato generico del campo** | `.input-upload` sta dentro un `.form-group.form-group-abs`, e il kit ha lo stato d'errore **su quel livello**, non sull'upload. Forzando `.has-error` sul form-group (stato **ipotetico**: nel kit `.input-upload` non lo porta mai) si ottiene una resa reale — ma è la resa della **famiglia campo di testo**, e l'errore la porta con sé. |

### 8.5 Lo stato ipotetico `.has-error`, misurato — e perché non va copiato così com'è

Aggiunta la classe al `.form-group`, 700ms d'attesa, riletti gli stili:

| nodo | `has-error` | `has-warning` | `has-success` |
|---|---|---|---|
| `input[type=text]` border-bottom | **2px `#BA1B1B`** | 2px `#DF7400` | 2px `#006D36` |
| **`.input-group-addon`** border-bottom | **2px `#A94442`** | 2px `#8A6D3B` | 2px `#3C763D` |
| `label` color | `#BA1B1B` | `#DF7400` | `#006D36` |
| altezza | 40 (invariata) | 40 | 40 |

> **La sottolineatura si spezza in due colori diversi.** `core.css:5012-5018` dà
> all'addon `border-width: 2px` ma **non** `border-color`, quindi l'addon conserva il
> `#A94442` di Bootstrap (`bootstrap.css:2902-2906`) mentre l'input prende il `#BA1B1B` del
> kit (`core.css:4980-4984`). Sotto un campo con addon, l'errore rende **due rossi
> affiancati, 487px + 46px**. È un difetto del kit, non un design — ed è l'argomento più
> forte per **non** promuovere questo stato a variante di `file-upload_small`: nel kit non
> è mai stato guardato su questa forma.

---

## 9. Esiste nel markup (o nel CSS), non nel render — non si modella

1. **La copy `Rilascia qui il documento`.** È il testo del dragover, ma il dragover non
   esiste: il blocco è pixel-identico al primo. In Figma è, al più, **una property di testo**,
   non una variante.
2. **`span.sr-only` «seleziona il file».** `clip: rect(0,0,0,0)`, box 1×1 con margini −1. Il
   `Range` per riga la restituisce **un carattere per riga** (18 righe da 4-10px, `s`, `e`,
   `l`, `e`, `z`, …): è la firma di un box largo 1px. Non si vede.
3. **I due `input[type=file]`**, a `position:absolute; left:-9999px` (`core.css:6647-6650`).
   Occupano 533 × 40 **fuori dallo schermo**.
4. **L'anello di focus dell'`input[type=file]`.** Misurato: `outline: rgb(228,119,1) solid
   3px` (`#E47701`, `core.css:1429-1443`) — su un elemento a `left:-9999px`. **Non è mai
   visibile.** L'unico segnale di focus che si vede è la sottolineatura a 2px `#0047BB` che
   il JS produce sui fratelli. Vale la pena segnalarlo come difetto di accessibilità del kit,
   ma in Figma si modella **solo** la sottolineatura.
5. **`.input-upload .control-label::after`**: 533 × 48, `background: transparent`. Non si
   vede, ma **non è inerte**: è il bersaglio di click, e nel test con Playwright ha
   **impedito** l'hover sul campo (`<label …> intercepts pointer events`). `elementFromPoint`
   al centro del campo restituisce il **`LABEL`**, non l'input. In Figma non c'è niente da
   disegnare; da ricordare quando si prototipa.
6. **Il fondo bianco dello `span` del label** (`core.css:6617`): serve a bucare un bordo che
   in questo campo **non c'è** (il campo è sottolineato, non incorniciato). È il residuo di
   un pattern «notched outline»: si vede solo su fondo non bianco.
7. **La regola `.input-upload input[type=text] { border-style: solid }`** (`core.css:6635`):
   imposta lo stile di un bordo la cui larghezza è 0 su tre lati. Non cambia niente.
8. **`.dragging-upload { margin-bottom: 0 }`**: azzera un margine che nessuno aveva messo.
9. **`.list-file` dopo l'input-upload** (`pills-light-genericform.html:719-760`): è la lista
   dei documenti caricati, ma è **un'altra famiglia** (`.box-rack.box-cyan` dentro `li`,
   `core.css:11062-11145` e `11270-11280`) e — a differenza dell'upload — **varia col
   breakpoint**: `flex-direction column → row` a 768, altezza 88 → 63.64, e la label del
   cestino passa da testo («elimina», `.visible-xs`) a icona 24 (`.hidden-xs`). Non fa parte
   del contratto upload; è citata perché è ciò che un `success` sarebbe, se lo si volesse.

---

## 10. Trappole trovate

**Uno `style` inline batte una regola `:hover`, e lo si scopre solo misurando.** Il terzo
blocco all'hover cambia i **bordi** ma non il **fondo**: la regola `core.css:6658-6661`
scrive `background: #eef0ff`, ma lo shorthand inline della riga 628 ha priorità. Letta dal
CSS, la regola sembra dare a tutti e tre i blocchi lo stesso hover; misurata, dà due hover
diversi. **Quando un nodo ha un attributo `style`, ogni regola del foglio che tocca le stesse
proprietà va verificata sul render, una per una.**

**Lo stesso shorthand azzera anche ciò che non nomina.** `background: linear-gradient(…)`
mette `background-color` a `transparent`: il `#F6F6F6` della pista **non viene più dal CSS**,
viene dal secondo stop del gradiente. In Figma non sono «fondo + barra»: sono **due bande di
un fill solo**, e se si modellano come due strati sovrapposti il colore della pista va preso
dal gradiente, non dalla regola.

**Il `background-origin` sposta lo stacco di 0.08px, e la misura lo vede.** Lo stacco al 54%
cade a **287.75** dal bordo: `padding-box` predice 287.74, `border-box` 287.82. Il numero
misurato sceglie. Non cambia la resa, ma cambia **dove va la barra rispetto al bordo** in
Figma, che è una differenza strutturale.

**Un +24 nel contenitore non è un +24 nel componente.** `.col-sm-6` passa da 311 a 335 a 768
e da 64 a 92; il `.dragging-upload` e il `.form-group` restano **identici**. È il collasso
dei margini che si chiude quando Bootstrap mette il `float` (`bootstrap.css:1785-1788`). Misurare
solo il contenitore avrebbe prodotto un token per modo inesistente.

**`page.hover()` fallisce, e il fallimento è un dato.** L'hover sul campo di
`.input-upload` non parte: Playwright dice `<label class="control-label stable"> intercepts
pointer events`. Non è un problema dello strumento — è la prova che il `::after` invisibile
del label **copre il campo**. Un errore dell'automazione può essere una misura; prima di
aggirarlo, leggilo.

**Un `:hover` che non esiste va provato con un caso positivo nello stesso rilievo.** Il
«sull'`.input-upload` l'hover non esiste» vale perché nella **stessa** passata, con lo stesso
mouse, il `.btn` dentro il `.dragging-upload` è passato da `#0047BB` a `#4270E4`. Senza quel
controllo sarebbe un silenzio, non una misura (è la trappola già annotata per il toggle).

**Il censimento delle `@media` va fatto dal browser, non con `grep`.** Camminare
`document.styleSheets` e chiedere `t.matches(r.selectorText)` per ogni regola dentro una
`@media` ha dato **cinque** regole, quattro di stampa e una inerte. Un `grep` su
`@media.*upload` avrebbe dato zero e non avrebbe visto la regola su `.main-pills .h2`, che
matcha davvero un nodo dell'upload.

**«Tre blocchi» non vuol dire «tre varianti».** Due dei tre sono lo **stesso** rendering con
una parola diversa: diff completo a zero su 13 nodi × 40 proprietà. Il numero di esemplari
nel markup non è il numero di stati — è il numero di esempi che l'autore della demo ha
voluto mostrare.

**La percentuale è in due posti e nessuno li tiene d'accordo.** «54%» sta nel testo *e* nella
posizione dello stop. In Figma la tentazione è legarli; il kit non lo fa, e dichiararlo è
parte del contratto.

---

## 11. Divergenze che mi aspetto sul lato Figma

Non ho aperto Figma. Ipotesi ordinate per costo.

1. **Le quattro varianti di §8 sono da togliere** — ma prima va controllato se
   `file-upload_small / uploading` non sia in realtà il **terzo blocco `.dragging-upload`**
   modellato sotto il nome sbagliato. È la lezione dell'atto 31: una lista costruita sui
   **nomi** propone cancellazioni, la stessa lista costruita sulla **resa** propone rinomine.
2. **Il terzo main «omonimo da consolidare»**: se rende il box grande, è
   `.dragging-upload` e va fuso; se rende il campo, è `.input-upload`. Il discriminante
   misurato è **311 contro 40** e la presenza del tratteggio 2px dashed.
3. **Il tratteggio modellato come bordo continuo, o con dash arbitrario.** Il valore fedele è
   **dash 6 / gap 4** (periodo 10.00 misurato), spessore 2, colore `#0047BB`, raggio 6.4.
4. **Un solo rettangolo invece di due.** Nel kit gli strati sono **due**, entrambi con
   raggio 6.4: il grigio (che porta anche un bordo 1px dello stesso colore, e **cambia
   all'hover**) e il tratteggiato. Un rettangolo solo perde l'hover.
5. **L'hover modellato come cambio di fondo soltanto.** Cambia anche il **bordo** 1px, e sul
   blocco uploading cambia **solo** quello.
6. **Il `cursor: grab`**: se Figma ha un asse `cursor`, è l'unico valore non standard.
7. **La barra di avanzamento modellata a cavallo del bordo** invece che nel padding-box, o
   con una sfumatura invece di due bande piatte.
8. **`.input-upload` modellato come una famiglia a sé** invece che come **istanza della
   famiglia campo di testo** con l'addon icona `022a-folder-open-m`. Le sue uniche
   differenze reali sono 4 regole (`core.css:6610-6638`), e **tre su quattro non hanno resa
   visibile** (§9.5, §9.6, §9.7).
9. **La sottolineatura modellata come un bordo unico del frame.** Sono due segmenti, 487 + 46,
   su due nodi diversi, e il focus li ingrossa entrambi a 2px `#0047BB`.
10. **La label flottante modellata come primo figlio di un auto-layout.** È assoluta, sta
    **fuori** dal box del form-group (−24.84 in y), e i 28px sopra sono il `margin-top` del
    form-group.
11. **Uno stato `disabled`**: non esiste, per nessuna delle due forme.
12. **Un asse `breakpoint` o un pin di modo sulle famiglie upload.** Non serve: niente varia
    col breakpoint (§6). Se c'è, va tolto — e il +24/+28 che potrebbe averlo giustificato è
    del **contenitore**.
13. **Il bottone «Annulla» modellato come `button/text/*`.** È `.btn-xs.btn-default`: raggio
    **10**, padding **2/0**, fondo e bordo trasparenti — cioè esattamente la coppia che
    `ELIMINAZIONI.md` (atto 16) usa per distinguere `button/text/*` da `link/default`.
14. **Lo spazio fra i paragrafi modellato come `itemSpacing` e basta.** È
    `p { margin: 0 0 8px }`: gli 8px ci sono **anche sotto l'ultimo** paragrafo, dentro il
    padding del tratteggiato. In Figma serve un padding-bottom asimmetrico (16 + 8 = 24 sotto,
    16 sopra prima del `margin-top` da 24 del primo `p`).

---

### File di lavoro (fuori dal repo)

`/tmp/claude-0/-home-user-posteit-code-connect/470f47d8-ec71-52dd-a80e-a9735448bedd/scratchpad/upload/`
— `probe1.js` (8 larghezze × 5 esemplari, catene complete + pseudo), `probe2.js` (censimento
regole CSS dal browser, hover reale con controllo positivo, focus, stato ipotetico
`.has-error`, scansione colori), `probe3.js` (screenshot d'elemento a 4x + righe di testo con
`Range`), `probe4.js` (colonne e bottone fratello), `an1.js` (analisi), `pix.py` (decoder PNG
e scansione run-length), `shots/` (6 ritagli d'elemento a 4x),
`upload-measures.json`, `upload-states.json`, `upload-shots.json`.
