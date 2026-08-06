# `.btn-link` misurato dal DOM — riferimento per la famiglia Figma `link/default`

Data: 2026-08-05. Misura kit-side, nessuna modifica a Figma proposta qui.

---

## 1. Metodo

| voce | valore |
|---|---|
| sorgente | `kit_posteit_current/`, pagine `.shtml` con include SSI risolti da `tools/ssi_inline.py` (prefisso `__k1_`) |
| pagine | **tutte e 54** le pagine sotto `pages/` — 50 di produzione + 4 di vetrina (`ui-elements-*`) |
| server | `python3 -m http.server 8077` dentro `kit_posteit_current` |
| motore | Chromium `/opt/pw-browsers/chromium-1194/chrome-linux/chrome` via `playwright-core` |
| larghezze | **375, 414, 768, 992, 1200, 1334** (+ 767 e 991 nella sonda di soglia) |
| strumento | `getComputedStyle` + `getBoundingClientRect` + `Range` su ogni nodo di testo; CDP `CSS.getMatchedStylesForNode` per la cascata; CDP `CSS.forcePseudoState` per `:hover` / `:focus` / `:focus-visible`; screenshot d'elemento a `deviceScaleFactor: 4` e scansione pixel |
| controlli | font Inter verificato caricato su **tutte** le 324 combinazioni pagina×larghezza (`document.fonts`); nessuna sonda con `catch` silenzioso; 0 pagine fallite su 324 |

Ogni elemento è misurato **da solo** (nessun confronto fra fratelli): il kit ha una regola
sui fratelli, `.btn + .btn-xs.btn-default:not(.btn-cta)` (`core.css:9974`), che si vede
nei dati (§5).

---

## 2. Risposta secca

1. **L'altezza resa è 24 px. Sempre.** 1 764 letture rese (289–297 esemplari × 6 larghezze),
   54 pagine: **il valore 24 compare in tutte, nessun altro valore compare mai.**
   Il 28 di Figma non esiste nel kit a nessuna larghezza, su nessuna combinazione di classi.
2. Il 28 è però **spiegabile**: il kit ha `height: 1.5rem` **e** `padding: 2px 0` insieme, con
   `box-sizing: border-box` (`bootstrap.css:1070`, `* { box-sizing: border-box }`). 24 è la
   scatola **totale**, padding compreso; il contenuto è 20. Figma, che somma il padding
   all'esterno, dà 24 + 2 + 2 = **28**. La differenza non è un valore sbagliato: è il modello
   di scatola.
3. **Il padding 2px non viene da `.btn.btn-link`** — quella regola dice `padding: 0`
   (`core.css:10323`) — ma da `.btn-xs.btn-default:not(.btn-cta)` (`core.css:9971`), che vince
   per specificità (0,3,0 contro 0,2,0). Il `border-radius: 0` di `.btn.btn-link` vince invece
   perché è `!important`. Verificato chiedendo la cascata al motore, non deducendola.
4. **Il kit taglia il testo.** Contenuto 24 (line-height) dentro una scatola-contenuto di 20,
   con `overflow: hidden` da `.btn` (`core.css:9945`): `scrollHeight` = 26 contro
   `clientHeight` = 24, e sullo screenshot 4× l'accento di «più» è **mozzato in cima**
   (inchiostro da y = 6.00 a y = 22.00 su 24 di scatola).
5. **Icona: 24×24, gap 4 px — ma solo quando l'icona precede il testo.** Il 4 è il
   `margin-right: .25rem` di `.btn .icon` (`core.css:9998-9999`). Quando l'icona **segue** il
   testo quel margine è in coda e **il gap misurato è 0.00**: l'icona tocca il testo, e il
   bottone è 4 px più largo del necessario. Solo con `.ms-1` in più il gap posteriore è 4.
6. **Focus: sì, c'è un anello, ma solo `:focus-visible`.** `outline: 3px solid #E47701`,
   `outline-offset: 0` → l'anello cade **immediatamente fuori** dalla scatola 24, senza stacco.
   Su `:focus` da mouse l'outline è **3px solid transparent** con `outline-offset: -2px`:
   dichiarato ma invisibile. Su `.stretched-link` l'anello **non è sull'elemento**: si sposta
   sul `::after`, cioè sull'intera card (misurato 347.33 × 98 contro un bottone di 28 × 24).
