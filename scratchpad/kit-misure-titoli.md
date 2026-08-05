# La scala dei titoli del kit Poste.it, misurata dal DOM

> Misura del **5 agosto 2026**. Ogni numero qui dentro è stato letto da
> `getComputedStyle` su una pagina renderizzata, non dedotto dal CSS. Le regole CSS
> citate con `file:riga` servono a spiegare i numeri, non a produrli: dove le due cose
> divergessero, vince il DOM.

---

## 1. Metodo

| voce | valore |
|---|---|
| **Pagine** | **50**, tutte le `.shtml` sotto `kit_posteit_current/pages/` **tranne** le 4 `ui-elements-*` (vetrina). Include SSI risolti con `tools/ssi_inline.py` (prefisso `__k2_`), serviti da `python3 -m http.server 8078` dentro `kit_posteit_current/` |
| **Larghezze** | **375 · 414 · 768 · 992 · 1200 · 1334** — due larghezze dentro `xs` (375/414), così una regola di modo non si confonde con un riflusso di contenuto |
| **Strumento** | Playwright (`playwright-core` in `node_modules`) + Chromium `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`, headless, `deviceScaleFactor: 1` |
| **Cascata** | CDP `CSS.getMatchedStylesForNode` via `context.newCDPSession(page)` + `DOM.querySelector` — è il motore a dire quali regole matchano, non io a dedurle |
| **Criterio di raccolta** | ogni elemento che è un tag `h1`–`h6`, **oppure** porta una classe tipografica (`.h1`–`.h6`, `.title-*`, `.fs-*`, `.content-heading`, `.display-pop`, `.abstract-*`, `.panel-title`, `.card-title`, …), **oppure** ha testo proprio e `font-size ≥ 20px` |
| **Volume** | **14 604** misure = 50 pagine × 6 larghezze × (2 426 elementi a 375, ecc.); **139 selettori effettivi distinti** |
| **Stati nascosti** | i pannelli `.side-offcanvas` sono nel markup ma chiusi (`.side-offcanvas-close` → `visibility:hidden` + `translate(548px,0)`, `core.css:12026-12034`). Prima di misurare la classe è stata rimossa nel browser: è lo stato che il kit rende quando l'utente apre la barra laterale. **Senza questo passo `.title-large` non si misura affatto** |
| **Guardie** | nessun `catch` silenzioso: una sonda che non trova il selettore fa terminare lo script con errore (è successo davvero, su `#content-main h1` di `login.shtml`) |
| **Controlli d'ambiente** | `font-size` della root = **16px** su tutte e 50 le pagine (quindi `1rem = 16px`, `1.75rem = 28px`, `2.25rem = 36px`, `3rem = 48px`); `font-family` risolto = **`Inter, sans-serif`** su 14 484 misure su 14 604 — le 120 restanti sono `tspan` dentro un grafico SVG di `bpol/conti`. Inter è servito davvero: se non lo fosse, ogni larghezza di testo sarebbe sbagliata |

Script e dati grezzi (scratchpad di sessione, non committati):
`titoli_census.js` → `titoli_raw.json`; `cdp_probe.js` → `cdp_out.txt`; `valore_probe.js` → `valore_out.txt`.

---

## 2. Le cinque risposte secche

### 2.1 Esiste nel kit un titolo che rende 36px?

**Sì.** `36px / line-height 44px / weight 600 / letter-spacing 0.24px`, colore `#1A1C1E`
(o `#FFFFFF` su fondo scuro).

Lo portano **`h1`, `.h1` e `.title-extralarge`** — un unico selettore — e scatta a
**`min-width: 992px`**:

- `core.css:552-558` dentro `@media (min-width: 992px) and (max-width: 1199px)` (`:536`);
- `core.css:576-582` dentro `@media (min-width: 1200px)` (`:560`) — **con gli stessi identici valori**.

Dove si vede, misurato:

| larghezza | quanti elementi rendono 36px | quali |
|---|---|---|
| 375 · 414 · 768 | **0** | — |
| **992** | **88** su 49 pagine | ogni `h1`/`.h1` del kit |
| **1200 · 1334** | **17** su 17 pagine | solo gli `h1` **fuori** da `.display-pop` |

Attenzione a un dettaglio che cambia la lettura: dei 17 elementi che rendono 36px a
1200, **16 sono `h1.sr-only`** (titoli per screen reader, clip 1×1). L'**unico titolo
visibile che rende 36px a `lg`** in tutto il kit è l'`h1` «Accedi» di
`pages/posteit-area/login/login.shtml`. A `md` (992) invece 36px è la resa **normale**
di tutti gli h1, visibili compresi.

Indice per valore (sonda su **ogni** elemento del DOM, 50 pagine × 6 larghezze). Le
firme che rendono 36px sono **11**, e sono tutte e sole la famiglia `h1` più un prezzo:

```
<h1>.sr-only [44/600]  larghezze 992,1200,1334   17 pagine
<h1>          [44/600]  larghezze 992,1200,1334   31 pagine   (a 1200/1334: solo login.shtml)
<span>.price-value [34/700]  larghezze 375,414     9 pagine   ← un prezzo, non un titolo
<h2>.h1.content-heading.text-center.mb-lg-3 [44/600]  992      6 pagine
<h1>.clearfix / <h2>.h1 / <h1>.mt-0 / <span>.h1.block… [44/600]  992
<img>… / <span>.visible-xs-inline… / <span>.sr-only [44/600]  992
```

Le ultime tre firme sono **elementi che ereditano** il corpo stando dentro un `h1`
(un `<img>` del logo, uno `<span>` di scomposizione, una `<br>`): non portano testo
proprio e non sono titoli. `.price-value` passa a 40px da 768 e a 32px nella variante
`.price-value-text`.

### 2.2 Esiste un titolo 28/42 Regular (peso 400)?

