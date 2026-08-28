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

## Terzo giro: le undici con ancora misurata, e la cancellazione (28/08)

**Direttiva dell'utente, 28/08: una cosa deprecata resta nel DIARIO e si CANCELLA da Figma.**
Sostituisce la prassi precedente («nessuna cancellata: la library è pubblicata, quindi zero
consumatori in questo file non è zero consumatori»). ⚠ Il rischio che quella prassi
proteggeva resta reale — un file a valle può legare una variabile che qui è orfana — e la
mitigazione è il **censimento sui quattro carrier prima di ogni cancellazione**, che è ciò
che si è fatto qui.

**Variabili locali: 906 → 879.**

### Il censimento di sicurezza, prima di cancellare

Quattro carrier, su tutto il file, per tutte e 27 le variabili insieme:

| carrier | dove | esito |
|---|---|---|
| alias fra variabili | tutte le locali | **0** |
| legami da stile | text · paint · effect · grid | **0** |
| `node.boundVariables` | 17 page di libreria, **31.307 nodi** | **0** |
| `node.boundVariables` + `componentProperties[].boundVariables.value` | «Pagine di esempio», **114.701 nodi** in 4 parti interlacciate | **0** |

`skipInvisibleInstanceChildren = false` in tutte e quattro le camminate, e la guardia sulla
copertura (15 sezioni su 15) dentro il risultato. Totale: **146.008 nodi**, zero consumatori.

### Le sei nuove, e la misura che le condanna

| token | valori | ragione |
|---|---|---|
| `feedback/message/max-width` | 607·397·615·620 | **nessuna ancora**: `max-width` non compare mai su `.box-messages` né sulle sue varianti in tutto il CSS del kit, e il DOM rende `none` su 5 pagine × 4 larghezze. La larghezza è fluida e segue la colonna. ⚠ E i valori non sono nemmeno monotoni (sm 397 < xs 607) |
| `card/call/number/has-border-left` | false·true·true·true | il **fatto è vero** (`border-sm-left` sulla `col-sm-4` del numero, da 768) ma è **già portato dalla variante**: `call/default` partiziona per `breakpoint`, e `xs` non ha i due `col-fixed` bordati mentre `sm`/`md`/`lg` sì. Secondo portatore della stessa presenza |
| `button/container/responsive-size-xs` | true·true·false·false | descrivono «la riga compatta» e «la riga standard» di un gruppo bottoni: **quella coppia di righe non esiste**. `button-group/default` ha uno SLOT solo, e la differenza responsive la portano l'asse variante `responsive` e `component/button/group/responsive-size` sulla property `Size`. Erano già `deleted-still-bound` e furono *ricreate* il 30/07 |
| `button/container/responsive-size-md` | false·false·true·true | idem |
| `form/row/gap` | 0·24·24·24 | da sm **è** `tech/grid/gutter-width` (che aliasa un valore solo ai quattro modi, cioè 24 costante): doppione. E lo `0` a xs non descrive un gap — descrive che le colonne si **impilano**, che in Figma è un fatto di layout (`WRAP`/`VERTICAL`), non un valore: legato a `itemSpacing` azzererebbe il gap *verticale* |
| `footer/logo/height` | 16 | è l'altezza naturale del PNG, e **nessuna proprietà Figma è quella quantità**: il `wrap-logo` è lo *slot*, non il logo — a `pubblica` hugga in altezza (derivata, giusta così), a `privata` è legato a `component/footer/main/logo-slot-height`, che è un'altra cosa. Il fatto sopravvive nella descrizione di `component/footer/logo/width` («128x16»), che è viva e cablata |

> **Un fatto vero del kit non basta a salvare un token: serve una proprietà Figma che SIA
> quella quantità.** Tre delle sei — `has-border-left`, `form/row/gap`, `footer/logo/height` —
> hanno un'ancora corretta e nessun carrier possibile: la presenza la porta già la variante,
> il gutter lo porta già `tech/grid`, e l'altezza del marchio la deriva l'`HUG`. Cancellarle
> non perde nessuna misura, perché la misura vive dove è portata.

### E tre erano difetti di TIER, non orfane

