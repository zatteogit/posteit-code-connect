# Le orfane, censite coi QUATTRO carrier (27/08)

Rifà il censimento di `orfane-variabili.md` col carrier che quello non leggeva — gli **alias
su property**. Il metodo è ora riproducibile in quattro chiamate, e questa è la forma:

1. tre corse di `use_figma` (alias + stili + page di libreria · pagine di esempio pari ·
   pagine di esempio dispari) che restituiscono una **bitmap esadecimale** sull'indice delle
   906 variabili ordinate per `id` — 227 caratteri invece di 900 nomi, quindi niente
   troncamento a 20 kb;
2. l'OR delle tre bitmap in locale;
3. una quarta corsa che traduce gli indici rimasti in nomi.

> **La bitmap non è un'ottimizzazione: è ciò che rende il censimento un TAGLIO DICHIARATO e
> non una ricucitura a mano.** L'indice è deterministico (ordine per `id`), quindi le tre
> corse parlano dello stesso vocabolario e l'OR è verificabile; restituire tre liste di nomi
> avrebbe voluto dire fondere tre risposte a mano, che è la mossa che questo repo ha già
> pagato tre volte.

## I quattro carrier

| # | dove si legge |
|---|---|
| 1 | `variable.valuesByMode[m]` con `type: 'VARIABLE_ALIAS'` — alias fra variabili |
| 2 | `style.boundVariables[k]` — legami da uno stile |
| 3 | `node.boundVariables[k]` — legami di nodo |
| 4 | **`instance.componentProperties[k].boundVariables.value`**, e in forma aggregata `node.boundVariables.componentProperties` — **alias su property** |

Il quarto mancava. Su 906 variabili ne rende vive **quattro** che gli altri tre non vedono:
`component/button/group/responsive-size`, `component/header/top/show-bar-from-sm`,
`component/header/show-assistenza-label`, `component/header/fedbar/show-login-label`.

## Il conto

| | |
|---|---:|
| variabili locali | **906** |
| consumate (uno qualunque dei quattro carrier) | 805 |
| **orfane** | **101** |
| di cui **dichiarate** (⚪ per costruzione, ⛔ superate) | **55** |
| **che chiedono una decisione** | **46** |

Nodi camminati: 31.307 (libreria) + 42.479 + 42.967 (pagine di esempio) = **116.753**.

## Le 46, e molte portano già il proprio verdetto in descrizione

L'elenco non sta in un file: si **rigenera** con le quattro chiamate qui sopra, che
restituiscono nome, collection, tipo, valori per modo e descrizione. Trascriverlo a mano
sarebbe la ricucitura che questo repo vieta. Le famiglie con più di una voce:

| famiglia | n | note |
|---|---:|---|
| `component/main/*` | 8 | `section/{border,divider,margin-top,show-divider}`, `gap`, `radius`, `margin-x`, `multiwrap/pattern-band-height` |
| `component/hero/*` + `abstract/hero/*` | 4 | `a/min-height`, `margin-bottom`, `container-gap`, `abstract/hero/margin-bottom` |
| `component/accordion/*` | 4 | `item/{body-padding-bottom,header-padding-y,header-gap}`, `icon/disabled-opacity` |
| `tech/*` | 3 | `viewport/default-height`, `container/default-width`, `breakpoint/infix` |
| `component/card/*` | 3 | `detailed/padding-h`, `call/number/has-border-left`, `wizard/content-width` |
| `component/button/*` | 3 | `container/responsive-size-{xs,md}`, `margin-top` |
| `component/table/figure/*` | 2 | `padding-x`, `padding-y` |
| `component/tile/*` | 2 | `margin`, `gap` |
| `component/banner/campaign/elevation-*` | 2 | le due voci di backlog aperte dal 01/08 |
| `component/breadcrumb*` | 2 | `item/max-width`, `breadcrumbs/responsive-show` |

**Quattro dichiarano già di non avere ancora nel kit** e sono quindi da deprecare, non da
cablare: `button/default/height-md` («⚠ SENZA ANCORA NEL KIT, E DOPPIONE DI NOME.
Ritirabile»), `component/card/detailed/padding-h` («⚠ SENZA ANCORA NEL KIT, verificato
01/08»), `component/card/wizard/content-width`, `component/tile/{margin,gap}`.

## Primo giro di triage: 46 → 39

| variabile | esito |
|---|---|
| `button/default/height-md` | ⛔ ritirata — la sua stessa descrizione stabiliva dal 01/08 che non ha ancora nel kit (6.812 bottoni misurati, zero fra 48,5 e 51,5) ed è un doppione di nome |
| `component/card/detailed/padding-h` | ⛔ ritirata — profilo 16·0·0·0 verificato inesistente il 01/08 |
| `component/hero/margin-bottom` | ⛔ ritirata — 0·12·124·114 non è nessuna misura del kit; il margine sotto `#content-abstract` è 16·40·40·40 e lo porta `component/hero/padding-bottom`, con l'ancora |
| `component/hero/container-gap` | ⛔ ritirata — gap negativi, residuo del modello dell'hero precedente al rifacimento del 06/08 |
| `abstract/hero/margin-bottom` | ⛔ ritirata — i suoi 16 sono dentro `component/abstract/hero/padding-bottom` (53 = 37 + 16): in Figma i due margini cadono sullo stesso lato e non si legano due volte |
| `component/card/wizard/content-width` | ⚪ per costruzione — misurata bene e senza consumatori perché la card wizard nell'offcanvas non è ancora composta |
| `component/hero/a/min-height` | **corretta e cablata** |

### `component/hero/a/min-height`: la rampa era sfalsata di una banda

Misurato dal DOM su `a01` e `a06` alle quattro larghezze: `#content-abstract.concept-a` ha
`min-height` **310 · 240 · 310 · 310**. Il token diceva `0 · 240 · 310 · 310`. Su Concept B il
DOM dà **0** (misurato su `b01`), quindi il token vale per `concept=a` e `a-promo` e non per
`b` — dove la colonna immagine occupa spazio davvero
(`component/hero/picture/b-column-min-height`).

Corretto e legato sulle **9 varianti** A e A-promo di `hero/intro`. **Zero pixel mossi**, ed è
atteso: il clamp non morde con il contenuto attuale (la sezione rende 744 · 480 · 530,19 · 557
su `a01`, sempre sopra il minimo). *Un clamp fedele e inerte va scritto proprio perché chi lo
vede a effetto zero non concluda che sia di troppo.*

> ⚠ **Un dubbio dichiarato, e non risolto.** Leggendo `boundVariables.minHeight` sulle nove
> varianti *prima* di scriverle, il rapporto le dava già legate — mentre la bitmap del
> censimento, calcolata prima, dava il token a zero consumatori. Le due letture non possono
> essere vere insieme. Il controllo che tiene è stato rifare la ricerca diretta su **altre sei
> presunte orfane** con lo stesso codice del censimento: `ZERO` su tutte e sei, cioè il metodo
> è sano. Resta senza spiegazione la lettura in-call, ed è la terza volta che una rilettura
> dentro la stessa chiamata della scrittura dice una cosa diversa da una call pulita.