7. **Nessuna dipendenza dal breakpoint.** Nessuna regola `@media` tocca `.btn-link` in tutto
   il CSS del kit; padding, altezza, font, raggio, colore sono identici a 375 e a 1334.
   Le uniche differenze fra larghezze sono `hidden-*/visible-*` (quanti esemplari sono resi:
   289 a xs, 297 a lg).

---

## 3. Censimento: dove sta `.btn-link` nel kit

**Markup**: 89 occorrenze di `class="… btn-link …"` in 28 file (16 include + 12 pagine).
Le combinazioni scritte a mano:

| combinazione nel markup | n |
|---|---|
| `btn btn-xs btn-default btn-link` | 32 |
| `… btn-link m-0` | 12 |
| `… btn-link stretched-link` | 11 |
| `… btn-link collapsed show-more` | 9 |
| `… btn-link m-0 stretched-link` | 7 |
| `… btn-link collapsed show-more m-0` | 5 |
| `… btn-link m-0 mt-1 mt-sm-0` | 4 |
| `btn btn-default btn-link mb-0` (**senza `btn-xs`**) | 2 |
| altre (mb-0/pb-0/me-3, hidden-*/visible-*, show-details) | 7 |

**Reso** (a 1200): **297 esemplari** — 271 su **50 pagine di produzione**, 26 su 4 pagine di
vetrina. Tre esemplari stanno su *tutte* e 54 le pagine: sono i CTA del box assistenza
(`includes-da/object/cards-wizard-01.html` → «Chatta ora», «Richiedi contatto», «Chiama»).

**Tag** (a 1200, resi): `a` 259, `button` 36, `label` 2. Il tag non cambia nessuna misura
(coerente con `scratchpad/kit-misure-tag-a-button.md`).

Pagine con la maggiore concentrazione: `private/myposte/index` 29, `bpol/conti` e `bpol/carte`
24 ciascuna, `myposte/profilo` 16, `myposte/bacheca` 14, `iniziative/posteid` 11.

---

## 4. La scatola, misurata

Firma unica su 551 letture della sonda fine (10 pagine × 6 larghezze):

| proprietà | valore reso | regola |
|---|---|---|
| `getBoundingClientRect().height` | **24** | — |
| `offsetHeight` / `clientHeight` | 24 / 24 | — |
| `scrollHeight` | **26** (480 letture), 28 (56), 25 (15, con `.pb-0`) | il contenuto sborda e viene tagliato |
| `getComputedStyle().height` | `24px` | `.btn.btn-link` `height: 1.5rem` — `core.css:10328` |
| `box-sizing` | `border-box` | `*` — `bootstrap.css:1070` |
| `padding` | **2px 0px** (1 737 letture su 1 764) | `.btn-xs.btn-default:not(.btn-cta)` — `core.css:9971` |
| `border` | `0px none` | `.btn.btn-link` `border: none` — `core.css:10327` |
| `border-radius` | **0px** | `.btn.btn-link` `border-radius: 0 !important` — `core.css:10329` |
| `line-height` | **24px** | `.btn.btn-link` `1.5rem` — `core.css:10326` |
| `font-size` | **16px** | `.btn.btn-link` `1rem` — `core.css:10324` |
| `font-weight` | **600** | `.btn.btn-link` `600 !important` — `core.css:10325` |
| `color` | **#0047BB** (1 740 letture) | `.btn-default` — `core.css:10057-10062` |
| `color` | **#1A1C1E** (24 letture) | `#content-navbar .navbar .nav > li a` — `core.css:8476-8478` |
| `display` | `inline-flex` (513) / `flex` (30) / `block` (8) | `.btn` — `core.css:9943` |
| `align-items` | `center` | `.btn` — `core.css:9944` |
| `justify-content` | `normal` | — |
| **`gap`** | **`normal` — non esiste** | il kit non usa `gap` su `.btn` |
| `white-space` | `nowrap` | `.btn` — `bootstrap.css:3015` → **il testo non va mai a capo** |
| `overflow` | `hidden` | `.btn` — `core.css:9945` |
| `text-decoration` | `none` a riposo | `a.btn` — `core.css:9948-9951` |
| `margin` più frequente | `8px 0 0 0` (1 104) | `.btn` `margin-bottom: 8px` (`core.css:9941`) + `.btn-container .btn:first-child:nth-last-child(1) { margin-top: 8px }` |

### La cascata, letta dal motore

`CSS.getMatchedStylesForNode` su `a.btn-link` di `scheda-default`, in ordine di precedenza
crescente (gli ultimi due sono quelli che decidono):

