# Variabili e stili: che cosa è ridondante, e che cosa solo *sembra* (03/09)

Terza voce della coda dell'utente — *«assicuriamoci che non ci siano stili o variabili
ridondanti o che non ne vadano creati altri»*. **La risposta è che ridondanza quasi non ce
n'è, e il valore del giro è la misura che lo dimostra**: su 932 variabili e 131 stili, le
rimozioni difendibili sono **quattro**.

## Il metodo: quattro carrier, altrimenti si accusano i sani

Una variabile è consumata se la raggiunge **almeno uno** di quattro carrier, e il censimento
del 27/08 aveva già pagato di persona la dimenticanza del quarto:

1. **alias da un'altra variabile** — 192 raggiunte;
2. **legame da uno stile** — 136;
3. **`node.boundVariables`** su tutte le page (117 000 nodi, `skipInvisibleInstanceChildren
   = false`);
4. **alias su una property d'istanza** — `instance.componentProperties[k].boundVariables.value`,
   che *non* compare nei `boundVariables` del nodo.

Unione: **843 su 931 consumate, 88 orfane.** Ognuno dei cinque passaggi produce una bitmap di
931 caratteri e le bitmap si sommano con un OR — è il modo di spezzare la lettura senza
ricucire a mano.

## Ciò che sembra ridondanza e non lo è

**63 gruppi di variabili condividono un valore.** Nessuno è un doppione:

- **primitiva + semantica** con lo stesso numero (`color/gray/90` e `color/neutral/90`,
  `radius/full`, `typography/weight/*`): *è* la catena di tier;
- **più ruoli, un valore**: `color/feedback/{label,border,icon,background}/success` valgono
  tutti `#006D36`, e `utility/text/success` pure. È il lavoro che un livello semantico deve
  fare — la regola di questo file è scritta da agosto: *due ancore diverse che convergono
  sugli stessi numeri restano due token*, perché il giorno in cui il bordo di successo cambia
  si tocca una riga sola;
- **stessa rampa, componenti diversi**: `component/{feedback/message,main/section,card,
  main-pills}/margin-bottom` valgono tutti `16·24·32·32` e hanno quattro ancore diverse.

Stessa cosa sugli stili: su 120 di testo ci sono **due soli gruppi con metriche identiche**
(Inter Regular 14/24), e dentro ci sono cinque ancore distinte del kit —
`.component/footer/column-link`, `form/label`, `link/cart`, `pricing/info`, `footer/link`.

> **Il predicato «stesso valore» misura il valore, non il ruolo — e su un design system
> maturo la sovrapposizione dei valori è il SINTOMO che il livello semantico funziona, non
> che è ridondante.** Un censimento che proponesse di fondere quei 63 gruppi trasformerebbe
> 200 token in 60 e renderebbe impossibile ogni correzione mirata.

## Ciò che era ridondante davvero

### `component/cerca/filter/*` ⇄ `component/search-filter/*` — la stessa barra, due volte

Due generazioni della stessa famiglia, **entrambe vive**, coi consumatori spartiti:
`cerca-mappa` legava `cerca/filter/{button-width, slider-width}`, `cerca-mappa-risultati`
legava `search-filter/{padding-y, track-width}` — sugli **stessi nodi**
(`content-filter-button`, `content-filter-slider`) e con **gli stessi valori**
(515 · 680 · 850 la pista).

Consolidato su `search-filter`, che è il nome giusto per la ragione già scritta il 03/09 su
`support` → `wizard`: **il posto in cui un componente viene usato non è il suo nome**.
Creata `component/search-filter/button-width` (110 · 100 · 100 · 100, con l'ancora
`cerca.css:99-103` e la ragione della sostituzione in descrizione), ricablati i 7 legami di
`cerca-mappa`, cancellate le tre `cerca/filter/*` previo censimento sui quattro carrier
(0 · 0 · 0 su 112 310 nodi visitati). **932 → 929**, cancello a delta zero.

### `.demo/hero/concept-b/bg-07` — uno stile che il kit non ha

Il kit dichiara `bg-color-custom-01..06` (`core.css:8036-8059`) e **non ha un 07**; lo stile
non aveva descrizione né consumatori. Regola dell'ancora: se è in Figma e non nel kit, si
elimina. **7 → 6 stili di paint.** ⚠ `bg-03` e `bg-06` restano orfani *e si tengono*: le
classi esistono nel CSS, e una famiglia dichiarata si tiene intera come si tiene una colonna
inutilizzata della tabella `tech/grid`.

## Una collisione di vocabolario, sciolta

**`typography/size/N` significava due cose.** In `.Primitives` **N è il gradino** della scala
(`size/1` = 12 … `size/9` = **32** … `size/16` = **60**); in `.Documentation` **N sono i
pixel** (`size/9` = 9 … `size/16` = 16). Otto nomi identici con valori diversi.

