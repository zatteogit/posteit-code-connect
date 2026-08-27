# Audit variabili e stili — primo giro (27/08)

§14 della direttiva. Perimetro: **1274 variabili in 9 collection**, 109 stili di testo,
2 di effetto, 6 di colore. Misura sui **tre carrier** — alias fra variabili, stili, legami
di nodo — e sul file **intero**, comprese `.backup`, `Asset`, `Cover` e le 200 bande di
«Pagine di esempio».

Numeri di base: **830 archi di alias**, **458 riferimenti dagli stili**, **700 variabili
legate ad almeno un nodo**.

## Metodo: la bitmap sull'indice ordinato

Per sapere se una variabile è legata a un nodo bisogna camminare ogni page, e le page si
caricano una per chiamata. Restituire la lista degli id usati costa ~32 kb per page. Invece:
ogni chiamata ordina `getLocalVariablesAsync()` per id — ordinamento **deterministico e
identico in ogni chiamata** — e restituisce una **bitmap di 1274 bit in esadecimale**, cioè
**320 caratteri**. L'unione si fa con un OR.

Guardia: la lunghezza dell'esadecimale deve valere `ceil(n/8)*2`. Se qualcuno aggiunge o
toglie una variabile fra due chiamate, l'indice cambia e il controllo si rifiuta.

⚠ «Pagine di esempio» va in timeout se camminata intera: taglio interlacciato in 4 parti sui
figli di primo livello, con `figliTot`/`figliVisti` nel risultato — 4+4+4+3 = **15 su 15**.

⚠ **`node.layoutGrids` SOLLEVA su un nodo SECTION** invece di rispondere `undefined`, e con
lui ogni accesso a un campo che quel tipo non ha. Quattro chiamate morte prima di capirlo.
Ogni lettura passa ora da `get(n,p)` con try/catch. *Le chiamate sono atomiche, quindi il
costo è stato solo di tempo* — ma un censimento scritto senza guardia si ferma sul primo
tipo di nodo che non conosce, e sembra un problema del file.

## 1. Il risultato grosso: `.Personas` è il 31 % delle variabili e non la consuma nessuno

| collection | n | legate a nodi | alias o stili | **orfane** |
|---|---:|---:|---:|---:|
| `.Personas` | 399 | **1** | 0 | **398** |
| `Responsive` | 377 | 291 | 68 | 75 |
| `Semantic` | 207 | 202 | 106 | 1 |
| `.Primitives` | 143 | 78 | 108 | 14 |
| `Component` | 62 | 57 | 10 | 5 |
| `.Documentation` | 60 | 56 | 16 | 4 |
| `Theme` | 14 | 14 | 0 | 0 |
| `Typography Variant` | 11 | 0 | 10 | 1 |
| `.Content` | 1 | 1 | 0 | 0 |

**498 orfane su 1274 (39 %)** — ma 398 sono `.Personas`. Al netto: **100 su 875, l'11 %**.

`.Personas` ha due modi (`Anna`, `Salvatore`) e contiene dati di persona: nome, indirizzo,
data di nascita, codice fiscale, carte di pagamento. È il meccanismo con cui si prototipa
una schermata loggata cambiando modo al frame — e **non è cablato da nessuna parte**: una
variabile su 399 ha un legame di nodo.

> **Non è una lista di cancellazioni, ed è una domanda per l'utente.** Una collection di
> persona è inventario *destinato* a essere consumato, come l'asse `family=object` di
> `Media/default` che il suo template difende («è il posto dove andranno le altre»). Le due
> letture — «debito morto» e «meccanismo pronto e mai acceso» — portano ad azioni opposte.

## 2. ⚠ La libreria è PUBBLICATA: «zero consumatori» è una claim su questo file

Ogni numero qui sopra copre i tre carrier **dentro `h5vaYJomRGgEPKXR1LsfYu`**. Una variabile
pubblicata può essere legata da un file consumatore che questo censimento non vede. Quindi
nessuna cancellazione diretta: vale la regola già scritta per i componenti — **una corsia
«Deprecati» è la forma reversibile della stessa decisione**.

## 3. Salti di tier: 78 → 15, e la differenza è Foundations

Il primo conto diceva **78 primitivi legati direttamente a un nodo**, cioè metà della scala
primitiva che scavalca il tier semantico. Falso: **63 di quei 78 sono legati SOLO su
Foundations**, che è la tavola che documenta i primitivi — lì il legame diretto non è un
salto di tier, è il contenuto della tavola.

