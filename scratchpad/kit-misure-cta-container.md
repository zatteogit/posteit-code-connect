# Misure kit — CTA abstract, banner-campaign, media-wizard, griglia container

Metodo: SSI risolte con `tools/ssi_inline.py`, servite da `python3 -m http.server 8085`
nella root del kit, misurate con Playwright (`playwright-core` da
`/opt/node22/lib/node_modules/playwright/node_modules/playwright-core`, Chromium
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) via `getBoundingClientRect` +
`getComputedStyle` sulle pagine di produzione. Larghezze campionate: 320, 360, 375,
414, 767, 768, 900, 991, 992, 1100, 1199, 1200, 1334. File temporanei
`__render_*.html` scritti dentro il kit per servire le SSI risolte e **cancellati a
fine corsa**; server fermato; `git status` pulito.

---

## D4 — La base della griglia: `.container` esterno e contenuto (TUTTE le larghezze)

Misurato su **due pagine di produzione distinte**: `login.shtml`
(`#content-main .container`, con doppia catena annidata `.main-pills-wrap > .row >
.col-sm-12 > .row > .col-*`) e `home.shtml` (container della sezione
"cards-picture-stretch", visibile a tutte le larghezze — non l'analogo mosaic che è
`hidden-xs hidden-sm`, catena annidata a 3 livelli `.col-structure > .row-fix >
.col-xs-12 > .row.equalize-group-2 > .col-sm-6`). Risultati **identici byte per byte**
fra le due pagine, a ogni larghezza:

| larghezza | `.container` esterno (rect.width) | padding L/R | **contenuto** (esterno − 24) | `.row` diretta (width, margin L/R) | primo `.col-*` (width, padding L/R) |
|---|---|---|---|---|---|
| 320  | 320  (fluido = viewport) | 12/12 | **296**  | 320, −12/−12 | 320, 12 |
| 360  | 360  (fluido) | 12/12 | **336**  | 360, −12/−12 | 360, 12 |
| 375  | 375  (fluido) | 12/12 | **351**  | 375, −12/−12 | 375, 12 |
| 414  | 414  (fluido) | 12/12 | **390**  | 414, −12/−12 | 414, 12 |
| 767  | 767  (fluido) | 12/12 | **743**  | 767, −12/−12 | 767, 12 |
| 768  | **744** (fisso) | 12/12 | **720**  | 744, −12/−12 | login: 372 (col-sm-6) / home: 744 (col-xs-12) |
| 900  | 744 | 12/12 | 720 | 744, −12/−12 | come sopra |
| 991  | 744 | 12/12 | 720 | 744, −12/−12 | come sopra |
| 992  | **964** | 12/12 | **940**  | 964, −12/−12 | login: 482 / home: 964 |
| 1100 | 964 | 12/12 | 940 | 964, −12/−12 | come sopra |
| 1199 | 964 | 12/12 | 940 | 964, −12/−12 | come sopra |
| 1200 | **1164** | 12/12 | **1140** | 1164, −12/−12 | login: 582 / home: 1164 |
| 1334 | 1164 | 12/12 | 1140 | 1164, −12/−12 | come sopra |

**Risposte numeriche dirette:**
- **a sm (768/900/991)**: `.container` esterno = **744**, contenuto = **720**. (Non 743.)
- **a md (992/1100/1199)**: esterno = **964**, contenuto = **940**.
- **a lg (1200/1334)**: esterno = **1164**, contenuto = **1140**.
- **a xs (320/360/375/414/767)**: `.container` è **fluido** — esterno = viewport
  esatto, contenuto = viewport − 24, su tutta la banda, non un valore fisso.
- **il numero 743**: compare nel DOM reso **una sola volta**, come *contenuto* alla
  larghezza 767 (viewport 767 − 24 = 743) — cioè il valore limite superiore della
  banda xs fluida, non un valore fisso di sm. A sm il contenuto reale è 720, non 743.
- **il numero 719**: **non compare mai** nel DOM reso, a nessuna delle 13 larghezze,
  su nessuna delle due pagine. È coerente con l'ipotesi del coordinatore: 743−24=719
  è l'esito di un secondo gutter sottratto per errore (lo stesso pattern già
  documentato in CLAUDE.md per `inner-min-width`/`inner-max-width` a xs), non un
  valore che il kit renda mai.

