# Contratto dimensionale della famiglia bottoni del kit — misure dal DOM (05/08)

Verità = **DOM renderizzato**, non lettura del CSS. Le ancore `file:riga` sono state
verificate **dopo** la misura, camminando `document.styleSheets` dal browser e chiedendo
`el.matches(selectorText)` per ogni regola: sono le regole che *matchano davvero* quel nodo,
non quelle che sembrano pertinenti a un `grep`.

**Metodo.** `tools/ssi_inline.py` su **tutte le 54 pagine** del kit → `python3 -m http.server 8077`
dentro `kit_posteit_current/` → Playwright (`playwright-core`, Chromium
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) → `getComputedStyle` +
`getBoundingClientRect` + `Range` sui nodi di testo + esperimento `height:auto` +
screenshot d'elemento a `deviceScaleFactor: 4` con scansione pixel + mouse vero per gli stati.

**Larghezze**: 375, 414, 768, 900, 992, 1200 — **due per breakpoint**, che è quello che
distingue una regola di modo da un riflusso.

**Font verificati**: `document.fonts` riporta **Inter 300/400/600/700 `loaded`**, `body` =
`Inter, sans-serif`, `html` = **16px** (non i 10px di `bootstrap.css:1081`); una sonda
`600 16px Inter` misura **187.75px** contro **188.48px** in `sans-serif` — due numeri diversi,
quindi il fallback non è in uso e ogni larghezza di testo qui sotto è quella vera.

**Quanti bottoni.** 54 pagine (50 di produzione + 4 demo `ui-elements-*`) × 6 larghezze:

| | nodi `.btn` nel DOM | misure (× 6 larghezze) | visibili |
|---|---|---|---|
| **produzione** (50 pagine) | **747** | 4 482 | 319 @375/414 · 332 @768/900 · **337** @992/1200 |
| tutte (54 pagine) | **1 048** | **6 288** | 600 @375/414 · 613 @768/900 · **618** @992/1200 |

Più: **1 670** bottoni per la verifica dell'aritmetica delle larghezze (2 larghezze),
**353** misure di stato su 72 coppie combo×pagina×larghezza, 8 screenshot d'elemento a 4x.

---

## 0. La risposta in una riga

> **Il kit ha due meccanismi di altezza, e usa quello sbagliato per metà famiglia.**
> `.btn` e `.btn-responsive` hanno una **`height` esplicita**; `.btn-xs`, `.btn-xxs`,
> `.btn-addon` hanno **`height: auto`** e l'altezza gliela dà il contenuto. Le due strade
> danno lo stesso numero **solo quando il bottone ha del testo**: appena il contenuto è
> **la sola icona**, `height:auto` collassa a **30** e `height` esplicita resta a **52 / 36**.
> Sono **le uniche cinque regole in tutto il kit** che dichiarano una `height` su un `.btn`.

```
.btn                 height: 3.25rem  = 52   ESPLICITA   core.css:9937
.btn-xs              height: auto     → 36   DAL CONTENUTO   core.css:9957
.btn-xxs             height: auto     → 26   DAL CONTENUTO   core.css:9964
.btn.btn-addon       height: auto     → 26   DAL CONTENUTO   core.css:10307
.btn.btn-link        height: 1.5rem   = 24   ESPLICITA   core.css:10328
.btn-responsive      height: 2.25rem  = 36   ESPLICITA, ma solo dentro due @media   core.css:13490 / 13701
.btn-filter-search   height: 2.1875rem= 35   ESPLICITA, ed è di una app   cerca.css:10
```

Nient'altro. `.btn-primary`, `.btn-secondary`, `.btn-default`, `.btn-cta`, `.btn-md`,
`.btn-*-expand`, `.btn-ellipsis` **non toccano l'altezza**: sono colore, padding o larghezza.

---

## 1. Le taglie, con l'aritmetica verificata

Formula: **altezza = line-height + padding-top + padding-bottom + 2 × bordo**.
La colonna «da dove viene» dice se quel numero è *imposto* o *risultante*, e la prova è
l'esperimento `height: auto !important` fatto sullo stesso nodo, nella stessa call.

