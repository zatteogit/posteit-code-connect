# Il padding orizzontale dell'etichetta di un tab nel kit (misura dal DOM, 05/08)

## Risposta secca

**Il padding orizzontale dell'etichetta del tab vale 20px (`1.25rem`), a sinistra e a
destra**, ed è sull'`<a>` — cioè esattamente il nodo che in Figma è «l'etichetta».
Misurato su **4 pagine di produzione** (`conti`, `carte`, `documentale`, `glossario`) ×
**6 larghezze** (375·414·768·992·1200·1334) = **210 `<a>` misurati uno per uno, tutti
`padding: 12px 20px`**, zero eccezioni, zero variazioni col breakpoint, zero variazioni
di stato (riposo / attivo / hover / focus / active / focus-visible).

Il `<li>` che lo contiene ha **padding 0 su tutti e quattro i lati** (210 misure), quindi
non c'è ambiguità su «quale dei due livelli»: **tutto il padding orizzontale del tab sta
sull'`<a>`, e vale 20**.

Prova indipendente dalla lettura di `padding`: la scomposizione della larghezza dà
**residuo esattamente 40.00px** (= 2×20) su ogni linguetta misurata —
`aW − larghezza-testo(Range) − [icona 24 + gap 4]` = 40.00 per «Persona» (101.64),
«Beni e animali» (146.38), «a» (50.83), «Movimenti» (149.17).

**Né 16 né 24 compaiono mai come padding orizzontale** in nessun nodo della famiglia tab,
a nessuna delle 6 larghezze, su nessuna delle 6 pagine misurate. **Quindi in Figma sono
sbagliati tutti e due**: sia i 24 letterali del main, sia i 16 dei 200 figli d'istanza.

Dove compaiono davvero quei due numeri nella famiglia (indice per valore, §6):

| valore | dove | che proprietà |
|---|---|---|
| **24** | `ul.default-nav-tabs` | `padding-bottom: 1.5rem` (24 combinazioni pagina×larghezza) |
| **24** | `span.icon` dentro l'`<a>` (conti/carte) | box dell'icona 24×24 |
| **16** | `.default-nav-tabs-container` | `margin-bottom` a sm+ (`1rem`); a xs vale **8** |
| **16** | tutta la famiglia | `font-size` |

Nessuno dei due è un padding orizzontale, e nessuno dei due sta sull'etichetta.

---

## Metodo

