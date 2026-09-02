# Fase architetturale — direttiva utente del 27/08

Apre una fase nuova. Fino a qui il lavoro è stato **riallineamento della resa** al kit HTML
(ciclo per schermata, cancelli di altezza, diff a blocchi, fasce). Da qui in avanti si
**riordina il sistema**: variant contro variabili, tassonomia, naming, slot, pulizia del debito.

Il principio in una riga:

> **Figma deve rappresentare fedelmente il CONTRATTO del componente HTML, senza diventare una
> trascrizione letterale del codice.**

Quattro obiettivi insieme: (1) il kit HTML resta la sorgente di verità; (2) la fedeltà già
raggiunta va preservata; (3) il kit Figma diventa più semplice, coerente, scalabile,
manutenibile; (4) la ricerca della corrispondenza col codice non deve rendere Figma macchinoso.

## 1. Gerarchia delle priorità (in caso di conflitto, quest'ordine)

1. **Non alterare la resa validata.** Una struttura più elegante non è un miglioramento se
   introduce una regressione. Il cancello resta quello di sempre: *un cambio di carrier si
   verifica dal fatto che NON muove niente.*
2. **Il kit HTML resta source of truth** per aspetto, comportamento, varianti realmente
   esistenti, responsive, terminologia. Figma può astrarre, non può inventare un sistema
   alternativo.
3. **Ergonomia Figma.** Dove la trasposizione letterale gonfia i layer, rende fragile il
   componente o forza un uso innaturale delle property, è lecita una semplificazione — purché
   resa e comportamento tengano, il mapping col codice sia chiaro, e **lo scostamento sia
   dichiarato** (descrizione del set, non un commento perso).
4. **Migliorare davvero, non conservare per inerzia.** L'anzianità di una struttura, di un
   nome o di una variabile non è una ragione per tenerla. *Proteggi ciò che è corretto e
   validato, non il debito storico.* **Audace sull'architettura, prudente sulla resa.**

## 2. Metodo

Niente refactoring massivi alla cieca. Per ogni area: osserva com'è → verifica la resa contro
il kit → identifica il ruolo reale → individua ridondanze e debito → proponi la struttura più
semplice che preserva il comportamento → verifica alle quattro bande → consolida.

Non applicare meccanicamente Atomic Design, DRY o «tutto deve essere un token».

## 3. Responsive: quattro breakpoint ≠ quattro varianti

I breakpoint (`xs · sm · md · lg`) descrivono **stati del layout**; le variant devono descrivere
**cambiamenti reali del componente**. Se un componente è uguale da xs a md e cambia solo a lg,
si fanno due bande e il resto lo portano `FILL`, `min/max width`, `min/max height`, gap,
padding, variabili numeriche e booleane per modo.

**Non creare una variant `sm` o `md` solo perché quel breakpoint esiste.**

## 4. Container, auto-layout, comportamento delle istanze

Le regole responsive devono vivere **nel componente e nei token**, non essere ricostruite a mano
nelle pagine. Un'istanza inserita in una fascia deve adattarsi da sola: auto-layout, `FILL` dove
corretto, `HUG`/`FIXED` solo dove semanticamente giusti, `min/max`, variabili legate ai modi.

## 5. Coerenza strutturale e multi-edit

Variant dello stesso componente devono condividere gerarchia, layer, nomi, ordine e livello di
annidamento — salvo che il kit dichiari davvero strutture diverse.

**Il multi-edit è la prova del nove della coerenza**: se due variant che rappresentano lo stesso
oggetto responsive hanno strutture diverse senza necessità, il componente è modellato male.

## 6. Variant oppure variabile?

| Cambia | Portatore |
|---|---|
| un **valore** (larghezza, altezza, min/max, padding, gap, colore, visibilità, spacing) | **variabile per modo** / boolean |
| il **contenuto inserito** | **slot** |
| il **modello** (struttura, gerarchia, disposizione sostanziale, comportamento, interazione, contenuti obbligatori) | **variant** |

