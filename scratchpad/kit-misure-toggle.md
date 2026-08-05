# Contratto della famiglia toggle del kit — misure dal DOM (05/08)

Verità = **DOM renderizzato**, non lettura del CSS. Le ancore `core.css:NNNN` in fondo a
ogni riga sono state ricavate **dopo** la misura, per la descrizione Figma.

**Metodo.** `tools/ssi_inline.py` → `python3 -m http.server 8077` dentro
`kit_posteit_current/` → Playwright (`playwright-core`, Chromium
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) → `getComputedStyle` +
`getBoundingClientRect` + `Range` sui nodi di testo. Font verificati: `document.fonts`
riporta **Inter 300/400/600/700 `loaded`**, `body` = `Inter, sans-serif`,
`html` = 16px, e la stessa stringa misura 141.18px in Inter contro 136.97px in
sans-serif → i font sono serviti davvero.

**Larghezze**: 375, 414, 768, 900, 992, 1100, 1200, 1400 (due per breakpoint).
**Pagine**: `/pages/ui-elements-form.shtml` (demo = fonte di verità, direttiva 04/08),
più le pagine di produzione `login.shtml`, `cerca-mappa.shtml`, `bpol/carte.shtml`,
`form-privacy.shtml`, e `ui-elements-applicative-components.shtml` per la variante
`.panel-tile`.

**Scarti dell'estrattore**: nessuno. La sonda registra in `scarti` ogni nodo della catena
che non risolve; su 31 esemplari × 8 larghezze l'elenco è **vuoto** — ogni catena
(box-rack / wrapper / input / label / ::before / ::after / lever / icon) è stata risolta
per intero. L'unico esemplare che misura `0×0` è `PROD/carte-lever-pill`, e non è uno
scarto: è dentro un pannello filtro chiuso (v. §8).

---

## 0. Le cinque forme del kit, e come si chiamano davvero

Il kit ha **cinque** forme, non tre. Due di esse condividono la classe `.lever` e
**non sono la stessa cosa**:

| # | forma | selettore radice | dove |
|---|---|---|---|
| 1 | radio | `.form-check` + `input[type=radio]` | `pills-light-genericform.html:850-897` |
| 2 | checkbox | `.form-check` + `input[type=checkbox]` | `pills-light-genericform.html:525, 907-937` |
| 3 | radio boxed | `.box-rack > .box-wrap > .box-body > .form-check.form-boxed` | `pills-light-genericform.html:1005-1060` |
| 4 | **switch on/off** | `.container-toggles > .toggles > label > span.lever` (lever **vuota**, 36×16) | `pills-light-genericform-otherelements.html:683-710` |
| 5 | **pillola / filtro** | `.container-switch … label.switch > span.lever` (lever **con testo**) | `pills-light-genericform-otherelements.html:344-590` |