**Verdetto sulla base sospetta `xs=743, sm=743, md=964, lg=1164`:** md e lg sono
corretti come basi del *contenuto* (940 e 1140 derivano da 964−24 e 1164−24, coerenti
con esterno 964/1164). **xs e sm sono sbagliati**: xs non ha una base fissa (è
fluido, 743 è solo il tetto della banda, non un valore costante), e sm ha base
esterna 744/contenuto 720, non 743. Usare 743 come base di sm produce un contenuto
finale sbagliato di 23px in eccesso rispetto al vero (720), e usarlo come base xs
tratta un valore-limite (contenuto a 767px) come se fosse una costante di tier,
mentre a xs **non esiste** una singola larghezza — è fluido per costruzione (fatto
già registrato in CLAUDE.md: "la griglia del kit a xs è fluida").

Script: `measure_d4.js` — dati grezzi in `measures_d4.json` (stessa cartella).

---

## D1 — Altezza vera del bottone CTA dell'abstract di login e VOL

### Login — `pages/posteit-area/login/login.shtml`, `#content-abstract`
Nel blocco `#content-abstract` (righe 35–65 del sorgente) c'è **un solo bottone**:
il link "Cliente Business? Accedi qui" (riga 45-58). **Non esiste** nessun bottone
`btn-primary`/`btn-responsive` dentro `#content-abstract` su questa pagina — il vero
CTA di login ("Accedi", riga 152-155) sta **fuori**, in `#content-main`, e non fa
parte del blocco abstract.

| larghezza | altezza resa | width | padding | line-height | font-size | border | classi |
|---|---|---|---|---|---|---|---|
| 320–1334 (tutte, invariato) | **24px** | 238.42 | 2px 0px | 24px | 16px | 0 | `.btn.btn-xs.btn-default.btn-link` |

Zero variazione su tutte le 13 larghezze — non è un componente per modo, è un
`btn-xs` fisso.

### VOL — `pages/posteit-area/form-generic/vol-01.shtml`, `#content-abstract`
Pagina di registrazione/preventivo VOL (`accordion` con tab "Il tuo preventivo",
riga 249-256), confermata come equivalente VOL. Dentro `#content-abstract` c'è il
bottone toggle "Mostra dettaglio" dell'accordion, presente in **due varianti
responsive mutuamente esclusive** (stessa classe base, `visible-md visible-lg` vs
`hidden-md hidden-lg`):

| larghezza | bottone visibile | altezza resa | width | padding | line-height | font-size | classi |
|---|---|---|---|---|---|---|---|
| 320–991 | `hidden-md hidden-lg` | **24px** | 108.7 | 2px 0px | 24px | 14px | `.btn.btn-xs.btn-default.btn-link` |
| 992–1334 | `visible-md visible-lg` | **24px** | 108.7 | 2px 0px | 24px | 14px | `.btn.btn-xs.btn-default.btn-link` |

Stessa classe, stessa altezza 24px su entrambe le varianti e su tutte le 13
larghezze; l'altra variante è `display:none` (h=0) nella banda opposta.

**Risposta D1**: in entrambe le pagine il/i bottone/i realmente presenti dentro
`#content-abstract` sono **`.btn-xs.btn-default.btn-link`, altezza costante 24px**,
mai vicini a 50px, coerente con l'inventario "6.812 bottoni, zero fra 48,5 e
51,5" citato nel mandato. Nessuno dei due CTA-in-abstract del kit usa
`btn-responsive`/`btn-primary` — quel pattern (il vero bottone grande "Accedi") sta
fuori dal blocco `.abstract` su login, e nel blocco VOL il bottone abstract è
strutturalmente un toggle di accordion, non un CTA primario. Il token Figma
`button/default/height-md=50` non ha quindi, ad oggi, **nessun** bottone del kit
dentro questi due blocchi che lo confermi: la base di misura reale è 24px ovunque.

---

## D2 — `banner-campaign`: larghezza del contenitore interno

**Ancora trovata**: `.campaign-alfa` / `.campaign-alfa-left` / `.campaign-alfa-right`
(non "banner-campaign" nè "campaign" come classe letterale, ma la stessa famiglia —
commento CSS esplicito `/* Banner Campagna Alfa */`, `core.css:6776` e
`core.css:7191`). Markup: `includes-da/object/pills-campaign-alfa-0{0..4}.html`.
Incluso in pagine di produzione: `pages/posteit/home.shtml:298` (variante `left`,
via `pills-campaign-alfa-04.html`), `pages/posteit/scheda-default.shtml` (3
istanze), `pages/posteit-area/serv-online/serv-online-pagamenti.shtml`,
`serv-online-spedizioni.shtml`, `pages/posteit-area/landing/landing.shtml`,
`pages/posteit-area/iniziative/premium/premium.shtml`. Cercato anche in vendor,
JS (`poste-it.js`, `start-script.js` — solo riferimenti al carosello slick, non a
dimensioni) e stringhe di contenuto ("Poste Guidare Sicuri", ecc.) — nessun'altra
ancora oltre a `.campaign-alfa`.