Ridurre le variant **non è un obiettivo assoluto**. Un componente con decine di boolean e
combinazioni fragili è peggio di poche variant ben definite. Il criterio:
*usa variabili e property finché riducono la complessità percepita; quando iniziano ad
aumentarla, valuta una variant o un componente distinto.*

## 7. Showcase ≠ component set

Il component set si ottimizza per riuso, manutenzione, chiarezza, robustezza, comportamento
delle istanze. **Non deve portare variant ridondanti solo per essere mostrate.** Lo showcase
mostra il sistema con istanze, property, mode e esempi preconfigurati.

Lo showcase è **distinto dalla struttura tecnica ma perfettamente coerente con essa**: niente
nomi diversi, tassonomie diverse, configurazioni che non esistono nel kit, componenti fittizi.

## 8. Linguaggio

- Code Connect, note tecniche, mapping → linguaggio **tecnico**, vicino al codice.
- Showcase → linguaggio da **design system**: cos'è, quando si usa, quali configurazioni
  esistono, come si comporta, quali vincoli ha. Non una documentazione del DOM o del CSS.

## 9. Naming e alias

Il kit ha naming storici non ideali (una card base chiamata `default`; contenitori di contenuto
chiamati `pills` che pill non sono).

> **Il nome in Figma deve essere comprensibile al designer, ma il nome tecnico originale deve
> restare sempre tracciabile** — via alias, descrizione, Code Connect, glossario.

Evitare in particolare nomi generici come `default` dove collidono con `default variant`,
`default state`, `property default`.

## 10. Tassonomia (operativa, non accademica)

| Livello | Che cos'è |
|---|---|
| **Primitive / token** | valori fondamentali. Non sono componenti. |
| **Atomo** | elemento UI minimo con responsabilità riconoscibile e riuso reale. Non «il layer più piccolo che posso estrarre». |
| **Building block** | riusabile, serve soprattutto a costruire componenti più complessi. Es. il Button può essere un building block se serve soprattutto a costruire i Button Group. |
| **Componente** | responsabilità definita, comportamento proprio, configurazioni controllate, riuso reale, autonomia. |
| **Pattern / ricetta** | composizione ricorrente; il valore è mostrare *come si compone*. |
| **Template** | struttura ampia e stabile: aree, gerarchie, slot, regole di composizione. |
| **Pagina esempio** | applicazione concreta. Non tutto ciò che ci compare deve diventare componente. |

Il ruolo deriva dall'uso reale nel kit, non dal framework teorico.

## 11. Quando componentizzare

> **Non tutto ciò che può diventare componente deve diventarlo.**

Prima di estrarre: viene riusato? ha responsabilità propria? va aggiornato centralmente? ha
varianti o comportamenti propri? riduce duplicazioni? migliora l'uso quotidiano? ha un ruolo
riconoscibile nel kit? il beneficio supera la complessità aggiunta?

**Evitare la «fisica quantistica» dei componenti**: il disco giallo con la spunta di una
`list-check` non ha uso autonomo — si governa con token, non si pubblica come atomo.
*Tokenizzare i valori in modo esteso; componentizzare le strutture con parsimonia.*

## 12. Slot: il trade-off è cambiato

Gli slot rendono flessibili strutture che prima, una volta componentizzate, venivano detachate.
Quindi una ricetta ricorrente con struttura stabile e contenuti variabili **oggi merita di
essere valutata come componente con slot** — ma non componentizzare ogni ricetta solo perché
tecnicamente si può. Le quattro uscite restano: esempio · pattern · template · componente con slot.

## 13. Le pagine esempio sono una fonte di pattern

Le 50 schermate × 4 bande contengono ricette ricorrenti non componentizzate. Analizzare le
ricorrenze e individuare quelle che meritano una forma riusabile — senza trasformare ogni
composizione in componente.

## 14. Variabili, token, stili

Relazione orientativa `primitive → semantic → component`, senza dogma.

Audit: variabili inutilizzate, duplicati, nomi incoerenti, token con stesso valore ma
significato diverso, token con stesso significato realmente duplicati, riferimenti semantici
errati, primitive usate dove serve un semantico, semantici troppo specifici o troppo generici.