- **Verità = DOM renderizzato.** `tools/ssi_inline.py` per risolvere gli SSI →
  `python3 -m http.server 8077` dentro `kit_posteit_current/` → Playwright
  (`playwright-core`, Chromium `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) →
  `getComputedStyle` + `getBoundingClientRect` **su ogni elemento da solo**.
- **Larghezze**: 375, 414, 768, 992, 1200, 1334 — due dentro xs, come impone la regola
  «una sola misura non distingue una regola di modo da un riflusso».
- **Font verificato**: `document.fonts.check('16px Inter')` = `true` in tutte e 36 le
  combinazioni pagina×larghezza. Senza, ogni larghezza di testo sarebbe sbagliata.
- **Cascata chiesta al motore**, non dedotta: CDP `CSS.getMatchedStylesForNode`
  (`context.newCDPSession` + `DOM.querySelector`), 45 nodi interrogati a 375/768/1200.
- **Stati** con `CSS.forcePseudoState` e **caso positivo di controllo** in ogni pagina e
  larghezza: se forzare `:hover` sul controllo (`.btn`) non muoveva nulla, lo script
  falliva. Il controllo si è mosso ovunque (`text-decoration: none → underline`), quindi
  gli «IDENTICO» sui tab sono misure, non inerzia dello strumento. Attesa di 400 ms dopo
  ogni forzatura, per non misurare il fotogramma zero di una transizione.
- **Nessun catch silenzioso**: selettore non trovato, HTTP ≠ 200, `<li>` senza `<a>`
  diretto e controllo inerte fanno tutti fallire lo script.
- Script (temporanei, fuori dal repo): `probe_tabs.js` (36 combinazioni),
  `matched_tabs.js` (regole matchate), `states_tabs.js` (stati + controllo),
  `probe_detail.js` (contenitore, `::after`, icona). Pagine `__render_*.html` cancellate.

## Censimento: dove stanno i tab e quanto è forte l'ancora

Nel kit esistono **due** famiglie di tab, più una terza che non esiste.

| famiglia | markup | pagine | forza dell'ancora |
|---|---|---|---|
| **orizzontale** `.default-nav-tabs` | scritto **dentro la pagina**, non in un include | `pages/posteit-area/private/myposte/bpol/conti.shtml:443-472`, `.../carte.shtml:554-591`, `pages/posteit/documentale.shtml:154-159`, `pages/posteit/glossario.shtml:131-159` | **produzione** (4 pagine, tutte raggiungibili da `index.shtml`) |
| **verticale** `.vertical-nav-tabs` | `includes-da/object/pills-light-infotabs.html:31-58` | incluso da `pages/posteit/scheda-default.shtml:241` e `pages/posteit/brand.shtml:304` | **produzione** (`scheda-default` è linkata anche da 2 include di card e da `vol-01.shtml`) |
| `.horizontal-nav-tabs` | **nessuno** | — | **morta**: esiste solo come handler jQuery in `assets-da/core/js/start-script.js:374-381`, zero occorrenze in CSS, SCSS e markup. Stessa classe di difetto di `ctrl-btn-*` |

Due assenze rilevanti, misurate e non dedotte:

- **`ul.nav-tabs` non compare in nessuna pagina `ui-elements-*.shtml`**: la famiglia tab
  **non ha vetrina**. L'ancora è solo di produzione — il che rende le 4 pagine sopra
  l'unica fonte, e nessuna «demo» può contraddirle.
- Il CSS prevede `.default-nav-tabs > li > button` accanto a `> li > a`
  (`core.css:10530-10531`), ma **nel kit non esiste un solo `<button>` dentro un
  `.default-nav-tabs`**: tutte le linguette sono `<a>`. Il ramo `button` è dichiarato e
  mai reso — e porta comunque lo **stesso** `padding: .75rem 1.25rem`, quindi non è una
  seconda risposta.

## Quale regola mette quel padding (CDP, non deduzione)

Sull'`<a>` di una linguetta, in ordine di cascata, le regole che toccano il padding sono
**due sole**:

| # | selettore | origine | dichiarazione | esito |
|---|---|---|---|---|
| 1 | `.nav > li > a` | bootstrap.css | `padding: 10px 15px` | **perde** |
| 2 | `.default-nav-tabs > li > a, .default-nav-tabs > li > button` | core.css (`:10530-10534`) | `padding: .75rem 1.25rem` | **vince** |

Specificità: `(0,1,3)` di `.default-nav-tabs > li > a` contro `(0,1,2)` di `.nav > li > a`
— una classe in più, stessa origine d'autore, quindi vince senza bisogno di `!important`.
`.75rem` = 12 e `1.25rem` = 20 perché il DOM dice `font-size: 16px` sulla radice (non 10px
come suggerirebbe `bootstrap.css:1081` — il DOM decide).

Sul `<li>` **nessuna regola dichiara padding**: le uniche che lo toccano sono
`.nav > li {display:block}`, `.nav-tabs > li {margin-bottom:-1px}` e
`.default-nav-tabs > li:first-child {margin-left:3px}` / `:last-child {margin-right:3px}`.
Da cui il padding 0 misurato.

Il risultato è identico su tutte e quattro le pagine: nessuna regola in media query tocca
`.default-nav-tabs > li > a` (interrogato a 375, 768 e 1200).

## Tabella — famiglia orizzontale, `<a>` (l'etichetta)

Valori costanti su **tutte** le 6 larghezze e tutte e 4 le pagine; la colonna «box» è
l'unica che cambia, e cambia col testo, non col breakpoint.

| pagina | esemplare | padding `<a>` | margin `<a>` | box `<a>` | font | box `<li>` | padding `<li>` |
|---|---|---|---|---|---|---|---|
| conti | «Movimenti» (attivo, con icona) | `12/20/12/20` | `0/2/0/0` | 149.17×48.64 | 16 / 22.857 / **600** | 151.17×48.64 | `0/0/0/0` |
| conti | «Dettagli» (riposo, con icona) | `12/20/12/20` | `0/2/0/0` | 126.83×48.64 | 16 / 22.857 / 400 | 128.83×48.64 | `0/0/0/0` |
| carte | idem conti (checksum identico su tutte e 6 le larghezze) | `12/20/12/20` | `0/2/0/0` | 149.17×48.64 | 16 / 22.857 / 600 | 151.17×48.64 | `0/0/0/0` |
| documentale | «Persona» (riposo, senza icona) | `12/20/12/20` | `0/2/0/0` | 101.64×46.84 | 16 / 22.857 / 400 | 103.64×46.84 | `0/0/0/0` |
| documentale | «Beni e animali» (attivo) | `12/20/12/20` | `0/2/0/0` | 146.38×46.84 | 16 / 22.857 / **600** | 148.38×46.84 | `0/0/0/0` |
| glossario | «a» (riposo, `text-uppercase`) | `12/20/12/20` | `0/2/0/0` | 50.83×46.84 | 16 / 22.857 / 400 | 52.83×46.84 | `0/0/0/0` |

- **Bordi**: `border: 0` su `<a>` e `<li>` (il `border-bottom:1px` di `.nav-tabs` e il
  `border:1px solid transparent` di Bootstrap sono azzerati da `core.css:10535-10543` e
  `10557-10560`). Il `border-radius: 4px 4px 0 0` di Bootstrap resta dichiarato ma è
  invisibile con bordo 0 e sfondo trasparente.
- **Altezza totale della linguetta**: **46.84** senza icona (12+12+22.857), **48.64** con
  icona (l'icona è 24×24 inline e alza la riga di 1.8). Costante alle 6 larghezze.
- **Icona**: `span.icon.me-1` 24×24, `margin-right: 4px` — quindi il gap etichetta/icona
  è 4, non un padding.

## Tabella — la barra e l'indicatore (per completezza, stessi 24 rilevamenti)

| nodo | 375 | 414 | 768 | 992 | 1200 | 1334 |
|---|---|---|---|---|---|---|
| `.default-nav-tabs-container` `margin-bottom` | 8 | 8 | **16** | 16 | 16 | 16 |
| `ul.default-nav-tabs` padding | `4/0/24/0` | `4/0/24/0` | `4/0/24/0` | `4/0/24/0` | `4/0/24/0` | `4/0/24/0` |
| filetto `.default-nav-tabs-container::after` | 1px `#C6C6C9` | idem | idem | idem | idem | idem |
| indicatore `li.active::after` | h 3.19, r `8/8/0/0`, `#0047BB`, `bottom:-8.08` | idem | idem | idem | idem | idem |

L'indicatore è largo **quanto il `<li>`** (151.172 su conti, 148.375 su documentale,
51.375 su glossario): è quindi largo `testo + 40`, e i 20+20 dell'`<a>` sono anche ciò che
dimensiona la sottolineatura blu. Cambiare 20 in 16 o 24 cambierebbe **anche** l'indicatore.