**No. Zero occorrenze.** Su 14 604 misure — 50 pagine × 6 larghezze — **nessun elemento**
rende `font-size: 28px` con `font-weight: 400`, con nessuna interlinea. La verifica è
stata rifatta con una sonda separata che scandisce **ogni** elemento del DOM
(`document.querySelectorAll('*')`, nessun filtro di testo, nessun filtro di classe) su
tutte e 50 le pagine a tutte e 6 le larghezze — 300 scansioni complete. Esito:

```
===== 28/400 : 0 firme distinte =====
===== 28/700 : 11 firme distinte =====
===== 28/600 : 12 firme distinte =====
```

I soli pesi che il kit usa a 28px sono **600** e **700**. La stessa sonda dà, per il
28/700 e il 28/600, esattamente i portatori elencati sotto — nessuna sorpresa fuori
dal censimento.

### 2.3 Esiste un titolo 28/42 Bold (700)?

**Sì, ed è il più diffuso della fascia.** `28px / 42px / 700 / ls 0.19px / #1A1C1E`.
**Tre** portatori, con storie opposte — uno costante, due che ci arrivano solo a `lg`:

| portatore | dove | comportamento sul breakpoint |
|---|---|---|
| **`h2.title-large`** | titolo di pannello dentro `.side-offcanvas` — **134 elementi su tutte e 50 le pagine** | **costante**: 28/42/700 a tutte e sei le larghezze |
| **`.content-heading`** (su `h2`) | titolo di sezione di contenuto — 65 elementi su 35 pagine | **responsive**: 24/36/700/0.16 fino a 991, **28/42/700/0.19 da 1200** (`core.css:14377-14381`) |
| **`h2`/`h3.h2` dentro `.display-pop .panel-cards-*`/`.main-pills`** | titolo di card in sezione pop — 11 + 5 pagine | **responsive**: 24/36/700 fino a 1199, **28/42/700 da 1200** (`core.css:14394-14402`) |

`.title-large` prende il corpo da `h1,.h1,.title-extralarge,.title-large`
(`core.css:292-299`) e il peso da `h2,.h2,.title-large,.title-medium`
(`core.css:265-270`). Le sue cinque istanze nel markup:

| file:riga | elemento | testo |
|---|---|---|
| `includes-da/navigation/right-side-offcanvas.html:19` | `h2.title-large#side-help-title` | «Assistenza» |
| `includes-da/navigation/left-side-offcanvas-sites.html:28` | `h2.title-large` | «I nostri siti» |
| `includes-da/navigation/left-side-offcanvas-sites.html:55` | `h2.title-large` | «Business» |
| `includes-da/navigation/right-side-offcanvas-profilo.html:17` | `h2.title-large.mb-2.mb-sm-3#side-profile-title` | «Pierferdinando» |
| `includes-da/navigation/right-side-offcanvas-bacheca.html:22` | `h2.title-large.mb-2.mb-sm-4` | «Bacheca» |

E il fatto che decide tutto il resto: **`.title-extralarge` non compare nel markup del
kit. Mai.** Zero occorrenze in `pages/` e in `includes-da/`, zero elementi censiti.
Esiste solo come *alias di selettore* dell'`h1` dentro `core.css`.

### 2.4 Chi sono «due gradini della stessa rampa» e chi «due elementi diversi»

**`.title-large` e `.title-extralarge` sono due elementi diversi**, e il kit lo dice in
cinque modi indipendenti:

| criterio | `.title-large` | `.title-extralarge` (= `h1`, `.h1`) |
|---|---|---|
| **peso** | **700** (`core.css:265-270`, insieme a `h2` e `.title-medium`) | **600** (`core.css:259-263`, insieme a `h1` e `.h1`) |
| **passo sul breakpoint** | **nessuno**: 28/42 a 375, 414, 768, 992, 1200, 1334 | **tre gradini**: 28/42 → 36/44 (≥992) → 48/56 (≥1200 in `.display-pop`) |
| **contesto d'uso** | titolo di **pannello off-canvas** | titolo di **pagina** |
| **antenato** | `.side-offcanvas-content` — che gli riscrive anche i margini (`core.css:12091-12094`, `mt 0 / mb 2rem`; `:12865-12867` `mb 1.5rem` sotto 768) | `#content-abstract`, `#content-abstract-hero`, `.content-wrap` |
| **markup** | 134 elementi, 50 pagine | **0 elementi** come classe; l'`h1` che ne condivide il selettore vale 87 elementi su 49 pagine |

Il motore lo conferma senza ambiguità: interrogando
`CSS.getMatchedStylesForNode` su `h2.title-large#side-help-title` a **992** e a **1200**,
la lista delle regole che matchano **non contiene nessuna regola `@media` che tocchi
`font-size`**. L'unica dichiarazione di corpo che gli arriva è quella top-level di
`core.css:292-299`. Sullo stesso `h1` di `login.shtml`, alle stesse larghezze, la lista
contiene invece `h1, .h1, .title-extralarge @media (min-width: 992px) and (max-width:
1199px)` e poi `@media (min-width: 1200px)`. **`.title-large` è escluso dai selettori
dei due media, e la sua costanza è quindi voluta, non un caso.**

La coppia che invece si comporta davvero come **due gradini della stessa rampa** è
interna a un solo elemento: **l'`h1`, a 28 (xs·sm) → 36 (md·lg) → 48 (lg in `pop`)**,
stesso peso 600, stessa famiglia di tracking crescente 0.19 → 0.24 → 0.32.

**Conseguenza diretta sulla domanda che ha generato questa misura.** Nel *kit*, dove i
due nomi esistono entrambi, il rapporto è: **uguali a xs e sm (28/42 tutti e due), e da
992 in su `extralarge` è più grande di `large`** (36 contro 28; 48 contro 28 a `lg` in
`display-pop`). Non esiste **nessuna** larghezza in cui il kit renda `.title-extralarge`
più piccolo di `.title-large`. E non esiste **nessun** elemento del kit con corpo 28 e
peso 400.