Misurato su `pages/posteit/home.shtml` (istanza `campaign-alfa-left`):

| larghezza | `.container` che lo contiene | **`.campaign-alfa`** (contenitore interno reale) | `.campaign-text-wrap` | `.picture-wrap` |
|---|---|---|---|---|
| 320 | 320 | 296 | 294 | 294 |
| 360 | 360 | 336 | 334 | 334 |
| 375 | 375 | 351 | 349 | 349 |
| 414 | 414 | 390 | 388 | 388 |
| 767 | 767 | **743** | 741 | 741 |
| 768 | 744 | **720** | 368 | 350 |
| 900 | 744 | 720 | 368 | 350 |
| 991 | 744 | 720 | 368 | 350 |
| 992 | 964 | **940** | 482 | 456 |
| 1100 | 964 | 940 | 482 | 456 |
| 1199 | 964 | 940 | 482 | 456 |
| 1200 | 1164 | **1140** | 638 | 500 |
| 1334 | 1164 | 1140 | 638 | 500 |

**Elemento responsabile**: `.campaign-alfa` stesso (`core.css:6777` regola base,
larghezza determinata a cascata da `main-pills-wrap`/`.container` a xs; da sm in poi
prende **720/940/1140** — i valori Bootstrap "classici", identici al **contenuto**
del `.container` di pagina misurato in D4, non al suo box esterno (744/964/1164)).
A 767 vs 768 (stesso breakpoint teorico ma lati opposti della soglia) i valori
**720 fluido→fisso**: 743 (xs, fluido) e 720 (sm, fisso) sono diversi per
costruzione, non per bug — è la stessa soglia container-fluido/container-fisso di
D4.

**Nota per il modello Figma**: `.campaign-alfa` **non ha mai un `maxWidth` CSS
esplicito** (`getComputedStyle().maxWidth` = `none` a ogni larghezza) — la sua
larghezza deriva interamente dal contenitore padre via block-level `width:auto`.
Se in Figma la radice del componente lega `minWidth`/`maxWidth` a
`inner-min-width`/`inner-max-width`, il valore giusto da usare è il **contenuto**
del container (720/940/1140), che è esattamente quello che il kit rende per
`.campaign-alfa` da sm in su.

---

## D3 — `media-wizard`: contenitore interno e catena degli antenati

**Ancora**: `includes-da/object/pills-light-wizard-05.html` (contiene
`<div class="media media-wizard">`) è l'unica delle tre candidate incluse da una
pagina di **produzione**: `pages/posteit-area/assistenza/assistenza-recupero-credenziali.shtml:127`.
`pills-light-wizard-04.html` e `pills-light-genericform-wizard-01.html` sono
incluse solo da `pages/ui-elements-applicative-components.shtml` (demo, esclusa
per mandato) o da pagine non trovate in produzione.

Misurato `.media-wizard` su `assistenza-recupero-credenziali.shtml`:

| larghezza | **`.media-wizard`** | `.main-pills-wrap` | `.main-pills` (`.main-pills-clear.bg-cyan`) | `.col-xs-12` | `.row.row-fix` | `.col-structure` (`col-md-10 col-md-push-1`) | `.row` (diretta di `.container`) | `.container` | `.content-wrap`/`body` |
|---|---|---|---|---|---|---|---|---|---|
| 320 | 262 | 294 | 296 | 320 | 320 | 320 | 320 | 320 | 320 |
| 360 | 302 | 334 | 336 | 360 | 360 | 360 | 360 | 360 | 360 |
| 375 | 317 | 349 | 351 | 375 | 375 | 375 | 375 | 375 | 375 |
| 414 | 356 | 388 | 390 | 414 | 414 | 414 | 414 | 414 | 414 |
| 767 | 709 | 741 | 743 | 767 | 767 | 767 | 767 | 767 | 767 |
| 768 | 670 | 718 | 720 | 744 | 744 | 744 | 744 | **744** | 768 |
| 900 | 670 | 718 | 720 | 744 | 744 | 744 | 744 | 744 | 900 |
| 991 | 670 | 718 | 720 | 744 | 744 | 744 | 744 | 744 | 991 |
| 992 | 729.33 | 777.33 | 779.33 | 803.33 | 803.33 | 803.33 | 964 | **964** | 992 |
| 1100 | 729.33 | 777.33 | 779.33 | 803.33 | 803.33 | 803.33 | 964 | 964 | 1100 |
| 1199 | 729.33 | 777.33 | 779.33 | 803.33 | 803.33 | 803.33 | 964 | 964 | 1199 |
| 1200 | 896 | 944 | 946 | 970 | 970 | 970 | 1164 | **1164** | 1200 |
| 1334 | 896 | 944 | 946 | 970 | 970 | 970 | 1164 | 1164 | 1334 |

