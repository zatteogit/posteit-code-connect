# Roadmap — suite di skill per design system in codice e in Figma

Piano di sviluppo **delle skill**, non di un progetto. Riguarda cosa manca alla
catena di strumenti perché sia possibile creare e mantenere un design system
allineato fra codice e Figma su *qualunque* repo.

Nato dal lavoro su un'app reale il 2026-07-26. Tutti i punti 1–5 sono stati
eseguiti lo stesso giorno; questo documento è ora **il consuntivo più ciò che
resta aperto**.

---

## Stato della catena

| Skill | Copre | Stato |
|---|---|---|
| `figma-generate-library` | **costruire** il sistema in Figma dal codice | preesistente |
| `figma-use` | meccanica dell'API Plugin | preesistente |
| `figma-code-connect` | collegare componenti Figma ↔ sorgente | preesistente |
| `figma-code-sync` | **mantenere** l'allineamento fra i due lati | esteso ✔ |
| **`design-system-code`** | **costruire e far rispettare** il sistema nel codice | **nuova** ✔ |

Il buco principale — tre skill per Figma e zero per il lato codice — è chiuso.

---

## 1. Skill `design-system-code` ✔

Estratta, non inventata: dai 1794 righe di guard di NuTree (`ds-tier-guard.ts`
678 + `ds-guard.ts` 596 + `ds-foundation-guard.ts` 520) **e** dalle 1390 righe
dell'implementazione indipendente di Vulcan. Avere due implementazioni della
stessa idea è ciò che ha reso possibile separare l'universale dal
progetto-specifico senza indovinare: l'intersezione è la dottrina, la differenza
è la traiettoria.

- [x] Architettura a tier applicata al codice, con **reachability nei due sensi**
      (nessuna primitiva orfana, nessun token pubblico irraggiungibile) e la mappa
      `RESERVED` con il controllo di obsolescenza.
- [x] Pattern ratchet — e la scoperta che il **ratchet per-file** rende la
      clean-list strutturalmente inutile, invece di doverla mantenere a mano.
- [x] Clean-list, documentata come ciò che serve *solo* a un ratchet sui totali.
- [x] Perimetro user-facing per raggiungibilità dal grafo degli import.
- [x] Contratti foundation: reachability, cicli, riferimenti irrisolti,
      completezza delle famiglie, monotonia delle scale, contrasto AA.
- [x] Esposizione al framework, con la tassonomia degli **escape hatch** per
      stack (Tailwind, CSS-in-JS, MUI, SwiftUI, Compose/Flutter) al posto delle
      regex specifiche di uno solo.
