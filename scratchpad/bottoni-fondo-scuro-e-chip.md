# I bottoni su fondo scuro, e l'icona delle chip (26/08)

Due commenti Figma dello stesso mattino, tutti e due sulla page **Action** — cioè non su una
schermata, ma sulle **famiglie**. Nessuno dei difetti trovati muove un pixel: il cancello
delle 200 altezze è **557.152,8827 prima e dopo ogni passo**.

- **1900207232** — «le icone qui sono da togliere?», pin sul `Vector` dentro
  `.atom/button-group/chip/single · State=hover, Selected=true, shape=default`.
- **1900189433** — «rivedere questa cosa dei bottoni su sfondo scuro per essere il più
  possibile aderenti al kit. Anche le categorie /on-light che poi hanno mode dark… non è
  chiaro», pin sul `motion · ripple` dentro il blocco `button — on dark (Theme=dark)`.

---

## 1. Le chip: l'icona non va tolta, va spenta di default

**Il kit ce l'ha, e lo showcase la nomina**: `pills-light-genericform-otherelements.html`
ha quattro blocchi — «Radio switch» / «Radio switch with icon», «Checkbox switch» /
«Checkbox switch with icon». Quindi il BOOLEAN `Has icon` è il carrier giusto e la famiglia
resta. Sonda: `scratchpad/sonda-chip-icona.mjs` (showcase × 4 larghezze).

**Fatti del kit da non ri-derivare** (`core.css:5843-5911`, niente varia col breakpoint):
altezza **35,02**, padding **2/20**, raggio **30**, bordo 1px `#0047BB`, testo
**14/29,008 peso 600**. Base bianca testo blu; `:hover` pieno `#4270E4` testo bianco;
`:checked` pieno `#0047BB` testo bianco. Icona guida **24×24 con `margin-right: 8`**, fill
uguale al colore dell'etichetta. `.switch-round` → `min-width: 2.19rem` (35,04), padding 2,
testo centrato, nessuna icona.

**E un fatto che il modello non aveva**: spuntando un checkbox il kit **spegne** l'icona
guida — `.switch input[type=checkbox]:checked + .lever .icon { display: none }`
(`core.css:5908`) — e mette il ✓ al suo posto: `padding-left: calc(3.5rem − .5px)` = **55,5**
con l'`::after` 24×24 a `left: 20` (`:5884`). Non è un'aggiunta, è una **sostituzione**.

Quattro correzioni:

| | prima | dopo | perché |
|---|---|---|---|
| `Has icon` default | `true` | **`false`** | 125 consumatori su 125 lo scrivevano a `false` |
| icona guida di `single` | `dettaglio/010a-check-m` | **`048a-savings-m`** | sul radio il kit non inietta mai il ✓ |
| gap icona ⇄ etichetta | 4 | **8** | `margin-right: 8` sull'`.icon` |
| `button-group/chip · Selection=multiple` | 3 chip con l'icona accesa | spente | `Selection=single` le aveva già spente |

> **Quando ogni consumatore corretto sovrascrive la stessa cosa, l'override non è una scelta
> editoriale: è la firma di una main sbagliata.** 125 su 125 a `false`, e il default a `true`:
> ogni nuovo consumatore nasceva con un'icona che il kit non ha e doveva spegnerla a mano.

> **Il difetto che si vedeva era il glifo, non la presenza.** L'icona guida era la SPUNTA,
> cioè lo stesso disegno che il kit usa per il `:checked` del checkbox — su una chip
> `Selected=true` si legge come «il radio ha il flag». E i portatori erano **due e in
> disaccordo**: la property `Leading Icon Type` diceva `000a-placeholder-c`, il nodo portava
> uno `swapComponent` sul check, e vince il nodo. È la trappola della X dell'header, di nuovo.

> **Il selettore per nome trova oggetti diversi in famiglie gemelle — terza volta.** Il primo
> censimento cercava un nodo chiamato `icon` e concludeva che `multiple` avesse una property
> **orfana** (dichiarata e senza nodo). Falso: il nodo c'è, e si chiama come l'icona
> (`dettaglio/062a-my-location-m`). L'unica cosa vera di quella diagnosi — che su `Checked=true`
> il nodo non c'è — non era un difetto ma **il kit**, ed è ora scritta nella descrizione.

---

## 2. I bottoni su fondo scuro: il meccanismo è giusto, il nome dice il falso

**Il kit non ha una famiglia «on light» e una «on dark».** Ha le stesse classi
(`.btn-primary` · `.btn-secondary` · `.btn-default`) la cui vernice la commuta un **antenato**
`.mode-light` / `.mode-dark`. Cioè, esattamente, un **tema** — che è quello che la collection
`Theme` (light|dark) già modella. Sonda: `scratchpad/sonda-btn-dark.mjs`.