Detto in positivo, i due stili Figma sembrano portare **i due elementi giusti con i nomi
scambiati**: la scala 28→36→48 è quella di `.title-extralarge`/`h1` (ma con peso 600, non
700), e il corpo fisso a 28/42 è quello di `.title-large` (ma con peso 700, non 400).
La misura non decide che cosa farne — decide solo che **l'inversione non è una verità del
kit**.

### 2.5 La tipografia dei titoli varia col breakpoint?

**Sì, ma su pochissimi elementi, e con una regola `@media` che è solo apparente.**

Elementi la cui **tipografia** (corpo/interlinea/tracking/peso) cambia con la larghezza —
misurati, non dedotti:

| elemento | xs (375·414) | sm (768) | md (992) | lg (1200·1334) | regole |
|---|---|---|---|---|---|
| `h1`, `.h1`, `.title-extralarge` | 28/42/600/0.19 | 28/42/600/0.19 | **36/44/600/0.24** | **36/44/600/0.24** | `core.css:552-558` in `@media (min-width:992px) and (max-width:1199px)` (`:536`); `core.css:576-582` in `@media (min-width:1200px)` (`:560`) |
| … gli stessi, dentro `.display-pop` | 28/42 | 28/42 | 36/44 | **48/56/600/0.32** | `core.css:14383-14392` in `@media (min-width:1200px)` (`:14375`) |
| `.content-heading` | 24/36/700/0.16 | 24/36/700/0.16 | 24/36/700/0.16 | **28/42/700/0.19** | `core.css:14377-14381`, dentro lo stesso `@media (min-width:1200px)` — **senza** prefisso `.display-pop` (è la sezione «Pop - cross») |
| `h2` / `h3.h2` dentro `.display-pop .panel-cards-*`, `.main-pills`, `.title-medium` | 24/36/700/0.16 | 24/36 | 24/36 | **28/42/700/0.19** | `core.css:14394-14402`, in `@media (min-width:1200px)` |
| `#content-abstract-hero h2` (e `h2.h1` dell'hero) | 28/**36**/600/0.24 | 28/36/600/0.24 | **36/44**/600/0.24 | **48/56/600/0.32** | base `core.css:6965-6971`; `core.css:7247-7250` in `@media (max-width:767px)` (`:7182`); `core.css:7315-7318` in `@media (min-width:768px) and (max-width:991px)` (`:7314`); `core.css:14455-14459` in `@media (min-width:1200px)` |
| `.content-cart h1` | **20/28** | 28/42 | 36/44 | 48/56 o 36/44 | `core.css:6726-6730` in `@media (max-width:767px)` (`:6677`) |
| `.display-pop .fs-large` | 20/28/400 | 20/28 | 20/28 | **24/36/400** | `core.css:14403-14408` |

**Tutto il resto è costante**: `h2` (24/36/700/0.16), `h3` (20/30/600), `h4` (20/28/600),
`h5`/`.title-extrasmall` (16/20/600/0.17), `h6` (14/20/600/0.17),
`.title-small` (20/30/600), `.title-medium` (24/36/700/0.16), `.title-large` (28/42/700/0.19),
`.fs-extrasmall|small|medium|large` fuori da `pop`. Verificato su tutte e sei le larghezze.

**La trappola della forma della regola, e come si scioglie qui.** Il kit ha **due**
blocchi `@media` che dichiarano il corpo dell'`h1` — uno per `992–1199`, uno per `≥1200` —
e i due blocchi portano **valori identici** (`2.25rem / 2.75rem / 0.24px`). Misurato: a
992, 1200 e 1334 la resa è la stessa, **36/44/0.24**. Quindi **il kit ha un solo gradino
responsive sull'`h1`, a 992**, non due: il blocco a 1200 è una ripetizione, non un passo.
L'unico gradino vero a 1200 è quello del registro `pop` (48/56/0.32) e quello di
`.content-heading` (28/42).

Simmetricamente: **`xs` e `sm` non si distinguono mai** sulla tipografia dei titoli.
375, 414 e 768 danno gli stessi valori su tutti i selettori misurati, eccetto
`.content-cart h1` e `#content-abstract-hero h2`, che hanno regole `max-width:767px`
proprie e quindi separano davvero `xs` da `sm`. E poiché 375 e 414 coincidono ovunque,
nessuna delle differenze osservate a `xs` è riflusso di contenuto.

---

## 3. Censimento: quali intestazioni il kit rende, e dove

Conteggi a 375px (il numero di elementi non cambia con la larghezza; cambia la resa).
`sr-only` = presente nel DOM ma ritagliato a 1×1 per i soli screen reader.

### 3.1 Tag e classi tipografiche

| portatore | elementi | pagine | note |
|---|---|---|---|
| `h1` / `.h1` (tutte le forme) | **87** | 49 | 38 elementi su 17 pagine stanno **fuori** da `.display-pop` |
| `h2.title-large` | **134** | **50** | tutti dentro `.side-offcanvas`; 37 pagine ne hanno 3, 6 ne hanno 2, 6 ne hanno 1, 1 ne ha 5 |
| `.content-heading` (su `h2`) | **65** | 35 | di cui 6 anche `.h1` (le pagine `cerca`) |
| `h2` / `.h2` (tutte le forme) | **402** | 50 | 24/36/700/0.16 costante, salvo i due passi `pop` |
| `h3` / `.h3` | **944** | 50 | 20/30/600 costante (la maggioranza sono `h3.panel-title` degli accordion) |
| `h4` / `.h4` | **15** | 6 | 20/28/600 |
| `h5` / `.h5` | **1** | 1 | 16/20/600/0.17 |
| `h6` / `.h6` | **202** | 33 | 14/20/600/0.17 |
| `.title-small` | **1** | 1 | `span.title-small.hidden-xs.hidden-sm` — 20/30/600 |
| `.title-extrasmall` | **5** | 1 | 16/20/600/0.17 |
| `.title-medium` | **0** | 0 | classe dichiarata in `core.css`, mai usata nel markup |
| **`.title-extralarge`** | **0** | **0** | **classe dichiarata in `core.css` (`:252`, `:261`, `:294`, `:554`, `:578`, `:14385-14392`), mai usata nel markup** |
| `.fs-small` | — | 50 | 14/20/400 |
| `.fs-medium` / `.fs-large` / `.fs-extrasmall` | — | 17 / 9 / 26 | utility di corpo testo |
| `.fs-extralarge` | **0** | 0 | dichiarata `core.css:423-426` (2rem/2.5rem), mai usata |

### 3.2 Le famiglie chiave, per selettore effettivo

Formato: `font-size / line-height / weight / letter-spacing`. Colore `#1A1C1E`
(`rgb(26,28,30)`) salvo dove indicato; il bianco compare quando l'antenato è `.mode-dark`.

**`h2.title-large`** — 112 elementi «nudi» + 14 `.mb-2.mb-sm-3` + 8 `.mb-2.mb-sm-4`
(pagina campione: `pages/posteit-area/assistenza/assistenza-home.shtml`, elemento
`#side-help-title`, testo «Assistenza»)

| larghezza | tipografia | margin-top | margin-bottom |
|---|---|---|---|
| 375 | 28px/42px/700/0.19px | 0 | 24 |
| 414 | 28px/42px/700/0.19px | 0 | 24 |
| 768 | 28px/42px/700/0.19px | 0 | 32 |
| 992 | 28px/42px/700/0.19px | 0 | 32 |
| 1200 | 28px/42px/700/0.19px | 0 | 32 |
| 1334 | 28px/42px/700/0.19px | 0 | 32 |

I margini **non** sono tipografia: vengono da `.side-offcanvas-content h2`
(`core.css:12091-12094` → `margin-top:0; margin-bottom:2rem`) e dalla sua variante
`@media (max-width:767px)` (`core.css:12865-12867` → `margin-bottom:1.5rem`). Le due
varianti col `.mb-*` di Bootstrap danno 8/16 e 8/24 al posto di 24/32. **La tipografia
resta identica in tutti e tre i casi e a tutte e sei le larghezze.**

**`h1` fuori da `.display-pop`** (pagina campione: `pages/posteit-area/login/login.shtml`,
testo «Accedi»)

| larghezza | tipografia | margin-top | margin-bottom |
|---|---|---|---|
| 375 | 28px/42px/600/0.19px | 0 | 8 |
| 414 | 28px/42px/600/0.19px | 0 | 8 |
| 768 | 28px/42px/600/0.19px | 0 | 8 |
| 992 | **36px/44px/600/0.24px** | 24 | 8 |
| 1200 | **36px/44px/600/0.24px** | 24 | 8 |
| 1334 | **36px/44px/600/0.24px** | 24 | 8 |

Il `margin-top: 0` a xs·sm è di `#content-abstract h1` (`core.css:12930-12932` in
`@media (max-width:767px)` a `:12703`; `core.css:13749-13751` in
`@media (min-width:768px) and (max-width:991px)` a `:13596`), non della famiglia titoli.

**`h1` dentro `.display-pop`** (30 elementi su 30 pagine; campione:
`pages/posteit-area/assistenza/assistenza-home.shtml`)

| larghezza | tipografia |
|---|---|
| 375 · 414 · 768 | 28px/42px/600/0.19px |
| 992 | 36px/44px/600/0.24px |
| **1200 · 1334** | **48px/56px/600/0.32px** |

**`h2.h1` dell'hero** (`includes-da/object/content-hero-00.html`, dentro
`#content-abstract-hero`; 25 elementi su 5 pagine)