- [x] Le due cautele richieste (niente legacy grosso in tolleranza zero; il
      letterale di classe raramente *è* l'invariante).

**In più, non previsto dal piano originale e emerso dal confronto fra i due
repo:**

- **La traiettoria** ratchet → perimetro → clean-list → ratchet per-file → zero
  baseline con eccezioni file-exact. NuTree è a metà, Vulcan è a valle: sono la
  stessa cosa in due momenti, e confonderli è l'errore tipico.
- **Il ratchet come workflow di approvazione**: quando non esiste una forma più
  stretta (il mezzo step di spaziatura), il controllo non può essere un divieto e
  diventa "serve un commit che lo approvi esplicitamente".
- **Le zone strette vanno verificate anche in `--update`**, altrimenti la
  baseline diventa il posto dove le regressioni si nascondono.
- **Un guard senza test smette di funzionare in silenzio.** Due probe per regola,
  e quella negativa è la metà importante.

### Progetti nuovi e progetti esistenti sono due guard diversi

Aggiunto dopo la prima stesura, che era scritta implicitamente per il solo caso
migrazione. **Un progetto nuovo parte dove una migrazione finisce**: niente
baseline, ogni pattern hard su tutto il repo dal primo commit. Montargli addosso
ratchet, clean-list e perimetro è macchinario che non gli serve, ed è il modo in
cui un greenfield si ritrova con un file di baseline il primo giorno e non esce
più dallo stadio 1.

Il rischio è quindi **invertito**: la migrazione rischia di essere troppo stretta
troppo presto, il progetto nuovo rischia di *scendere* la scala. Da cui la regola:
alla prima cosa non correggibile subito si usa un'eccezione file-exact, non una
baseline — e se una baseline arriva davvero, va detto ad alta voce che il
progetto ha cambiato categoria.

`SKILL.md` ha ora due percorsi di installazione (§7a greenfield, §7b esistente) e
lo starter ha `CONFIG.mode`.

### Criterio di uscita: soddisfatto, ed eseguito

Il criterio era «bastare a installare l'enforcement su un repo vuoto». La sola
documentazione non lo soddisfa, quindi la skill include
`assets/ds-guard-starter.mjs`: guard eseguibile, zero dipendenze, `CONFIG` in
testa, due modalità.

**Provato davvero**, non solo scritto — su due repo reali e su un progetto nuovo
costruito apposta:

| Verifica | Esito |
|---|---|
| NuTree — grafo di raggiungibilità | 262/306 file da 11 route |
| NuTree — grafo dei token | 161 primitive tutte consumate, 183 pubblici, 0 pigmenti nei pubblici |
| NuTree — contrasto AA | 15 coppie, 2 modi, tutte ≥ 4.5 |
| NuTree — ciclo `--report` / `--update` / check | exit 0 / 1 / 0 corretti |
| **NuTree — proprietà per-file** | totale invariato **837 → 837** con un file salito → **REGRESSIONE rilevata** |
| Vulcan — struttura diversa | degrada in modo onesto (`primitives 0/0` segnala il mismatch di convenzione), niente crash |
| Greenfield — progetto pulito | exit 0 |
| Greenfield — `--update` | **rifiutato** con exit 2, invece di creare una baseline |
| Greenfield — violazione in un file **non raggiungibile** | rilevata: il greenfield copre tutto il repo, non il solo perimetro |
| Greenfield — probe negativa | `var(--x, #ff0000)` continua a fallire dopo la correzione del falso positivo |

Tre bug veri trovati **eseguendolo**, tutti del tipo che produce output sbagliato
e sicuro di sé:

- il walker seguiva gli import di asset binari; un PNG letto come testo contiene
  sequenze che sembrano hex → 233 file di perimetro invece di 104, con debito
  inventato;
- le custom property contestuali (`style={{ "--tone": … }}`) risultavano
  riferimenti irrisolti — findings non correggibili, cioè il modo tipico in cui
  una regola viene spenta;
- **`--background: var(--_ref-white)` veniva segnalato come pigmento hardcoded**,
  perché la regex trovava la parola `white` dentro il *nome* del token
  referenziato. Il guard puniva esattamente l'aliasing che esiste per incoraggiare.
  La forma generale — *ogni regola che ispeziona un valore deve prima rimuoverne
  le parti che sono riferimenti* — è ora documentata.

Tutti e tre corretti, con probe negativa a dimostrare che la correzione non ha
allargato la maglia.

---

## 2. Pipeline DTCG bidirezionale — progettata ✔, non implementata ✖

`references/dtcg-pipeline.md`: architettura generate / apply / verify, policy di
ciascuno, e soprattutto **l'enumerazione preventiva delle perdite del
round-trip** — che è il punto in cui queste pipeline falliscono.

- [x] Le mappature lossy, una per una, con la decisione da prendere: i FLOAT di
      Figma senza unità contro `dimension: {value, unit}`; **DTCG non ha il
      concetto di mode**; i compositi sono *style*, non variabili, e gli style non
      hanno modi; scopes/codeSyntax solo in `$extensions`; alias per id contro
      alias per path.
- [x] La regola che tiene onesta la pipeline: **rifiutare invece di
      approssimare**, e test di round-trip su fixture dal primo giorno.
- [x] Il check in CI, con le tre proprietà che decidono se sopravvive (confronto
      su valori normalizzati; diff espresso in token; missing/extra/changed
      separati perché hanno cause diverse).
- [x] Style Dictionary / Tokens Studio contro script propri, con la
      raccomandazione: comprare i transform, scrivere il lato Figma, **possedere
      il verify** perché codifica la propria definizione di "uguale".

**Resta aperto e va detto chiaramente:** il codice eseguibile della pipeline non
è nella skill. Non per mancanza di tempo — generate dipende dal token source del
progetto e apply dal file Figma, quindi uno starter universale sarebbe una
finzione. La skill dà la progettazione e i vincoli; l'implementazione è per
progetto. **Da verificare prima di costruirla:** la REST API delle variabili
Figma è vincolata al piano, e se non è disponibile il gate headless va
riprogettato (fallback onesto: export manuale schedulato e committato).

---

## 3. Misura della parità dei componenti ✔

`references/component-parity.md`. Quattro censimenti da leggere insieme perché si
spiegano a vicenda.

- [x] Parità varianti/prop, con la tabella delle asimmetrie e cosa significa
      ciascuna (finzione di design ↔ cecità di design ↔ mapping che sbaglierà).
- [x] Istanze staccate, con i due affinamenti resi possibili da Code Connect.
- [x] Rapporto istanze / frame grezzi per tavola.
- [x] **Censimento degli override** — non era nel piano ed è il più utile: un
      campo sovrascritto sulla maggioranza delle istanze **è una variante
      mancante**. È ciò che trasforma "il design system sembra rigido" in un
      elenco.

✔ **Collaudati** il 2026-07-26 sul file *UI Library — Corporate*
(`QWgXy1MfSjIrA8SHMT6Snk`, 14 pagine, 386 variabili, 71 componenti, 7282 nodi di
testo). Vedi «Collaudo su file reale» più sotto.

---

## 4. Accessibilità su entrambi i lati ✔

`references/accessibility.md` (lato Figma) + regole F1–F3 di `design-system-code`
(lato codice).

- [x] Controllo di contrasto sulle coppie di token nel file Figma, per modo, con
      risoluzione degli alias fra collection.
- [x] Sezione in `SKILL.md`, che prima non nominava il contrasto.
- [x] Collegamento a `design:accessibility-review` per ciò che è comportamento e
      non può essere statico.
- [x] **La trappola della superficie in alpha** (`bg-primary/10` + `text-primary`):
      sconfigge ogni checker su entrambi i lati, e in Figma esiste *perché* un
      paint bindato non può portare anche un tint. Proporre le coppie container
      non è un cambio estetico: toglie la ragione per cui il workaround esisteva.
- [x] **Diff delle due liste di coppie in CI** — se il codice ne controlla 23 e
      Figma 18, cinque non sono verificate e nessuno dei due report lo dice.

---

## 5. Tipografia e motion di primo livello ✔

Nuova sezione in `references/token-architecture.md`.

- [x] Livello semantico per la tipografia: ruoli e non taglie, e **la line height
      viaggia con la size** (una size senza la sua interlinea è mezzo token, e la
      metà mancante viene indovinata per componente).
- [x] **Text style contro variabili**, il capitolo a sé: uno style è un composito
      **senza modi**, una variabile è un valore singolo con i modi. Da cui il
      fallimento tipico — la scala tipografica responsive costruita come quattro
      style per ruolo, che poi richiede di toccare ogni nodo di testo.
- [x] Motion: durate ed easing semantici che nominano **il ruolo
      dell'interazione** (`--motion-disclosure`), non il componente che per caso
      lo usa; reduced motion come parte del contratto.

---

## Lacune delle skill esistenti — verificato su 85 file `.md`

Sezione invariata: è un referto verso monte, non una lista di lavori. Le voci ✗
sono ora coperte da `figma-code-sync`; quella che va segnalata fuori resta una.

**Il caso `maxWidth`.** `figma-use` lo documenta in `variable-patterns.md` e
`api-reference.md` come chiamata normale, senza dire che sulle istanze non
attacca: `setBoundVariable` **riporta successo e lascia `maxWidth: null`**.
Seguire la skill alla lettera riproduce il bug. Non è una lacuna passiva, è una
trappola.

- [ ] **Aprire l'issue** su <https://github.com/figma/mcp-server-guide>. Non l'ho
      fatta io: è un intervento pubblico su un repo di terzi e va deciso da te.

**Secondo referto: gli slot sono invisibili dall'indice.** `component-patterns.md`
li documenta bene (createSlot, binding manuale, popolamento nelle istanze,
restrizioni), ma la tabella dei riferimenti in `figma-use/SKILL.md` riassume quel
file come *"combineAsVariants, component properties, INSTANCE_SWAP, variant
layout, discovering existing components, metadata traversal"* — gli slot non
compaiono, né lì né altrove nella SKILL.md. Un agente che si fida dell'indice per
decidere cosa caricare conclude che la funzionalità non esista. Non è una
trappola come `maxWidth`, è un riassunto rimasto indietro rispetto al file che
riassume — una riga da aggiungere alla tabella.

---

## Collaudo su file reale — *UI Library — Corporate*

Eseguiti gli script del lato Figma su un DS di produzione (Bootstrap 5,
un dominio di produzione). Tre difetti trovati **eseguendo**, uno dei quali nella
dottrina e non nel codice.

| Difetto | Dove | Correzione |
|---|---|---|
| **Le coppie di contrasto non sono derivabili dai nomi.** Due derivazioni provate: prodotto cartesiano di gruppo (121 coppie, decine a ratio esattamente 1.00 = coppie inesistenti) e match del segmento di variante (11 coppie, ancora sbagliate: in quel file il terzo segmento nomina *la variante dell'elemento*, non *il foreground di quella superficie*). 8 surface senza foreground e 12 foreground senza surface sono la spia. | `accessibility.md` diceva l'opposto | Ritirata l'affermazione. Sostituita con il **censimento delle coppie osservate**: si leggono dalla tela invece di indovinarle dai nomi. Non può inventare una coppia, e trova quelle che nessuno ha dichiarato |
| **`.parent` lancia, non ritorna `null`** (`get_parent: Unknown node type`). Nessun type-guard protegge, perché `p && p.type !== "PAGE"` valuta `p.parent` per primo. Probabilmente nodi da libreria remota (424 istanze remote in quel file) | crash al primo run | try/catch per ogni salto + cap di profondità, in tutte le risalite — incluso l'helper `owner()` di `component-tiers.md` |
| **Gli orfani non hanno senso per pagina.** Sulla sola pagina componenti 39 su 71 risultavano orfani, ed erano header, footer e card — cioè esattamente ciò che i template consumano | `component-tiers.md` | Gli orfani si calcolano solo dopo aver unito gli archi di **tutte** le pagine. Aggiunto anche il conteggio dei main remoti, che troncano il grafo |

**Ciò che invece ha funzionato al primo colpo:** l'inventario dei token verbatim
da `census-recipes.md`; la risoluzione degli alias fra collection con modi
diversi (Theme light/dark → Semantic "Mode 1" → Primitive), che era il punto che
temevo; il rilevamento dell'alpha come «non verificabile staticamente»; e il
grafo di dipendenza dei componenti, che ha prodotto una distribuzione di fan-in
sana (25 → 18 → 6 → 5 → 4… con 27 singleton) e zero cicli.

### Secondo giro — un file consumer (fork del corporate)

Eseguiti i due script che restavano. Altri due difetti, entrambi nei miei script.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **Denominatore sbagliato nel censimento degli override.** `instance.overrides` dà una voce per *nodo* sovrascritto dentro l'istanza, non per istanza: sommando e dividendo per il numero di istanze escono rapporti sopra 1 | `rate: 21.79` | Si contano le **istanze distinte** per campo. Il conteggio dei nodi diventa una seconda dimensione utile, `avgNodesTouched`, che distingue un default sbagliato da un componente riassemblato a ogni uso |
| **«Un frame che renderizza qualcosa è il finding» è troppo grossolano.** Su una tavola pulita segnalava 30 finding, tutti falsi positivi: righe di griglia e contenitori di breakpoint (`row`, `md`, `sez-prefooter`) | v1 del cancello | Distinzione **foglia vs contenitore**: una foglia che renderizza è il finding; un contenitore con sfondo è legittimo, ma il suo fill dev'essere un token. Con la v2 le tre tavole template passano a **0** e la Modale isola **17 rettangoli disegnati a mano** (`Rectangle 1`, `separator` — i nomi di default sono la spia) |

Da cui una regola di lettura che vale in generale: **confrontare tavole sorelle,
non soglie assolute.** Le cinque tavole hanno dato 0 / 0 / 0 / 17 / 0 — l'anomalia
*è* il rapporto, e una soglia avrebbe richiesto taratura dicendo meno.

Reperti veri su quel file: `mod-header` con `gridStyleId` sovrascritto su
**92/92** istanze e un'icona con `fills` su **105/105** — non sono decisioni per
istanza, sono default che non dovrebbero esistere. E 9071 istanze su 9071 con
main remoto: è un file puramente consumer, il che va detto prima di trarre
conclusioni sul suo grafo.

### Terzo giro — un design system multi-file (Zenit, 3 librerie)

Fondamenti (647 variabili, primitive→semantic per dominio) + Componenti e Pattern
(~70 pagine, zero variabili locali) + Asset. Primo test del caso multi-file, e ha
prodotto **il difetto più grave della giornata**.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **Le ricette di censimento token sono cieche sui file consumer.** `getLocalVariablesAsync()` e `getLocal*StylesAsync()` restituiscono array vuoti in un file che consuma una libreria — e il file può essere tokenizzato al 90% | il file Componenti riporta `totalVariables: 0` e `styles: tutti 0`, mentre i suoi nodi hanno **5634 fill bindati contro 691 letterali**, tutti su variabili remote | Aggiunto un passo **«qual è il ruolo di questo file»** prima di ogni censimento token, con la tabella di ramificazione. In un consumer si ignorano le API locali e si leggono i binding dai nodi, risolvendo gli id e controllando `variable.remote` |

Confermati invece, e ora citabili con numeri: `findAllWithCriteria({types:["SLOT"]})`
è accettato come criteria type; **zero slot** in una libreria del 2025 con 126
componenti interni — usano ancora `INSTANCE_SWAP` + booleani, quindi «non avete
slot» non è mai il finding; e il prefisso `.` come convenzione di privacy dei
componenti (Figma li nasconde dal pannello Assets), gemello del prefisso sulle
collection di variabili.

Reperto sul sistema: **`withCodeSyntax: 0` su 647 variabili** — il collegamento
token↔codice non è mai stato impostato, su un DS che alimenta app e web.

### Quarto giro — parità Figma ⇄ codice, finalmente

Con due kit HTML/SCSS reali dello stesso ecosistema è stato possibile fare il confronto
vero, che è il punto della skill e non era mai stato provato.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **Un alias può uscire dal file.** `getLocalVariableCollectionsAsync()` restituisce solo le collection locali, ma una variabile locale può aliasare una remota — una palette di brand condivisa è il caso standard, e una buona pratica | `TypeError: cannot read property 'modes' of undefined`, su due token che puntavano a `🎨 Brand/…/pantone-…` | `getVariableCollectionByIdAsync` con cache. Un resolver che avesse restituito `null` in silenzio sarebbe stato peggio: avrebbe fatto sparire i colori di brand dall'audit |

E soprattutto **le quattro classi di divergenza**, ora documentate come «cosa
trova davvero il passo verify» in `dtcg-pipeline.md`: valore diverso a parità di
nome; **ordinale che significa cose diverse sui due lati** (Figma
`colors/primary/25` = `#00297a` = codice `$color_primary_20`); **naming di un
lato più avanti dell'altro** (Figma ha `accent`/`subtle`/`feedback/alert`, il
codice ancora `secondary`/`red`/`orange` — stessi valori, vocabolario diverso, e
un diff sui soli valori riporta zero problemi); e **un asse che esiste da un lato
solo**.

L'ultima è quella da cercare per prima, perché invalida le altre: il file Figma
ha una collection Theme di 129 variabili con light/dark, e il codice **non emette
una sola custom property propria** — il DLS compila variabili Sass in letterali,
quindi non esiste un aggancio a runtime per il tema. Il dark mode è interamente
progettato e strutturalmente non spedibile. Il che spiega anche perché i
fallimenti di contrasto in dark erano passati inosservati: nessuno rivede un modo
che non esce mai.

**Il reperto più istruttivo** è che il censimento del contrasto ha dimostrato lo
skip di tier invece di limitarsi ad asserirlo: tutte le coppie che passano in
light e crollano in dark hanno come sfondo un token **Semantic** bindato
direttamente — e Semantic ha un solo modo, quindi non può ribaltarsi. Il tier
Theme, l'unico con light/dark, viene scavalcato. La coppia più usata del file
(523 usi) fa 10.17 in light e **1.29** in dark. Skip di tier e fallimento di
accessibilità sono lo stesso difetto, e il contrasto è il modo più economico per
vederlo.

### Quinto giro — impacchettamento e riesecuzione

`assets/figma-census.js`: un solo script read-only, tre modalità (`file` / `page`
/ `board`), che porta dentro tutte le correzioni. Chiude l'asimmetria col lato
codice. Impacchettarlo ha significato **rieseguire tutto**, ed è servito.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **La monotonia delle scale non verificava nulla.** Una scala vive nel tier semantico, quindi i suoi valori sono alias, non numeri: letti direttamente diventano oggetti, ogni membro viene scartato come «non numerico» | `n: 0` su tutti i prefissi, con aria di essere passato | Risolvere l'alias prima di confrontare |
| **L'ordine veniva dall'array, non dal nome.** `vars` torna in ordine di creazione | `corner/smooth=16, corner/streight=0, corner/full=32` letto come sequenza | Ordinare per l'ordinale nel nome |
| **Un prefisso non è una scala.** `corner/smooth\|full\|subtle` non ha ordine intrinseco; `elevation/x\|y\|blur\|spread` raggruppa quattro proprietà | quasi tutti i «notIncreasing» erano falsi positivi | **Tre rifiuti**: niente ordinale nei nomi → non verificabile; ordinali duplicati → più serie interlacciate; altrimenti ordina e confronta. Verificato con probe negativa (ordine rotto iniettato → rilevato) e positiva (`radius/` pulito → zero) |

Verificato anche ciò che prima non lo era: il file corporate ha **25 slot**,
quindi il censimento slot li trova quando ci sono. E un reperto nuovo:
`.atom-breadcrumbs`, `.atom-main-headings`, `.atom-nav-v-li`, `.atom-thumbnail`
hanno **height e width sovrascritti sul 100% delle istanze** — non è una variante
mancante, è un modello di dimensionamento sbagliato (`FIXED` dove serve
`FILL`/`HUG`).

### Sesto giro — `design-system-code` su uno stack terzo

Kit Bootstrap 5 + SCSS + HTML reale: niente TypeScript, niente grafo di
moduli. **Non è girato senza modifiche** — l'affermazione «la metà senza
dipendenze gira su qualunque stack così com'è» era falsa, e ora `install.md`
racconta com'è andata davvero.

- **Le variabili Sass sono un'altra forma**: `$name: value;` a livello di file,
  con `!default`, senza blocchi e quindi senza modi. Aggiunto
  `CONFIG.tokens.syntax: "scss"`; da lì in poi cicli, riferimenti irrisolti,
  reachability e contrasto hanno funzionato senza toccare altro.
- **Un file di token piatto fa degenerare la regola sui pigmenti**: senza
  convenzione di prefisso privato ogni token è pubblico e ogni colore è un
  finding — 43 voci identiche. Ora il guard riconosce il caso e ne riporta
  **una**, strutturale: *«non esiste un tier di primitive; è un tier piatto, non
  43 difetti»*.
- **Il perimetro non ha senso senza un grafo di import.** Con `entries` vuoto il
  guard lo dichiara inattivo invece di far finta di passare.

Inventario risultante: 68 file, **1700 hex letterali, 588 funzioni colore**.
Nessuna regressione sul percorso CSS (greenfield e NuTree ri-verificati).

### Settimo giro — chiusura dei punti aperti

Quattro dei cinque punti rimasti. Ognuno ha prodotto un difetto, e tre dei
quattro sono della stessa famiglia: **un controllo che passa perché non ha
guardato niente.**

**Grafo dei componenti unito** — `CENSUS="graph"` (modalità nuova e leggera:
abbastanza da poterla lanciare su *tutte* le pagine) +
`assets/merge-component-graph.mjs`.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **Un arco componente→componente non è l'unico modo di essere usati.** Un'istanza posata direttamente su una pagina non ha un componente proprietario, quindi non produce nessun arco | la pagina Template: **4493 istanze, 0 archi**. Un merge sui soli archi dichiara orfano l'intero sistema | il censimento emette **due tipi di in-edge**: `edges` (dipendenza vera) e `pageUses` (posa su pagina). Il merge li conta entrambi |

Eseguito su tutte e 14 le pagine del Corporate (28129 istanze, 98 componenti, 302
archi): **10 orfani** invece dei 39 su 71 che sembravano tali su una pagina sola.
Con `ignorePages: ["Backup","WIP"]` diventano 14, e ne emergono 4 nella classe
nuova **«vivi solo grazie a una pagina scartata»** (`comp-selection`,
`comp-text-area`, `comp-card-logo`, `comp-card-link`).

Due reperti che prima non erano visibili per costruzione:

- **15 «ghost main»** — componenti non remoti, istanziati (`atom-text-block-element`
  97 volte, `.atom-PST-graph` 32) e **presenti su nessuna pagina**: Figma tiene
  vivo un main cancellato dalla tela finché esistono istanze. Le istanze
  funzionano e la sorgente non è raggiungibile da nessuno.
- **17 archi di annidamento verso l'alto**, tutti `.atom-* → comp-standard-button`,
  da 12 atomi diversi. O il bottone è un atomo con il nome sbagliato, o lo sono
  gli altri: in ogni caso è una decisione, non un dettaglio.

Il merge **rifiuta** con exit 2 se gli si passa una pagina sola, e rifiuta il
controllo di tier se non gli si configura una scala — dedurla dalla forma dei
nomi sarebbe indovinare, stessa regola delle coppie di contrasto.

**`design-system-code` su un repo di terzi** — Shoelace, 336 file TypeScript.
Due difetti, entrambi silenziosi: il blocco `:root` non veniva trovato perché il
file lo apre con una **lista di selettori** (e da lì in poi nessun contratto
veniva verificato), e il perimetro collassava a **1 file su 336** perché il
resolver non provava `./x.js → x.ts`, che è la convenzione ESM di TypeScript.
Corretti: 240/336 raggiungibili, 6 finding di perimetro, **zero falsi positivi**.
Dettagli in `design-system-code/references/install.md`.

**Pipeline DTCG** — il prerequisito è caduto: `whoami` riporta piano
**Enterprise**, quindi la REST API delle variabili è disponibile. Ma la strada
più corta non ne ha bisogno: `CENSUS="dtcg"` fa l'audit read dal Plugin API,
senza token e senza vincolo di piano, e `assets/dtcg-verify.mjs` è il cancello.
Resta per progetto solo `apply`, che scrive.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **Accoppiare per valore accoppia anche le coincidenze.** `$border-radius-xl` e `$standard_line_height` valgono entrambi `1.5rem` | una coppia inventata in mezzo a 13 vere | due liste separate: un **colore** condiviso è quasi una prova, un **numero** condiviso non lo è. La lista debole non guida mai il report |
| **Un export DTCG completo non entra in una risposta** (20kb) — e metà del peso erano `$extensions` che ripetevano su ogni token la collection (che è già il gruppo) e il tipo Figma (derivabile da `$type`) | output troncato a metà | `$extensions` solo per ciò che il documento non sa già dire: scopes, codeSyntax, `unitless`, hiddenFromPublishing |

Eseguito: export della collection Theme del Corporate in modo `light` → 126 token
e **3 rifiuti veri** (tre token aliasano variabili *fuori dal file* — il caso che
DTCG non può esprimere e che la doc dice di rifiutare ad alta voce). Nel
risultato si legge anche uno skip di tier: `Theme.comp-input.icon.default`
aliasa direttamente `{Primitive.…}`, saltando Semantic.

Verify eseguito due volte su dati veri:

- *i due SCSS gemelli del caso di studio*: riproduce da solo il reperto dei «tre
  vocabolari» (`$color_red_40 ≡ $color_error_40`, `green ≡ success`,
  `orange ≡ evidence`) e ne trova uno nuovo — **`color_neutral_95` è `#f3f3f3`
  in un kit e `#f0f0f3` nell'altro**;
- *export Figma ⇄ corporate.scss*: la classe 4 scatta per prima e dice di
  fermarsi lì (9 assi contro nessun meccanismo di tema); il diff per nome trova
  **zero** corrispondenze e viene rifiutato come *una* constatazione invece che
  116 difetti; il diff per valore ne accoppia **20**, fra cui l'ordinale già
  documentato `ultramarine-blue/25 ≡ $color_primary_20`.

**Code Connect** — `get_code_connect_map` sul Corporate: `{}`. Nessuna mappatura,
su una libreria in produzione da due anni. Quindi **ogni parità misurata finora è
per nome**, e ora il censimento `graph` emette anche `declaredIds` (nodeId per
componente), che è l'input che a quella chiamata serviva. Il resto è lavoro nel
repo del codice (`figma connect create` / `publish`), non in Figma.

**Un reperto sull'API, per strada**: `get_metadata` senza `nodeId` promette «le
pagine di primo livello» del documento — sul Corporate ne ha riportata **una**
(`Cover`) su 14. `figma.root.children` da `use_figma` le dà tutte. Non fidarsi di
quella lista per decidere la copertura di un fan-out.

### Ottavo giro — le due ricette mai eseguite

Erano l'ultima riserva vera: documentate e mai provate contro un file. Eseguite
sul Corporate, hanno confermato la dottrina e prodotto due correzioni, entrambe
della solita famiglia.

**Cancello di accettazione dei template** (pagina Template, 5 tavole, 4493
istanze). `rawMarkCount: 0` su **tutte e cinque** — la distinzione foglia/
contenitore della v2 regge su una pagina grande senza un solo falso positivo.
Ma ogni tavola riporta `surfaceUnbound`: contenitori con un fill visibile **non
bindato**, e i nomi dicono cosa sono — `md`, `sm`, `xs`, `lg`, `row`,
`sez-prefooter`, `overlay`. Sono i contenitori di breakpoint e le righe di
griglia: legittimi come contenitori, dipinti con letterali.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **`unboundLayout: []` non vuol dire «il layout è tokenizzato»**, vuol dire che sulla tavola non c'era layout da guardare: la griglia di un template sta su un contenitore interno, che il cancello non raggiunge | lista vuota su tutte e 5 le tavole, con l'aria di essere passata | se la tavola non ha `layoutGrids`, il censimento lo **dice** invece di restituire una lista pulita |

**Censimento degli slot** (pagina Componenti, 435 componenti). 25 slot su 11
componenti, `findAllWithCriteria({types:["SLOT"]})` accettato. E il reperto:
**tutti e 25 gli slot hanno `slotSettings` assente.** Nessun `minChildren`,
nessun `maxChildren`, nessun `allowPreferredValuesOnly` in tutto il file — quindi
`withViolations: 0` non verifica niente, esattamente come la monotonia che
riportava `n: 0`.

| Difetto | Come si è manifestato | Correzione |
|---|---|---|
| **Due zeri diversi con la stessa faccia**: «nessuna violazione» e «nessun limite dichiarato, quindi niente da violare» | `withViolations: 0` | il censimento riporta `withSettings` e `violationsMeaningful`, e nomina il caso |
| **Un SLOT node per variante.** Un component set con 4 varianti riporta 4 slot per una sola API | `comp-footer-bottom` con `logos` due volte, `comp-card-simple-text` con `tag` tre volte | si riporta anche `ownerComponents`, che è il numero da leggere |

Con questo **ogni riga eseguibile delle due skill è stata lanciata contro un file
vero.**

### Nono giro — feedback dal campo

Due agenti hanno **usato** le skill su lavoro vero e hanno riportato cosa
migliorerebbero. È la prima volta che il ritorno non viene da noi, e le voci
migliori vengono dai loro errori, non dai successi.

Preso quasi tutto. **Due affermazioni verificate prima di scriverle**, perché una
skill che si vanta di misurare non può accogliere per fiducia:

- **`letterSpacing` su TEXT** — confermato dalle typings, non a parole: riga 5640
  di `plugin-api-standalone.d.ts` dichiara `boundVariables` a livello di nodo per
  i campi di testo come `VariableAlias[]` (un array), mentre per segmento è un
  alias singolo. Quella forma di tipo *è* la base del comportamento riportato:
  `setBoundVariable` aggiunge invece di sostituire. Nuova riga in §6, gemella di
  `maxWidth`.
- **Variabili cancellate e ancora bindate** — confermato **sul Corporate**:
  `colors/neutral/98` e `colors/neutral/97` risolvono per id, `remote: false`, e
  non sono elencate da nessun `collection.variableIds` né da
  `getLocalVariablesAsync()`. E il punto che ci riguarda: sono gli stessi due nomi
  che il nostro export DTCG aveva rifiutato come «aliasa fuori dal file». **Il
  nostro artefatto le aveva messe nel secchio sbagliato**, esattamente come il
  feedback prevedeva.

| Difetto | Correzione |
|---|---|
| `byId` costruito da `getLocalVariablesAsync()`, che **omette le variabili cancellate**: un target mancante veniva chiamato «cross-file» | `classifyVariableId()` con quattro classi — local / remote / **deleted-still-bound** / dangling — usato sia dal censimento di pagina (`variableHealth`) sia dai rifiuti DTCG. La membership si chiede a `collection.variableIds`, non alla lista locale: rispondono a domande diverse |

Altre voci accolte: la generalizzazione della riga `resize()` a *qualunque*
verifica dopo una mutazione; i tre trabocchetti di Tailwind v4 (token divisi fra
`:root` e `@theme`; `@theme inline` che ri-esporta i nomi su se stessi e sembra un
ciclo; `@theme` che non è un inventario); il ragionamento nomi piatti contro
cartelle, la cui premessa **è verificabile** — una custom property CSS non può
contenere `/`, quindi l'identità di nome fra i due lati esiste solo coi nomi
piatti, e i primitivi privati non perdono niente perché nel picker non compaiono.

**Sul lato codice, tre lacune strutturali:**

- **Il terzo caso mancava.** §1 imponeva nuovo-o-esistente; il caso più comune è
  «un guard c'è già — sta facendo quello che dichiara?». Il loro ritrovamento più
  utile non veniva da nessuno step della skill: `--self-test`, `--report` e
  `--report-json` dichiarati in `package.json` e implementati da nessuna parte,
  con la CI che eseguiva il primo sotto uno step chiamato *«Guard regression
  probes»*. Ora è una sezione con checklist eseguibile.
- **Staleness delle eccezioni e composizione ratchet/perimetro**: ingredienti già
  presenti, composizione no. Aggiunte, incluso il precondizione per ritirare una
  clean-list (ogni voce deve cadere in una zona applicata *anche* in `--update`).
- **La traiettoria contraddiceva il perimetro**, e questa è costata lavoro vero:
  §3 mette di proposito DevTools e admin fuori dal perimetro, ma «step 4 è una
  cancellazione, ed è il traguardo» impone di ripulire prima o poi proprio quel
  codice. Mancava il gradino: **una baseline permanentemente non-zero confinata a
  superfici non-prodotto è uno stato di riposo legittimo, non una migrazione
  incompiuta.** Senza quella riga un agente propone di bruciare debito che nessuno
  voleva toccare.

**Una voce respinta**: aggiungere a `benchmarks.md` i numeri del loro progetto
(«T5 aveva 516 binding orfani, ridotti a 8»). Il principio è già in §2, e quella
tabella è ora deliberatamente **solo pubblica** — rimetterci una misura privata
disfa il lavoro del settimo giro. Il ritorno resta valido, il posto è questo file.

**Nota operativa**: mentre applicavo queste modifiche un'altra sessione stava
editando le stesse skill. Tre `Edit` sono falliti con «file modified since read»,
e la riga `resize()` era già stata generalizzata da loro. Due sessioni che
scrivono le stesse skill si sovrascrivono a vicenda in silenzio: lavorare su una
per volta, o passare per il repo.

### Decimo giro — il portatore

Secondo ritorno dallo stesso agente, dopo altro lavoro sul campo. La voce
principale non è una trappola: è **una domanda che §2 non poneva**.

**Qual è il portatore giusto per questa proprietà?** Le tre regole di §2 scelgono
il *posto* più piccolo che governa di più; non scelgono il *tipo di cosa*. Per il
colore di un frame il portatore è la variabile sul nodo; per la tipografia è lo
**stile di testo**, che a sua volta binda variabili. Quindi un binding di
`fontSize` per-nodo non è «più diretto», è lo scavalcamento del portatore. Loro
hanno riordinato migliaia di binding per-nodo che erano esattamente quel bypass:
lavoro ordinato al livello sbagliato, invisibile perché **il censimento
`bound / viaStyle / literal` che facciamo da sempre sui fill non veniva fatto sul
testo**.

Verificato prima di scriverlo, e la verifica ha cambiato il codice:

| Reperto | Come | Conseguenza |
|---|---|---|
| **Uno stile di testo porta le modalità** — la mezza verità di §5 portava alla conclusione opposta | 16 stili su 16 in Simple Design System bindano `fontSize`, `fontFamily`, `fontWeight` | §5 corretto: lo stile non ha un *asse* di modi, ma i modi lo attraversano risolti nel contesto del nodo. È un token composito, non un'istantanea |
| **Il censimento del testo che stavo per scrivere era sbagliato** | un nodo TEXT riporta la binding *efficace*: con uno stile che binda `fontSize`, il nodo riporta un `fontSize` bindato suo. Contarli dava **1038 reperti e zero veri** | si confrontano gli **id**: id uguale a quello dello stile → ereditato; id diverso, o campo che lo stile non binda → override vero |

Il resto delle voci accolte: l'annidamento del portatore (spostare la tipografia
sugli stili ha *reintrodotto* lo skip di tier attraverso gli stili, che bindavano
primitivi — **un portatore nuovo eredita il proprio livello, non quello delle cose
che sostituisce**); il test per un tier finto (un primitivo chiamato col nome del
suo uso significa che il tier non c'è, e la spia è contabile: valori duplicati
sotto nomi diversi); la condizione per averne due (serve un separatore — modo,
tema, scala — non la simmetria con un altro asse); l'ambiguità del bersaglio come
blocco di prima classe, che dà a `$description` una ragione molto più forte —
**non è igiene, è il disambiguatore**; misurare per scoprire che il bersaglio è
sbagliato, non per stimare il lavoro; la firma geometrica anche per delta
impercettibili, perché l'auto-layout non accumula in proporzione; e `PERCENT`
contro binding su `letterSpacing`, gemello del paint bindato che non può portare
una tinta.

