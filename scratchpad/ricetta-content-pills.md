# La ricetta `content-pills`, e l'heading che non era opzionale (09/09)

Passo 3 della voce 65 di `RESIDUI.md`. La voce diceva: *«l'unica ricetta di CONTENUTO che si
ripaga e' una `main-pills` sola — 60 fasce su 31 pagine, 77 con l'heading opzionale»*.
Ri-censita prima di eseguirla, come prescrive il metodo: **nessuno dei tre numeri si
riproduce, e la meta' che descriveva l'heading e' falsa** — ed e' proprio quella meta' ad aver
reso il componente piu' semplice invece che piu' complicato.

## La misura

`scratchpad/censimento_fasce_pill.py`, che assembla le 51 pagine di `pagine.tsv` in una
cartella temporanea e la ripulisce in un `finally` — cosi' non lascia nel kit gli artefatti
`__*.html` che ogni tanto gonfiano i conteggi di chi viene dopo. Il perimetro e' il **markup**
e non il DOM, ed e' legittimo qui: `col-*`, `main-pills-*` e le classi di heading sono
**statiche**, quindi il DOM non aggiunge niente a questa domanda. I **commenti HTML** vengono
tolti prima di leggere: la regola dell'ancora vale sui commenti come sul CSS morto, e in questo
kit un blocco commentato via si legge come markup vivo a chi fa un grep.

| | voce | misurato |
|---|---:|---:|
| fasce con almeno una `main-pills` | 60 | **91** |
| pagine | 31 | **42** |
| pill totali | — | **118** |
| fasce con **una pill sola** | — | **82** |

E le 82 a pill sola si dividono in due popolazioni che chiedono cose opposte:

| tipo di fascia | n | heading di fascia |
|---|---:|---|
| `.content` **semplice** | **68** | **0 su 68** |
| `.content-multiwrap` | 14 | **13 su 14** |

## L'heading non e' un ornamento della ricetta: e' il segno che sei in un'ALTRA fascia

La voce prometteva «77 con l'heading opzionale», cioe' un BOOLEAN `has-title` piu' una
property TEXT, come ce l'ha il fratello `content-cards`. La misura dice l'opposto: nelle 68
fasce `.content` semplici a pill sola l'heading di fascia (`h1..h6` con `content-heading` o
`area-heading`, dentro la catena del guscio e **fuori** dalla pill) compare **zero volte**;
nelle 14 multiwrap compare **13 volte su 14**.

> **Una property opzionale che il kit non esercita mai non e' una comodita': e' un secondo
> carrier per una scelta che il kit fa altrove.** Le fasce con l'heading sono
> `.content-multiwrap`, che ha gia' il proprio componente su Layout (`.content-multiwrap`,
> con l'asse `pattern` e le due onde): modellare l'heading qui vorrebbe dire offrire, dentro
> la ricetta della pill, la meta' di un'altra fascia. Il componente non ha titolo, e la
> ragione sta nella descrizione.

Le due popolazioni sono anche visivamente distinte, il che rende il confine leggibile senza
il kit: i wrap delle multiwrap con pill portano un fondo (**8 `bg-cyan`, 6 `bg-white`**),
quelli delle 68 semplici no.

## L'asse: due colonne, 33 e 33

Delle 68 fasce semplici, la colonna che contiene la pill ha **due sole** rampe di larghezza —
e sono quasi esattamente meta' e meta':

| rampa xs/sm/md/lg | push | n | pagine |
|---|---|---:|---:|
| `12/12/12/12` | — | **33** | 25 |
| `12/12/10/10` | `0/0/1/1` | **33** | 16 |
| `12/12/12/10` | `0/0/0/1` | 1 | 1 |
| `12/10/10/10` | `0/1/1/1` | 1 | 1 |

I due singoletti sono dichiarati e restano fuori: si compongono con la variante `piena` piu'
un override, che e' il posto giusto per un caso unico.