Una correzione a un'affermazione scritta nel template Code Connect
(`code-connect/navigation/tab-tab.figma.ts`): **a scorrere non è il contenitore, è la
`<ul>`**. Misurato su glossario a 375: `ul.default-nav-tabs` ha `overflow-x: auto`,
`scrollWidth 1378 / clientWidth 351`, `scrollLeft 116`; il `div.default-nav-tabs-container`
ha `overflow-x: visible` e `scrollLeft 0`. Il JS centra la linguetta attiva (item «f»
centrato a 188.7 su un viewport da 375).

## Stati: nessuno tocca il padding

`CSS.forcePseudoState` su `:hover`, `:focus`, `:active`, `:focus-visible`, a 375 e 1200,
con controllo positivo verificato in ognuna delle 8 combinazioni.

| stato | cosa cambia sull'`<a>` a riposo | padding |
|---|---|---|
| riposo | `color #0047BB`, `font-weight 400` | `12/20/12/20` |
| **attivo** (`li.active`) | `font-weight` **600**, colore invariato `#0047BB`, + `::after` blu | `12/20/12/20` — **invariato** |
| `:hover` | `color #0047BB → #4270E4` (su `li.active` **nessun cambiamento**) | invariato |
| `:focus` | come hover + `outline: 3px solid transparent` | invariato |
| `:active` | **identico al riposo** | invariato |
| `:focus-visible` | `outline: 3px solid #E47701` | invariato |

Quindi **lo stato non è un asse del padding**: i 200 figli d'istanza a 16 non sono
«lo stato selezionato misurato bene», sono sbagliati come il main.