> **Trappola di vocabolario, e va risolta prima di toccare Figma.** `.lever` è la classe
> del **pomello** dello switch (#4) *e* del **corpo intero** della pillola (#5). Sono due
> componenti diversi con la stessa classe. Il discriminante non è la classe ma
> **l'antenato**: `.toggles` → switch on/off; `.switch` / `.container-switch` → pillola.
> C'è poi una terza cosa, `.link-lever` (`core.css:5925`), che è la stessa pillola resa
> con un `<a>` — già segnalata come buco di copertura nell'atto 25.

---

## 1. Elenco completo dei `.form-check` del kit

**Demo `pills-light-genericform.html`** (tutti quelli che ci sono, non solo i due citati):

| righe | forma | stati resi |
|---|---|---|
| 525-529 | checkbox dentro `.form-inline` | checked |
| 547-554 | radio ×2 dentro `.form-inline` | checked, default |
| 850-861 | radio ×3 in colonna | checked, default, **disabled** |
| 870-878 | radio ×2 | **checked+disabled**, **disabled** |
| 888-895 | radio ×2 con **`.has-error`** sul wrapper | error+checked, error |
| 907-922 | checkbox ×4 | checked, default, **`.has-error`**+checked, disabled |
| 931-938 | checkbox ×2 | checked+disabled, disabled |
| 952-959 | radio ×2 (consensi) | checked, default |
| 969-978 | radio ×2 dentro `.form-inline` | checked, default |
| 1007, 1040, 1052 | radio `.form-boxed` ×3 (`.box-rack`, uno `.box-recommended`) | checked, default ×2 |

**Altri include del kit**: `pills-light-login.html:32`,
`pills-light-genericform-tile.html:369` (variante `.panel-tile`, §7),
`right-side-offcanvas-bacheca.html:48, 97, 182`.

**Pagine di produzione che rendono `.form-check`**: `login.shtml:128`,
`bacheca.shtml:199, 248, 334`, `form-privacy.shtml:117-308` (14 occorrenze),
più le 8 pagine che includono `right-side-offcanvas-bacheca.html`
(`myposte/index`, `bacheca`, `profilo`, `bpol/conti`, `bpol/carte`,
`bacheca-messaggio`, `appuntamenti-home`, `posteid`).

**Pagine di produzione che rendono la pillola `.lever`**: `cerca-mappa.shtml:129-176`,
`cerca-mappa-risultati.shtml:129-146` (con `.switch-right`), `bpol/carte.shtml:702, 906`,
`bpol/conti.shtml:586, 790` (con `.switch-round`).

**Lo switch on/off `.toggles` non è reso da nessuna pagina di produzione**: l'unico
markup in tutto il kit è `pills-light-genericform-otherelements.html:683-710`, incluso
solo da `pages/ui-elements-form.shtml:159`. Non è un difetto — è un dato sulla forza
dell'ancora (quarto asse del censimento).

---

## 2. Radio — `.form-check` + `input[type=radio]`

### Struttura DOM (chi contiene chi, chi porta lo spazio)

```
div.form-check                    position:relative  display:block  padding 0  margin 0        core.css:5339-5343
├─ input[type=radio]              position:absolute  opacity:0  13×13  left:9  top:9           core.css:5345-5352
└─ label.control-label            inline-block  padding 4/0/0/36  min-height 24  line-height 24
   │                              font-size 16  font-weight 400  color #1A1C1E
   │                              max-width 100%  overflow auto  cursor pointer                core.css:5361-5379
   │                              **margin-bottom 4 — è un MARGIN, non un padding**            core.css:4819-4825
   ├─ ::before   anello 18×18     absolute  left 0  top 2  margin 5.008  radius 50%  border 1px core.css:5381-5394
   └─ ::after    pallino 18×18    stesso box, `transform: scale(.3)` → Ø5.4                     core.css:5381-5394
```

Il **bordo** sta sullo pseudo-elemento, non sul wrapper. Lo **spazio a sinistra del testo**
è il `padding-left: 2.25rem` (36px) del **label**, non un gap del wrapper: in Figma il
segno va posizionato *dentro* il nodo testo o come strato assoluto sotto di esso, non
come primo figlio di un auto-layout con gap — perché il testo che va a capo deve rientrare
di 36, non allinearsi al segno.

### Geometria misurata (identica a tutte e 8 le larghezze)

| proprietà | valore | prova / ancora |
|---|---|---|
| wrapper `.form-check` | 38px di altezza, larghezza = quella della colonna | rect a 375/414/768/900/992/1100/1200/1400 tutti `h=38` |
| passo fra due `.form-check` | **38** | y 4598.88 / 4636.88 / 4674.88 @1200 |
| label box | h **28** (= 24 line-height + 4 padding-top) | rect |
| label margin-bottom | **4** (margin) | `core.css:4823` |
| i 6px fra 28+4 e 38 | discesa della riga: il label è `inline-block` su `vertical-align:baseline` | non è un valore da modellare |
| segno (::before/::after) | **18×18** a **(5.0, 7.1)** dal top-left del label | scansione pixel 4x, bbox `x=7.00..25.00 y=12.00..30.00` su clip `x=53 y=431`, label a `x=55 y=435.88` |
| testo | parte a label.x + **36**, font **16/24 400** `#1A1C1E` | Range sul nodo di testo: x=91 con label x=55 @1200 |
| raggio anello | 50% | `core.css:5389` |
| pallino | Ø **5.4** (= 18 × scale .3); misurato **5.5** al 4x | riga centro y=21: `#ffffff×5 | dot×5.5 | #ffffff×5` |

### Stati (colori misurati, transizioni esaurite)

| | ::before border | ::before bg | ::after bg | ::after transform | testo label | cursor |
|---|---|---|---|---|---|---|
| **default** | `#0047BB` | transparent | (`#0047BB`) | `scale(0)`, z −1 | `#1A1C1E` | pointer |
| **checked** | `#0047BB` | transparent | `#0047BB` | `scale(.3)`, z 0 | `#1A1C1E` | pointer |
| **disabled** | `#C6C6C9` | `#E2E2E6` | (`#C6C6C9`) | `scale(0)` | `#1A1C1E` (**non si sbianca**) | not-allowed |
| **checked+disabled** | `#C6C6C9` | `#E2E2E6` | `#C6C6C9` | `scale(.3)` | `#1A1C1E` | not-allowed |
| **has-error** | `#BA1B1B` | transparent | (`#BA1B1B`) | `scale(0)` | **`#BA1B1B`** | pointer |
| **has-error+checked** | `#BA1B1B` | transparent | `#BA1B1B` | `scale(.3)` | **`#BA1B1B`** | pointer |

Ancore: default/checked `core.css:5396-5415`; error `core.css:5417-5424`;
disabled `core.css:5426-5440`; cursor `core.css:5533-5536`;
testo rosso **non** è una regola di `.form-check`: è `.has-error .control-label`
(`core.css:5027 → 5035-5037`), quindi vale solo perché il label porta `.control-label`.

> **Il disabled non tocca il testo.** Nel kit un radio disabilitato ha il testo nero come
> tutti gli altri: cambia solo il segno (grigio) e il cursore. Se Figma ha una variante
> `disabled` con l'etichetta grigia, è un difetto.

---

## 3. Checkbox — `.form-check` + `input[type=checkbox]`

Wrapper, input e label sono **identici** al radio (stessa regola CSS: i selettori
`core.css:5345-5379` elencano `[type=checkbox]` e `[type=radio]` insieme). Cambiano solo
i due pseudo-elementi, **e si invertono i ruoli**:

```
label::after   = LA CASELLA   18×18  radius 4  border 1px  margin .45rem/.31rem (7.2/4.96)  top 0 left 0   core.css:5467-5473
label::before  = LA SPUNTA    trucco a bordo ruotato, non un glifo                                          core.css:5452-5465
```

| proprietà | valore | prova |
|---|---|---|
| casella | **18×18** a **(5.0, 7.1)** dal label — **stessa posizione del radio** | bbox pixel `x=7.00..25.00 y=12.00..30.00`, identico al radio |
| raggio casella | **4** | `core.css:5468` |
| spunta (checked) | rettangolo 6.39×11.19, `border-width 2px`, colore solo su right+bottom, `rotate(40deg)`, origin `100% 100%`, `top 7.44 left 1.2` | `core.css:5475-5488` |
| spunta, ingombro reso | **10.5 × 7.75** dentro la casella, offset **(3.25, 4.5)** dal suo angolo | bbox dei pixel bianchi dentro `8..24 / 13..29` |
| spunta (unchecked) | **0×0**, `border-color: transparent`, left 5.92 top 10 | `core.css:5496-5502` → non si modella |

### Stati

| | casella border | casella bg | spunta | testo |
|---|---|---|---|---|
| **default** | `#0047BB` | transparent | assente (0×0) | `#1A1C1E` |
| **checked** | `#0047BB` | `#0047BB` | `#FFFFFF` 2px | `#1A1C1E` |
| **disabled** | `#C6C6C9` | `#E2E2E6` | assente | `#1A1C1E` |
| **checked+disabled** | `#C6C6C9` | **`#E2E2E6`** (non si riempie) | `#C6C6C9` 2px | `#1A1C1E` |
| **has-error** | `#BA1B1B` | transparent | assente | **`#BA1B1B`** |
| **has-error+checked** | `#BA1B1B` | `#BA1B1B` | `#FFFFFF` 2px | **`#BA1B1B`** |

Ancore: `core.css:5475-5517` (checked/unchecked/error), `5519-5531` (disabled).

> Sub-pixel dichiarato: il radio usa `margin: .313rem` (5.008) e la checkbox
> `margin: .45rem .31rem` (7.2 / 4.96). La differenza orizzontale è **0.048px** e quella
> verticale **0.19px**: sotto la risoluzione della scansione a 4x, che per entrambi dà
> **(5.0, 7.1)**. In Figma **vanno allo stesso posto**; la differenza è rumore del CSS,
> non un valore da riprodurre.

---

## 4. Radio boxed — `.form-check.form-boxed` dentro `.box-rack`

### Struttura DOM — e il nodo che porta il bordo NON è quello che sembra

```
div.box-rack[.box-recommended]   position:relative  padding 16  radius 8  margin-bottom 16          core.css:11148-11156
│                                .box-recommended: border 1px #EEDC00 …                             core.css:11144-11146
│                                … ma se contiene .form-check.form-boxed → border-color transparent core.css:5572-5574
├─ div.box-wrap                  NESSUNA geometria propria, e **non è position:relative**
│  ├─ ::before  ← LO STRATO CHE PORTA IL BORDO E IL RAGGIO                                          core.css:5545-5557
│  │            width/height 100% **del padding-box di .box-rack** (perché il contenitore
│  │            di riferimento è .box-rack, l'unico antenato posizionato), absolute 0/0,
│  │            radius 8, z-index 0
│  └─ div.box-body
│     └─ div.form-check.form-boxed
│        ├─ input[type=radio]    absolute opacity 0 left 9 top 9
│        ├─ label.control-label  identico al radio, ma **font-weight 600** e colore forzato
│        │                       a #1A1C1E                                                          core.css:5580-5583
│        │  └─ span.tag.fs-extrasmall.ms-2   (facoltativo)
│        └─ div.ms-5.ps-1        descrizione: **margin-left 32 + padding-left 4 = 36**,
│                                cioè allineata al testo del label
```

> **Il bordo del boxed non sta sulla card, sta su uno pseudo-elemento di un figlio, e ha
> le misure della card.** `.box-wrap::before` è `width:100%` ma il suo contenitore è
> `.box-rack` (l'unico `position: relative` della catena), non `.box-wrap`: @1200 misura
> **1088×120** mentre `.box-wrap` è 1056×88. In Figma è uno **strato decorativo assoluto
> dentro il box-rack**, non un bordo del frame — e nel caso `.box-recommended` è inset di
> 1px perché il box-rack tiene un bordo trasparente di 1px che riserva lo spazio.

### Misure @1200 (`.box-recommended`, checked)

| nodo | rect | note |
|---|---|---|
| `.box-rack` | 1090×122 | padding 16, radius 8, margin-bottom 16, border 1px **transparent** |
| `.box-wrap` = `.box-body` = `.form-check` | 1056×88 | nessuno dei tre porta geometria propria |
| `.box-wrap::before` | **1088×120** | = padding-box del box-rack |
| `label` | 199.73×30 | padding-left 36, padding-top 4, margin-bottom 4, font **16/24 600** |
| `.tag` | 84.14×24 | bg `#EEDC00`, color `#1A1C1E`, radius 16, padding 3/10, font **12/18 600** (`.fs-extrasmall`, `core.css:401`), margin-left 8 (`.ms-2`) — `core.css:10421-10433` |
| `.ms-5.ps-1` | x = box-wrap.x + 36 | margin-left 32 + padding-left 4 |

Per il `.box-rack` semplice (non recommended): border **0**, quindi
`.box-wrap::before` = **1090×94**, cioè tutta la card.

### Stati

| | box-rack bg | `.box-wrap::before` border | bollo radio | testo label |
|---|---|---|---|---|
| **default** (semplice) | transparent | **0 — nessun bordo** | `#0047BB` vuoto | `#1A1C1E` 600 |
| **checked** (semplice) | `#F2F8FF` | **2px `#0047BB`** | `#0047BB` pieno | `#1A1C1E` 600 |
| **default** (`.box-recommended`) | transparent | **1px `#EEDC00`** | `#0047BB` vuoto | `#1A1C1E` 600 |
| **checked** (`.box-recommended`) | `#F2F8FF` | **2px `#0047BB`** (il giallo sparisce) | `#0047BB` pieno | `#1A1C1E` 600 |
| **disabled** | come default | come default | grigio (`#C6C6C9`/`#E2E2E6`) | `#1A1C1E` |
| **has-error** | come default | come default | **`#BA1B1B`** | **`#1A1C1E` — NON diventa rosso** |

Ancore: `core.css:5545-5578`. Il giallo del recommended perde contro il blu del checked
per specificità: `.box-rack:has(… input[type=radio]:checked) .box-wrap::before`
(`:5564`, ≈0-6-2) batte `.box-recommended.box-rack:has(…) .box-wrap::before`
(`:5576`, ≈0-5-1) **anche se viene prima nel file**.

> **Nel boxed l'errore non arrossa l'etichetta**, al contrario del radio semplice: la regola
> `.box-rack:has(.form-check.form-boxed) .control-label { color:#1a1c1e }` (`core.css:5580`)
> è più specifica di `.has-error .control-label` (`core.css:5035`). Misurato: `label.color`
> resta `rgb(26,28,30)` in tutti e sei gli stati.

---

## 5. Switch on/off — `.toggles`

### Struttura DOM

```
div.container-toggles
└─ div.toggles.my-2               display:block; `my-2` = margin 8/8 (utility del MARKUP, non del componente)
   └─ label                       height 32  line-height 32  margin-bottom **8**  font 16/32 400
      │                           cursor pointer                                        core.css:5959-5965
      ├─ input[type=checkbox]     opacity 0  width 0  height 0 → **non occupa spazio**  core.css:5972-5976
      ├─ (spazio del markup, 4.5px)
      ├─ span.lever               **36×16**  bg  radius 32  inline-block
      │  │                        vertical-align middle  transition background-color .3s core.css:5978-5989
      │  ├─ ::before  20×20 cerchio bianco, border 1px #0047BB, top −2 left −1  → **MAI VISIBILE**
      │  └─ ::after   20×20 stesso box, con l'icona → **è il pomello**            core.css:5991-6016
      └─ (spazio del markup, 4.5px) + testo
```

Variante «label a sinistra» (`toggleEsempio3b`): **nessuna classe**, solo ordine del
markup (testo, poi input, poi lever). In Figma è un booleano di ordine, non una variante
di stile.

### Misure @1200 (identiche a tutte e 8 le larghezze)

| proprietà | valore |
|---|---|
| `.toggles` (wrapper) | h **40** = label 32 + margin-bottom 8 |
| `label` | h **32**, line-height **32**, font **16/32 400** |
| gap input→lever | **4.5** — è lo **spazio del markup**, non un padding |
| `.lever` (pista) | **36 × 16**, radius **32** (2rem) |
| posizione lever nel label | x = label.x + 4.5 ; y = label.y + **9.64** (`vertical-align: middle` su line-height 32) |
| pomello `::after` | **20 × 20**, radius 50%, border 1px → **sborda di 2 sopra e sotto e di 1 a sinistra** |
| pomello, posizione | off `left −1 / top −2` ; on `left 16 / top −2` (verificato al pixel: bbox 20×20 a x −1.14..18.86 off, 16.5..36.5 on) |
| gap lever→testo | **4.5** (spazio del markup) → il testo parte a label.x + 45 |
| transizione | `background-color .3s ease` sulla pista, `left .3s, background-color .1s, transform .1s` sul pomello |

### Stati

| | pista bg | pomello bg | pomello border | pomello left | icona nel pomello |
|---|---|---|---|---|---|
| **off** | `#E2E2E6` | `#FFFFFF` | 1px `#0047BB` | −1 | `020a-minus-m-primary33.svg` **10×10** centrata |
| **on** | `#DAE2FF` | `#0047BB` | 1px `#0047BB` | 16 | `010a-check-m-neutral100.svg` **14×14** centrata |
| **off + `disabled`** | `#E2E2E6` | `#FFFFFF` | 1px `#0047BB` | −1 | minus 10×10 — **identico a off** |
| **on + `disabled`** | `#DAE2FF` | **`#4270E4`** | 1px **`#4270E4`** | 16 | check 14×14 |
| **`.toggles-disabled` sul wrapper** | nessun effetto sulla lever | | | | **solo** `color:#E0E0E0` sul testo |
| **`.has-error`** | **nessun effetto** | | | | |
| **hover** | **non esiste** | | | | |

Ancore: `core.css:5978-6034` (off/on), `6036-6038` (`.toggles-disabled`),
`6052-6055` (l'unica regola disabled superstite, e vale **solo** su `:checked`).

> **Il disabled «off» dello switch non esiste come resa.** Le due regole che lo
> definivano sono **commentate** in `core.css:6040-6051`; resta solo quella per
> `[disabled]:checked`. Quindi uno switch spento e disabilitato è pixel-identico a uno
> spento e attivo — l'unico segnale è il testo grigio, e solo se il markup mette
> `.toggles-disabled` sul wrapper (cosa che il kit fa a mano, non automaticamente).
> Se Figma ha una variante `off + disabled` con la pista o il pomello grigi, è inventata.

---

## 6. Pillola / filtro — `.switch` + `span.lever` (con testo)

### Struttura DOM

```
div.container-switch  [→ ul.list-inline-basic > li]                      core.css:5818-5826, 10781-10801
└─ label.switch  (nel kit sempre con .relative, e talvolta .switch-right / .switch-round)
   ├─ input[type=radio|checkbox]   position:absolute  clip:rect(0,0,0,0)  pointer-events:none
   │                               ← **non** `opacity:0` come nel .form-check         core.css:5822-5826
   └─ span.lever                   inline-block  padding 2/20  border 1px  radius 30
      │                            font 14 / **29.008** / 600  →  altezza **35.02**   core.css:5843-5854
      ├─ span.icon > svg           24×24, margin-right 8, vertical-align middle       core.css:5833-5841
      └─ ::after                   **solo se checkbox:checked** → 24×24, icona check  core.css:5882-5897
```

### Misure (identiche a tutte e 8 le larghezze)

| proprietà | valore |
|---|---|
| altezza pillola | **35.02** = 29.008 (line-height) + 2+2 (padding) + 1+1 (bordo) |
| padding | **2px 20px** |
| bordo / raggio | 1px / **30** (1.875rem) |
| tipografia | **14 / 29.008 / 600** |
| icona | **24×24**, `margin-right 8`, `fill` = colore del testo |
| passo fra due pillole in `ul.list-inline-basic` | **12.5** = li margin-right 4 + li margin-left 4 + **4.45 di spazio del markup** (li[0] 55..203.8, li[1] a 216.3) |
| `ul.list-inline-basic` | padding-top/bottom **8**; riga alta **64.02** (li 40.02 + 8 + 8) |
| altezza `li` | 40.02 = pillola 35.02 + discesa della riga inline |
| `.switch-round` | `min-width` **35.04** (2.19rem), padding **2** sui 4 lati, `text-align:center` → misurata **35.03 × 35.02** in produzione (`carte.shtml`) |

### Stati

| | bg | color / fill | border | padding-left | ::after |
|---|---|---|---|---|---|
| **default** | `#FFFFFF` | `#0047BB` | 1px `#0047BB` | 20 | — |
| **hover** (solo se **non** checked) | `#4270E4` | `#FFFFFF` | 1px `#4270E4` | 20 | — |
| **checked** (radio) | `#0047BB` | `#FFFFFF` | 1px `#0047BB` | **20 — invariato** | **nessuna** |
| **checked** (checkbox) | `#0047BB` | `#FFFFFF` | 1px `#0047BB` | **55.5** (`calc(3.5rem − .5px)`) | 24×24 check a `left 20 / top 4` |
| **checked** (checkbox `.switch-right`) | idem | idem | idem | 20, e **padding-right 55.5** | 24×24 a `right 20` |
| **checked** con icona | idem | idem | idem | idem | `.icon { display:none }` — l'icona **sparisce** e il check la sostituisce |
| **disabled** | **nessuna regola: identico a default** | | | | |
| **has-error** | **nessun effetto** | | | | |

Ancore: `core.css:5843-5854` (base), `5856-5862` (hover), `5864-5869` (checked),
`5871-5875` (`.switch-round`), `5877-5880` (fill icona), `5882-5897` (check del
checkbox e `.switch-right`), `5909-5911` (icona nascosta se checked).

Larghezza misurata: **180.88 → 216.38** passando a checked su un checkbox (**+35.5** =
55.5 − 20). Su un radio la larghezza **non cambia**.

> **Il checked batte l'hover, ed è una regola di cascata, non un'omissione.**
> `.switch input + span.lever:hover` (`:5856`) e `.switch input:checked + span.lever`
> (`:5864`) hanno la stessa specificità, e la seconda viene dopo. Misurato con hover
> reale del mouse: su una pillola già checked **nessuna proprietà cambia**. In Figma
> `hover` non è un asse ortogonale a `checked`: è uno stato del solo `default`.

---

## 7. Variante di contesto `.panel-tile` (non è una variante della famiglia)

`core.css:5789-5793` riscrive il label della checkbox dentro `.panel-tile .tile-col`:
`padding: .85rem .85rem 1.125rem .85rem !important` (13.6/13.6/18/13.6) e
**`position: static`**. Misurata su `ui-elements-applicative-components.shtml`:
label **27.19 × 31.59** senza testo, e poiché il label non è più posizionato, la casella
`::after` (18×18, radius 4, `#0047BB`) si àncora a `.form-check` — cioè cade a
**(4.96, 7.2)** del wrapper invece che del label. È una checkbox «sola», senza etichetta,
usata come selettore di riga. Invariante col breakpoint (375/768/1200 identici).

---

## 8. Cosa varia col breakpoint — e cosa no

**Regola generale, dichiarata per ogni proprietà: NIENTE della famiglia toggle varia col
breakpoint.** Su 31 esemplari × 8 larghezze, l'unica cosa che cambia negli 8 rilievi è la
posizione (`x`, `y`) e la larghezza del **contenitore di griglia**, non del componente.

| proprietà | varia? | prova (due larghezze per breakpoint) |
|---|---|---|
| label padding-left 36 | **no** | 36 a 375·414·768·900·992·1100·1200·1400 |
| label padding-top 4 / min-height 24 / line-height 24 | **no** | idem |
| label font 16/400, colore `#1A1C1E` | **no** | idem |
| segno 18×18 e sua posizione (5.0, 7.1) | **no** | idem (bbox pixel identico) |
| pallino Ø5.4 / spunta 10.5×7.75 | **no** | idem |
| tutti i colori di stato | **no** | idem |
| altezza `.form-check` 38 e passo 38 | **no** | idem |
| `.box-rack` padding 16 / radius 8 / margin-bottom 16 | **no** | idem |
| `.box-wrap::before` bordo 1/2px e colori | **no** | idem |
| `.toggles`: lever 36×16, pomello 20×20, left −1/16, label h32/lh32/mb8 | **no** | idem |
| pillola: 35.02, padding 2/20, radius 30, font 14/29.008/600, icona 24 | **no** | idem |
| passo fra pillole 12.5 | **no** | idem |
| `.switch-round` min-width 35.04 | **no** | 375·768·1200 in produzione |
| **`.form-check` dentro `.form-inline`**: label `margin-bottom` e `vertical-align`, quindi l'altezza del wrapper | **SÌ, a 768** | 375 = 414 = `mb 4 / baseline / h 38`; 768 = 900 = 992 = 1100 = 1200 = 1400 = `mb 0 / middle / h 28` |
| altezza `.box-rack` del boxed | **no come regola, sì come riflusso** | boxed-testo: 118 a 375 **e** a 414, 94 a 768 **e** a 900 e a tutte le altre. Nessuna proprietà CSS differisce: è la descrizione che va a capo. Stessa cosa per la card coi loghi di pagamento: 162/162 a xs, 122 ovunque da 768 |

L'unica regola di modo dell'intera famiglia è **di Bootstrap, non del kit**:
`bootstrap.css:2922` `@media (min-width: 768px)` → `:2948`
`.form-inline .control-label { margin-bottom: 0; vertical-align: middle }`.
Non c'è **nessun** `@media` in `core.css` che tocchi `.form-check`, `.form-boxed`,
`.toggles`, `.lever`, `.switch`.

> Le due larghezze per breakpoint hanno pagato: senza 414 e 900 il salto 38→28 del
> `.form-inline` sarebbe stato indistinguibile da un riflusso, e i 118/94 del box-rack
> sarebbero stati scambiati per una regola di modo.

---

## 9. Stati che il kit rende davvero (e quelli che non esistono)

| stato | radio | checkbox | boxed | switch on/off | pillola |
|---|---|---|---|---|---|
| default | sì | sì | sì | sì (off) | sì |
| checked | sì | sì | sì | sì (on) | sì |
| disabled | sì (segno grigio) | sì | sì | **solo se checked** | **non esiste** |
| checked+disabled | sì | sì | sì | sì (`#4270E4`) | **non esiste** |
| error (`.has-error`) | sì (segno + testo rossi) | sì (segno rosso, testo rosso) | sì (**solo** il segno) | **non esiste** | **non esiste** |
| **hover** | **non esiste** | **non esiste** | **non esiste** (né sul label né sul box-rack) | **non esiste** | **sì**, ma solo se non checked |
| **active** | **non esiste** | **non esiste** | **non esiste** | **non esiste** | **non esiste** |
| focus da tastiera (`:focus-visible`) | sì | sì | sì | sì | sì |
| focus da mouse | **niente** (`outline-color: transparent !important`) | idem | idem | idem | idem |

**Prova del «non esiste»**, e non è una lettura del CSS: hover forzato col **mouse reale**
(`page.hover` + 400ms di assestamento) su label del radio, label della checkbox, label del
boxed, **`.box-rack` intero**, pista dello switch, pillola default, pillola checked →
**zero differenze di stile** in tutti i casi tranne la pillola non checked. In più:
`grep ':hover'` su **tutti** i CSS del kit (core, app/cerca, app/myposte, custom, vendor,
pages) restituisce per questa famiglia **due sole righe**, entrambe della pillola
(`core.css:5856` e `5877`).

### L'anello di focus (uguale per le cinque forme, cambia solo il nodo che lo porta)

`outline: 3px solid #E47701; outline-offset: 0` — `core.css:1429-1443`.

| forma | nodo che riceve l'outline | ancora |
|---|---|---|
| radio / checkbox | il **label** (quindi l'anello abbraccia segno **e** testo) | `core.css:1429-1430` |
| pillola | la **`.lever`** | `core.css:1431-1432` |
| switch on/off | la **`.lever`** (la pista 36×16, non il pomello) | `core.css:1433` |
| boxed | **`.box-wrap::before`**, cioè lo strato del bordo → l'anello circonda tutta la card (1088×120 + 3px fuori) | `core.css:1434` |

Con `:focus` senza `:focus-visible` → `outline-color: transparent !important`
(`core.css:1395-1415`). In più `utilita.js:699` aggiunge `.focus-mouse` sul bersaglio
quando il focus arriva da `mousedown`, e ogni selettore ha `:not(.focus-mouse)`:
**il focus col mouse non si vede mai**. Da modellare quindi **un solo** stato di focus.

---

## 10. Esiste nel markup, non nel render — non si modella

1. **`.toggles .lever::before`** — cerchio bianco 20×20 con le **stesse** `width/height/top/left/border` di `::after`, che gli sta sopra ed è sempre opaco (bianco off, `#0047BB` on, `#4270E4` on+disabled). Verificato in tutti gli 8 stati: le quattro coordinate coincidono sempre. È un doppione strutturale del pomello, mai visibile.
2. **I tre input**, tutti invisibili ma con tre meccanismi diversi — e la differenza conta se si modella il box: `.form-check` → `opacity:0`, 13×13, `absolute left 9 top 9` (occupa spazio fuori flusso); `.toggles` → `opacity:0` **e** `width:0;height:0`; `.container-switch` → `clip: rect(0,0,0,0)` + `pointer-events:none`.
3. **La spunta unchecked** della checkbox: `width:0; height:0; border-color:transparent` (`core.css:5496-5502`).
4. **Il pallino unchecked** del radio: `transform: scale(0)` **e** `z-index:-1` (`core.css:5407-5410`).
5. **Due blocchi CSS commentati** che descrivono stati che il kit **non rende**:
   `.toggles [disabled] + .lever` e `.toggles [disabled] + .lever:after`
   (`core.css:6040-6051`), e
   `.box-rack:has(… input[type=radio]:checked:focus) .box-wrap::before { border: 2px solid … }`
   (`core.css:5559-5563`). Il secondo spiega perché il boxed **non** ha un bordo di focus
   proprio: ha solo l'outline generico.
6. **Gli `<span class="sr-only">`** dentro le lever di `.switch-round` in produzione
   (`carte.shtml:913-915`, `conti.shtml:797-799`): «visualizza … risultati». Nel render
   la pillola contiene solo la cifra.
7. **Le pillole `.relative.switch.my-1` di `carte.shtml:702` e `conti.shtml:586`**:
   misurate **0×0** a tutte le larghezze perché stanno dentro un pannello filtro chiuso.
   Esistono, ma non al caricamento della pagina.
8. **`.form-switch` non esiste in nessuna forma nel kit**: zero occorrenze in tutti i
   `.css`, `.html`, `.shtml`, `.js`. È un valore che **non compare mai** — se una famiglia
   Figma si chiama così, il nome non ha ancora un'ancora.

---

## 11. Trappole trovate

**La transizione fa misurare un fotogramma, non uno stato.** `.lever` dello switch ha
`transition: background-color .3s ease` e il pomello `left .3s, background-color .1s`.
La prima passata di misure — DOM cambiato e letto subito dopo — ha restituito pista
`#E2E2E7` invece di `#E2E2E6`, pomello `#D5DFF9` invece di `#FFFFFF`, `left −0.348px`
invece di `−1px`: valori intermedi dell'animazione, tutti plausibili e tutti falsi. La
firma dell'errore era che gli **stessi** numeri comparivano in due colonne che non hanno
niente in comune (`has-error` e `.toggles-disabled`) — cioè in ogni riga *subito dopo* un
cambio di stato. **Dove c'è una `transition`, fra la scrittura e la lettura ci va
un'attesa più lunga della transizione** (qui 700ms); altrimenti si misura la strada, non
la destinazione. Questa non è la trappola «verifica nella stessa call» dell'atto 23: lì il
problema era la *call*, qui è il *tempo*.

**Il contenitore di riferimento di un `::before` assoluto non è il suo genitore.**
`.box-wrap::before` è `width:100%` e misura **1088**, mentre `.box-wrap` è **1056**:
`.box-wrap` non è posizionato, quindi il riferimento risale a `.box-rack`. Una geometria
che «non torna» di 32px non era un errore di misura: era il contenitore sbagliato. Prima
di dichiarare incoerente un numero, **chiedi rispetto a chi è calcolato.**

**`CSS.forcePseudoState` va bene per `:focus`, non basta per `:hover`.** La prima
passata con CDP ha dato risultati corretti su focus/focus-visible ma non ha mai attivato
`.lever:hover`, e la lettura sarebbe stata «hover non esiste nemmeno sulla pillola» —
falsa. Il ripiego (`page.hover()`, mouse vero) l'ha smentita subito. **Un «non esiste»
ottenuto con uno strumento che non ha attivato nulla non è una prova**: prima di
concludere, verifica che lo strumento sappia produrre almeno un caso positivo. Qui il
caso positivo di controllo è stato la pillola non-checked.

**`page.hover()` fa scorrere la pagina, e il diff si riempie di rumore.** Tutti i `rect`
cambiano di `y` per lo `scrollIntoView` implicito. Un diff che confronta anche i rect
segnala differenze in ogni bersaglio e nasconde il fatto che **nessuno stile** è cambiato.
Il confronto va fatto sulle sole proprietà calcolate.

**Due componenti diversi con la stessa classe.** `.lever` è il pomello dello switch *e*
il corpo della pillola (§0). Un censimento che indicizzi per classe li fonde; il
discriminante è l'antenato.

**Il ritorno a capo somiglia a una regola di modo.** L'altezza del `.box-rack` fa
122→162 e 94→118 sotto 768. Non c'è **nessuna** proprietà CSS che differisca fra i due
lati: è la descrizione (e la fila di loghi di pagamento) che va a capo. Le due larghezze
per breakpoint lo dimostrano: 375 e 414 danno lo stesso numero, 768 e 900 pure.

**Lo spazio del markup vale 4.45px e compare tre volte.** Fra `<input>` e `<span class="lever">`,
fra la lever e il testo dello switch, e fra due `<li>` di `.list-inline-basic`. Il passo
fra due pillole **non è 8** (i due margini da 4) ma **12.5**. È la stessa trappola già
annotata per il TEXT che hugga: in Figma lo spazio del markup va portato da un
`itemSpacing`, e va **misurato**, non dedotto dal CSS.

**Il numero che non c'è.** `.form-check` non ha nessuna regola `:hover` in tutto il kit —
non in `core.css`, non in `myp.css`, non in `cerca.css`, non in `bootstrap.css`. E
`.form-switch` non compare **mai**, in nessun file di nessun tipo.

---

## 12. Divergenze che mi aspetto sul lato Figma

Da verificare quando si aprono le sei famiglie (`toggle/group`, `toggle/boxed-group`,
`toggle/single/switch`, `toggle/element/switch`, `toggle/single/checkbox-radio`,
`toggle/element/checkbox-radio`). Non ho aperto Figma: sono ipotesi ordinate per costo.

1. **Uno stato `hover` inventato** su checkbox/radio/boxed/switch. Nel kit non esiste: se
   c'è, va tolto, non ricolorato.
2. **`disabled` con l'etichetta grigia.** Il kit lascia il testo `#1A1C1E`; l'unico testo
   grigio della famiglia è `#E0E0E0` e appartiene a `.toggles-disabled`, che è una classe
   del **wrapper dello switch**, non uno stato del checkbox.
3. **`off + disabled` dello switch reso in grigio.** Non esiste: le regole sono commentate,
   e il kit rende identico a `off`.
4. **`error` del boxed con l'etichetta rossa.** Nel boxed l'errore tocca **solo il bollo**.
5. **La pillola con l'icona di check anche da radio.** Il check compare solo su
   `input[type=checkbox]:checked`; su un radio checked non c'è icona e la larghezza non
   cambia.
6. **Il bordo del boxed modellato come bordo del frame.** Nel kit è uno strato assoluto
   (`.box-wrap::before`) grande quanto il padding-box della card, e nel caso
   `.box-recommended` è inset di 1px. Un bordo di frame dà misure diverse e non regge il
   passaggio giallo→blu.
7. **`.box-recommended` non checked modellato senza bordo, o checked col giallo.**
   Le quattro combinazioni sono: giallo 1px / blu 2px / niente / blu 2px.
8. **Lo spazio a sinistra del testo modellato come gap di auto-layout.** È il
   `padding-left: 36` del label: il testo su due righe rientra di 36, non si allinea al
   segno.
9. **Il margin-bottom 4 del label modellato come padding** del wrapper: cambia il nodo, e
   sbaglia il passo di 38 fra due `.form-check` consecutivi.
10. **Un asse `breakpoint` / un pin di modo sulle famiglie toggle.** Non serve: niente
    varia col breakpoint. L'unica eccezione è `.form-inline` (38→28 a ≥768) e riguarda il
    **contenitore**, non il toggle: se va modellata, è un asse `inline` del gruppo, non
    del singolo controllo.
11. **`toggle/element/switch` e `toggle/single/switch` che modellano la pillola invece del
    vero switch on/off** (o viceversa), per via dell'omonimia di `.lever`.
12. **Nessuna famiglia per `.link-lever`** e per `.switch-round` (35.04 quadrata,
    padding 2, testo centrato), che in produzione esistono entrambe.
13. **Il pomello 20×20 modellato dentro la pista 36×16.** Sborda di 2px sopra e sotto e di
    1px a sinistra: in Figma va `layoutPositioning: 'ABSOLUTE'` con `clipsContent: false`.

---

### File di lavoro (fuori dal repo)

`/tmp/claude-0/-home-user-posteit-code-connect/470f47d8-ec71-52dd-a80e-a9735448bedd/scratchpad/toggle/`
— `probe_toggle.js` (8 larghezze × 31 esemplari), `probe2.js` (stati con transizione
esaurita + hover reale + screenshot 4x), `probe3.js` (testi, gap, tag, icone),
`pix.js` / `bbox.js` / `bbox2.js` (scansione e bbox sui PNG a 4x), `shots/` (18 ritagli
d'elemento), `toggle-measures.json`, `toggle-settled.json`, `toggle-extra.json`.