Leggendo a *che cosa* fosse legato il nodo che avrebbero dovuto servire, tre token sono
diventati vivi al posto di un **primitivo**:

| token | il nodo era legato a | ora |
|---|---|---|
| `component/button/margin-top` (8) | `spacing/margin` — primitivo | `paddingTop` delle due varianti `layout=inline` di `button-group/default` |
| `component/advantage-detail-spec/border-color` (→ #C6C6C9) | `color/neutral/80` — primitivo | `strokes` del nodo `border` su tutte e **9** le varianti di `contenitore` |
| `component/message/panel-padding` (24) | niente: letterale | `paddingTop`/`paddingBottom` del `wrap` su **23 varianti** di `box-message/default/large` e `/medium` |

> **La regola del tier vale in tutte e due le direzioni, e il secondo verso è quello che
> nessun censimento guarda.** Un censimento delle orfane chiede «chi consuma questo token»;
> quello che trova i tre difetti chiede l'opposto — «il nodo che questo token descrive, a che
> cosa è legato *adesso*». `spacing/margin` e `color/neutral/80` portano i numeri giusti, e
> per questo nessuna misura di resa poteva vederli: a essere sbagliato era il **livello**.

E una quarta, cablata su contenuto di pagina: **`component/cerca/filter/button-width`**
(110·100·100·100, `assets-da/app/cerca/css/cerca.css:99-103` e `:126-182`) sui quattro nodi
`content-filter-button` di `cerca-mappa` — erano `FIXED` con i numeri giusti e nessun legame.

### Aperte, con la misura

- **`component/advantage-detail-spec/boxed/padding-y`** (4·16·16·16) — il set `boxed` **non
  ha un asse `breakpoint`**, quindi una variabile per modo sarebbe il carrier giusto; ma il
  nodo porta `17/5` con `strokesIncludedInLayout: false`, cioè i 16/4 del kit **più il pixel
  di bordo**, sommato a mano. Cablare come sta darebbe 16 e perderebbe il +1. La forma giusta
  è la ricetta della superficie (`INSIDE` + `strokesIncludedInLayout: true`, padding 4/16
  esatti, totale invariato) — ma a xs il valore attuale è **26px più alto del kit** su tutte e
  quattro le bande, quindi la correzione **muove la resa** e chiede la misura dei consumatori
  (`b04`, `b05`, `a05`) prima di essere eseguita.
- **`.building-blocks/advantage-detail-spec/contenitore`**: il nodo `border` è `visible: false`
  su tutte e 9 le varianti, il suo `visible` è legato a **`component/card/detailed/advantage-has-border-left`**
  — un token di un'**altra famiglia** — e la property `has border` (default `true`) è orfana,
  con un `maxWidth: 1` residuo del morsetto. Tre portatori per una presenza sola, e cablare
  `has border` accenderebbe un bordo su ogni istanza (il kit ne ha 21 su 36 senza).
- **`content-filter-slider`** su `cerca-mappa`: la `width` è legata a sm·md·lg e **non a xs**
  (277 letterale). Incoerenza fra bande dello stesso nodo.

### Cancello

**200 frame su 200**, zero monche, zero stantie, zero sbordi, e le quattro parti **identiche
alla cifra**: 167.922,6424 · 130.124,0096 · 129.016,3335 · 128.567,4197 = **555.630,4052**.
23 padding, 9 stroke, 2 padding di gruppo, 4 larghezze e 27 cancellazioni: **zero pixel.**

## Il `boxed`: la ricetta della superficie, e il +1 sommato a mano (28/08)

Chiusa la voce lasciata aperta dal terzo giro. **24 istanze su 8 schermate**, cancello alla
cifra su tutte e quattro le parti, e la resa identica al kit: box **54 a xs, 78 da sm**.

Il difetto: il nodo portava `padding 17/5` con `strokesIncludedInLayout: false`, cioè i
**16/4 del kit più il pixel di bordo sommato a mano**. Da sm i due modelli danno la stessa
scatola — `17 + 44 + 17` = `1 + 16 + 44 + 16 + 1` = 78 — e a xs no: il kit dà `padding: 0.25rem`
(4 su quattro lati, `core.css:13118`), quindi 54, e il +1 lì vale un **padding intero**. La
main renderebbe 24px di troppo a xs.

Fatto: ricetta della superficie sulle due varianti (`strokesIncludedInLayout: true`), padding
verticale legato a `component/advantage-detail-spec/boxed/padding-y` (4·16·16·16) e
orizzontale al gemello nuovo **`…/boxed/padding-x`** (4 costante). Poi le 24 istanze.

> **Due token `-x` e `-y` si giustificano solo se DIVERGONO a qualche modo** (domanda
> dell'utente, 28/08). Qui coincidono a xs (4 e 4) e divergono da sm (16 contro 4): due token.
> Se avessero coinciso a tutti e quattro i modi il carrier giusto sarebbe stato **uno solo,
> `padding`, legato a tutti e quattro i lati** — in Figma il lato non sta nel valore, lo
> sceglie il binding, ed è la regola già scritta per `utility/spacing/*`. Un `-x` e un `-y`
> con gli stessi identici valori sono la stessa decisione scritta due volte, cioè la firma
> con cui in questo stesso giro è stata condannata `form/row/gap`.

### Tre trappole, e una è la stessa di sempre

> ⚠ **Il selettore per nome, quinta volta — e stavolta il suffisso era nel nome del FRAME.**
> Il censimento dei consumatori usava `^(a05|b04|gamma|milano-cortina|…) — `, e i frame si
> chiamano `gamma · Gamma prodotto — xs`, `a05 · Concept A (Boxed) — xs`: ha combaciato solo
> con `milano-cortina — xs`, che il suffisso non ce l'ha. Ne è uscito **«un consumatore»**
> dove ce ne sono **otto**, e la correzione è partita su quella base. L'ha nominato il
> cancello, non il censimento: `gamma` +2 a xs e a sm.

> **`instance.overrides` NON riporta gli override di padding**, e `overriddenFields` non
> esiste affatto sull'INSTANCE in questo runtime (*«no such property»*): sta dentro
> `instance.overrides[].overriddenFields`. Le istanze di `milano-cortina` leggevano
> `padding 5/5` con la main a `17/17` e `overrides` **vuoto**. Si aggiunge a `minWidth`/
> `maxWidth` e ai legami sovrascritti: *l'elenco degli override è incompleto per più di una
> classe di proprietà, e non lo dichiara.*

> **Il discriminante fra scrivibile e no non è il tipo di nodo né il percorso `I…;…`: è se il
> nodo è AUTORATO o EREDITATO.** Le 12 di `milano-cortina` hanno un percorso a sette livelli
> d'istanza e `setBoundVariable` risponde *«Node not found»* anche dopo `getNodeByIdAsync` —
> perché ereditano da `.building-blocks/abstract-advantage`, dove vanno scritte (id semplici,
> `12415:*`). Le 12 di `gamma` hanno un percorso **ancora più lungo** e si scrivono benissimo:
> stanno nello SLOT `Corpo` di `Card/detailed/bg`, cioè sono contenuto autorato. *Il percorso
> non dice chi possiede il nodo.*

## Le altre due aperte, chiuse (28/08)

**`has border` cancellata.** La property era orfana su tutte e nove le varianti di
`.building-blocks/advantage-detail-spec/contenitore` (46 riferimenti letti, nessuno suo) con
`defaultValue: true`: cablarla avrebbe acceso un filetto su ogni istanza. E non serviva —
la presenza è **già portata bene**, con un override di `visible` per istanza sopra il token
`component/card/detailed/advantage-has-border-left`.

> **Il modello era già corretto per consumatore, e a dirlo è stata l'incoerenza APPARENTE.**
> Su `gamma — sm` tre filetti sono accesi e tre spenti: sembra un difetto, ed è invece
> esattamente il kit — le sei occorrenze si dividono in tre `border-sm-left` (da 768) e tre
> `border-md-left` (da 992). A md sono sei su sei. `cerca-risultati` è `false·false·true·true`
> (`border-md-left`), e `a01`, `b01`, `vol-01` sono spente ovunque, perché il loro markup non
> ha nessuna utility di bordo.

Censimento kit delle 18 occorrenze di `.advantage-detail-spec` (escluse le 18 `-boxed`, che
sono un altro set): **11 hanno un filetto SINISTRO** — 8 `border-md-left`, 3 `border-sm-left` —
**4 hanno un filetto INFERIORE** (`border-xs-bottom border-sm-bottom`) e **3 non ne hanno
nessuno**. Quindi il token, che dice `false·true·true·true`, descrive **una sola** delle tre
bande in uso; a salvare il modello è l'override per istanza, che è il carrier giusto perché il
bordo è una **utility del consumatore**, non una proprietà del componente.

> **Un secondo riferimento alla STESSA property non è un doppio portatore.** Otto varianti su
> nove referenziano `has regular price` sia sul wrapper `discount-info` sia sul TEXT `Discount`;
> la nona solo sul wrapper. Sembra la firma già pagata su `Icon Type`, e non lo è: un genitore
> spento nasconde già il figlio, quindi il secondo riferimento è ridondante e concorde, non in
> conflitto. Lasciato — e scritto qui, perché il rilevatore lo riproporrà.

**`content-filter-slider`: il legame mancava a xs perché il valore era falso.** Il token
`component/cerca/filter/slider-width` diceva **743** a xs — il tetto della banda, non una
larghezza — e il nodo era `FIXED 277`. Il kit lì dà `width: calc(100% − 8.5625rem) !important`
(`cerca.css:110-112`), cioè **fluido**: 277 è il valore *a 414* e a nessun'altra larghezza.
Portato a `FILL` col `paddingRight: 7` sul contenitore (i 137 della formula meno i 130 del
bordo sinistro della pista), e il valore xs del token messo a **0** con la ragione scritta,
così nessuno lo lega per sbaglio. Resa: 277 · 515 · 680 · 850, il kit al pixel.

> **È la stessa classe del `FIXED` che coincide col kit già chiusa il 27/08**: un numero
> giusto ottenuto congelando una quantità che il kit calcola. Il rilevatore non è la misura —
> che torna — ma la domanda «che cosa direbbe questa proprietà se la larghezza cambiasse?».

**Cancello: 200 su 200, quattro parti identiche alla cifra** (167.922,6424 · 130.124,0096 ·
129.016,3335 · 128.567,4197 = 555.630,4052), zero stantie e zero sbordi.

### E la quarta voce non era un difetto: era la mia ricerca

`component/list-file/item-min-height` (0·98·98·78) era rimasta aperta con la nota «ha un
consumatore ma **nessuna regola `.list-file` dichiara un `min-height`**: un nodo che porta un
valore inventato». Rimisurata: il token è **corretto e consumato** — 12 nodi
`li list-file-pdf col-sm-6` su `documentale` a sm, md e lg — e la sua descrizione **diceva già
l'ancora**, che è `doEqualize`.

> **Ho cercato una regola CSS dove l'ancora è JavaScript, e l'assenza me l'ha confermata.**
> `.list-file`, il suo `li` e il `.box-rack` annidato non dichiarano nessun `min-height` in
> tutto `core.css` — vero, e irrilevante: lo scrive `equalizeCycle('.equalize-wrap',
> '.box-rack .box-body')` (`start-script.js:29`) sui tre `equalize-wrap-N` di
> `documentale.shtml`. *Un «non esiste» ottenuto con uno strumento che non può vedere il
> meccanismo non è una prova* — è la stessa forma dell'errore già pagato su `:hover`, e questa
> volta l'ho commesso sul CSS contro il JS.

Corretta la **descrizione**, che era imprecisa proprio dove mi ha sviato: diceva «lo scope è
`equalize-wrap-1` sulle quattro voci di `.list-file`», mentre l'elemento equalizzato è il
**`.box-body` dentro il `.box-rack`** (in Figma il valore sta sul `li`, che lo contiene, e la
resa è la stessa) e gli scope sono **tre**. Aggiunto l'avvertimento che è un valore **per
gruppo** — `doEqualize` scrive il massimo delle altezze naturali di quel gruppo — e non una
costante della famiglia.