Catena completa (dal più interno al più esterno): `.media.media-wizard` →
`.main-pills-wrap` → `.main-pills.main-pills-clear.mode-light.bg-cyan` →
`.col-xs-12` → `.row.row-fix` → `.col-xs-12.col-md-10.col-md-push-1.col-structure`
→ `.row` → **`.container`** → `.content-wrap` → `.content` → `main` → `body`.

**Domanda chiave — risposta**: qui il contenitore **è** la `.container` di pagina
(fluido a xs, 744/964/1164 da sm in su — stessi numeri di D4), **non** un offcanvas
a larghezza fissa. Nessun antenato della catena ha `position` diverso da `static`/
`relative` e nessuno ha un `width`/`max-width` fisso indipendente dal viewport (a
md/lg si vede solo l'effetto di `.col-md-10.col-md-push-1`, che è **10/12 del
container**: 803.33 = 964×10/12, 970 = 1164×10/12 — attivo solo da 992px in su,
perché non esistono classi `col-xs-*`/`col-sm-*` sullo stesso elemento). Il
precedente citato nel mandato (`wizard/content-width` dentro un offcanvas 548
fisso) **non si applica a questa istanza**: qui il wizard vive nel flusso di
pagina normale, dentro il container standard.

Ho verificato anche che **nessun'altra pagina di produzione** include
`.media-wizard` (`grep -rl "media-wizard" pages/ includes-da/` restituisce solo i
tre file `includes-da/object/pills-light-wizard-0{4,5}.html` e
`pills-light-genericform-wizard-01.html`), quindi non c'è un secondo caso da
confrontare per verificare se in altre pagine il wizard finisca davvero in un
offcanvas.

Script: `measure.js` — dati grezzi in `measures.json` (stessa cartella).

---

## Segnalazioni "due larghezze nello stesso breakpoint danno valori diversi"

Confrontando sistematicamente le coppie 767/768 (bordo xs/sm), 991/992 (bordo
sm/md), 1199/1200 (bordo md/lg) e le triple interne 768-900-991 / 992-1100-1199 /
1200-1334:

- **Nessuna discrepanza interna al breakpoint**: a parità di banda (es. 768 vs 900
  vs 991) tutti i valori misurati — `.container`, `.row`, `.campaign-alfa`,
  `.media-wizard` e l'intera catena di antenati — sono **identici al pixel**, sia
  in D2/D3/D4. Questo esclude che uno qualunque di questi contenitori sia guidato
  dal contenuto/testo: sono tutti puramente per breakpoint (nessun candidato per un
  token FLOAT-per-larghezza-arbitraria).
- L'unica cosa che cambia **dentro** la banda xs (320-767) è il valore assoluto
  del container/contenuto, ma per costruzione attesa: xs è dichiaratamente fluido
  (`width:auto`, nessun `max-width`), quindi ogni larghezza xs dà un numero diverso
  — non è un difetto, è la natura del breakpoint (coerente con la regola già in
  CLAUDE.md: "la griglia del kit a xs è fluida").
- **Bottoni CTA di D1**: costanti a 24px su tutte le 13 larghezze in entrambe le
  pagine — nessuna variazione nemmeno dentro la banda xs.

---

## File di lavoro
- `/tmp/claude-0/-home-user-posteit-code-connect/5d3a2ed7-61be-5104-b9e0-2a2a283d7cd3/scratchpad/measure.js` (D1, D2, D3)
- `/tmp/claude-0/-home-user-posteit-code-connect/5d3a2ed7-61be-5104-b9e0-2a2a283d7cd3/scratchpad/measures.json` (dati grezzi D1/D2/D3)
- `/tmp/claude-0/-home-user-posteit-code-connect/5d3a2ed7-61be-5104-b9e0-2a2a283d7cd3/scratchpad/measure_d4.js` (D4)
- `/tmp/claude-0/-home-user-posteit-code-connect/5d3a2ed7-61be-5104-b9e0-2a2a283d7cd3/scratchpad/measures_d4.json` (dati grezzi D4)

Kit non modificato: i quattro `__render_*.html` temporanei sono stati cancellati e
`git status` nel repo risulta pulito.
