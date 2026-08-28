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