```
… .btn-xs                          { padding:2px 20px; line-height:1.875rem; height:auto }
… .btn-default                     { background:transparent; border-color:transparent; color:#0047bb }
… a.btn, fieldset a.btn            { text-decoration:none }
… .btn.btn-link                    { padding:0; font-size:1rem; font-weight:600!important;
                                     line-height:1.5rem; border:none; height:1.5rem;
                                     border-radius:0 !important }
… .btn-xs.btn-default:not(.btn-cta){ border-radius:.625rem; padding:2px 0px }   ← vince sul padding
```

`:not()` conta il proprio argomento nella specificità: `.btn-xs.btn-default:not(.btn-cta)` è
(0,3,0), `.btn.btn-link` è (0,2,0). **L'ordine nel file non c'entra** — 10322 viene dopo 9967 e
perde lo stesso. Il raggio si salva solo grazie all'`!important`.

> Conseguenza pratica: chi legge `.btn.btn-link { padding: 0 }` e conclude «padding zero»
> sbaglia di 4 px in altezza-contenuto. Il DOM dice `2px 0px`.

### I 27 casi di padding diverso — è la regola sui fratelli

| padding reso | letture | dove | perché |
|---|---|---|---|
| `2px 0px 2px 0px` | 1 737 | ovunque | `core.css:9971` |
| `2px 4px 2px 4px` | 9 | `posteit/menu`, `ui-elements-form` | **`.btn + .btn-xs.btn-default:not(.btn-cta) { padding: 2px 4px }`** — `core.css:9974` |
| `2px 4px 0px 4px` | 6 | `myposte/bacheca` | stessa regola + `.pb-0` |
| `2px 0px 0px 0px` | 9 | `myposte/bacheca` | `.pb-0` (`core.css`, utility) |
| `0px 0px 0px 0px` | 3 | `posteit/menu`, `btn btn-default btn-link mb-0` | **senza `.btn-xs`**: `.btn-xs.btn-default…` non matcha, resta `padding: 0` di `.btn.btn-link` |

Il secondo e il terzo caso sono la prova diretta che **un `.btn-link` misurato accanto a un
altro `.btn` non è lo stesso bottone**: preceduto da un fratello `.btn` guadagna 8 px di
larghezza. L'altezza resta 24 in tutti e cinque i casi.

---

## 5. L'icona e lo spazio

`.icon` è uno `<span>` 24×24 (`core.css:7799-7804`, `height/width: 1.5rem`) che contiene un
`<svg>` 24×24 (`core.css:7806-7809`), con tetto `max-height/max-width: 1.5rem` da
`.btn .icon svg` (`core.css:10004-10008`).

Lo spazio **non è un `gap`** (`gap: normal` su tutti gli esemplari) e **non è lo spazio della
stringa** (in un `inline-flex` lo spazio in coda al nodo di testo viene rimosso a fine riga):
è il **margine dell'icona**.

| forma | letture | margine icona | **gap misurato testo↔icona** | esempio |
|---|---|---|---|---|
| icona **prima** del testo, `.icon` | 230 | `mr 4`, `ml 0` | **4.00** | `scheda-default`, «Scopri di più» |
| icona **prima**, `.icon.me-1` | 24 | `mr 4`, `ml 0` | **4.00** | `login`, «Registrati» |
| icona **dopo** il testo, `.icon` | 150 | `mr 4`, `ml 0` | **0.00** | `login`, «Vedi il tuo profilo» |
| icona **dopo**, `.icon.ms-1` | 39 | `mr 4`, `ml 4` | **4.00** (3.99 in 1 caso) | `myposte/index` |
| senza icona | 108 | — | — | |

`.me-1` (`core.css:1922-1924`) vale `margin-right: .25rem !important`: **ripete** il valore che
`.btn .icon` porta già, quindi non cambia niente. `.ms-1` (`core.css:1986-1988`) è
`margin-left: .25rem !important` ed è **l'unico modo in cui il kit ottiene 4 px di spazio a
sinistra di un'icona in coda**. `.m-0` (`core.css:1778-1780`) azzera entrambi → gap 0 su
entrambi i lati.

