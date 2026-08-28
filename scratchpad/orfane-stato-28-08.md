# Le orfane, rifatte da capo il 28/08 — 45, e come si dividono

Il censimento del 27/08 dava «104, poi 102, poi 39 dopo il triage». Rifatto oggi da zero
sui **quattro carrier** (alias fra variabili · stili · nodi delle page di libreria · nodi
dei 200 frame di pagina, `componentProperties` comprese), su **329 candidate**
`component/*` e `tech/*` non ancora deprecate: **284 consumate, 45 orfane.**

## Il protocollo, e perché ora si rifà in quattro comandi

La passata sui 200 frame con `skipInvisibleInstanceChildren = false` **non sta in una sola
`use_figma`**: 100 frame vanno in timeout, 50 no. Si spezza in quarti e si accumula in
`figma.root.setSharedPluginData('orfane', 'p0', …)` — così le quattro risposte non si
ricuciono a mano, che è la regola di questo repo.

> ⚠ **E una `use_figma` andata in timeout aveva applicato tutto.** La chiamata sui quarti
> 1+2 è morta a 60s; la lettura successiva dava **284** dove la precedente aveva scritto
> 281. Siccome la scrittura è l'ultima istruzione, quei tre nomi in più **provano** che la
> chiamata era arrivata in fondo e si era persa solo la risposta. È la regola già scritta
> (*dopo un errore si rilegge lo stato, non si ri-esegue alla cieca*) vista dal lato in cui
> lo stato stesso dà la prova.

## Come si dividono le 45

| gruppo | n | che cosa se ne fa |
|---|---:|---|
| già marcate in un giro precedente | 10 | niente |
| **orfane per COSTRUZIONE, dichiarate oggi** | **11** | niente, e ora lo dicono |
| **deprecate oggi** | **3** | doppioni superati |
| in misura kit-side | ~10 | decidono i numeri |
| da misurare | ~11 | prossimo giro |

### Le undici orfane per costruzione — si dichiarano, non si deprecano

Sette sono **tagli di colonna** (`tech/grid/width/{container,content}/col-{1,5,8,9,11}`) e
quattro sono **valori di prototipazione** (`tech/viewport/default-height`,
`tech/container/default-width`, `tech/breakpoint/infix`,
`tech/grid/column-count/simplified`).

> **Il conteggio dei consumatori non è un criterio per una famiglia che è una TABELLA.**
> `tech/grid/width/*` è col-1 … col-12 in due versioni: che solo alcuni tagli abbiano un
> consumatore è la norma, come per un gradino di scala che nessuno usa ancora. Deprecare
> `col-5` perché nessuna pagina fa un taglio da 5 colonne romperebbe l'aritmetica della
> famiglia per il primo che ne ha bisogno. La cosa utile non è toglierle: è **scrivere che
> il censimento le segnalerà ogni volta e che è atteso** — altrimenti qualcuno le
> ri-esamina a ogni giro.

### Le tre deprecate

| token | superato da |
|---|---|
| `component/banner/campaign/elevation-blur` | lo stile **`elevation/responsive`**, che `banner-campagna` indossa su tutte e otto le varianti |
| `component/banner/campaign/elevation-spread` | idem |
| `component/abstract/concept-a/min-height` | **`component/hero/a/min-height`** — doppione esatto: stessi valori alle quattro bande (310 · 240 · 310 · 310) e stessa ancora (`core.css:8709`) |

Le prime due **chiudono le ultime voci sulle ombre letterali aperte l'08/08**: `outcome`,
`pill-showcase` e `banner-campagna` portano ora tutte e tre lo stile condiviso.

> **Due token per lo stesso clamp lo rendono correggibile solo a metà.** `concept-a` e
> `hero/a` dichiaravano la stessa riga di `core.css` con gli stessi quattro valori; il
> secondo è stato misurato e cablato il 27/08 sulle nove varianti A di `hero/intro`, il
> primo non l'ha mai consumato nessuno. Chi domani correggesse il clamp partendo dal nome
> sbagliato non muoverebbe un pixel e non capirebbe perché.

## Le restanti, e la firma che le divide

Delle 21 rimaste, la divisione utile non è per famiglia: è **se la descrizione porta
un'ancora**.

- **con ancora misurata** (`[kit] …` + riga di `core.css`): `card/call/number/has-border-left`,
  `message/panel-padding`, `breadcrumb/item/max-width`, `advantage-detail-spec/boxed/padding-y`,
  `advantage-detail-spec/border-color`, `list/file/item/margin-bottom`,
  `cerca/filter/button-width`, `footer/logo/height`, `button/margin-top`,
  `button/container/responsive-size-{xs,md}`. Sono **misure vere che nessuno ha cablato**:
  il lavoro è trovare il nodo, non decidere.
- **con descrizione generata a modello** («Token di **componente** per `X`: `y`. Valori per
  modo — …»): `breadcrumbs/responsive-show`, `tile/{margin,gap}`, `feedback/message/max-width`,
  `form/row/gap`, `list-item/font-size`, `table/figure/padding-{x,y}`. Sono coniate senza
  misura: il lavoro è **misurare il kit**, e la risposta può benissimo essere che non
  esistono.