**Due autocorrezioni loro, entrambe difetti nostri:**

- `deleted-still-bound` era un'etichetta non guadagnata. Figma fa **soft-delete**:
  una variabile cancellata continua a risolvere anche con zero binding. Le due
  metà del reperto vengono da fonti diverse, quindi `classifyVariableId()` ora
  prende il **conteggio** e senza conteggio dice solo `deleted`. Il chiamante conta
  le occorrenze invece di collezionare id.
- Una dichiarazione di copertura vale solo per il portatore guardato. Il censimento
  ora emette `carriersCovered` e `carriersNotCovered`.

### Igiene delle install — una copia vecchia è invisibile

Cercando di installare la suite per Codex si è scoperto che qualcuno l'aveva già
fatto: `~/.codex/skills/` conteneva **copie** delle due skill, ferme alla sera
prima. Erano **508 righe indietro** su `figma-code-sync` e 84 su
`design-system-code`, senza nessuna novità del giro sul portatore — e ancora con
i valori di palette privati che erano stati rimossi dalla sorgente qualche ora
prima.

Nessuna divulgazione (è la sua macchina), ma è la stessa classe di difetto di
sempre: **la copia non era rotta, era vecchia**, e niente lo diceva.

`publish/sync-installs.sh` rispecchia le due skill dalla sorgente unica
(`~/.claude/skills`) in ogni radice che esiste — `~/.codex/skills`,
`~/.agents/skills`, `~/.cursor/skills` — e poi **verifica** che ogni copia sia
identica, con `--check` per la sola verifica. Provato con probe negativa: una riga
aggiunta a una install fa uscire exit 1.