**Aritmetica della larghezza, verificata**: su 443 esemplari con esattamente un'icona e un run
di testo, `rect.width − (padding + testo + icona + margini) = 0.00` in **442 casi**
(l'unico scarto, −13.11, è un esemplare con due nodi di testo di cui uno nascosto).
Cioè la larghezza è esattamente `padding-l + [icona + mr] + testo + padding-r` — e nella forma
«icona dopo» quei 4 px di `margin-right` sono **spazio bianco in coda**, non separazione.

> Quindi: nella forma «testo poi icona», il kit rende **testo|icona attaccati** e 4 px di aria
> a destra dell'icona. È il rovescio esatto della trappola già annotata in CLAUDE.md sullo
> spazio finale troncato: qui l'ambiguità è dal lato del kit, non di Figma.

---

## 6. Gli stati

Misurati con `CSS.forcePseudoState`, aspettando 700–900 ms (oltre l'eventuale `transition`)
e rileggendo dopo il rilascio per escludere il fotogramma zero. Controllo positivo:
`input.form-control` sulla stessa sessione passa da bordo `#1A1C1E` a bordo `#0047BB` +
outline `3px solid #E47701` → lo strumento **attiva davvero** qualcosa.

| stato | outline | offset | text-decoration | color | scatola |
|---|---|---|---|---|---|
| riposo | `0px none` | 0 | `none` | `#0047BB` | 123.97 × 24 |
| `:hover` | `0px none` | 0 | **`underline`** | **`#4270E4`** | invariata |
| `:focus` (mouse) | **`3px solid transparent`** | **−2px** | `underline` | `#0047BB` | invariata |
| `:focus-visible` (tastiera) | **`3px solid #E47701`** | **0px** | `underline` | `#0047BB` | invariata |
| dopo rilascio | `0px none` | 0 | `none` | `#0047BB` | invariata |

Un `el.focus({focusVisible:true})` reale dà lo stesso risultato del forzato
(`:focus-visible` matcha, `document.activeElement` è l'elemento): il ring arancione **è** lo
stato da tastiera.

Regole coinvolte:

| effetto | regola | file:riga |
|---|---|---|
| anello arancione | `*:focus-visible, a:focus-visible:not(.stretched-link), .btn:focus-visible, … { outline-color:#E47701; outline-width:3px; outline-style:solid; outline-offset:0 }` | `core.css:1417-1441` |
| anello **spento** col mouse | `*:focus:not(:focus-visible), … { outline-color: transparent !important }` | `core.css:1394-1415` |
| `outline-offset: −2px` residuo | `.btn:focus, … { outline: 5px auto -webkit-focus-ring-color; outline-offset:-2px }` | `bootstrap.css:3031-3039` |
| underline su focus | `.btn-link:hover, .btn-link:focus { color:#23527c; text-decoration:underline; background:transparent }` | `bootstrap.css:3404-3409` |
| underline + `#4270E4` su hover | `.btn.btn-link:hover { text-decoration: underline !important; color:#4270e4 }` | `core.css:10332-10335` |
| underline generico sui link | `a:hover, a:focus { color:#4270e4; text-decoration:underline }` | `core.css:153-157` |
| `::after` di hover soppresso | `.btn.btn-link:hover::after { display:none }` | `core.css:10337-10339` |

**`outline-offset: 0`** significa che l'anello parte esattamente dal bordo della scatola 24 e
cresce **verso l'esterno** per 3 px: nessuno stacco, nessun inset. Il rettangolo dell'anello
è quello del `getBoundingClientRect` (larghezza inclusa l'aria di 4 px dell'icona in coda,
§5).

### `.stretched-link` — l'anello cambia bersaglio

| | outline sull'elemento | outline sul `::after` | box del `::after` |
|---|---|---|---|
| riposo | `0px none` | `0px none` | 347.33 × 98 |
| `:focus-visible` | **`0px none`** | **`3px solid #E47701`, offset 0** | 347.33 × 98 |

Cioè: su un `.btn-link.stretched-link` di **28 × 24** l'anello di focus disegna il perimetro
della **card intera**. Regole: `a.stretched-link:focus, a.stretched-link:focus-visible
{ outline: none }` (`core.css:1356-1360`) spegne l'anello sull'elemento, e
`a.stretched-link:focus-visible::after` (`core.css:1419`) lo riaccende sullo pseudo-elemento.
Il `::after` è misurato anche a riposo (`position: absolute`, 347×98 / 655×98 / 362×294 a
seconda della card).

---

## 7. Il taglio verticale, misurato al pixel

Screenshot d'elemento a `deviceScaleFactor: 4` di `a.btn-link` («Scopri di più») su
`scheda-default`, viewport 1200 → immagine 496 × 100 px = **124 × 25 CSS** (l'ultima riga è
bordo dello screenshot).

- inchiostro presente **da y = 6.00 a y = 22.00** CSS;
- la prima riga con inchiostro ne ha **5 px** e non 0: è l'accento grave di «ù» **già tagliato**
  (una `ù` a Inter 16/24 dovrebbe cominciare più in alto);
- `scrollHeight` 26 contro `clientHeight` 24 conferma i 2 px sotto; `align-items: center`
  distribuisce lo sbordo 2 sopra + 2 sotto.

Cioè: la scatola resa è 24, ma **il line-box del kit è 28 e viene ritagliato**. È lo stesso 28
che Figma mostra — con la differenza che il kit lo nasconde e Figma lo espone.

---

## 8. Variazione fra esemplari e fra larghezze

**L'altezza non varia mai.** Da cosa dipendono le altre differenze:

| cosa varia | da cosa dipende | non dipende da |
|---|---|---|
| padding orizzontale (0 / 4) | presenza di un fratello `.btn` che lo precede (`core.css:9974`) | larghezza |
| padding verticale (2+2 / 2+0 / 0+0) | `.pb-0`, e la presenza di `.btn-xs` | larghezza |
| colore (#0047BB / #1A1C1E) | **antenato**: dentro `#content-navbar .navbar .nav > li` (`core.css:8476`) | larghezza, `mode-*` |
| gap testo↔icona (4 / 0) | **ordine** icona/testo nel markup, `.ms-1`, `.m-0` | larghezza |
| quanti esemplari sono resi (289…297) | `hidden-xs/sm`, `visible-md/lg` | — |
| larghezza totale | lunghezza della stringa (mai a capo: `white-space: nowrap`) | — |

Superfici su cui `.btn-link` è reso, con il colore risultante:

| superficie dipinta | colore del link | letture | dove |
|---|---|---|---|
| `#FFFFFF` | `#0047BB` | 1 461 | ovunque |
| `#FDFDFD` | `#0047BB` | 93 | myposte, gamma |
| `#F2F8FF` (box-cyan) | `#0047BB` | 162 | form-generic, bpol |
| `#EEDC00` (navbar/`bg-yellow`) | `#0047BB` (card servizio) / **`#1A1C1E`** (navbar) | 36 / 24 | myposte |
| `#FFE9E5` (box-danger) | `#0047BB` | 6 | ui-elements-form |

Nessuna di queste superfici cambia altezza, padding, raggio o peso: **la superficie tocca solo
il colore**, e solo tramite l'antenato `#content-navbar`.

---

## 9. Limiti di questa misura

- **Non ho misurato il tema scuro applicato a `.btn-link`.** `#content-navbar.mode-dark .navbar
  .nav > li a { color: #fff }` (`core.css:8491-8492`) esiste, ma nelle 54 pagine servite
  nessun `.btn-link` è finito sotto quel selettore: è un ramo **non renderizzato dal kit**, non
  un ramo che ho verificato assente.
- **Stati non misurati**: `:active`, `[disabled]`, `.disabled`, `:visited`. Nel markup non
  compare nessun `.btn-link` disabilitato, quindi non ho un caso positivo su cui misurarli, e
  un forzato senza caso positivo non prova niente.
- **Il taglio verticale è dimostrato su un esemplare** (Inter 16/600, «Scopri di più»,
  scansione pixel a 4×). Non ho ripetuto la scansione su ogni glifo/etichetta: `scrollHeight`
  26 su 480 letture è la prova generale, lo screenshot è la prova visiva puntuale.
- **Le altezze di riga interne al `::after` di `stretched-link` non sono state modellate**:
  ho misurato il box (347×98, 655×98, 362×294, 556×188…) ma il perimetro dipende dalla card
  ospite, non dal link, e non l'ho censito card per card.
- **Le pagine sono servite inlinate** (`__k1_*`): gli include sono risolti staticamente e il
  JS gira, ma nessuno stato dipendente dallo scroll o da interazione (accordion aperto,
  `show-more` espanso) è stato attivato. I `.btn-link` con `.collapsed.show-more` sono
  misurati **nello stato chiuso**; l'etichetta alternativa («Nascondi dettagli») è nel markup
  ma non resa.
- **`.btn-link` in `<label>`** (2 esemplari): misurati come gli altri, ma non ho verificato se
  il `for` cambia qualcosa in interazione.
- Il conteggio «297 esemplari» è **per pagina servita**: gli stessi tre CTA del box assistenza
  sono contati 54 volte perché l'include è su 54 pagine. La popolazione di *markup distinto*
  è 89 occorrenze in 28 file.
- **Non ho verificato Code Connect**: se il template che emette `link/default` ripete o meno
  le misure qui sopra è fuori dal perimetro di questa sonda.