> **Stesso valore non significa stesso token.** Ma se due token hanno stesso valore, stesso
> ruolo e stessa funzione, il duplicato va messo in discussione.

Lo stesso audit vale per **Text Styles ed Effect Styles**, che sono token compositi.

## 15. Pulizia del debito, non distruzione

Identificare → classificare → verificare gli utilizzi → proporre consolidamento o deprecazione
→ migrare → verificare → eliminare solo quando sicuro. Dove possibile **deprecare prima di
cancellare**.

## 16. Il kit HTML non è la source of truth dell'ARCHITETTURA dei token

È sorgente di verità per **resa e comportamento**. Contiene però valori hard-coded, naming
legacy, tokenizzazione incompleta. Figma può avere una struttura di token più ordinata del
codice, purché il mapping sia comprensibile.

> **Non copiare nel design system il debito tecnico del CSS solo per ottenere una
> corrispondenza uno-a-uno.**

## 17. Code Connect

È il ponte esplicito fra componente Figma, componente implementato, naming tecnico, property e
alias. Serve a *non* sovraccaricare Figma di dettagli tecnici — non a costringerlo a una
struttura innaturale.

## 18. Libreria e showcase

Criterio principale della tassonomia: **la trovabilità nell'uso quotidiano**. Colori, section,
container e slash naming sono strumenti, non la struttura concettuale.

## 19. Decision tree

```
solo un valore?                                   → token / variabile
gruppo di valori con ruolo semantico?             → token semantico / stile
elemento minimo con responsabilità e riuso?       → atomo
serve soprattutto a costruire altri elementi?     → building block
oggetto UI autonomo e riusabile?                  → componente
composizione ricorrente ma flessibile?            → pattern / ricetta
struttura stabile + contenuti sostituibili?       → componente con slot
struttura ampia di pagina o sezione?              → template
serve a dimostrare un caso reale?                 → pagina esempio / showcase
```

Non sono dogmi: se il comportamento reale del kit suggerisce altro, vince il contesto.

## 20. Le sedici domande, prima di ogni refactoring

1. mantiene identica la resa rispetto al kit?
2. migliora l'uso quotidiano?
3. riduce complessità o la sposta altrove?
4. sto creando una variant che poteva essere una variabile?
5. sto creando un componente che non verrà riusato?
6. sto tenendo un duplicato solo perché è storico?
7. il naming è comprensibile al designer?
8. il mapping col nome tecnico è chiaro?
9. la struttura permette il multi-edit dove dovrebbe?
10. le differenze fra breakpoint sono realmente strutturali?
11. potrei usare uno slot?
12. sto tokenizzando un valore o componentizzando inutilmente una forma?
13. l'elemento appartiene alla libreria o solo allo showcase?
14. esiste già una ricetta equivalente nelle pagine esempio?
15. posso semplificare senza perdere fedeltà?
16. se la modifica fosse sbagliata, è facile tornare indietro?

## 21. Da evitare / da privilegiare

**Evitare**: una variant per breakpoint per principio; component set usati come cataloghi
statici; componenti «coltellino svizzero»; micro-componenti senza riuso; duplicati per inerzia;
token consolidati solo perché hanno lo stesso valore; naming Figma scollegato dal codice; naming
tecnico ovunque nello showcase; replica letterale del DOM; refactoring massivi senza verifica
visiva; astrazioni che non corrispondono al prodotto; ricette lasciate per sempre come
copia/incolla; applicazione dogmatica di tassonomie.

**Privilegiare**: coerenza; semplicità; riuso reale; robustezza; responsive governato dai token;
strutture equivalenti fra variant; multi-edit; slot dove portano valore; naming comprensibile con
alias tecnico; componenti configurabili; showcase leggibile; mapping chiaro col codice; token
semantici corretti; consolidamento del debito; interventi verificabili; evoluzione progressiva.

## 22. Principio finale

