# Le variabili orfane: 104 su 906, e 76 falsi positivi eliminati dal secondo passo (27/08)

Una variabile è **orfana** se nessuno la consuma per nessuno dei tre carrier: alias da
un'altra variabile, legame da uno stile, legame da un nodo.

## Il conto, e perché serve il secondo passo

| | |
|---|---:|
| variabili locali | **906** (in 8 collection) |
| candidate dal primo passo (alias · stili · **page di libreria**) | 180 |
| di queste, usate **solo sulle pagine di esempio** | **76** |
| orfane vere | **104** (11,5 %) |

> **Un censimento che si ferma alle page di libreria accusa il 42 % dei suoi candidati per
> sbaglio.** Le pagine d'esempio sono il maggior consumatore di `Responsive`, e una
> variabile usata solo lì è **il caso normale**, non l'eccezione: `component/main/multiwrap/*`
> serve le dieci pagine che portano il pattern e nessun componente di libreria. Il primo
> passo produce candidati, non risultati.

⚠ E la camminata sulle 200 bande **non sta in una sola chiamata** insieme al calcolo degli
alias: va spezzata (candidati in una call, intersezione in due). Le due metà si ricuciono
unendo insiemi di id, non righe — l'unica forma di ricucitura che questo repo si permette.

## 55 sono orfane PER COSTRUZIONE, e ora lo dicono

Marcate con **⚪ ORFANA PER COSTRUZIONE** nella descrizione, così il prossimo censimento non
le ri-accusa — la stessa forma già usata il 26/08 per le tre di `.Documentation`.

| classe | n | perché è normale |
|---|---:|---|
| `utility/spacing/*` | 25 | il kit usa `m*`/`p*` **2799 volte**: non è inventario morto, è **cablaggio non finito** |
| primitive (`typography/size`, `opacity`, `stroke`, `effect/*`) | 13 | una **scala** è fatta per avere gradini non consumati: è il vocabolario da cui si sceglie |
| `tech/grid/*` (`col-1`, `col-5`, `col-8`, `col-9`, `col-11`) | 7 | tabella di **traduzione completa**: `col-9` esiste perché Bootstrap ha `col-9` |
| `.Documentation` (`meta/*`, `section/gap`) | 3 | Figma non lega la distanza fra due SECTION né il cartiglio del documento |

## 54 chiedono una decisione, e si dividono in tre storie

Sono tutti **token di componente**: qualcuno li ha creati per una famiglia e la famiglia non
li consuma. Le tre letture possibili — e sono opposte — sono «il componente è cambiato e il
token è rimasto indietro», «il cablaggio non è mai stato fatto» e «il token descrive una
cosa che il kit non ha». Distinguerle chiede di aprire la famiglia, una per una.

Alcune hanno già una storia scritta altrove in questo repo:

- **`button/default/height-md`** — il residuo del ghost `CTA` migrato il 01/08. I suoi 12
  legami erano override d'istanza che ripetevano il valore del main, ed **esistono due
  variabili con lo stesso nome** (`Responsive` e `Component`): la collisione di vocabolario
  è il difetto vero, e questa è la metà rimasta a zero.
- **`component/banner/campaign/elevation-{blur,spread}`** — le due voci di backlog aperte dal
  01/08, che vivono nella collection `Theme` **cancellata ma ancora risolvibile per id**.
- **`component/button/group/responsive-size`** — citata più volte come *la* forma
  raccomandata per «cambia col breakpoint ma non è struttura» (alias su una property
  VARIANTE). Che sia a zero consumatori è il segnale più interessante dei 54: o la forma è
  stata abbandonata, o il suo consumatore è stato rifatto senza ricablarla.
- **`component/header/*`** — otto booleane di visibilità (`show-label-menu`,
  `show-assistenza-label`, `show-bar-from-sm`…) e `component/header/menu-icon/bg`, che il
  file dichiara «**unica** dopo la cancellazione del gemello». L'header è stato rifatto
  come famiglia unica il 31/07: probabile deriva di quel rifacimento.
- **`component/main/section/*`** (`border`, `divider`, `show-divider`, `margin-top`) e
  **`component/main/{gap,margin-x,radius}`** — la famiglia `main` è stata riscritta più
  volte durante il ciclo per schermata.

⚠ **Nessuna è stata cancellata.** La direttiva dice «deprecare prima di cancellare», e su
una libreria pubblicata la guardia che autorizza è `hiddenFromPublishing` — che qui non vale:
queste collection sono pubblicate, quindi «zero consumatori in questo file» non è «zero
consumatori».

---

## ⚠ CORREZIONE (27/08): il censimento leggeva un carrier solo, e due orfane erano false

Questo rapporto contava tre carrier — alias fra variabili, legami da uno stile, legami di
nodo (`node.boundVariables`) — e **ne mancava un quarto**: gli **alias su PROPERTY**, cioè
`instance.componentProperties[k].boundVariables.value` (che compare anche in forma aggregata
sotto `node.boundVariables.componentProperties`).

È la trappola già scritta in `CLAUDE.md` il 06/08 — *«un censimento che guarda un carrier solo
accusa chi usa quello migliore»* — e questo rapporto ci è caduto dentro esattamente come il
predecessore che quella nota descriveva.

**Perimetro dell'errore, misurato**: su tutte le page di libreria (31.307 nodi) e su tutti i
200 frame di pagina (85.446 nodi), le variabili consumate **solo** per quel carrier sono
**quattro**:

| variabile | dove | conto |
|---|---|---|
| `component/button/group/responsive-size` | property `Size` delle istanze nello slot `Bottoni` | 4 nel set + ~68 sulle pagine |
| `component/header/top/show-bar-from-sm` | property `show-top-bar` dell'header, sui 4 frame di `banner` | 4 |
| `component/header/show-assistenza-label` | property `label` di `.atom/top-menu-action` | 5 |
| `component/header/fedbar/show-login-label` | idem | 5 |

Le prime due erano **nell'elenco delle 104 orfane**, e sono false. Le altre due non lo erano
(hanno anche legami di nodo).

> **`component/button/group/responsive-size` era il caso che questo rapporto segnalava come
> «il segnale più interessante dei 54»** — «citata più volte come *la* forma raccomandata …
> che sia a zero consumatori è il segnale più interessante». Il segnale era vero e puntava
> alla cosa sbagliata: non era il file ad aver abbandonato la forma raccomandata, era il
> censimento a non saperla leggere. *Quando un rapporto trova sorprendente proprio il caso
> esemplare, il primo sospettato è il predicato.*

> **`component/header/top/show-bar-from-sm` era stata DEPRECATA su quel dato**, il 27/08, con
> la motivazione «portatore sbagliato: è una scelta per pagina, non per modo». La scelta *è*
> per pagina — una su 37 — ma il modo in cui la pagina la esprime è proprio l'alias del token
> per modo sulla property d'istanza, cioè la composizione «BOOLEAN di componente × BOOLEAN
> responsive» che `CLAUDE.md` documenta. Deprecazione revocata, con la storia scritta nella
> descrizione.

**Conto rivisto: 104 → 102 orfane**, di cui 55 dichiarate per costruzione e **52** che
chiedono una decisione per famiglia.