Perché copie e non symlink, che non possono invecchiare: un walker che non segue i
symlink non trova niente, e non è verificabile che quelli di Codex e Cursor lo
facciano — `find` senza `-L` su una radice con symlink riporta già zero. Fra
«assente» e «silenziosamente vecchio» si scegli il primo solo se il secondo non è
rilevabile; qui è rilevabile, quindi copie più verifica.

## Cosa resta

1. ~~Aprire l'issue `maxWidth` a monte.~~ **Chiuso come non fattibile**: su
   `figma/mcp-server-guide` le issue sono disabilitate e non ci sono discussions
   (verificato via API il 2026-07-26). Resterebbe solo una pull request, che è
   un'azione di natura diversa e non è stata aperta. Il referto resta interno —
   §6 della SKILL.md lo documenta come trappola, che è dove serve davvero.
2. **`apply` della pipeline DTCG** — per progetto per costruzione: scrive su un
   file specifico. `generate` (lato Figma) e `verify` ora esistono ed eseguono.
3. **Creare le mappature Code Connect** nel repo che possiede i componenti. Lo
   strumento di lettura e il suo input sono pronti; le mappature no.
4. **Non ancora eseguiti**: il cancello di accettazione dei template
   (`template-composition.md` Parte D) e il censimento degli slot su un file dove
   gli slot esistono davvero — il Corporate ne ha 25.