Non il design system teoricamente più puro: **il miglior UI Kit Figma possibile per poste.it**,
a partire dal prodotto reale, dal kit HTML, dal lavoro già svolto, dalle possibilità attuali di
Figma e dalle esigenze reali di designer e sviluppatori.

> fedeltà al prodotto ↔ qualità architetturale ↔ semplicità d'uso ↔ manutenibilità

Se una soluzione è elegante ma peggiora il lavoro quotidiano, non è la soluzione giusta. Se è
comoda in Figma ma rompe il rapporto col prodotto reale, non è la soluzione giusta. Se una
struttura esiste solo per motivi storici e si può migliorare senza regressioni, si migliora.

---

## 23. Aggiunta alla direttiva (27/08): i valori letterali

> **Ho trovato tantissimi valori letterali, non al tier giusto e a volte non legati a nessun
> token.**

Sono **tre difetti diversi**, e vanno tenuti distinti perché hanno tre correzioni diverse:

| classe | che cos'è | correzione |
|---|---|---|
| **letterale con token disponibile** | il valore è scritto a mano e un token con quel valore *e quel ruolo* esiste | legare |
| **letterale senza token** | nessun token porta quel ruolo | creare il semantico e legare — **mai legare a un token che ha il valore giusto e il ruolo sbagliato**, che è il difetto peggiore perché nessun censimento sui valori lo trova |
| **legato al tier sbagliato** | il legame c'è, ma punta a un primitivo dove esiste il semantico, o al token di un altro componente | ricablare per **ruolo** |

E una quarta classe che non è un difetto e va dichiarata: **il letterale legittimo**, cioè il
valore che il kit somma da due elementi diversi e che nessun token può portare da solo (il
`paddingTop` di `button-group`, 8 del `.btn` più l'utility del consumatore). Lì la
correzione è **scrivere la somma nella descrizione**, non inventare un token.

### Le trappole già pagate su questa classe (08/08, `TOKEN-LAYOUT.md`)

Da non ri-scoprire, perché ognuna ha prodotto un numero plausibile e sbagliato:

- **`boundVariables` non ha i nomi aggregati.** Il legame sta sotto
  `topLeftRadius`…`bottomRightRadius` e `strokeTopWeight`…`strokeRightWeight`, **mai** sotto
  `cornerRadius`/`strokeWeight`. Un censimento che interroga il nome aggregato conta come
  letterale ogni nodo già legato: **21.390 invece di ~420**.
- **Si misura l'EFFETTIVO, non il dichiarato.** Figma mette `strokeWeight = 1` di default su
  ogni frame, `strokes` vuoto compreso: due terzi dei «letterali» non disegnano niente.
- **La tipografia ha come portatore lo STILE.** Un TEXT con `textStyleId` non è letterale
  anche se i suoi numeri non sono legati — e viceversa, sovrascrivere una proprietà dopo
  aver applicato uno stile **butta via l'intero stile** lasciando i valori giusti, che è la
  firma che nessuna misura di geometria trova.
- **Le spaziature sì che sono letterali davvero**, e lì `boundVariables` usa il nome proprio,
  quindi il conteggio regge. Ma **non sono automatizzabili**: `itemSpacing = 16` ha quattro
  candidati e la scelta dipende dal ruolo. Si fa per famiglia, misurando il kit.
- **Il tier va misurato al netto della popolazione legittima.** I primitivi legati ai nodi
  erano 78; 63 stanno solo su Foundations, che i primitivi li documenta di mestiere. Il
  numero vero è 15.

### Dove vive il letterale conta quanto il letterale

Un valore scritto a mano **in una main** si propaga a ogni istanza: si corregge un tier più
giù e vale per tutti i consumatori insieme. Lo stesso valore **autorato in pagina** è
contenuto, e correggerlo sulla pagina lascia il difetto dov'era. Ogni censimento di questa
classe deve separare i due, con la regola già scritta: *entrando in uno SLOT il contenuto è
di pagina, entrando in un'ISTANZA torna a essere del main finché non si incontra un altro
slot.*