| larghezza | tipografia |
|---|---|
| 375 · 414 · 768 | **28px/36px**/600/0.24px |
| 992 | 36px/44px/600/0.24px |
| 1200 · 1334 | 48px/56px/600/0.32px |

L'interlinea 36 a xs·sm (invece di 42) e il tracking 0.24 già da xs sono di
`#content-abstract-hero h2` (`core.css:6965-6971` + `:7247-7250` + `:7315-7318`): l'hero
non usa la scala generica dell'`h1`, ne usa una propria che coincide con quella generica
solo da 992 in su.

**`h2.content-heading`** (65 elementi su 35 pagine)

| larghezza | tipografia |
|---|---|
| 375 · 414 · 768 · 992 | 24px/36px/700/0.16px |
| **1200 · 1334** | **28px/42px/700/0.19px** |

**`h1.clearfix` dentro `.content-cart`** (pagine `form-generic/*`)

| larghezza | tipografia |
|---|---|
| 375 · 414 | **20px/28px**/600/0.19px |
| 768 | 28px/42px/600/0.19px |
| 992 | 36px/44px/600/0.24px |
| 1200 · 1334 | 48px/56px/600/0.32px |

---

## 4. La rampa, per breakpoint

Solo i portatori che sono titoli (tag `h1`–`h6` o classi `.h1`–`.h6`/`.title-*`/
`.content-heading`), esclusi gli `sr-only`. Ordinata dal corpo più grande.

### xs — 375 e 414 (identici)