> *Prima di chiamare difetto una regolarità, cerca la popolazione legittima che condivide
> quella struttura.* Qui la popolazione legittima era un'intera page, e senza escluderla il
> rapporto avrebbe ordinato di ricablare 63 campioni che sono giusti.

I **15** che restano, con le page che li legano e i semantici disponibili:

| primitivo | dove | semantici candidati |
|---|---|---:|
| `typography/weight/semibold` | 13 page | 5 |
| `radius/full` | 14 page | 1 |
| `spacing/1` · `spacing/2` · `spacing/3` · `spacing/4` | Section + Pagine | 7 · 3 · 4 · 3 |
| `measure/3` | Section + Pagine | 1 |
| `color/ice-blue/97` | Pagine | 7 |
| `color/gray/80` | Input | 2 |
| `typography/line-height/6` | Navigation, .backup, Pagine | 1 |
| **`color/ice-blue/98`** | Layout + tutte le Pagine | **0** |
| `color/gradient/bg-color-custom-01/{from,to}` · `-05/{from,to}` | Section, Pagine | **0** |

Tre classi, tre azioni diverse:

- **10 hanno un semantico** e vanno ricablati — ma `spacing/1` ha **sette** candidati e
  `color/ice-blue/97` pure: *fra valori uguali con più candidati semantici la scelta è di
  RUOLO e non è automatizzabile.* Si fa per famiglia, non in blocco.
- **I 4 stop di gradiente non hanno semantico, ed è coerente con una decisione già presa**
  (26/08: i gradienti sono fondi editoriali di Concept B, esclusione dichiarata dalle
  fondamenta). Il legame diretto va **dichiarato**, non corretto.
- **`color/ice-blue/98` non ha semantico ed è un buco vero**: un fondo che ricorre su Layout
  e su tutte e quattro le bande di ogni pagina, senza un ruolo che lo nomini. *Un legame
  inventato lo nasconderebbe; il buco va colmato con un semantico e la sua ancora nel kit.*

## 4. `utility/spacing/*`: 26 rampe su 33 senza un solo legame di nodo

Le 33 rampe responsive costruite il 14/08 (`utility/spacing/2-sm-3`, `3-md-4`, …) risultano
in gran parte **mai legate**. Non è inventario morto: il kit **usa** quelle utility (2799
occorrenze censite sulle 50 pagine), quindi non è una scala di troppo — è il **cablaggio non
finito**. La correzione è applicarle dove il markup le dichiara, non cancellarle.

> Le due letture di uno stesso zero — «nessuno la usa, togliamola» e «nessuno l'ha ancora
> collegata, colleghiamola» — si distinguono **solo guardando il kit**, mai il file Figma.

## 5. Le altre orfane, per collection

- **`Component` (5)**: `button/default/height-md` — già documentata il 01/08 come
  **collisione di vocabolario** (esiste una omonima in `Responsive`) —,
  `component/footer/logo/height`, `abstract/hero/margin-bottom`,
  `component/button/margin-top`, `component/advantage-detail-spec/border-color`
  (quest'ultima è il token con *il valore giusto e il ruolo sbagliato* di cui il 26/08 avevo
  erroneamente scritto che si chiamava `utility/border/color`).
- **`.Primitives` (14)**: `stroke/0`, `opacity/0..3`, `typography/size/{7,11,12,14,15,16}`,
  `letter-spacing/6`, `effect/drop-shadow/{offset-y,blur}/2`. Sei gradini tipografici mai
  usati: da leggere insieme alla lezione della scala di spacing («un contratto che regge 13
  volte su 17 è peggio di nessun contratto»).
- **`.Documentation` (4)**: `meta/document-version`, `-complete`, `section/gap` sono
  **dichiarate orfane per costruzione** nel giro del 26/08 — il censimento le ritrova, ed è
  la conferma che il predicato vede giusto. Resta `text/faint`.
- **`Semantic` (1)**: `size/icon/default`. **`Typography Variant` (1)**:
  `component/list-item/font-size`.

## 6. Scope: 96 variabili a `ALL_SCOPES`