E i toni della pill, che **non** sono un asse di questa ricetta (li porta gia' `main-pills`):
`base` 38 · `main-pills-basic` 16 · `collection-link` 4 · `clear` 3 · `showcase` 3 ·
`clear lead` 2 · `xs-basic` 2.

> **La differenza fra le due colonne e' un VALORE, non una struttura — e la variante e'
> comunque l'unico carrier possibile.** Le due varianti differiscono per due legami soli
> (`tech/grid/width/container/col-md-push-1` sul `row`, `tech/grid/width/content/col-md-10`
> sullo slot); un valore si porterebbe con una variabile per modo, ma qui **non e' il modo a
> decidere: e' l'istanza**, e Figma non sceglie una variabile per istanza. La strada
> alternativa — una variante sola con la larghezza sovrascritta dal consumatore — non esiste:
> **`maxWidth` non e' sovrascrivibile dentro un'istanza**. E' la tabella dei carrier di
> `CLAUDE.md` applicata alla lettera: *valore deciso per istanza → la variante, e non c'e'
> alternativa*.

## Il componente

**`content-pills`** (`21834:5589`), sezione `Ricette content` della page `Fasce content (WIP)`,
asse **`colonna = piena | stretta`**. Struttura identica al fratello `content-cards`, che e' la
convenzione della sezione:

```
COMPONENT colonna=…            1334 FIXED/HUG   pad 0/0/32/0
  paddingBottom → component/main/section/margin-bottom
  content-wrap                 FILL/HUG
    container                  FILL/HUG         pad 0/12/0/12
      paddingLeft/Right → tech/grid/margin
      minWidth/maxWidth → tech/container/min-width, max-width
      row                      FILL/HUG
        (solo stretta) paddingLeft → tech/grid/width/container/col-md-push-1
        pills …  [SLOT]        FILL/HUG
          (solo stretta) maxWidth → tech/grid/width/content/col-md-10
```

Reso, riletto in chiamata pulita (la sezione pinna `Responsive = lg`, quindi la tela mostra
lg): `piena` → container **1164**, row **1140**, pill **1140**; `stretta` → row
`paddingLeft` **97**, pill **946**. Sono i numeri misurati sulle fasce vere di `a01` e
`approfondimento` a lg.

**Nessun nodo per il livello `row row-fix` del kit.** Nelle fasce che ce l'hanno, il
`margin-bottom: -24` della `.row-fix` annulla esattamente il `margin-bottom` della cella:
netto zero, quindi in auto-layout non c'e' niente da portare e un frame in piu' sarebbe un
livello che non dichiara nulla.

**Nessun pin di `Typography Variant`.** Il fratello `content-search` lo pinna a `pop`; qui
no, e la ragione e' una misura: **52 delle 68 fasce sono `display-pop` e 16 no**, e in questo
file il pop e' una classe del **blocco di pagina**, non della fascia. Pinnarlo qui sarebbe un
secondo carrier per una scelta che vive un tier piu' su. (E' un'incoerenza fra fratelli:
o la pinna anche questo, o la toglie `content-search` — v. `RESIDUI.md`.)

## ⚠ Il debito, dichiarato

Il set ha **due property SLOT** — `pills piena#21834:2` e `pills stretta#21834:3` — invece di
una. E' il debito noto di `createSlot()`, che genera un id di property nuovo a ogni chiamata e
non offre nessun modo di condividerne uno fra varianti costruite a mano. La mitigazione e'
quella gia' adottata da `main-pills`, `banner-campaign`, `.button-group`, `hero-homepage` e
`pill-showcase` il 07/09: **nominare ogni slot col ruolo che serve**, cosi' il pannello resta
leggibile. A runtime non costa niente — un'istanza risolve una variante sola, quindi `getSlot`
non e' mai ambiguo.

## I cancelli

**204 altezze, quattro parti, impronte identiche riga per riga al baseline committato:**

| parte | impronta | somma |
|---:|---:|---:|
| 0 | 1451243761 | 207 469,8377 |
| 1 | 3716707128 | 158 823,5955 |
| 2 | 1553767267 | 156 673,8374 |
| 3 | 3976820568 | 155 964,4236 |

Totale **678 931,6942**, `ok: true`, zero stantie e zero sbordi su tutte e quattro — e non e'
una speranza: **il componente ha zero istanze**, quindi il cancello non poteva muoversi, ed
era previsto prima di misurarlo.