| corpo/interlinea | peso | tracking | portatore |
|---|---|---|---|
| 28 / 42 | **700** | 0.19 | `h2.title-large` — 50 pagine |
| 28 / 42 | **600** | 0.19 | `h1`, `.h1`, `h1.mt-0`, `span.h1`, `h2.h1.content-heading` — 43 pagine |
| 28 / 36 | 600 | 0.24 | `h2.h1` dell'hero — 5 pagine |
| 24 / 36 | 700 | 0.16 | `h2`, `h1.h2`, `.title-medium`(assente), `.content-heading`, `.cards-text-heading`, `.carousel-text-heading`, `.area-heading` — 44 pagine |
| 22 / 30 | 700 | — | `h3` (override locale, 1 pagina) |
| 20 / 30 | 600 | — | `h3`, `.h3`, `.title-small` — 50 pagine |
| 20 / 28 | 600 | — | `h4`, `.h4`, `.area-heading` — 4 pagine |
| 20 / 28 | 600 | 0.19 | `h1.clearfix` dentro `.content-cart` |
| 18 / 28 | 700 | — | `h4` (override locale, 1 pagina) |
| 16 / 36 | 700 | 0.16 | `h2.panel-title` |
| 16 / 30 | 600 | — | `h3.panel-title` — 50 pagine |
| 16 / 30 | 400 | — | `h3.panel-title` (accordion non attivo) |
| 16 / 28 | 600 | — | `h4.panel-title` |
| 16 / 20 | 600 | 0.17 | `h5`, `.h5`, `.title-extrasmall` |
| 14 / 20 | 600 | 0.17 | `h6`, `.h6` — 33 pagine |

### sm — 768

Identico a xs, **tranne** due righe: sparisce `20/28/600/0.19` (`.content-cart h1` torna
28/42) e `.cards-text-heading` in card passa a 24/26. Tutto il resto invariato.

### md — 992

| corpo/interlinea | peso | tracking | portatore |
|---|---|---|---|
| **36 / 44** | **600** | 0.24 | `h1`, `.h1`, `h2.h1`, `span.h1` — **49 pagine** |
| 28 / 42 | **700** | 0.19 | `h2.title-large` — 50 pagine |
| 24 / 36 | 700 | 0.16 | `h2`, `.content-heading`, … — 44 pagine |
| 22 / 30 · 20 / 30 · 20 / 28 · 18 / 28 · 16 / * · 14 / 20 | | | invariati rispetto a xs |

**Nessun elemento rende 28/42/600 a 992**: l'`h1` è salito, e il 28 resta al solo
`.title-large`.

### lg — 1200 e 1334 (identici)

| corpo/interlinea | peso | tracking | portatore |
|---|---|---|---|
| **48 / 56** | 600 | 0.32 | `h1`/`.h1` dentro `.display-pop` — **48 pagine** |
| **36 / 44** | 600 | 0.24 | `h1` fuori da `.display-pop` — **1 pagina visibile** (`login.shtml`) + 16 `h1.sr-only` |
| **28 / 42** | **700** | 0.19 | `h2.title-large` (50 pagine), `.content-heading` (35 pagine) **e** `h2`/`h3.h2` dentro `.display-pop .panel-cards-*` (16 pagine) |
| 28 / 42 | 600 | 0.19 | `h2.h4.content-heading.mt-0.text-left` — 1 pagina (`myposte/profilo`) |
| 24 / 36 | 700 | 0.16 | `h2` e `.cards-text-heading` fuori dalle sezioni pop — 22 pagine |
| 22 / 30 · 20 / 30 · 20 / 28 · 18 / 28 · 16 / * · 14 / 20 | | | invariati |

---

## 5. Le regole CSS, con `file:riga`

Tutte in `kit_posteit_current/assets-da/core/css/core.css` salvo dove indicato.

| righe | contesto | selettore | dichiarazioni |
|---|---|---|---|
| `247-257` | top-level | `h1, h2, .h1, .h2, .title-extralarge, .title-large, .title-medium` | `margin-top:24px; margin-bottom:8px` |
| `259-263` | top-level | `h1, .h1, .title-extralarge` | **`font-weight:600`** |
| `265-270` | top-level | `h2, .h2, .title-large, .title-medium` | **`font-weight:700`** |
| `272-281` | top-level | `h3, h4, .h3, .h4, .title-small, .title-extrasmall` | `font-weight:600; margin 24/8` |
| `283-289` | top-level | `h5, h6, .h5, .h6` | `font-weight:600; margin 16/8` |
| `292-299` | top-level | **`h1, .h1, .title-extralarge, .title-large`** | `font-size:1.75rem; line-height:2.625rem; letter-spacing:.19px` — **è qui, e solo qui, che i due nomi coincidono** |
| `301-307` | top-level | `h2, .h2, .title-medium` | `1.5rem / 2.25rem / .16px` |
| `309-315` | top-level | `h3, .h3, .title-small` | `1.25rem / 1.875rem / 0` |
| `317-322` | top-level | `h4, .h4` | `1.25rem / 1.75rem / 0` |
| `324-330` | top-level | `h5, .h5, .title-extrasmall` | `1rem / 1.25rem / .17px` |
| `332-337` | top-level | `h6, .h6` | `.875rem / 1.25rem / .17px` |
| `552-558` | `@media (min-width:992px) and (max-width:1199px)` (`:536`) | **`h1, .h1, .title-extralarge`** — `.title-large` **assente** | `2.25rem / 2.75rem / .24px` |
| `576-582` | `@media (min-width:1200px)` (`:560`) | **`h1, .h1, .title-extralarge`** — `.title-large` **assente** | `2.25rem / 2.75rem / .24px` — **identici a `552-558`** |
| `6726-6730` | `@media (max-width:767px)` (`:6677`) | `.content-cart h1` | `1.25rem / 1.75rem; margin-bottom:0` |
| `6965-6971` | top-level | `#content-abstract-hero h2` | `2.25rem / 44px / .24px; font-weight:600; margin-top:0` |
| `7247-7250` | `@media (max-width:767px)` (`:7182`) | `#content-abstract-hero h2` | `1.75rem / 36px` |
| `7315-7318` | `@media (min-width:768px) and (max-width:991px)` (`:7314`) | `#content-abstract-hero h2` | `1.75rem / 36px` |
| `12026-12034` | top-level | `.left-side-offcanvas.side-offcanvas-close` / `.right-side-…` | `transform: translate(±548px,0); visibility:hidden` — **perché `.title-large` non si misura senza aprire il pannello** |
| `12091-12094` | top-level | `.side-offcanvas-content h2` | `margin-top:0; margin-bottom:2rem` |
| `12865-12867` | `@media (max-width:767px)` (`:12703`) | `.side-offcanvas-content h2` | `margin-bottom:1.5rem` |
| `12930-12932` | `@media (max-width:767px)` (`:12703`) | `#content-abstract h1` | `margin-top:0` |
| `13749-13751` | `@media (min-width:768px) and (max-width:991px)` (`:13596`) | `#content-abstract h1` | `margin-top:0` |
| `14377-14381` | `@media (min-width:1200px)` (`:14375`) | **`.content-heading`** (senza `.display-pop`) | `1.75rem / 2.625rem / .19px` |
| `14383-14392` | `@media (min-width:1200px)` (`:14375`) | `.display-pop h1, .display-pop .h1, .display-pop .title-extralarge, h1.display-pop, .display-pop.h1, .display-pop.title-extralarge` | `3rem / 3.5rem / .32px` |
| `14394-14402` | `@media (min-width:1200px)` | `.display-pop … h2, .display-pop .title-medium, …` | `1.75rem / 2.625rem / .19px` |
| `14403-14408` | `@media (min-width:1200px)` | `.display-pop .fs-large` | `1.5rem / 2.25rem` `!important` |
| `14455-14459` | `@media (min-width:1200px)` | `#content-abstract-hero h2.h1` | `3rem / 3.5rem / .32px` |
| `401-426` | top-level | `.fs-extrasmall … .fs-extralarge` | utility di corpo, `!important` |
| vendor `bootstrap/css/bootstrap.css:1268` | top-level | `h1, .h1` | `font-size:36px` — **sovrascritta** da `core.css:292-299`; non arriva mai al render |