| taglia (combo) | h | `line-height` | padding v/o | bordo | raggio | font | **da dove viene l'altezza** | `height:auto` dà | ancora |
|---|---|---|---|---|---|---|---|---|---|
| `.btn` (default) | **52** | 46 (2.875rem) | 2 / 24 | 1 | **30** (1.875rem) | 16 / 600 | **esplicita 3.25rem** — *e coincide con la somma* 46+2+2+1+1 = 52 | **52** (invariata) | `core.css:9931-9946` |
| `.btn.btn-xs` | **36** | 30 (1.875rem) | 2 / 20 | 1 | 30 | 14 / 600 | **dalla somma**: `height:auto` → 30+2+2+1+1 = 36 | **36** (invariata) | `core.css:9953-9958` |
| `.btn.btn-xs.btn-default` | **36** | 30 | **2 / 0** | 1 | **10** (0.625rem) | 14 / 600 | **dalla somma** — identica alla riga sopra, cambia solo padding orizzontale e raggio | **36** | `core.css:9967-9972` |
| `.btn.btn-xs.btn-default` **preceduto da un `.btn`** | **36** | 30 | **2 / 4** | 1 | 10 | 14 / 600 | idem | **36** | `core.css:9974-9976` (`.btn + …`) |
| `.btn.btn-xxs` | **26** | 20 (1.25rem) | 2 / 2 | 1 | 30 | 14 / 600 | **dalla somma**: 20+2+2+1+1 = 26 | — *nel kit non esiste un `.btn-xxs` con testo*: §3 | `core.css:9960-9965` |
| `.btn.btn-link` (senza `.btn-xs`) | **24** | 24 (1.5rem) | **0 / 0** | **0** | **0** | 16 / 600 | **esplicita 1.5rem** — *e coincide con la somma* 24+0+0 = 24 | **24** | `core.css:10322-10330` |
| `.btn.btn-xs.btn-default.btn-link` | **24** | 24 | **2 / 0** | 0 | 0 | 16 / 600 | **esplicita 1.5rem**, e la somma dice **28** → 4px di scarto: §2 | **28** ⚠️ | `core.css:10322` + `9967` |
| `.btn.btn-responsive` @xs·sm | **36** | 30 | 2 / 20 | 1 | 30 | 14 / 600 | **esplicita 2.25rem** dentro `@media` | **36** | `core.css:13487-13493`, `13698-13704` |
| `.btn.btn-responsive` @md·lg | **52** | 46 | 2 / 24 | 1 | 30 | 16 / 600 | **nessuna regola**: ricade su `.btn` | 52 | — |
| `.btn.btn-responsive.btn-default` @xs·sm | **36** | 30 | **2 / 8** | 1 | **10** | 14 / 600 | esplicita 2.25rem | 36 | `core.css:13494-13500` |
| `.btn.btn-addon` | **26** | `normal` | 0 / 0 | 1 | **4** | 16 / 600 | **dal contenuto**: icona **24** + 1+1 di bordo | 26 | `core.css:10305-10312` |
| `.btn.btn-*-cta` (default) | **52** | 46 | 2 / **13.008** (0.813rem) | 1 | 30 | 16 / 600 | **esplicita 3.25rem** — e qui la somma **non** è d'accordo: `height:auto` → **30** ⚠️ | **30** ⚠️ | `core.css:10011-10013` |
| `.btn.btn-xs.btn-*-cta` | **30** | 30 | 2 / 2 | 1 | 30 | 14 / 600 | **dal contenuto**: `height:auto` + icona 24 → 24+2+2+1+1 = 30. *La somma con la `line-height` direbbe 36* | 30 | `core.css:10019-10022` |
| `.btn.btn-xxs.btn-*-cta` | **30** | 20 | 2 / 2 | 1 | 30 | 14 / 600 | **dal contenuto**: idem, l'icona 24 batte la `line-height` 20. *La somma direbbe 26* | 30 | `core.css:10019-10022` |
| `.btn.btn-xs.btn-secondary.btn-filter-search` | **35** | 30 | 2 / 20 | 1 | 30 | 14 / 600 | **esplicita 2.1875rem** — la somma dice **36**: 1px imposto in meno | **36** ⚠️ | `cerca.css:10-13` *(e ripetuta inline in `cerca-risultati-luoghi.shtml:8-11` come `35px`)* |

### Le tre righe dove l'aritmetica **non** torna, e cosa vuol dire ciascuna

1. **`.btn-cta` a taglia default: 52 imposti su 30 naturali.** `.btn-cta` è **sempre e solo
   icona** nel kit (§3). Un bottone `inline-flex` senza testo non ha una riga di testo:
   l'altezza del contenuto è l'**icona**, 24. Sono i 52 della `height` di `.btn` a tenerlo
   grande, e la `line-height: 2.875rem` **non partecipa**. In Figma il quadrato 52×52 è un
   numero *imposto*, non un `line-height` da riprodurre.
2. **`.btn-xs`/`.btn-xxs` `.btn-cta`: 30, e non 36 / 26.** Stessa causa, esito opposto:
   `height: auto` lascia decidere il contenuto, e il contenuto è l'icona.
   **`.btn-xs` e `.btn-responsive` NON sono la stessa taglia**: sul testo danno entrambe 36,
   sull'icona sola danno **30 contro 36**, perché una lascia `auto` e l'altra impone 2.25rem.
3. **`.btn.btn-xs.btn-default.btn-link`: 24 imposti su 28 naturali** — v. §2.

---

## 2. I 4px di `link`: dove finiscono davvero

`.btn.btn-link` scrive `padding: 0` (`core.css:10323`), ma sui bottoni che portano **anche**
`.btn-xs.btn-default` il padding calcolato è **2/0**, non 0. Non è un errore di lettura: è
la specificità. `.btn-xs.btn-default:not(.btn-cta)` vale **0,3,0** (il `:not()` conta il suo
argomento) contro **0,2,0** di `.btn.btn-link`. Vince il padding, **non** vince l'altezza —
`height: 1.5rem` non ha rivali e resta.

| | somma `lh+pad+bordo` | `height` dichiarata | reso |
|---|---|---|---|
| `.btn.btn-default.btn-link` | 24 + 0 + 0 = **24** | 24 | **24** ✔ coincidono |
| `.btn.btn-xs.btn-default.btn-link` | 24 + **4** + 0 = **28** | 24 | **24** — i 4px in eccesso |

**Esperimento**, sullo stesso nodo, nella stessa call: `height:auto !important` →
`getBoundingClientRect().height` passa da **24.00** a **28.00**, `scrollHeight` e
`clientHeight` da 24 a 28. Ripristinato l'attributo, torna 24. È la conferma diretta della
voce aperta in `CLAUDE.md` («`link/default` è 28 dove il kit rende 24»): **il kit rende 24**.