**Igiene della board**: zero sovrapposizioni fra i 10 frame di primo livello della page; la
sezione `Ricette content` cresce da 727 a 1315 e resta libera dal frame successivo
(`Outcome`, a y 8084); zero sbordi **dentro** la sezione; margini `70/40/40/40`.

## Il catalogo `Fasce pronte` e' il giunto, e dice a che punto e' la migrazione

Guardando dove `content-pills` andra' a finire e' emerso che la domanda «due modi di
documentare una fascia» era mal posta. Il catalogo `Fasce pronte` ha **12 voci**, ognuna una
scheda con **una istanza dentro**, e il main di quell'istanza dice tutto:

| voce | l'istanza punta a |
|---|---|
| 05-cards · 06-cards-separate · 07-cards-heading | **`content-cards`** |
| 10-esito | **`content-outcome`** |
| 11-ricerca | **`content-search`** |
| 01-libera · **02-pill-lead** · **03-pill-dettagli** · **04-pill-link** · 08-campagna · **09-vetrina** · 12-avanzamento | `.content` |

> **Non sono due convenzioni in concorrenza: sono il prima e il dopo della stessa migrazione, e
> il catalogo ne misura il progresso** — **5 voci su 12** puntano gia' a una ricetta dedicata,
> **7** sono ancora composizioni di `.content`. Quattro delle sette (`02`, `03`, `04`, `09`)
> sono **esattamente le fasce a pill**, cioe' quelle che `content-pills` copre da oggi:
> ripuntarle e' il seguito naturale di questo passo, non una voce a se'.

⚠ **E il node-id che `CLAUDE.md` cita per `content_campaign` non risolve perche' la page e'
stata rifatta fra il 07/09 e il 09/09.** Il baseline committato di `copertura-cc.json`
(07/09) elenca la page **`Fasce Content`** con tre COMPONENT_SET: `content_outcome`
(21426:130895), `content_showcase` (21426:131414), `content_campaign` (21369:3885). Oggi la
page si chiama **`Fasce content (WIP)`** e nessuno di quei tre id risolve: al loro posto ci
sono `content-outcome`, `content-search`, `content-cards` e `content-pills`, tutti col
trattino. La campagna e' **tornata una composizione**: la voce `08-campagna` porta un nodo
chiamato `content-campaign-alfa` che e' un'istanza di `.content`.

> *Un id scritto in un diario e' una fotografia con una data: prima di citarlo come prova,
> risolvilo.* E la stessa cosa vale per la conclusione che ci si costruisce sopra: la mia prima
> lettura — «due convenzioni che nessuno ha arbitrato» — era il modo giusto di descrivere due
> fotografie e il modo sbagliato di descrivere **una migrazione in corso**. A separarle non e'
> stato guardare meglio: e' stato **aprire il catalogo e leggere il main di ogni istanza**.

## Nessuna delle quattro ricette ha un template Code Connect

`copertura_cc.mjs` (eseguito col token: 19 pagine, 267 componenti vivi, 259 citati) elenca fra
i **14 scoperti produttivi** tutti e quattro gli abitanti di `Fasce content (WIP)` —
`content-outcome`, `content-search`, `content-cards` e ora `content-pills`. Non e' una
regressione di questo giro: e' una condizione **di pagina**, e ha la stessa causa della
domanda qui sopra — *una ricetta che documenta una composizione non ha un markup proprio da
emettere*. Da decidere per la pagina, non colmata quattro template alla volta.

⚠ Il giro ha anche aggiornato il baseline `scratchpad/copertura-cc.json`, che era del 07/09:
oltre alla page rifatta, sono comparsi fra gli scoperti `.carousel-b` (Containment) e
`progress-profile-level` (Feedback), che **non sono di questo giro**.

## Un'incoerenza fra fratelli dentro `content-cards`

La variante `title-layout=inline` lega il `fills` del titolo a `color/text/default`,
`title-layout=separate` a `text` (collection `Theme`) — e la seconda pinna per giunta
`Theme = dark`. Due carrier per lo stesso ruolo dentro lo stesso set: il rilevatore che non
chiede il kit, e qui ha trovato il difetto mentre leggevo la convenzione da copiare.