## La famiglia verticale (per non confonderla con quella modellata in Figma)

`.vertical-nav-tabs` ha una geometria **completamente diversa**, e in Figma non è la
famiglia `tab/tab` (il template Code Connect emette `.default-nav-tabs`). Misurata su
scheda-default e brand × 6 larghezze (96 esemplari):

- **a xs (375 e 414) non rende affatto**: il `<ul>` sta in un `div.col-sm-4.hidden-xs` e
  misura 0×0. Al suo posto il kit mette un `<select class="self-select">`
  (`pills-light-infotabs.html:9-27`). Un componente Figma «verticale a xs» non avrebbe
  ancora.
- da sm in poi: `<li>` padding `3/0/3/0`, `margin-bottom 2`, h **46**;
  `<a>` padding **0**, h **40**, `border-radius .5rem`;
  **l'etichetta è lo `<span>` dentro l'`<a>`**, con
  `padding: .5rem .5rem .5rem 1.75rem` = **8 / 8 / 8 / 28** (96 misure su 96), 16/24
  semibold, sfondo `#F2F8FF` quando attivo o in hover sull'`<a>`.
- I 28 a sinistra fanno posto al pallino `li a span::before`.

Anche qui, **né 16 né 24** come padding orizzontale.

## Indice per valore (§6) — l'evidenza forte

Tutti i valori `padding-left|padding-right` osservati in tutta la famiglia tab, su 6
pagine × 6 larghezze, per ruolo:

| `pl \| pr` | ruoli | occorrenze |
|---|---|---|
| `0 \| 0` | contenitore orizz., `ul` orizz., **`li` orizz.**, `span.icon`, `ul` vert., `li` vert., **`a` vert.** | 24 + 24 + 210 + 36 + 12 + 96 + 96 |
| `20 \| 20` | **`a` orizzontale — l'etichetta** | **210** |
| `28 \| 8` | `span` verticale — l'etichetta verticale | 96 |
| `12 \| 12` | `div.col-sm-4` che ospita la lista verticale (è il gutter di colonna) | 12 |

**16 e 24 non compaiono: zero occorrenze su 828 rilevamenti.** Un numero che non compare
mai nel DOM è una prova più forte di uno che compare.

## Limiti di questa misura

1. **Misuro il kit, non Figma.** Non ho aperto il file Figma: che il main porti 24 e i 200
   figli 16 è un dato ricevuto, non verificato qui. Se «l'etichetta» in Figma fosse il
   `<li>` e non l'`<a>`, la risposta del kit sarebbe **0**, non 20 — ma il template
   `code-connect/navigation/atom-tab-tab-item.figma.ts` emette `<li><a …>Etichetta</a></li>`
   e chiama «etichetta» il contenuto dell'`<a>`, quindi il nodo interno è l'`<a>`.
2. **Sei pagine, non tutto il kit.** Sono tutte quelle che rendono `ul.nav-tabs` secondo
   il grep su `.shtml`/`.html`; un tab costruito da JS a runtime, o con classi diverse da
   `nav-tabs`, non sarebbe in questo censimento.
3. **Stati dinamici oltre a hover/focus non esplorati**: non ho simulato il click su una
   linguetta per verificare che il passaggio `active` avvenga davvero senza riflusso del
   padding; ho misurato la linguetta *già* attiva nel markup servito. Le due cose
   coincidono solo se il JS si limita a spostare la classe `active`.
4. **Il ramo `<button>` è misurato per regola, non per resa**: nel kit non esiste markup
   che lo istanzi, quindi ho la dichiarazione CSS (identico padding) ma nessun
   `getBoundingClientRect` a conferma.
5. **`.horizontal-nav-tabs` dichiarata morta** sulla base di grep su CSS/SCSS/markup: è un
   «non esiste» ottenuto per assenza, la forma di prova più debole. Il positivo che lo
   sostiene è che le 4 pagine di produzione usano tutte `.default-nav-tabs`.
6. Il **residuo 40.00** vale per l'`<a>` senza `white-space` speciale: tutte le etichette
   misurate stanno su una riga sola. Con un'etichetta che va a capo dentro l'`<a>` la
   scomposizione larghezza = 2×padding + testo non è più valida (l'altezza cambia, il
   padding no).