---

## 6. Limiti di questa misura

1. **Non ho misurato le pagine `ui-elements-*`.** Sono la vetrina, non produzione; se
   `.title-extralarge` o `.title-medium` comparissero là, comparirebbero come demo.
   Un `grep` su tutto `kit_posteit_current/` dà comunque **zero** occorrenze di
   `title-extralarge` nel markup, vetrina inclusa.
2. **Stati dinamici non coperti.** Ho aperto gli off-canvas (senza quel passo
   `.title-large` non esiste come misura), ma non ho simulato scroll, apertura di
   modali, accordion espansi, cambio di `.mode-dark` per pagina, né gli stati che il JS
   crea dopo interazione. Un titolo che comparisse solo dentro una modale aperta non è
   in questo censimento. Il `16/30/400` su `h3.panel-title` è l'ombra di uno di questi
   stati (accordion chiuso vs aperto) ed è l'unico che ho visto affiorare da solo.
3. **Il censimento «per valore» è limitato a ciò che il DOM espone come elemento.**
   Testo dentro `::before`/`::after`, dentro `<canvas>`, o dentro immagini non è misurato.
   L'affermazione «non esiste 28/400» vale per gli elementi del DOM, non per i pseudo.
4. **Non ho verificato i pesi con l'ispezione del font renderizzato.** `font-weight: 600`
   è il valore calcolato; che il browser stia usando `Inter-SemiBold.ttf` e non una
   sintesi è plausibile (i `@font-face` ci sono e il server li serve, verificato con
   `curl`) ma non è stato provato campionando i pixel.
5. **Un solo tema.** Tutte le pagine sono state misurate come il kit le serve, cioè in
   `.mode-light` salvo i blocchi che portano `.mode-dark` per conto proprio. Non ho
   forzato `.mode-dark` a livello di pagina: cambierebbe il **colore**, e per quanto ho
   visto (`core.css:195-197`, `:228-230`) non il corpo.
6. **Non ho misurato `letter-spacing` sotto il decimo di pixel.** I valori riportati
   sono quelli che `getComputedStyle` restituisce (`0.19px`, `0.24px`, `0.32px`), che
   sono anche quelli dichiarati; una differenza fra dichiarato e applicato al di sotto
   di quella soglia non sarebbe visibile con questo metodo.
7. **Larghezze discrete.** Sei punti, scelti sui breakpoint del kit e con una coppia
   dentro `xs`. Non escludono una regola che scattasse fra 415 e 767, o fra 993 e 1199;
   la lettura delle `@media` di `core.css` non ne mostra, ma la prova qui è la lettura,
   non la misura.
8. **Questa misura non dice che cosa fare in Figma.** Dice che cosa rende il kit.

---

# Appendice — le due ancore di `heading/extralarge`

Misura del **5 agosto 2026**, stesso metodo della parte principale (Playwright +
`getComputedStyle` sulle pagine di produzione inlinate, cascata chiesta al motore con
`CSS.getMatchedStylesForNode`, ogni elemento misurato **da solo**, sei larghezze).
Serve a decidere su che cosa ripuntare i 4 consumatori reali di `heading/extralarge`
(28·28·36·**28**, peso **400**).

## A — il titolo «Creami EXTRA WOW 48»

**La stringa esiste, ed esiste una volta sola.** `grep -rn "Creami"` su `pages/` e
`includes-da/` dà 18 righe; l'unica con «Creami EXTRA WOW 48» è
**`pages/posteit-area/form-generic/vol-01.shtml:65`**.

