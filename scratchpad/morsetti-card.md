# I morsetti della page Card (28/08)

Un **morsetto** è un `minWidth`/`maxWidth`/`minHeight`/`maxHeight` scritto su un nodo. In
questo file ha già prodotto quattro difetti — `a01`, `Card/picture/stretch`, `Card/bg/config-01`,
`scheda-default` — e la firma è sempre la stessa: **una geometria che non si lascia scrivere e
tutti i campi che tornano**, perché `overriddenFields` non li elenca mai.

**Esito: 208 morsetti, 64 letterali → 5.** Cancello a delta zero su tutte e quattro le parti
(167.922,6424 · 130.124,0096 · 129.016,3335 · 128.567,4197).

## Il predicato che ordina il lavoro non è «letterale»: è «morde»

166 dei 208 sono **legati a una variabile**, cioè hanno una ragione scritta. Dei 42 letterali
restanti il predicato utile è un altro: **il nodo è `FILL` e il genitore avrebbe più spazio?**
Se sì il morsetto morde ed è un difetto o una regola del kit; se no è inerte e si toglie senza
guardare nessuno. Su 43 `maxWidth` letterali: **29 mordevano, 14 erano inerti.**

## Le cinque classi, e come si chiudono

| classe | n | esito |
|---|---|---|
| `maxWidth` su TEXT | 27 | **tolti** — nel kit non esiste *nessuna* `max-width` su card, pannelli o intestazioni, e 508 non compare mai in `core.css`. 17 si sono allargati, **nessuno ha cambiato altezza** |
| morsetto su nodo `FIXED` | 17 | **tolti** — ridondanti per costruzione: su un nodo a larghezza fissa un `maxWidth` non decide niente |
| `minHeight` con ancora vera | 11 | **legati** a due token nuovi (sotto) |
| `minHeight 214` di `bg/stretch` | 2 | **tolti** — nessuna ancora (il kit dà `min-height: 166` al `.panel-wrap`, `core.css:9299-9303`, non 214 alla carta) e inerti (302 e 266) |
| `maxWidth` di `trendy/stretch` | 2 | **legato** alla ricetta di colonna |
| `maxHeight` dei `line-clamp` | 5 | **lasciati**: la ragione è nel nome del nodo, ed è il clamp del kit |

## I due token nuovi, e la variante che non aveva il minimo

- **`component/card/trendy/min-height` = 360 costante** (`.panel-cards-trendy`,
  `core.css:9464-9466`, nessuna media query). Legato alle 8 varianti di `trendy/single`.
- **`component/advantage-detail-spec/row/min-height` = 46 costante**
  (`#content-abstract .abstract-advantage.abstract-advantage-list .advantage-detail-spec`,
  `core.css:8822`). ⚠ La regola è **scopata** all'`abstract-advantage-list` — non vale per ogni
  `.advantage-detail-spec` del kit — e va scritto, perché il set ne è l'unico consumatore
  *oggi*.

> **Le due varianti `xs` di `trendy/single` non avevano il `min-height` che il kit dichiara
> costante.** L'incoerenza fra fratelli l'ha nominata legando le altre sei: sei con 360, due con
> `null`. È inerte — le xs rendono 526 sulla main e 518,62 su `home` — quindi legarla non muove
> un pixel; ma finché manca, il modello dice che a xs quel minimo non esiste, e non è vero.

## `trendy/stretch`: un letterale che è il valore di UNA banda

Il `maxWidth: 558` sul COMPONENT è **`tech/grid/width/content/col-6` a lg**. La card sta in
`col-xs-12 col-sm-6` (`home.shtml:365`), quindi la sua rampa è `743 · 348 · 458 · 558`, che il
file porta già come **`tech/grid/width/content/recipe/xs-12-sm-6`**. Legata: nessun numero
nuovo, e il morsetto smette di essere giusto per coincidenza a una banda sola.