È la classe che questo file ha già pagato con `button/default/height-md` (due variabili
omonime in due collection, e una diagnosi persa dietro). Rinominata la scala della
documentazione in **`typography/size-px/N`** (11 variabili), con la ragione in descrizione. Si
è scelto di rinominare la collection **privata** e non le primitive pubblicate: il nome delle
primitive è onesto *come indice*, e cambiare il vocabolario pubblicato è una decisione di chi
possiede il sistema.

## Un'incoerenza fra fratelli, chiusa

**100 stili di testo su 120 legavano `typography/font-family`, 20 no** — e fra i 20 c'erano
tre dei cinque stili con metriche identiche del gruppo qui sopra: stessa faccia, stesso corpo,
uno legato e l'altro no. Legati i **17** di prodotto; restano fuori i tre
`.extra/cookie-banner/*`, la cui tipografia è **dichiarata letterale** perché è un widget di
terze parti. **117 su 120**, zero pixel — un legame di famiglia su un valore che non cambia
non può muovere niente.

## Le 88 orfane, classificate — e quasi nessuna si cancella

| classe | n | che cosa farne |
|---|---:|---|
| gradini di scala `.Primitives` non consumati (`typography/size/{4,7,11,12,14,15,16}`, `opacity/0..3`, `stroke/0`, due dell'ombra, `letter-spacing/6`) | 15 | **si tengono**: una scala è inventario, e un gradino inutilizzato non è un difetto |
| colonne `tech/grid/width/*` non consumate (`content/col-{1,9,11}`, `container/col-{5,8,9,11}`) | 7 | **si tengono**: stessa ragione, ed è una tabella di traduzione |
| rampe `utility/spacing/*` senza un solo legame | 25 | ⚠ **cablaggio non finito**, non inventario morto: il kit usa quelle utility 2799 volte. È backlog, non pulizia |
| arredo `.Documentation` (le due presentazioni del tier, i due `meta/document-version`, `section/gap`, `text/faint`) | 9 | **si tengono**, e tre lo sono *per costruzione* (Figma non lega la distanza fra due SECTION) |
| booleane e token dell'header non cablati (`show-search`, `show-back`, `show-collapsed-menu`, `show-extended-menu`, `show-bar-from-sm`, `show-label-{login,help}`, `slim/show-action-back`, `main/logo-height`, `cta/label`, `search/padding-right`) | 11 | ⚠ **da decidere una per una**: alcune sono voci già aperte nel diario, altre sono rimaste indietro alla rifattorizzazione della testata del 02/09 |
| `component/footer/social/{gap, padding-x, gap-vertical}` | 3 | ⚠ da verificare contro il piede attuale |
| il resto — fra cui `button/default/height-md` (la collisione nota), `size/icon/default`, `component/hero/{margin-bottom, container-gap}`, `tech/{breakpoint/infix, container/rendered-width, viewport/default-height, container/default-width, grid/column-count/simplified}` | 18 | ⚠ misto: alcune sono documentazione del sistema (l'infisso di breakpoint, il viewport di prototipazione), altre sono residui |

> **«Zero consumatori» non è la definizione di orfana: la definizione è «nessuno la legge»,
> e un lettore può stare fuori da Figma.** È la lezione di `Is Link` (02/09), la BOOLEAN non
> visiva che nessun nodo referenzia e che **cinque template Code Connect** leggono: un
> censimento sui quattro carrier la propone per la cancellazione ogni volta. Prima di
> cancellare si legge la descrizione, e la descrizione deve dire perché la variabile esiste.

## Aperte, e nominate

- **22 stili di testo senza descrizione**, fra cui tutti e sei gli `heading/*` — voce già
  aperta il 16/08 e ancora lì. Senza l'ancora la loro rampa **non è falsificabile** contro
  il kit, che è la ragione per cui la descrizione non è igiene.
- **`typography/weight/{regular,semibold,bold}` e `radius/full` esistono con lo stesso nome
  in `.Primitives` e in `Semantic`**. Non mentono (stesso valore), ma chi legge il nome non
  sa quale tier ha in mano — e altrove la convenzione del file è che il semantico si chiami
  in modo diverso dal primitivo (`spacing/1` → `spacing/gap/sm`). Decisione di vocabolario
  su token **pubblicati**: spetta a chi possiede il sistema.
- **`component/search-filter/button-height`** resta orfana: è il valore giusto (35, cioè
  1px meno dei 36 di `.btn-xs`) e nessun nodo lo porta. Va **cablata** sul bottone «Filtri»,
  non cancellata.

## Cancello

Quattro parti identiche alla cifra dopo ognuno dei quattro interventi:
`167650,6424 · 130525,0096 · 129174,3335 · 128995,4197` = **556 345,4052**, zero stantie,
zero sbordi. Variabili **932 → 929**, stili di paint **7 → 6**, stili di testo **120**
(117 con `font-family` legata).