**Ma i 4px non tagliano il testo.** Screenshot d'elemento a 4x di
`«Scopri i dati del bonifico»` (`myposte/index`, ha una `p` con discendente), 876×96 subpixel:
l'inchiostro va dalla riga **20** alla riga **84**, cioè da **5.00px** a **21.25px** dentro un
box di 24 — **16.25px di inchiostro con 5.00 sopra e 2.75 sotto, tutto dentro**.
La riga di testo alta 24 straborda il content-box da 20, ma `align-items: center`
(`core.css:9944`) la centra e i 2px per lato finiscono **dentro il padding**, non sotto la
lama di `overflow: hidden` (`core.css:9945`).

> **Un `overflow: hidden` su una geometria che non torna non vuol dire che qualcosa sia
> tagliato.** Qui non lo è: la differenza fra 24 e 28 è un *box più stretto del suo contenuto*,
> non un contenuto amputato. La conseguenza per Figma è comunque netta — **il box è 24**, e
> chi lo costruisce come `padding 2 + testo 24` (= 28) sbaglia di 4 anche se disegna gli stessi
> pixel di testo.

---

## 3. Le combinazioni che esistono davvero, e quelle che non ho trovato

Censimento sulla resa, non sui nomi: ogni `class` che contiene `btn`, deduplicata e ordinata.

### 3.1 Rese su **pagine di produzione**

| combo | h @375·414 | h @768·900 | h @992·1200 | esemplari @1200 |
|---|---|---|---|---|
| `.btn.btn-xs.btn-primary` | 36 | 36 | 36 | **111** |
| `.btn.btn-xs.btn-default.btn-link` | 24 | 24 | 24 | **58** (+4 con padding da utility) |
| `.btn.btn-xs.btn-default` | 36 (30 se resta la sola icona) | 36 | 36 | **41** + 16 con `pad 2/4` |
| `.btn.btn-responsive.btn-primary` | **36** | **36** | **52** | 40 |
| `.btn.btn-primary.btn-cta` | 52 | 52 | 52 | 11 |
| `.btn.btn-xs.btn-secondary` | 36 | 36 | 36 | 13 |
| `.btn.btn-xs.btn-primary.btn-cta` | 30 | 30 | 30 | 6 |
| `.btn.btn-responsive.btn-default` | **36** (pad 2/8, raggio 10) | **36** | **52** (pad 2/24, raggio 30) | 5 |
| `.btn.btn-primary` / `.btn-secondary` (+`.btn-xs-expand`) | 52 | 52 | 52 | 4+4+2+2+3 |
| `.btn.btn-secondary.btn-ellipsis` | *nascosto* | 52 | 52 | 7 |
| `.btn.btn-responsive.btn-secondary.btn-cta` | 36 (pad 2/5) | 36 | 52 (pad 2/13) | 2 |
| `.btn.btn-md.btn-primary.btn-cta` | 52 | 52 | 52 | 3 |
| `.btn.btn-xs.btn-secondary.btn-filter-search` | 35 | 35 | 35 | 2 |
| `.btn.btn-addon` | 26 | 26 | 26 | 1 |
| `.btn.btn-default.btn-link` | 24 (pad **0**) | 24 | *nascosto* | 1 |
| `.btn.btn-xs.btn-primary.btn-xs-expand` | 36, larghezza 100% | *nascosto* | *nascosto* | 14 @375 |

### 3.2 Rese **solo nelle demo** `ui-elements-*` — marcate come tali

`.btn.btn-default` (52) · `.btn.btn-default.btn-cta` · `.btn.btn-secondary.btn-cta` (52) ·
`.btn.btn-xs.btn-default.btn-cta` · `.btn.btn-xs.btn-secondary.btn-cta` (30) ·
`.btn.btn-xxs.btn-{primary,secondary,default}.btn-cta` (30) ·
`.btn.btn-responsive.btn-{primary,default}.btn-cta`.

