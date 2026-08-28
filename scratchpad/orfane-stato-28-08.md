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