> Il clamp era **inerte su tutti i consumatori** — a xs il genitore è 390, da sm le istanze
> portano un `maxWidth: null` — quindi la correzione è a costo zero *e* invisibile a ogni
> cancello. È la stessa forma del `FIXED` che coincide col kit: il rilevatore non è la misura,
> è la domanda «che cosa direbbe questa proprietà se la larghezza cambiasse?».

## Il solo che mordeva davvero

`call/default breakpoint=lg`, TEXT `label`: `maxHeight: 30` su un testo **`FILL` in verticale**,
dentro una riga alta 36. Un `FILL` verticale prende l'altezza dal genitore, quindi dichiarare
anche un tetto è contraddittorio — e il tetto vinceva. Tolto: la scatola passa a 36, cioè
all'altezza della riga, e le 200 altezze non si muovono (un testo `FILL` non guida la riga).

## Il giro esteso alle altre nove page (28/08)

Le due classi meccaniche generalizzano, e la ragione sta nel kit: in tutto `core.css` ci sono
**64 `max-width`** e **quasi tutte sono su immagini** (`picture img`, `.cart-promoimg`,
`.picture-offset img`). Sui TEXT ce ne sono **due sole** — lo `span[data-trim]` del breadcrumb
e `.ctrl-form-group label` — quindi «un `maxWidth` su un TEXT è un residuo d'autorazione» vale
per l'intero file, non per la sola page Card.

Applicato a tutte le page di libreria: **24 `maxWidth` da TEXT** (tutti su Section) e **12
morsetti ridondanti su nodi `FIXED`** (Foundations 8, Section 4). Cancello a delta zero.

> **Quattro TEXT hanno cambiato altezza e il cancello non si è mosso, ed è la stessa cosa.**
> Le `breakpoint=xs` di `.building-blocks/campaign-slide` avevano `maxWidth: 590` dentro un
> genitore da 709: tolto il tetto, `p` passa da 56 a 28 e `p-small` da 40 a 20, cioè da due
> righe a una. Sulle pagine però l'istanza è larga **390**, quindi il tetto era inerte lì e le
> altezze non si muovono. *La main di una banda rende alla larghezza di riferimento della
> banda, non a quella dei suoi consumatori: un morsetto può essere visibile sulla main e
> inerte ovunque.*

## Che cosa resta, e perché

**72 morsetti letterali**, in quindici gruppi. Due sono stati chiusi legandoli:

- **`component/pagination/item/min-width` = 32,8** (`min-width: 2.05rem`, `core.css:11476`,
  col commento del kit «fix multiple number»: una voce a due cifre non dev'essere più larga di
  una a una cifra). Legato alle 8 varianti di `.atom/pagination/{item,control}`.
- **`component/box-frame/min-height` = 66** (`4.125rem`, `core.css:11198-11202`) — la stessa
  misura della barra colorata `::before`, che rende il box quadrato quando il contenuto è
  corto. ⚠ **Solo 2 varianti su 8 ce l'avevano**: l'incoerenza fra fratelli, di nuovo, e di
  nuovo trovata legando. È inerte su tutte e otto (le altezze vanno da 66 a 154).

Gli altri tredici gruppi si dividono in tre mucchi, e vanno misurati prima di toccarli:

| mucchio | esempi | perché non ora |
|---|---|---|
| arredo della documentazione | Foundations `Description maxWidth=320` ×11, `minHeight=200` ×2 | non ha un'ancora nel kit **per costruzione**: è la colonna della tavola |
| ragione già nel nome | i 5 `maxHeight` dei `line-clamp`, il `maxWidth 743` del segnaposto Card Picture | dichiarati |
| **da misurare** | `text-area/text-area input minHeight=151.06` ×15, `box-message/default/small minHeight=53.6` ×4, `pill-showcase minHeight=270` ×6, `campaign-slide button-container maxWidth=448` ×8, `accordion/posteid-credentials panel minHeight=100` ×2, `hero-homepage maxWidth=818`, `abstract/registrazione-prelogin maxWidth=1199` | i **decimali** (151,06 · 53,6) sono la firma di una misura resa congelata, e i due **tetti di banda** (818, 1199) quella di un numero che non è una larghezza |