```
<div class="content content-cart concept-app display-pop" id="content-abstract">   (:45)
  <div class="content-wrap"> … <div class="abstract-wrap col-sm-7">
    <div class="abstract">
      <div class="abstract-heading">                       ← il «Text Container»
        <h1 class="clearfix">Creami EXTRA WOW 48</h1>      ← title      (:65)
        <span class="fs-extrasmall">L'offerta è attivabile fino al 22/09/2028</span>   ← subtitle (:66)
      </div>
      <div class="btn-container mt-md-3">
        <button class="btn btn-xs btn-default btn-link visible-md visible-lg"
                data-toggle="collapse" data-target="#collapseExample" …>Mostra dettaglio</button>
      </div>                                               ← l'accordion  (:68-71)
```

Il riscontro col nodo Figma è completo: `abstract-heading` è il *Text Container*, l'`h1`
è il *title*, lo `span.fs-extrasmall` è il *subtitle*, e il `data-toggle="collapse"` di
«Mostra dettaglio» è l'accordion.

**Misura — `h1.clearfix`, `vol-01.shtml`, elemento da solo**

| larghezza | corpo/interlinea/peso/tracking | colore | margin `t/b` |
|---|---|---|---|
| **375** | **20px / 28px / 600 / 0.19px** | `#1A1C1E` | 0 / 0 |
| **414** | **20px / 28px / 600 / 0.19px** | `#1A1C1E` | 0 / 0 |
| 768 | 28px / 42px / 600 / 0.19px | `#1A1C1E` | 0 / 8 |
| 992 | 36px / 44px / 600 / 0.24px | `#1A1C1E` | 24 / 8 |
| 1200 | 48px / 56px / 600 / 0.32px | `#1A1C1E` | 24 / 8 |
| 1334 | 48px / 56px / 600 / 0.32px | `#1A1C1E` | 24 / 8 |

Il salto a **20/28 sotto 768** viene da `.content-cart h1` (`core.css:6726-6730`, dentro
`@media (max-width:767px)` a `:6677`), che riscrive **solo** `font-size`, `line-height` e
`margin-bottom`: il peso resta 600 e il tracking resta **0.19px**, ereditati da
`core.css:259-263` e `:292-299`. Il motore lo conferma: a 375 la lista delle regole che
matchano contiene `h1,.h1,.title-extralarge{font-weight:600}`,
`h1,.h1,.title-extralarge,.title-large{…letter-spacing:.19px}` e
`.content-cart h1 @media (max-width:767px)`, e nient'altro sul corpo.

**`.content-cart` esiste su una sola pagina di produzione in tutto il kit** (`vol-01.shtml`).

**Il sottotitolo**, misurato da solo: `12px / 18px / 400 / 0.6px`, **costante** su tutte e
sei le larghezze (`.fs-extrasmall`, `core.css:401-406`, `!important`).

**A-bis — lo stesso titolo senza il carrello.** Per separare «titolo di scheda prodotto»
da «titolo di scheda prodotto *dentro il carrello*» ho misurato l'elemento gemello su
`pages/posteit/scheda-concept-a05-boxed.shtml:97` (`<h1>Creami EXTRA WOW 300</h1>` dentro
lo stesso `div.abstract-heading`, senza `.content-cart`):

| larghezza | corpo/interlinea/peso/tracking |
|---|---|
| 375 · 414 · 768 | **28px / 42px / 600 / 0.19px** |
| 992 | 36px / 44px / 600 / 0.24px |
| 1200 · 1334 | 48px / 56px / 600 / 0.32px |

Il suo sottotitolo è `span.abstract-subtitle`: `20/28/400` fino a 992, **`24/36/400` da
1200** (`core.css` `.abstract-subtitle` + la regola pop `:14410`).

### Quale stile della libreria corrisponde

| elemento | numeri misurati | stile che corrisponde |
|---|---|---|
| **A-bis** — `h1` di scheda prodotto (e **A da 768 in su**) | 28/42/600/0.19 → 36/44/600/0.24 → 48/56/600/0.32 | **`heading/large`**, esatto — cioè lo stile appena corretto a peso 600. È l'`h1`, e questa è la sua rampa |
| **A a `xs` (375 e 414)** — `h1` dentro `.content-cart` | **20 / 28 / 600 / 0.19** | **nessuno.** `heading/small` è `20/**30**/600/**0**`: sbaglia interlinea *e* tracking. Nella rampa della parte principale questa combinazione è una **riga a sé**, con **un solo portatore in tutto il kit** |
| sottotitolo di A | 12/18/400/0.6 costante | **`body/extrasmall/regular`**, esatto |
| sottotitolo di A-bis (`.abstract-subtitle`) | 20/28/400 → 24/36/400 a lg | nessuno fra `heading/*` e `body/*` (nessuna dimensione 20 né 24 nella famiglia body). Potrebbe stare nel tier `component/*`, che non ho censito da questo lato |