La prova sta in una riga della stessa pagina: su `landing` a 1334, `btn btn-responsive
btn-primary` rende `#FFF` su `#0047BB` fuori e **`#0047BB` su `#FFF`** dentro `.mode-dark`.
Stessa classe, due antenati, unica variabile. Figma con `Theme=dark` rende `#FFFFFF` /
`#0047BB`: **combacia**.

Contratto completo (`core.css:10069-10086`, `:10111-10123`, `:10146-10192`, `:10260-10275`):

| classe | chiaro | scuro |
|---|---|---|
| `.btn-primary` | fondo `#0047BB` · testo `#FFF` · svg `#FFF` | fondo **`#FFF`** · testo **`#0047BB`** · svg `#0047BB` |
| `.btn-secondary` | fondo `#FFF` · bordo `#0047BB` · testo `#0047BB` | fondo **transparent** · bordo `#FFF` · testo `#FFF` |
| `.btn-default` | trasparente · testo `#0047BB` | trasparente · testo **`#FFF`** |

E due cose che il modello non aveva: in scuro **hover e active di primary e secondary tornano
al fondo `#4270E4`** con testo bianco (la regola `.mode-dark` tocca solo `color` e
`box-shadow`, il fondo resta quello di `.btn-*:hover`); e `.btn-default` in scuro
**acquista** un bordo bianco su hover/focus/active.

### Il ripple, che è il nodo su cui l'utente ha messo il pin

`core.css:712-752`, iniettato da `poste-it.js:560-594` su `mouseup`. Anello 140×140, bordo 20,
raggio 140, `opacity: 0` a riposo — si vede solo durante gli 1100 ms di `pulse`. Colore:
**`.ripple` base è `#FFF` a entrambi i temi**; **solo** `.btn-default > .ripple` vale
`#4270E4`, che diventa `#5D5E61` dentro `.concept-b`/`.panel-cards-trendy` non scuri e `#FFF`
sotto `.mode-dark`. Il JS lo esclude da `.btn-cta`, `.btn-link`, `.back-side-panel`,
`[disabled]` e `[readonly]`.

| famiglia | Figma | kit | fatto |
|---|---|---|---|
| `button/default` `Type=secondary` (6) | `#4270E4` | `#FFF` | legate a `color/interaction/default/border/inverted` |
| `button/default` `Type=primary` (6) | `#FFFFFF` letterale | `#FFF` | legate allo stesso token |
| `button/text/default` (12) | `#4270E4` letterale | `#4270E4` / `#FFF` | creata **`Theme · component/button/ripple`** e legate |
| `button/text/on-concept` (12) | `#FFFFFF` | `#5D5E61` | legate a `color/neutral/40` |

> **L'incoerenza fra fratelli ha nominato il primo dei tre senza bisogno del kit**: dentro
> `button/default`, sei varianti avevano `#4270E4` e sei `#FFFFFF`. Il kit è servito solo a
> dire **quale** delle due era giusta — ed era quella che sembrava l'eccezione.

Il modello era invece **già corretto sulla presenza**: nessun ripple sulle varianti
`State=disabled` di tutte e quattro le famiglie, nessuno su `link/default` (`.btn-link`),
nessuno su `button/icon` (icon-only del kit = `.btn-cta`). Sono esattamente le esclusioni del
JS, e nessuno le aveva scritte.

### Che cosa NON è stato fatto, e perché

Il rename `button/default/on-light` → `button/default` e `button/icon/on-light` →
`button/icon`. Rinominare un set **non cambia gli id**, quindi istanze e template Code Connect
(che legano per `url=`) non se ne accorgono — ma restano **~20 file in `code-connect/`** col
vecchio nome nel **percorso** (`button-default-on-light.figma.ts` …), e lasciarli farebbe
divergere i due vocabolari, che è il difetto che si sta correggendo. È una decisione di
vocabolario del design system: proposta nel thread, non eseguita.

> **`button/text/on-concept` non è un tema e va tenuta separata.** La sua ancora è
> `.concept-b:not(.mode-dark) .btn-default` (`core.css:10064`): il ramo **non scuro** dentro
> `concept-b`, cioè un antenato, non una modalità di colore. Per questo il suo ripple è
> `#5D5E61` **costante** e non segue `Theme`.

⚠ Corretta anche un'etichetta stantia sulla tavola: il riquadro si chiamava
`button/text/on-white` e il set si chiama `button/text/default` da tempo.