> **Un valore con due decimali su una scala di 4 non è una misura del kit: è un render
> congelato.** È lo stesso riconoscimento già pagato sul `paddingBottom: 16,84` di `carte`,
> dove il decimale era il debito di un atomo parcheggiato un tier più su.

## I dodici da misurare, misurati (28/08)

**Esito su tutto il file: 675 morsetti, 646 legati, 29 letterali.** Cancello a delta zero.

E l'ipotesi con cui avevo chiuso il giro precedente — «un valore con due decimali è un render
congelato» — **era sbagliata per metà**, e la misura lo dice in due casi su due:

| valore | verdetto | ancora |
|---|---|---|
| `text-area` **151,06** ×15 | **vero** | è l'altezza INTRINSECA di `<textarea rows="6">`. Il CSS non dichiara nessun `min-height` (calcolato: `0px`) e il DOM rende `151.062px`, **identico a 414 e a 1334**, perché dipende dalle righe e non dalla larghezza |
| `box-messages-small` **53,6** ×4 | **vero** | `min-height: 3.35rem` (`core.css:11411`); `getComputedStyle().minHeight` risponde letteralmente `53.6px` |
| `pill-showcase` **270** ×6 | **vero** | `min-height: 270px !important` sui due wrap (`:9573-9578`) e `min-height: 270px` sul `.picture-wrap` (`:9599-9604`) |
| `campaign-slide button-container` **448** ×8 | **falso** | `maxWidth: none` sul `.btn-container` della campagna a **tutte e quattro** le bande: è un residuo d'autorazione. Tolti |

> **In un kit scritto in `rem`, un decimale è tanto la firma di un render congelato quanto la
> conversione fedele di una misura.** `3.35rem` fa 53,6 e `2.05rem` fa 32,8: sono valori del
> kit, scritti in decimali perché la base è 16. Il discriminante non è la forma del numero —
> è la ricerca nel CSS, e costa un `grep`. Avevo messo i decimali in cima alla lista dei
> sospetti e tre su quattro erano innocenti.

Tre token nuovi, uno per valore vero: `component/text-area/min-height`,
`component/message/small/min-height`, `component/pill-showcase/column-min-height`. Venticinque
nodi legati, **zero mossi**.

## I quattro che restano nominati

- **`hero-homepage breakpoint=sm maxWidth=818`** e **`abstract/registrazione-prelogin
  breakpoint=md maxWidth=1199`**: 818 e 1199 **non sono larghezze, sono confini di media
  query** — `@media (min-width:768px) and (max-width:818px)` (`core.css:7475`) e il tetto della
  banda md (`:536`). È la stessa classe di `slider-width`, che a xs portava 743. Qui però il
  valore è **portante sulla tela**: tiene la variante alla larghezza massima della sua banda,
  che è l'informazione giusta espressa con la proprietà sbagliata. Da convertire in una
  larghezza dichiarata, non da togliere.
- **`accordion/posteid-credentials panel minHeight=100`** ×2: il numero è giusto — il kit rende
  **100 a xs·sm e 84 da md** — ma il meccanismo no. Nel kit `min-height` è `0` e i 100 li fa un
  **`padding-bottom: 48`** (`16/16/48/16` a xs, `16/32/48/32` a sm, `24/32/24/32` da md), con
  la riga dello stato delle credenziali dentro quello spazio. Con un titolo più lungo il kit
  cresce mantenendo i 48, Figma smette solo di clampare: **la differenza si vede solo col
  contenuto che oggi non c'è**. È un rifacimento del nodo, non uno scambio di clamp.