71 in `Responsive`, e in maggioranza **BOOLEAN** (`show-label-login`, `has-border-left`,
`responsive-show`): per una boolean l'elenco degli scope ha un significato diverso, quindi
la voce va misurata prima di «correggerla». Le altre — 4 `Semantic` (fra cui
`stroke/focus-ring` e le tre `heading/*/h4` create il 16/08), 3 `.Primitives`, 3 `Component`,
3 `.Documentation`, 2 `Theme`, 10 `.Personas` — inquinano il picker di ogni proprietà.

## 7. ⚠ Un carrier perso mentre lo citavo

Il secondo script ha riportato **86** orfane in `Responsive` contro le **75** del primo. Non
è una discordanza del file: il secondo predicato era «nessun legame di NODO», e aveva perso
il carrier degli alias e degli stili. Le undici di differenza sono variabili consumate da uno
stile — fra cui `semantic/typography/heading/size/large` e le sorelle, che i text style
legano.

> *«Zero riferimenti» è un'affermazione sui carrier che hai interrogato* — regola citata
> nella skill, e violata nello script successivo a quello che la applicava. Il numero
> pubblicabile è **75**; 86 è un'altra domanda.

## Che cosa resta da misurare

- **stili**: 109 di testo, duplicati per valore+ruolo, e quali sono senza descrizione
  (quindi con la rampa non falsificabile);
- **coerenza dei nomi dei layer fra varianti sorelle** (la prova del multi-edit);
- **grafo dei componenti**: tier, fan-in, annidamento verso l'alto;
- **ricorrenze nelle pagine esempio** — le ricette candidate a diventare componenti con slot.

---

## Eseguito il 27/08: `.Personas` rimossa (decisione dell'utente)

> *«Togliamo personas, lo rifaremo per bene in altro file.»*

**399 variabili in meno: 1276 → 877**, e la collection passa da 9 a 8. Schema conservato in
[`scratchpad/personas-schema.md`](personas-schema.md) — la **tassonomia**, non i valori: quelli
erano dati di prototipazione per due persone e vanno riscelti, non recuperati (e restano nella
cronologia versioni del file).

### Le guardie, ri-eseguite immediatamente prima della `remove()`

Non fidandosi del censimento di un'ora prima, dentro la stessa chiamata che cancella:

- `hiddenFromPublishing === true` — **è la guardia che rende sicura la cancellazione su una
  libreria pubblicata**: una collection privata non è esposta ai file consumatori, quindi
  «zero consumatori qui» *è* zero consumatori. Senza quel flag mi sarei fermato;
- `remote !== true`; esattamente **399** variabili; **zero alias entranti** da fuori; **zero
  stili** che la usino; **zero pin di modo** su qualunque page. Ognuna solleva e la chiamata è
  transazionale, quindi un solo controllo fallito avrebbe lasciato il file intatto.

### Il cancello

**200 frame su 200, `ok: true` su tutte e quattro le parti**, zero stantie, zero sbordi, e le
quattro somme **identiche alla cifra**: `167 922,6424 · 130 124,0096 · 129 016,3335 ·
128 567,4197` → **555 630,4052**, prima e dopo.

### Due cose da dichiarare

⚠ **Una variabile su 399 aveva un legame di nodo**, e non l'ho localizzata: trovarla avrebbe
richiesto di ricamminare tutte le page. Era una STRING, quindi al più legava i `characters` di
un TEXT — e se il testo fosse cambiato il cancello delle altezze l'avrebbe detto. **Residuo
dichiarato**: da qualche parte può restare un legame a un id morto, invisibile alla resa. È la
classe «deleted-but-still-bound», e si troverà al prossimo censimento che cerchi legami a id
non più vivi.

⚠ **La chiamata di verifica che cercava proprio quei legami è andata in timeout**: camminava
«Pagine di esempio» per intero, che è la trappola già scritta. Va spezzata col taglio
interlacciato come tutto il resto su quella page.

### Perché va rifatta, e non solo spostata

La tassonomia mostra due difetti d'impianto che un semplice trasloco si porterebbe dietro:
**ogni campo esisteva due volte** (il valore e la sua `-label`, e le etichette non variano fra
Anna e Salvatore — quindi non hanno ragione di stare in una collection per modo), e **lo stesso
indirizzo era modellato sei volte** (`billing`, `domicile`, `residence`, `shipping`,
`workplace`, `UP/favorite/address`). Da lì i 399. I campi *veri* per persona sono sull'ordine
dei 120.