**In una riga**: `heading/extralarge` (28/42/**400**) **non corrisponde a nessuna delle due
letture** — a `xs`, dove sta il consumatore, il kit rende **20/28/600**, e dal `sm` in su
rende la rampa dell'`h1`. Se il componente Figma è il titolo di **scheda prodotto** →
`heading/large`. Se è proprio il titolo di **vol-01 col carrello** → **serve un carrier
nuovo**, esattamente come è servito per `.title-large`, perché 20/28/600/0.19 nel kit ha
un portatore solo e nessuno stile lo copre.

## B — il «54%» del file-upload

**Il kit rende la percentuale in cifre. Sì, e la rende due volte.**
`includes-da/object/pills-light-genericform.html:627-639`:

```
<div class="dragging-upload">
  <div class="dragging-upload-percentage p-3"
       style="background: linear-gradient(90deg, #eef0ff 54%, #f6f6f6  54%)">   ← la barra
    <div class="dragging-upload-bordered p-3">
      <p class="text-center h2">54%</p>                                          ← il numero
      <p class="text-center">Caricamento di Documento.pdf <br>in corso ...</p>
      <p class="text-center"><button class="btn btn-xs btn-default mt-4">Annulla</button></p>
```

Da notare: il **riempimento** della barra non è una regola CSS ma un
`linear-gradient` **inline nel markup** — `.dragging-upload-percentage`
(`core.css:6652-6656`) dichiara solo il fondo `#f6f6f6`, il bordo e il raggio `0.4rem`, e
`:hover` porta il fondo a `#eef0ff` (`:6658-6661`). Il 54% è quindi scritto **due volte a
mano** nella demo, nel testo e nella percentuale del gradiente.

**Misura — `p.text-center.h2`, `ui-elements-form.shtml`, elemento da solo**

| larghezza | corpo/interlinea/peso/tracking | colore | allineamento | margin `t/b` |
|---|---|---|---|---|
| 375 | **24px / 36px / 700 / 0.16px** | `#1A1C1E` | center | 24 / 8 |
| 414 | 24px / 36px / 700 / 0.16px | `#1A1C1E` | center | 24 / 8 |
| 768 | 24px / 36px / 700 / 0.16px | `#1A1C1E` | center | 24 / 8 |
| 992 | 24px / 36px / 700 / 0.16px | `#1A1C1E` | center | 24 / 8 |
| 1200 | 24px / 36px / 700 / 0.16px | `#1A1C1E` | center | 24 / 8 |
| 1334 | 24px / 36px / 700 / 0.16px | `#1A1C1E` | center | 24 / 8 |

**Costante su tutte e sei le larghezze.** Le regole che matchano (dal motore, a 375 e a
1200) sono `h2,.h2,.title-large,.title-medium{font-weight:700}` (`core.css:265-270`) e
`h2,.h2,.title-medium{1.5rem/2.25rem/.16px}` (`core.css:301-307`); nessuna regola `@media`
di larghezza tocca il corpo — l'unica `@media` che matcha è
`.main-pills h2 @media (max-width:767px){text-align:center}`, che riguarda
l'allineamento e per giunta ripete quello che `.text-center` fa già.

La riga di contorno «Caricamento di Documento.pdf in corso ...» rende **16/24/400**
costante su tutte e sei le larghezze.

### Quale stile della libreria corrisponde

| elemento | numeri misurati | stile che corrisponde |
|---|---|---|
| **«54%»** | 24/36/700/0.16 su tutte e sei le larghezze | **`heading/medium`**, esatto in variante `default` (`heading/size/medium` 24 · `line-height/medium` 36 · `letter-spacing/medium` 0.16 · `weight/medium` 700) |
| riga «Caricamento … in corso» | 16/24/400 costante | **`body/medium/regular`**, esatto |

**Due avvertenze, ed è la seconda quella che conta.**

1. L'elemento è un `.h2` **dentro `.main-pills`**. Se lo stesso markup finisse dentro un
   blocco `.display-pop`, a `lg` il kit lo porterebbe a **28/42** (`core.css:14394-14402`,
   che nomina proprio `.main-pills`). Su `ui-elements-form.shtml` **`display-pop` non
   compare** (0 occorrenze, verificato), quindi la costante misurata è quella vera per
   questa ancora — ma `heading/medium` in variante `pop` a `lg` vale 28/42 e non sarebbe
   sbagliato: sarebbe l'altro contesto.
2. **Forza dell'ancora: solo-demo.** `pills-light-genericform.html` è incluso da
   **una sola pagina, `pages/ui-elements-form.shtml`**, che è la vetrina. Nessuna pagina
   di produzione del kit rende un file-upload, e `.dragging-upload*` non compare altrove.
   Per la direttiva del 04/08 («tutto ciò che il kit rende, demo comprese») l'ancora vale;
   ma è un'ancora di vetrina, non di produzione, e va scritto nella descrizione.

## Esito per `heading/extralarge`

| ancora | il kit rende | `heading/extralarge` dice | corrispondenza |
|---|---|---|---|
| A · «Creami EXTRA WOW 48» a `xs` | 20/28/**600**/0.19 | 28/42/**400** | nessuna — sbagliati corpo, interlinea **e** peso |
| A · lo stesso da `sm` in su | 28/42/600 → 36/44/600 → 48/56/600 | 28/28/36/28, peso 400 | è la rampa di **`heading/large`**, non di `extralarge` |
| B · «54%» | 24/36/**700**/0.16, costante | 28/42/**400** | nessuna — è **`heading/medium`** |

Nessuna delle due ancore rende `28/42` a peso `400`: **`heading/extralarge` continua a non
modellare niente**, e la misura non gli trova un ruolo. B si ripunta su `heading/medium`
senza costruire nulla; A si ripunta su `heading/large` **se** il componente è il titolo di
scheda prodotto, e chiede invece un carrier nuovo se è il titolo del carrello di
`vol-01.shtml`, perché a `xs` quel titolo rende 20/28/600/0.19 e in tutto il kit non c'è
nessun altro elemento — né nessuno stile — con quei numeri.

### Limiti di questa appendice

- **Non ho confrontato i `component/*` della libreria.** Le corrispondenze qui sopra sono
  cercate fra `heading/*` e `body/*`, cioè fra i valori che ho in tabella. I 35 stili
  `component/*` del file Figma non li ho letti: se uno di essi porta 20/28/600/0.19 o
  20/28/400, la conclusione «serve un carrier nuovo» va rivista.
- **Non ho verificato quali siano i 4 consumatori** di `heading/extralarge` oltre ai due
  che mi sono stati indicati; se gli altri due poggiano su elementi diversi, vanno
  misurati a parte.
- **Il «54%» è un valore scritto a mano nella demo**, in due posti (testo e gradiente
  inline). Non esiste nel kit un meccanismo che lo calcoli: modellare l'avanzamento come
  proprietà è una decisione di Figma, non un fatto del kit.
- **Stati non simulati**: `:hover` sul drop-area cambia il fondo (`#eef0ff`), e non ho
  misurato lo stato di trascinamento vero, che nel kit non ha markup proprio.