> **La firma di una generazione automatica è la descrizione, non il valore** — la stessa
> regola trovata sulla famiglia accordion, e qui separa le 21 in due mucchi con lavori
> diversi. Un `grep` sulla descrizione fa la partizione in un secondo.

## Secondo giro, con due agenti sulla misura kit-side (28/08)

Le due misure sono di **sola lettura** e non toccano Figma, quindi si possono fare in
parallelo mentre le scritture restano serializzate. Rapporti in
[`scratchpad/misura-figure-tile.md`](misura-figure-tile.md) e
[`scratchpad/misura-breadcrumb-liste.md`](misura-breadcrumb-liste.md).

**Cancello: le quattro parti del dump identiche alla cifra** (555 630,4052), zero sbordi.

### Sei deprecate, tutte con la misura che le condanna

| token | che cosa dice la misura |
|---|---|
| `table/figure/padding-{x,y}` | `<figure>` nel kit è solo **`.figure-table`** (le classi `.figure` e `.table-figure` non esistono), su una pagina di produzione, e in `core.css` 11748-11860 **non ha mai un padding**: `0/0/0/0` alle quattro larghezze. Il padding sta sul FIGLIO `.figcaption`, che è un altro elemento |
| `tile/gap` | in tutto `core.css` **nessuna** proprietà `gap` è collegata a `.panel-tile`: `gap: normal` su 21 istanze rese |
| `tile/margin` | **0 su quattro pagine su cinque**; su `posteid` il margine c'è ma viene da `.panel-group-pills .panel + .panel`, che il tile eredita solo perché lì porta anche la classe base `.panel` |
| `list-item/font-size` | **nessuna classe `.list-item` esiste nel kit**, e nessuna famiglia di lista dichiara un `font-size`: è sempre ereditato. La rampa 16→18 è quella di `display-pop`, e la porta `component/section/body/font-size` |
| `breadcrumbs/responsive-show` | doppione di `hero/breadcrumb/show` **col valore sbagliato**: dice `false·true·true·true`, ma le pagine nascondono con `hidden-xs hidden-sm`, cioè sotto 992 |

> **Un token di una famiglia che porta il valore di un'ALTRA famiglia è un'ancora falsa, e
> si smaschera solo chiedendo alla cascata chi vince.** `tile/margin` aveva un valore che
> il DOM conferma (16·24·32 su `posteid`) e un'attribuzione sbagliata: quel margine è di
> `.panel-group-pills .panel`, e il tile lo prende in prestito in un contenitore solo. Su
> quattro pagine su cinque vale 0. `CSS.getMatchedStylesForNode` lo dice in una riga; il
> valore, da solo, avrebbe confermato il token.

> **E un'assenza misurata è un risultato, non un buco nel lavoro.** «`.list-item` non esiste
> in tutto il kit» e «`.figure-table` non ha mai un padding» sono le due frasi che chiudono
> tre token: costano una ricerca ciascuna e valgono quanto un numero.

### Due cablate, e una era uno stato che non rendeva niente

- **`breadcrumb/item/max-width`** = `9999 · 9999 · **60** · 9999`, cioè esattamente la
  rampa misurata (`.breadcrumb-md-trim-b span[data-trim]{max-width:60px}`, `core.css:14224`,
  **banda chiusa 992-1199**; misurato su `approfondimento`: 60 a 1024, `none` a 1334, e
  0×0 sotto 992 perché la colonna è nascosta). Il token era giusto e non lo consumava
  nessuno.
  > ⚠ **E la variante che avrebbe dovuto consumarlo non troncava.** Le quattro `trim=clamp`
  > — rinominate ieri da `trim=true` quando l'asse è diventato `false | dots | clamp` —
  > avevano `textTruncation: DISABLED` e nessun `maxWidth`: rendevano **identiche a
  > `trim=false`**. Uno stato dichiarato che non rende niente, introdotto ieri da me
  > insieme all'asse. Ora `maxWidth` è legato sulla VARIANTE (su un TEXT non è legabile —
  > *«invalid field for text node: maxWidth»*) e il TEXT ha `ENDING` + `maxLines: 1`.
- **`list/file/item/margin-bottom`** = 17,6 costante (`.list-file li{margin-bottom:1.1rem}`,
  `core.css:11069`, con `:last-child` a 0). Legato al `gap` dello SLOT `Items` di
  `list/file`, che stava a **16 letterale**. Il componente ha **zero istanze vive** —
  legittimo per una libreria — e infatti il cancello non si muove.

⚠ **Aperta, e trovata di passaggio**: `component/list-file/item-min-height` (`0·98·98·78`)
**ha un consumatore** ma, misurato, **nessuna regola `.list-file` dichiara un `min-height`**:
l'unico `min-height: 1px` osservato è quello che Bootstrap dà a `col-*`. È un caso diverso
dalle orfane — un nodo che porta un valore inventato — e va chiuso guardando il nodo.