Sono **10 combo**, tutte su `ui-elements-form.shtml` (l'include `pills-*-genericform-btn.html`).
Il campionario delle taglie sta lì: **la produzione non usa mai `.btn-xxs`, mai `.btn-cta` a
taglia `xxs`, e non ha nessun `.btn-default` a taglia default fuori da `.btn-xs-expand`.**

### 3.3 **Non trovate** — l'elenco chiesto, con il perché

| chiesta | esiste? | prova |
|---|---|---|
| **`.btn` da solo** (senza modificatore di colore) | **NO, mai** | **0 su 6 288 misure**. Ogni `.btn` del kit porta `btn-primary`, `btn-secondary`, `btn-default`, `btn-addon` o `btn-filter-search`. Il «bottone base» non è un componente: è una classe astratta. |
| **`.btn.btn-primary`** *senza* taglia | sì | 4 esemplari + 4 con `.btn-xs-expand`; e ogni `.btn-responsive` a md/lg **è** questa riga |
| **`.btn.btn-default`** *senza* taglia | **solo demo** | 16 esemplari, tutti su `ui-elements-form` |
| **`.btn.btn-cta`** *senza* colore | **NO** | `btn-cta` compare sempre con `primary`/`secondary`/`default` |
| **`.btn.btn-link`** *senza* colore | **NO** | sempre con `.btn-default`. `btn-link` 1 950 occorrenze, **tutte** accompagnate da `btn-default` |
| **`.btn.btn-xs.btn-primary` / `.btn-xs.btn-default` / `.btn-xs.btn-default.btn-link` / `.btn.btn-default.btn-link`** | **tutte e quattro sì** | v. tabella 3.1 |
| **`.btn-xxs`** con testo | **NO** | 144 occorrenze, **tutte `.btn-cta`**, tutte in demo. La `line-height: 1.25rem` di `.btn-xxs` **non è mai stata renderizzata da nessuno**: non esiste un bottone `xxs` con del testo in tutto il kit |
| **`.btn-md`** | classe **morta** | 18 occorrenze nel markup (`bacheca-messaggio.shtml:78,86,94`), **zero regole CSS**: l'unico selettore che le somiglia è `.btn-md-expand` (`core.css:14238`). Rende identico a `.btn.btn-primary.btn-cta` = 52 |
| **`.btn-responsive`** | **sì, ed è la vera taglia responsive** | 660 misure visibili; **è l'unica cosa in tutta la famiglia che cambia col breakpoint** |
| `.btn-xs-responsive` / `.btn-sm-responsive` | **mai applicate** | esistono in CSS (`core.css:13488`, `13699`) ma nel markup compaiono **una volta sola ciascuna**, e dentro **la prosa descrittiva** di `includes-da/object/pills-dark-genericform-btn.html:7`. Zero nodi |
| `.btn-filter` | **morta** | 0 occorrenze nel markup del kit (le 3 di `grep` sono `btn-filter-search`). Conferma l'atto 24 di `ELIMINAZIONI.md` |
| `.btn-expand`, `.btn-sm-expand`, `.btn-md-expand`, `.btn-block`, `.btn-lg`, `.btn-sm`, `.btn-radio` | **0 nel markup** | solo `.btn-xs-expand` è vivo (94 misure visibili) |
| **con e senza icona** | entrambe, ovunque | 1 080 misure con icona, 590 senza, su 12 combo |
| **dentro `.btn-container`** | sì, 1 370 misure | §6 |

---

## 4. Cosa varia col breakpoint — e cosa no, con la prova

**Una cosa sola varia: `.btn-responsive`.** Prova costruita a due larghezze per breakpoint su
tutte e 12 le combo di produzione: per ogni combo la firma
`h|padding|bordo|raggio|line-height|font-size|font-weight` è **identica** a 375, 414, 768, 900,
992, 1200 — **tranne** le quattro combo con `.btn-responsive`, che cambiano *tutte e sette le
proprietà insieme* fra 900 e 992:

| `.btn.btn-responsive.btn-primary` | 375 | 414 | 768 | 900 | 992 | 1200 |
|---|---|---|---|---|---|---|
| altezza | 36 | 36 | 36 | 36 | **52** | **52** |
| padding | 2/20 | 2/20 | 2/20 | 2/20 | **2/24** | **2/24** |
| line-height | 30 | 30 | 30 | 30 | **46** | **46** |
| font-size | 14 | 14 | 14 | 14 | **16** | **16** |

Le due regole che lo fanno stanno in **due `@media` distinte con lo stesso corpo** —
`@media (max-width: 767px)` (`core.css:13487`) e `@media (min-width: 768px) and (max-width: 991px)`
(`core.css:13698`) — e **non esiste una terza per md/lg**: da 992 in su `.btn-responsive`
semplicemente smette di esistere e il bottone ricade su `.btn`.

> **Il salto è a 992, non a 768.** Il nome `btn-responsive` e la presenza di due media query
> separate suggeriscono tre gradini; il DOM ne mostra **due**, perché i due corpi sono
> identici. Chi modellasse `sm` come gradino intermedio inventerebbe una taglia che il kit
> non ha. Le due larghezze per breakpoint servono esattamente a questo: 768 e 900 danno lo
> stesso numero di 375 e 414, e 992 lo stesso di 1200.

**Non varia col breakpoint** nessun'altra taglia: `.btn` è 52 alle sei larghezze, `.btn-xs`
è 36 alle sei, `link` è 24 alle sei, `.btn-cta` 52/30 alle sei. Le uniche differenze residue
fra 375 e 1200 sono **di composizione, non di componente**:

- `.btn-xs-expand` passa da `display: block; width: 100%` a `display: flex; width: auto` a 768
  (`core.css:13477-13486`, `@media max-width: 767px`) — è una **utility di larghezza**, non una taglia;
- alcune istanze perdono il testo (`.hidden-xs` sulla `<span>` interna) e restano **la sola
  icona**: `.btn-xs.btn-default` passa allora da 36 a **30**, per la regola del §1.2.
  Succede su `bpol/carte`, `bpol/conti`, `myposte/index`. **Non è una regola responsive del
  bottone: è un contenuto che sparisce.**

---

## 5. Le larghezze: la regola del 31/07, confermata e precisata

Verifica su **1 670 bottoni** (54 pagine × 2 larghezze, esclusi i 36 a larghezza imposta):

```
larghezza = padding-left + padding-right + bordo-sx + bordo-dx + [icona + margini icona] + testo
```

**1 563 su 1 670 con Δ esattamente 0.00.** I 107 residui, uno per uno:

| Δ | n | che cos'è |
|---|---|---|
| **−0.02** | 102 | **solo `.btn-cta` a taglia default**: `padding: 0.813rem` = **13.008px**, e 2 × 13.008 = 26.016. È l'errore della mia somma di valori arrotondati a 2 decimali, non del kit |
| **−1.00** | 4 | `.btn-xs.btn-cta` dei caroselli (`hub-scheda`): contengono uno `span.sr-only` largo **1px**, che il `Range` conta come testo |
| **−13.11** | 1 | `«Scopri i dati del bonifico»` su `myposte/index` @375: il testo **è troncato** dal contenitore, quindi il box è più stretto del testo che il `Range` misura |

Esempi di scomposizione, verbatim:

| combo | esempio | scomposizione |
|---|---|---|
| `.btn.btn-primary` | «Richiedi» | **111.55** = 24+24 pad + 1+1 bordo + **61.55** testo |
| `.btn.btn-primary` con icona | «Modale base» | **176.69** = 24+24 + 1+1 + **24 icona + 4 gap** + 98.69 |
| `.btn.btn-xs.btn-primary` | «Prenota» | **94.95** = 20+20 + 1+1 + 52.95 |
| `.btn.btn-xs.btn-default` | «Annulla» | **53.06** = **0+0** + 1+1 + 51.06 |
| `.btn.btn-xs.btn-default.btn-link` con icona | «Chatta ora» | **109.33** = 0+0 + **0+0 bordo** + 24+4 + 81.33 |
| `.btn.btn-responsive.btn-primary` | «Chatta con l'assistente…» | @375 **250.47** = 20+20+1+1+208.47 · @1200 **288.25** = 24+24+1+1+**238.25** (il testo cresce da 14 a 16px) |

**L'icona.** Su 1 670 bottoni, **1 072 con icona e 598 senza**. Delle 1 072, **1 064 hanno
l'icona a 24×24** — mai un altro numero; le altre **8** sono lo `span.icon` largo **30** di
`.btn-addon`, che è la cella di un `.input-group-addon`, non il bottone (l'`svg` dentro è
comunque 24). Il gap è **4** su tutte le 781 non-`cta`
(`.btn .icon { margin-right: 0.25rem }`, `core.css:9998-10002`) e **0** su tutte le 236 `cta`
(`.btn-cta .icon { margin-right: 0 }`, `core.css:10015-10017`). Le 55 con gap **8** hanno una
utility `ms-1`/`me-1` nel markup, non una regola della famiglia.
`svg` e `img` dentro `.icon` sono limitati a `max-height / max-width: 1.5rem` (`core.css:10004-10009`).

---

## 6. `.btn-container`: che cosa aggiunge

`.btn-container` **non tocca la geometria del bottone** — aggiunge margini e float.
1 370 misure di bottoni figli di un `.btn-container`:

| variante | float | margini del figlio |
|---|---|---|
| `.btn-container` nudo | none | 0 (e `margin-top: 8px` sui figli, `core.css:9118-9127`) |
| `.btn-container-left` | **left** | `margin-right: 8` (0 sull'ultimo) — `core.css:9894-9897`, `9912-9915` |
| `.btn-container-right` | **right** | `margin-left: 8` (0 sull'ultimo) — `core.css:9889-9892`, `9908-9910` |
| `.btn-container-center` | none | `margin: 0 4` (0 sul primo e sull'ultimo) — `core.css:9899-9906` |
| `.btn-container-flow` | left, ma **right** per chi non è `default`/`secondary` | `margin-right: 8` — `core.css:9921-9929` |

Il `margin-bottom` proprio del `.btn` è **8** (`core.css:9941`), ma su **890 misure su 1 670**
risulta **0**: 173 per una utility nel markup (`m-0`, `mb-0`), **717 per
`.panel-cards .btn { margin-bottom: 0 }`** (`core.css:9113-9115`), che ha specificità 0,2,0 e
batte `.btn`. Sulla stessa istanza il censimento dal browser restituisce **tre** regole
`margin-bottom` che matchano: `.btn{0}` di Bootstrap, `.panel-cards .btn{0}`, `.btn{8px}` di core.

---

## 7. Gli stati che esistono davvero

Mouse **vero** (`page.hover()` + 350ms) con **autocontrollo nella stessa misura**: ogni
rilievo riporta `el.matches(':hover')`. Un «zero differenze» con `:hover=false` non sarebbe
una misura. Risultato dello strumento: **`:hover=true` su 62 rilievi, `false` su 3, 7 errori**
(elementi coperti da un altro nodo); **`:active=true` su 62** con `mouse.down()` mantenuto.
Il `mouse.up()` è stato reso innocuo con un listener che fa `preventDefault` sul click —
senza, il primo `:active` su un `<a href>` **portava via la pagina** e tutti i bottoni
successivi risultavano «spariti».

### 7.1 La cosa più importante: **nessuno stato cambia la geometria**

**353 misure di stato × 5 proprietà geometriche (h, w, padding, bordo, raggio) → 0 differenze.**
Hover, active, focus, disabled cambiano **solo colori** (e `cursor`, e `outline`).
Il bordo resta 1px in ogni stato: il kit non ingrossa mai il bordo di un bottone.

### 7.2 La matrice, per modificatore

| | `btn-primary` | `btn-secondary` | `btn-default` | `btn-xs.btn-default` | `btn-link` |
|---|---|---|---|---|---|
| **enabled** | fondo `#0047BB`, bordo `#0047BB`, testo `#FFF` | fondo `#FFF`, bordo `#0047BB`, testo `#0047BB` | fondo e bordo **trasparenti**, testo `#0047BB` | idem `default` | idem, bordo **0** |
| **hover** | fondo+bordo → **`#4270E4`** | fondo+bordo → `#4270E4`, **testo → `#FFF`**, `svg fill → #FFF` | **solo il bordo** → `#0047BB` | **solo `text-decoration: underline`** | `underline` (+ `color: #4270E4` da `core.css:10332`) |
| **active** (mouse premuto) | fondo+bordo → **`#00297A`** | fondo+bordo → `#00297A`, testo `#FFF` | bordo **e testo** → `#00297A` | testo → `#00297A` + `underline` | `underline` |
| **focus** (classe `.focus` / `:focus`) | come hover (`#4270E4`) | come hover | bordo → `#0047BB` | nessun cambio di colore | nessun cambio di colore |
| **focus-visible** (tastiera) | **`outline: 3px solid #E47701`**, `outline-offset: 0` — uguale per tutti | idem | idem | idem | idem |
| **focus non-visible** (mouse, o la sola classe `.focus`) | `outline: 3px solid` ma **`outline-color: transparent`** — l'anello c'è e non si vede | idem | idem | idem | idem |
| **disabled** (`[disabled]` *e* `.disabled`, resa **identica**) | fondo+bordo → **`#E2E2E6`**, testo → **`#909194`**, `svg fill → #909194`, `cursor: not-allowed`, **`opacity: 1`** | fondo `#FFF`, bordo `#E2E2E6`, testo `#909194` | fondo e bordo trasparenti, testo `#909194` | idem | idem |

Ancore: hover/focus/active `core.css:10126-10275`; `.btn-xs.btn-default` hover
`core.css:10277-10290` (che **azzera** fondo e bordo e mette solo `text-decoration: underline !important`);
disabled `core.css:10341-10392`; `opacity: 1` esplicito su `.btn.disabled, .btn[disabled]`
`core.css:10394-10398`; anello di focus `core.css:1374-1392` (`:focus` → `#E47701` 3px),
`1394-1418` (`:focus:not(:focus-visible)` → `transparent !important`), `1420-1444`
(`:focus-visible` → `#E47701` 3px, `outline-offset: 0`).

> **La classe `.focus` da sola non accende l'anello, e il kit lo dichiara due volte.**
> `.btn.focus { outline-color: #E47701 !important }` sta a `core.css:10400-10404` — ma misurata
> su tre bottoni la classe dà `outline: 3px solid` con colore **`rgba(0,0,0,0)`** e
> `outline-offset: -2px`: vince `.btn.focus:not(:focus-visible) { outline-color: transparent !important }`
> (`core.css:1402`), che ha lo stesso `!important` e **un pseudo-selettore in più** di specificità.
> Due `!important` in conflitto, e la lettura del CSS ne indica il vincitore sbagliato. L'anello
> arancione esiste **solo** con un focus da tastiera vero.

> **`readonly` è un quinto stato, mai reso.** Le regole `disabled` del kit elencano
> `[disabled], [readonly], .disabled, .readonly` insieme (`core.css:10345`): quattro
> selettori per una resa sola. Nel markup del kit non esiste **nessun** `.btn[readonly]`.
> In Figma è **uno** stato, non due.

### 7.3 Controllo positivo, e i tre `:hover=false`

I 3 rilievi con `:hover=false` sono tutti bottoni coperti da un fratello assoluto
(`stretched-link::after`); nella **stessa passata** il `.btn-primary` accanto è passato da
`#0047BB` a `#4270E4`, quindi lo strumento attivava davvero gli `:hover` e quei tre sono
**misure di una copertura**, non silenzi dello strumento.

---

## 8. Trappole trovate

**`.btn` è `inline-flex`, quindi `line-height` è solo *uno* dei candidati all'altezza.**
`display: inline-flex; align-items: center` (`core.css:9943-9944`) fa sì che l'altezza del
contenuto sia il **massimo** fra la riga di testo anonima (= `line-height`) e l'icona (24).
Con `height: auto` un bottone icona-sola è alto **30**, non 36 né 26. La formula
`lh + pad + bordo` è valida **solo dove c'è del testo** — e le tre righe in cui non torna
(§1) sono tutte e tre bottoni senza testo, o `link`.

**Con `height: auto` un bottone può essere alto quanto vuole il genitore.** Su
`ui-elements-form` lo stesso `.btn.btn-xs.btn-default` misura **68** a 768/900 e **48** a
992/1200: è figlio di un `div.box-wrap.flex` con `align-items: stretch`, e `height: auto` lo
lascia allungare. `.btn` a taglia default, con la sua `height` esplicita, **è immune**.
È la stessa famiglia che risponde a due leggi diverse a seconda della taglia.

**La specificità del `:not()` decide il padding di `link`.** `.btn-xs.btn-default:not(.btn-cta)`
= 0,3,0 batte `.btn.btn-link` = 0,2,0: il `padding: 0` di `btn-link` **perde**, il suo
`height: 1.5rem` **vince** (nessuno lo contende). Da qui i 28 naturali contro i 24 imposti.
Letto dal CSS, `.btn.btn-link { padding: 0 }` sembra vincere perché viene dopo; misurato, no.

**Un `overflow:hidden` su un box più corto del contenuto non taglia niente, se c'è
`align-items: center`.** Scansione pixel a 4x: 16.25px di inchiostro fra 5.00 e 21.25 in un
box da 24. Il difetto è **di geometria dichiarata**, non di resa — e va corretto lo stesso,
perché in Figma la geometria *è* il componente.

**Il `mouse.up()` su un `<a class="btn">` naviga.** Il primo rilievo di `:active` ha portato
via la pagina e i 21 bottoni successivi sono risultati «spariti». Un listener in cattura con
`preventDefault` risolve — ma il punto è che **una passata di stati su un kit fatto di
`<a href>` va disarmata prima di cominciare**, altrimenti si legge una lista di assenze e si
conclude che le combo non esistono.

**Il server del kit può morire in mezzo a una campagna, e i dati restano plausibili.**
A metà lavoro `http.server` è caduto: quattro pagine hanno risposto `ERR_CONNECTION_REFUSED`
e la sonda ha restituito **liste vuote**, non un errore. Le liste vuote sommate danno «zero
bottoni con quella combo», che è indistinguibile da un risultato. Controllo aggiunto e
passato su tutte le raccolte: **zero pagine vuote su 54 × 6**.

**Il `grep` sulle `@media` non basta, e qui avrebbe mentito in entrambe le direzioni.** Un
`awk` ingenuo su `@media … .btn` mi ha dato **470 KB** di falsi positivi (regole
top-level attribuite alla `@media` precedente, mai chiusa). Il censimento vero — camminare
`document.styleSheets`, ricorrere nelle `CSSMediaRule` e chiedere `el.matches(selectorText)` —
dà **cinque** regole `height` di core + una di `cerca.css`, e sono tutte quelle che esistono.

**Le due larghezze per breakpoint hanno pagato di nuovo, e stavolta hanno *tolto* un gradino.**
768 e 900 danno lo stesso identico numero di 375 e 414: le due `@media` di `.btn-responsive`
hanno **corpi identici**, quindi la taglia responsive ha **due** valori, non tre.

**Un numero uguale non è la stessa taglia.** `.btn-xs` e `.btn-responsive`@xs·sm danno
entrambe 36, stesso padding, stessa `line-height`, stesso font. Sull'icona sola divergono
(30 contro 36) perché una lascia `height: auto` e l'altra impone `2.25rem`. Se in Figma sono
la stessa variante, la differenza riappare esattamente sui bottoni icona.

**`btn-md` è nel markup di produzione e non esiste nel CSS.** Tre bottoni su
`bacheca-messaggio.shtml` la portano; l'unica regola che le somiglia è `.btn-md-expand`.
Prima di modellare una taglia `md` in Figma: nel kit **non c'è**.

---

## 9. Divergenze che mi aspetto sul lato Figma

Non ho aperto Figma. Per ciascuna taglia, **il numero che il componente deve avere**.

| taglia Figma (nome presunto) | classe kit | **altezza corretta** | padding o/v | bordo | raggio | tipografia |
|---|---|---|---|---|---|---|
| **default / `Size=default`** | `.btn.btn-{primary,secondary,default}` | **52** | 24 / 2 | 1 | **30** | 16 / 46 / 600 |
| **small / `xs`** | `.btn.btn-xs.btn-{primary,secondary}` | **36** | 20 / 2 | 1 | **30** | 14 / 30 / 600 |
| **small ghost** | `.btn.btn-xs.btn-default` | **36** | **0** / 2 | 1 (trasparente) | **10** | 14 / 30 / 600 |
| **small ghost dopo un altro bottone** | `.btn + .btn-xs.btn-default` | 36 | **4** / 2 | 1 | 10 | 14 / 30 / 600 |
| **link / `link/default`** | `.btn.btn-xs.btn-default.btn-link` | **24** | 0 / **2** | **0** | **0** | 16 / **24** / 600 |
| **link senza `xs`** | `.btn.btn-default.btn-link` | **24** | **0 / 0** | 0 | 0 | 16 / 24 / 600 |
| **icon button default** | `.btn.btn-cta` | **52 × 52** | 13.008 / 2 | 1 | 30 | icona 24, **gap 0** |
| **icon button small** | `.btn.btn-xs.btn-cta` | **30 × 30** | 2 / 2 | 1 | 30 | icona 24, gap 0 |
| **icon button xxs** | `.btn.btn-xxs.btn-cta` | **30 × 30** | 2 / 2 | 1 | 30 | icona 24, gap 0 |
| **responsive** | `.btn.btn-responsive` | **36 a xs·sm, 52 a md·lg** | 20/2 → 24/2 | 1 | 30 | 14/30 → 16/46 |
| **responsive ghost** | `.btn.btn-responsive.btn-default` | 36 → 52 | **8**/2 → **24**/2 | 1 | **10 → 30** | 14/30 → 16/46 |
| **addon** | `.btn.btn-addon` | **26** | 0 | 1 | **4** | icona 24, gap 0 |

Ipotesi ordinate per costo:

1. **Il `Size=default` di `single-button/on-light` è 50 e deve essere 52.** Confermato: il
   footer della modale usa `.btn.btn-default` e `.btn.btn-primary`, **52** a tutte e sei le
   larghezze, su 84 esemplari @1200. I **50** di Figma sono `46 + 2 + 2` — cioè
   `line-height + padding` **senza i due bordi**. Il difetto ha una firma: **manca il bordo**.
   E siccome `.btn-default` ha il bordo **trasparente**, chi ha costruito il componente non lo
   ha visto — ma `.btn-primary` ha lo stesso bordo, dello stesso colore del fondo. In Figma
   va messo `strokeAlign: INSIDE` da 1px su **tutte e tre** le varianti di colore, altrimenti
   i 52 tornano su `primary` e non su `default`.
2. **`button/text/on-light` con `Margin=none` è 87 × 28 e deve essere 36 di altezza.**
   Il bottone «Annulla» dell'upload è `.btn.btn-xs.btn-default`: **53.06 × 36**.
   I **28** non sono un arrotondamento di 36: sono **l'altezza naturale di `link`**
   (`24 + 2 + 2`, §2). È il segno che `button/text/*` sta modellando **due classi diverse**
   sotto un nome solo — `.btn-xs.btn-default` (36, raggio 10, padding 2/0) e
   `.btn.btn-link` (24, raggio 0, padding 2/0). Sono esattamente la coppia che
   `ELIMINAZIONI.md` (atto 16) ha già usato per separare `button/text/*` da `link/default`:
   **il difetto è lo stesso, e questa volta si vede sull'altezza invece che sul raggio.**
   La larghezza 87 contro 53.06 è un secondo indizio della stessa fusione: 87 ≈ 53 + 34, cioè
   il padding **20+20** di `.btn-xs` messo su un bottone che nel kit ha padding **0**.
3. **Se esiste una taglia `md` in Figma, va tolta.** `btn-md` è nel markup e **non ha CSS**.
4. **Se esiste una taglia `xxs` con del testo, va tolta.** Nel kit `.btn-xxs` esiste solo come
   `.btn-cta` icona-sola, e la sua `line-height: 1.25rem` **non è mai stata renderizzata**.
5. **La taglia responsive va modellata con due valori, non tre.** 36 fino a 991, 52 da 992.
   E se `.btn-responsive` e `.btn-xs` in Figma sono la stessa variante, la differenza
   riappare sui bottoni icona: **30 contro 36**.
6. **I bottoni icona non sono «un bottone quadrato»: sono due meccanismi.** 52×52 è
   un'altezza *imposta* (il contenuto ne chiederebbe 30); 30×30 è un'altezza *risultante*.
   In Figma il primo va a `FIXED 52`, il secondo può stare a `HUG` — e se si mettono
   entrambi a `FIXED` si perde la ragione per cui la taglia `xs` di un bottone icona è
   più corta di quella di un bottone con testo.
7. **Il raggio non è uno solo.** 30 (1.875rem) è il default; **10** (0.625rem) su
   `.btn-xs.btn-default` **e** su `.btn-responsive.btn-default` a xs·sm; **0** su `link`;
   **4** su `.btn-addon`. Il raggio segue `default + non-cta`, non la taglia.
8. **Il padding orizzontale di `.btn-cta` è 13.008, non 13.** `0.813rem`. Su un componente
   `HUG` con icona 24 dà **52.016** che Figma arrotonda a 52; su un componente `FIXED` non
   fa differenza. Va dichiarato, perché è il numero che spiega perché il quadrato non è
   `24 + 2×14`.
9. **Se gli stati in Figma cambiano una geometria, sbagliano.** 353 misure, **zero** cambi di
   altezza, larghezza, padding, bordo e raggio. Cambiano solo fondo, bordo-**colore**, testo,
   `fill` dell'svg, `text-decoration` e `cursor`.
10. **`disabled` e `readonly` sono uno stato solo**, e **`opacity` resta 1**: il grigio è
    dichiarato (`#E2E2E6` / `#909194`), non ottenuto abbassando l'opacità.
11. **`focus` in Figma va sdoppiato o omesso.** Il kit ha **due** rese di focus:
    `#4270E4` sul fondo (come hover) *sempre*, e l'anello `3px #E47701` **solo da tastiera**
    (`:focus-visible`); da mouse — e con la sola classe `.focus` — l'anello è largo 3px ma
    **trasparente**. Un unico stato `focus` con l'anello è sbagliato per metà dei casi.
12. **L'hover di `.btn-xs.btn-default` non è un cambio di colore: è una sottolineatura.**
    `core.css:10277-10290` azzera fondo e bordo e mette `text-decoration: underline !important`.
    Se in Figma quella variante all'hover cambia fondo, è inventato.
13. **`.btn` da solo non è un componente.** Zero occorrenze su 6 288 misure. Se in Figma
    esiste una variante «base» senza colore, non ha ancora nel kit.
14. **`.btn-filter` (atto 24) e `.btn-xs-responsive` / `.btn-sm-responsive` non esistono nel
    markup**: le seconde compaiono solo dentro la **prosa** di un include di demo.

---

### File di lavoro (fuori dal repo)

`/tmp/claude-0/-home-user-posteit-code-connect/470f47d8-ec71-52dd-a80e-a9735448bedd/scratchpad/lotto6/`
— `probe1.js` (7 pagine × 6 larghezze, catena completa), `probe2.js` (censimento su tutte le 54
pagine × 6 larghezze), `probe3.js` (**esperimento `height:auto`** + regole `height` che matchano
davvero, dal browser), `probe4.js` (stati, prima versione), `probe5.js` (stati con autocontrollo
`:hover`/`:active` e navigazione disarmata), `probe6.js`/`probe7.js` (screenshot d'elemento a 4x),
`probe8.js` (cascata del `margin-bottom`), `an1..an7.js` (analisi), `pix.py` (decoder PNG e
scansione dell'inchiostro), `shots/` (8 ritagli a 4x), `out/{buttons,all,height,states,states2,widths,fonts,shots}.json`.
