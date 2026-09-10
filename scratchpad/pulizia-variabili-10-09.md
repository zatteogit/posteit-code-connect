# Pulizia delle variabili — il censimento del 10/09

Quattro domande dell'utente, quattro misure. La regola sta in `CLAUDE.md` §«Quando serve
davvero una variabile»; qui stanno **i numeri di oggi**, che in tre casi su quattro
smentiscono sia l'accusa sia l'assoluzione.

> ⚠ Il censimento del 06/09 diceva **1039** variabili locali e **74** mono-consumatore.
> Oggi sono **1055** e **139**. Non è una contraddizione: è la ragione per cui questo
> file dice di ri-misurare invece di citare.

## Il perimetro, dichiarato

**17 partizioni, ~172 250 nodi**, `skipInvisibleInstanceChildren = false`, ricorsione
esplicita su `.children` (non `findAll`, che non attraversa gli SLOT). **Non si scende
dentro le istanze** — un legame ereditato appartiene alla main, e contarlo lo attribuisce
alla page sbagliata — salvo rientrare sugli SLOT, il cui contenuto è autorato sul posto.

Carrier interrogati, e sono **cinque**:

| carrier | come |
|---|---|
| `node.boundVariables` | tutti i campi, compresi gli **array** (`fontWeight` è uno per range) |
| paint / effect / layout grid | il legame del colore sta sul **paint**, non sul nodo |
| `componentProperties[k].boundVariables.value` | il quarto carrier, quello che i censimenti dimenticano |
| alias fra variabili | compresi quelli dentro `VARIABLE_EXPRESSION` / `COMPOSE_COLOR` |
| 127 stili locali | paint, text, effect, grid |

**Il sesto carrier è stato interrogato a parte e risponde zero**: le tracce di keyframe
(`manualKeyframeTracks`) sono **vuote su tutti i nodi** di Foundations (4706), Content
sections (4335) e Display (13 792). Serviva prima di dichiarare orfano il tier motion — il
campo esiste su 4704 nodi di Foundations e un censimento che lo legge come booleano lo
conta come pieno. Resta non interrogato sulle altre dieci page: è il limite di questa
misura, e va scritto qui perché *«zero riferimenti» è un'affermazione sui carrier che hai
interrogato*.

## Lo stato: 1055 variabili in 8 collection

| collection | n | modi | costanti su tutti i modi | orfane | mono |
|---|---:|---|---:|---:|---:|
| `.Primitives` | 169 | 1 | 169 | 9 | 68 |
| `Semantic` | 236 | default | 236 | **32** | 4 |
| `Responsive` | 407 | xs sm md lg | **70** | **58** | 53 |
| `Typography Variant` | 10 | default pop | 0 | 0 | **7** |
| `Theme` | 14 | light dark | 0 | 0 | 0 |
| `.Documentation` | 126 | 1 | 126 | 9 | 1 |
| `Component` | 79 | valore | 79 | 7 | 2 |
| `.Demo` | 14 | 1 | 14 | 0 | 4 |

**115 orfane · 139 mono-consumatore.**

---

## 1. «Ha senso una variabile consumata da una cosa sola?»

**Come principio sì, la tua obiezione è giusta. Come diagnosi di questo file, no: i
candidati veri sono cinque.** Il predicato ingenuo ne accusa 139, e la differenza fra 139 e
5 sono quattro popolazioni legittime che quel predicato non sa distinguere.

| popolazione | n | perché non è un difetto |
|---|---:|---|
| **il valore VARIA sui 4 modi** | 39 | la variabile è l'**unico** carrier Figma per «cambia col contesto»: mono o no, non c'è alternativa |
| **è un gradino di scala** e il consumatore è il suo campione in tavola | 68 (quasi tutte `.Primitives`) | *una scala si tiene intera*: documentarla non la rende una misura locale |
| **porta un ALIAS**, non un letterale | 21 | è un **consumo della catena di tier**; sostituirlo con un numero farebbe l'opposto di una pulizia |
| **il consumatore è uno stile** | 6 | il carrier giusto per la tipografia e l'elevazione *è* lo stile |

Il predicato onesto è **mono + costante sui modi + LETTERALE + consumato da un nodo**, e su
1055 variabili restano **cinque**:

```
Responsive | component/header/slim/show-label-notify   false
Responsive | component/abstract/search/heading/margin-top   24
Responsive | component/list-file/item/margin-bottom   17,6
Component  | tab/indicator/height
Component  | abstract/hero/text-column-height
```

> **Il numero che decide non è 139: è 5.** Un censimento serve tanto a dire dove lavorare
> quanto a dire dove **non** lavorare — e senza questa partizione avrei aperto 134 lavori
> che non esistono.

⚠ **E `component/list-icon/item-gap` porta lo stesso 17,6 della `list-file`, ma è ORFANA**:
due token gemelli, di due famiglie diverse, con lo stesso valore, uno mono e uno a zero. È
la firma da guardare — non «quanti consumatori ha», ma «chi altro porta questo numero».

---

## 2. «Ha senso in Responsive una variabile con lo stesso valore sui 4 modi?»

**Su 70 costanti, 29 sono nel posto sbagliato e 41 no — e a separarle non è il valore, è
la FAMIGLIA.**

Il criterio che discrimina: *gli altri membri della sua famiglia variano?*

- **41 stanno dentro famiglie che variano.** `component/tile/border-width` è costante, ma
  la famiglia `tile/*` ha 4 costanti e 2 che variano. Spaccare una famiglia su due
  collection costa a ogni lettura più di quanto renda: **restano, e si dichiarano**.
- **29 stanno in famiglie interamente costanti** — `accordion/item/*` (3 su 3),
  `divider/separator/*` (2 su 2), `main/heading/*` (2 su 2), `tile/details/*` (2 su 2),
  `main-pills/heading/*` (2 su 2), `tech/grid/{gutter-width,margin}`. Lì nessuna coerenza
  di famiglia le trattiene: **la loro casa è `Component`**.

Sedici delle 29 portano un **alias**, tredici un **letterale**. E lo spostamento è a resa
identica anche per chi aliasa un bersaglio per modo: l'alias risolve nel **contesto del
nodo consumatore**, non in quello della collection che lo ospita — è già il meccanismo con
cui `Semantic` aliasa `Responsive`.

⚠ Tre casi dentro le 41 non sono coerenza di famiglia ma **hop inerti**, e sono l'altra
faccia della domanda 3: `semantic/typography/heading/{size,line-height,letter-spacing}/large`
sono costanti sui 4 modi **e** non toccano l'asse `pop`. Sono un anello che non fa niente.

---

## 3. «Perché Typography Variant ha percorsi diversi dalle altre?»

**Il meccanismo è giusto, i nomi no.** Typography Variant non è un percorso parallelo: è un
anello in fondo alla stessa catena, inserito **solo sui modi dove `pop` scatta**. Misurato:

```
stile/nodo → Semantic: typography/heading/size/medium
           → Responsive: semantic/typography/heading/size/medium
              xs·sm·md → .Primitives: typography/size/6  (24)
              lg       → Typography Variant: heading/size/medium
                            default → typography/size/6  (24)
                            pop     → typography/size/8  (28)
```

Cioè la stessa quantità porta **tre nomi su tre collection**:

| collection | che cosa dichiara | nome |
|---|---|---|
| `Semantic` | un **tier** | `typography/heading/size/medium` |
| `Responsive` | un **asse** (breakpoint) | `semantic/typography/heading/size/medium` |
| `Typography Variant` | un **asse** (default/pop) | `heading/size/medium` |

La regola per deciderlo **esiste già** in `CLAUDE.md` §6 — *«il tier si scrive nel nome
solo dove la collection non lo dice già: senza prefisso in `Component`, con prefisso in
`Responsive`, perché lì la collection dichiara un asse e non un tier»* — ed è applicata a
metà: Typography Variant dichiara un asse esattamente come Responsive, quindi i suoi otto
nomi tipografici devono portare `semantic/`.

⚠ **E la collection si contraddice da sola**: dei suoi 10 nomi, **8 non portano il tier**
(`heading/…`, `body/…`) e **2 sì** (`component/abstract/advantage/…`). Non è una scelta fra
due convenzioni: è la stessa convenzione applicata a due variabili su dieci.

⚠ Una seconda incoerenza, dentro la stessa collection:
`component/abstract/advantage/line-height` ha `default → typography/line-height/3` e
`pop = 26` **letterale** — un numero battuto dentro una collection che per il resto è fatta
solo di alias.

---

## 4. «Vedo tanti valori hard written: c'è un motivo?»

Sì, e sono **quattro motivi diversi**. Trattarli come una cosa sola è ciò che rende il
numero grezzo inutilizzabile. Su Display (4954 nodi fuori dalle istanze):

| | dentro i componenti | arredo della page |
|---|---:|---:|
| spaziature | **683** | 387 |
| raggi | **183** | 267 |
| stroke | **155** | 165 |
| colori | **175** | 144 |

**Il primo taglio è quello**: quasi metà dei letterali sta nei cartigli e nelle annotazioni
di documentazione, che non entrano in nessun prodotto. Un letterale in una main si propaga
a ogni istanza; uno sciolto no.

Il secondo taglio è **sul valore**. Le spaziature letterali dentro i componenti di Display:

```
8 → 203    24 → 97    16 → 88    4 → 52    40 → 41    12 → 30    −1 → 30
2 → 18     32 → 17    15 → 16    25 → 12   120 → 8    11 → 6     19,2 → 6
```

- **8 · 24 · 16 · 4 · 2 · 32 sono gradini della scala che hanno già un token**
  (`spacing/gap/sm`, `spacing/padding/lg`, …). Sono ~478 nodi su Display soli, ed è il
  cablaggio non finito: **questa è la coda vera**.
- **15 · 25 · 19,2 · 11 · 120** non sono sulla scala: sono misure locali, e per la regola
  §2 stanno bene sul nodo — con la ragione nella **descrizione del set**, non nel nome.
- **−1** è un gap negativo: meccanismo dichiarato, non un valore da correggere.

Sui colori, tre popolazioni:

- **`9747ff` (37 su Display, 84 sul file)** è il viola dei segnaposto di Figma: **arredo**,
  e non deve avere un token, mai;
- **`0047bb` (66 sul file) e `000000`/`ffffff` (445)** hanno un primitivo che li porta già:
  è cablaggio mancante;
- ⚠ **`0047ba` (4) e `9647ff` (2)** stanno **a un livello** dai due precedenti. Due valori
  a un passo di distanza non sono una palette: sono un errore di battitura, e non li trova
  nessun cancello di geometria.

---

## 5. Il difetto che non avevi chiesto, ed è il più grosso di tutti

**1744 nodi sono legati direttamente al primitivo `radius/full`, scavalcando il semantico
`radius/full` — che di consumatori ne ha 4.**

La prova che è un difetto e non una convenzione sta **dentro la stessa famiglia**:

| primitivo | nodi diretti | semantico che lo aliasa | suoi consumatori |
|---|---:|---|---:|
| `radius/1` | 4 (i campioni) | `radius/default` | **6806** |
| `radius/2` | 4 (i campioni) | `radius/large` | 264 |
| **`radius/full`** | **1744** | `radius/full` | **4** |

Due sorelle costruite bene e una costruita al contrario. Il ricablaggio è a **resa
identica alla cifra** (999 → 999) perché il semantico non fa che aliasare quel primitivo.

Il resto del file regge: su **2012** legami nodo→primitivo, 1744 sono questo, ~120 sono i
campioni della tavola Foundations (2 per colore, che è il modo giusto di documentare una
scala), e restano **~150 residui veri** — `spacing/1·2·3·4` (33), `color/gray/80` (6),
`color/blue/50` (6), `radius/0-5` (40, e un semantico non ce l'ha), `measure/inline-space`
(14), `color/ice-blue/98` (32, tutti sul catalogo Asset).

⚠ **I 33 di `spacing/*` non sono automatizzabili**: `spacing/1` è aliasato da **quattro**
semantici diversi (`gap/sm`, `padding/sm`, `margin`, `paragraph-spacing/medium`), che
valgono tutti 8. Scegliere per valore è scegliere a caso; si sceglie per **ruolo**, a mano,
33 volte.

---

## 6. E un tier semantico intero che non attraversa nessuno

**Le 31 variabili `Semantic | motion/*` — 7 easing e 24 durate — hanno zero consumatori su
tutti e cinque i carrier.** I primitivi `motion/*` non sono orfani, ma i loro unici
consumatori sono proprio quei semantici: la catena è
`primitivo ← semantico ← nessuno`.

Non è un errore di misura: è che il tier semantico del motion è stato costruito (05/09,
scala esatta 24/24, `swing` ritarato, 61 descrizioni) e **mai collegato a un movimento**.
Con la riserva del perimetro dichiarata in testa: le tracce di keyframe sono vuote sulle
tre page verificate, non su tutte e tredici.

Sono le stesse 31 di cui `CLAUDE.md` §7 dice che *ciò che è deliberato va dichiarato*: o
si cablano, o si dichiarano scala documentata, o si cancellano. Oggi non sono nessuna
delle tre.

---

## 7. Le altre 84 orfane, classificate

| classe | n | destino |
|---|---:|---|
| `motion/*` semantiche | 31 | §6 — decisione aperta |
| rampe `utility/spacing/*` | 33 | già rinviate il 06/09, ancora lì |
| gradini `tech/grid/width/*` non ancora usati (`col-1`, `col-9`, `col-11`, `container/col-4·5·6·8·9·11`) | 9 | **scala: si tengono intere** |
| `.Documentation` (metadati e corsie) | 9 | orfane per costruzione |
| primitivi `typography/size/{7,11,12,14,15,16}`, `stroke/0`, `effect/drop-shadow/*/2` | 9 | **scala: si tengono** |
| booleane dell'header (`show-search`, `show-bar-from-sm`, `show-action-back`, `show-label-user`) | 4 | **cablaggio non finito** — la §del 06/09 ne aveva già trovata una così |
| `component/header/cta/label` | 1 | ⚠ la STRING per modo che `CLAUDE.md` dà per cablata: **non lo è** |
| misti di componente (`box-message/margin-bottom`, `card/wizard/content-width`, `breadcrumbs/item/max-width`, …) | 8 | da misurare uno per uno |

---

## Il piano, in ordine di rischio crescente

Criterio di successo dei passi 1-4: **il cancello non si muove**. Un cambio di carrier o di
vocabolario che sposta un pixel è un cambio che ha sbagliato carrier.

| # | lavoro | n | rischio | verifica |
|---|---|---:|---|---|
| 1 | `radius/full`: 1744 nodi dal primitivo al semantico | 1744 | **nullo** (999→999) | impronte identiche; guardia per nodo sul raggio effettivo |
| 2 | Typography Variant: gli 8 nomi prendono `semantic/`, e il `pop = 26` letterale diventa un alias | 9 | **nullo** (una rinomina non muove un pixel) | impronte identiche + `tsc` + i due gate Code Connect |
| 3 | i 3 hop inerti `*/large` sciolti: `Semantic` punta al primitivo, le 3 variabili Responsive spariscono | 3 | basso | valore risolto identico ai 4 modi, prima e dopo |
| 4 | le 29 costanti di famiglia-tutta-costante da `Responsive` a `Component` | 29 | basso, ma **ricablaggio** (Figma non sposta una variabile fra collection) | consumatori ricablati = consumatori censiti, e il vecchio token a zero prima di cancellarlo |
| 5 | i ~150 salti di tier residui, **a mano** perché il ruolo non si deduce dal valore | ~150 | medio | per famiglia, non in blocco |
| 6 | i letterali di scala (8·16·24·4·2·32) legati ai token, partendo da Display e Input | ~1200 sul file | medio | il valore coincide → resa identica; guardia per nodo |
| 7 | le 5 mono-costanti-letterali sciolte sul nodo, con la ragione nella descrizione | 5 | basso | — |
| 8 | decisione su `motion/*` e su `utility/spacing/*` | 64 | **è una decisione, non un lavoro** | — |

I passi 1 e 2 sono i due che hanno il rapporto valore/rischio migliore: uno chiude il
difetto più grande del file, l'altro chiude la domanda del vocabolario, e **nessuno dei due
può muovere la resa**.

---

# L'esecuzione, e le tre modifiche «a valore identico» che hanno mosso la resa

Piano approvato: passi 1, 2, 3, 4 e 6, più il cablaggio del motion. **Eseguiti e tenuti: il
passo 1 e il passo 2. Ritirati dopo misura: il 3 e il 4.** Il passo 6 e il motion non sono
stati aperti: il giro si è chiuso sulla diagnosi di ciò che è andato storto, che vale più
del lavoro che avrebbero prodotto.

## Il baseline, e il fatto che il repo era stale

Rigenerato **prima** di ogni scrittura: **1451243761 · 3716707128 · 1553767267 ·
3976820568**, 204 frame, zero stantie, zero sbordi.

⚠ Le parti salvate in `scratchpad/ciclo-schermate/grezzo/parti/` divergevano di **−16 su xs
e −16 su sm** (p2 e p3 identiche) *prima* che toccassi qualsiasi cosa. Un baseline in repo
è una fotografia con una data: si rigenera, non si cita. Copia del baseline fresco in
[`grezzo/baseline-10-09/`](ciclo-schermate/grezzo/baseline-10-09/).

## Passo 1 — `radius/full`, fatto: 1136 campi su 285 nodi

| page | campi |
|---|---:|
| Action | 660 |
| Input | 176 |
| Display | 148 |
| Feedback · Navigation | 56 + 56 |
| Content sections | 28 |
| Pages (contenuto autorato) | 12 |

**Verificato in chiamata pulita**: `0` legami residui al primitivo, `660` al semantico su
Action, valore reso `999` su tutti. Guardia per nodo sul raggio effettivo prima e dopo ogni
singola scrittura: zero raggi mossi, zero falliti.

> ⚠ **Gli 8 legami di Foundations NON si toccano, e guardarli prima di scrivere è ciò che lo
> ha evitato**: il percorso è `Radius > Scala Primitiva > Contenuto > radius/full > Spacer`,
> cioè **il campione che documenta il primitivo**. Ricablarlo al semantico avrebbe reso falsa
> la tavola che insegna la scala. *In una passata di ricablaggio, la page delle fondamenta è
> l'eccezione da guardare a mano, sempre.*

> **E il 1744 del censimento era gonfiato: i nodi veri sono 285.** Su `pages0` e `pages1` il
> ricablaggio ha trovato **zero** nodi dove il censimento ne contava 136 e 432: quei legami
> erano **riflessi** di main che avevo appena corretto — un'istanza senza override espone il
> `boundVariables` della sua main. *Un conteggio di legami non è un conteggio di posti da
> toccare, e la differenza si vede solo eseguendo.*

## Passo 2 — Typography Variant, fatto

Otto rinomine (`heading/size/medium` → `semantic/typography/heading/size/medium`, …): la
collection dichiara un asse, quindi il nome porta il tier, come già fa `Responsive`. Cancello
identico: **una rinomina non muove un pixel**.

Creato `typography/line-height/3-5` = **26**, mezzo gradino fra 3 (24) e 4 (28), sulla
convenzione che la scala già aveva (`2-5` = 22). L'ancora è misurata nel kit:
`.display-pop .abstract-advantage .list-check { line-height: 1.625rem }` (`core.css:14414`).

⚠ **Ma il suo cablaggio è stato ritirato — v. la sezione qui sotto.** Il gradino resta,
dichiarato nella descrizione come *documentato e non cablato*.

## ⚠ Le tre modifiche a valore risolto identico che hanno spostato la resa

Questo è il risultato del giro, e vale più dei due passi riusciti.

| modifica | effetto misurato | valore risolto |
|---|---|---|
| `advantage/line-height` **pop**: `26` letterale → alias a un primitivo che vale `26` | **−30 su dieci schermate a lg**, −140 su `scheda-default`, −80 su `brand` | identico (26) |
| `Semantic typography/heading/*/large`: alias al gemello Responsive **costante** → alias diretto al primitivo | **−6 su `gamma` e `brand`** | identico (28 · 42 · 0,19) |
| 24 token costanti spostati da `Responsive` a `Component` | **−42 a lg**, su sette punti da −6 | identico su ogni frame provato |

Tutte e tre sono state **annullate**, e dopo l'annullamento le quattro impronte sono tornate
identiche al baseline alla cifra.

> **Il criterio che le ha smascherate non è il valore, è il KIT.** Su `a01 — lg` il baseline
> dava 2080 e il kit dà **2080**; dopo la modifica, 2050. Senza `kit-altezze.tsv` la
> deviazione si sarebbe letta come «una scatola stantia che si scioglie» — che è la diagnosi
> che avevo formulato per prima, ed era sbagliata.

> **E la firma che ha ristretto il campo in un colpo è stata `a02`**: l'unica scheda «Concept
> A» **non** mossa, ed è quella *«no prezzo»*. Undici schermate mosse e una ferma dicono dove
> guardare meglio di qualunque somma.

> ⚠ **Il difetto del passo 4 si manifesta SOLO alla cancellazione delle vecchie.** Con le 24
> nuove cablate e le 24 vecchie ancora presenti — ma a **zero consumatori su cinque carrier
> interrogati** — il cancello era **verde**. Cancellandole, −42. Cioè: qualcosa continuava a
> risolvere attraverso le vecchie, su un carrier che il censimento non interroga. E il
> controllo che lo prova: cancellare le 24 *duplicate* alla fine del ripristino **non ha
> mosso niente**, quindi non è la cancellazione in sé.
>
> *«Zero consumatori» resta un'affermazione sui carrier interrogati — e questo giro ne ha
> trovato uno che non conosceva.* Il sospettato da misurare per primo è il **default
> dichiarato di una component property** (`componentPropertyDefinitions[k].defaultValue`),
> che è un carrier diverso da `instance.componentProperties[k].boundVariables.value`.

> **La forma sicura di una migrazione fra collection, che questo giro non aveva:** cancellare
> la vecchia **subito dopo** il ricablaggio e misurare il cancello *dopo la cancellazione*,
> non prima. Finché le due convivono, il gate non può vedere il difetto — la vecchia fa da
> rete, e la rete rende il verde privo di significato.

## Il ripristino, e la prova che è completo

24 ricreate in `Responsive` con nome, valore, scopes e descrizione originali; **1438 legami**
ricablati indietro su nodi, stili e range; 24 duplicate cancellate da `Component`.

**Cancello finale: 1451243761 · 3716707128 · 1553767267 · 3976820568** — le quattro impronte
del baseline, 204 frame, zero stantie, zero sbordi. `Responsive` 407, `Component` 79, come
prima. `Action` conferma il passo 1: **0 al primitivo, 660 al semantico**.

Variabili locali **1055 → 1056**: la sola aggiunta è il gradino documentato.

## Che cosa resta, e in che ordine

1. **Il carrier mancante** (§75 in `RESIDUI.md`): trovarlo è il prerequisito di qualunque
   migrazione fra collection, e probabilmente anche della spiegazione delle altre due.
2. **I letterali di scala** (§73): non aperti, e non dipendono dal carrier mancante — è il
   lavoro più grande e più sicuro che resta.
3. **Il motion** (§72): il cablaggio chiesto dall'utente, da fare dopo aver capito §75.
4. I passi 3 e 4 restano **misurati e ritirati**: si riaprono solo quando §75 è chiuso.

---

# Il sesto carrier, trovato — e il conto vero del salto di tier

Ripreso da §75. **Il sospettato dichiarato era sbagliato e la misura lo ha detto subito**:
`componentPropertyDefinitions` non contiene **nessun** riferimento a variabile su **111 set**
fra Display (96) e Content sections (15).

## Che cos'è

**L'override di legame dentro un'istanza.** Un nodo dentro un'istanza può portare un
`boundVariables` diverso da quello della sua main, e le due letture che questo progetto usa
non lo vedono: `instance.overrides` non elenca i legami di variabile (già noto), e i
censimenti non scendono dentro le istanze — per una ragione giusta, non contare gli
**ereditati**, che è esattamente ciò che nasconde gli override.

Il predicato che separa le due popolazioni è una riga: per un nodo `I<istanza>;…;<idNellaMain>`
si risolve l'ultimo segmento e si confronta il legame.

## Come è stato trovato, e perché la strada era giusta anche quando l'ipotesi era sbagliata

Il censimento «legami a variabili non locali» cercava **legami sospesi** lasciati dal giro —
e ne ha trovati **zero** (33 id ignoti, tutti remoti della library illustrazioni, più
`personal/name-full`, una locale **cancellata ma ancora legata**, che non è mia). Ma nello
stesso conto è comparso il numero che contava: **970 legami dentro le istanze contro 17
fuori**. È la popolazione che nessun censimento guardava, e da lì il predicato.

## Il conto vero del passo 1

Le main sono chiuse — `fuoriIstanzaAlPrimitivo = 0` su ogni page misurata. Ma:

| | override al primitivo | ereditano il semantico |
|---|---:|---:|
| totale su 9 partizioni | **6740** | **12 808** |

Il ricablaggio delle main ha propagato sul **65%**. Il resto ha un override che lo trattiene.

> **I 12 808 sono la prova che gli override sono preesistenti**: se la passata sulle main li
> avesse materializzati, gli ereditati sarebbero zero.

> **E la distribuzione dice che è una proprietà delle FAMIGLIE, non delle page**: `Navigation`
> ha 0 override su 392, `Display` 824 su 900, e il nodo è quasi sempre il `wrap` di
> `button-solid` / `button-default`. Prima di scrivere 6740 volte, il lavoro utile è trovare
> **la passata storica** che li ha prodotti su quelle famiglie: si corregge la causa.

## La decisione che resta all'utente

L'API non offre «rimuovi *questo* override»: c'è solo `resetOverrides()`, che azzera tutto e
non è accettabile. Quindi due uscite, e la scelta non è mia:

1. **riscrivere** il legame al semantico su ogni istanza — 6740 scritture a valore identico
   (999 → 999), resa invariata, ma l'override resta un override;
2. **dichiarare** che le main sono corrette e che gli override storici moriranno quando le
   istanze verranno rifatte — costo zero oggi, e il tier resta sporco finché quel giorno arriva.

In entrambi i casi il prerequisito è lo stesso: **estendere il predicato del censimento delle
orfane**, o «zero consumatori» continuerà a essere falso per costruzione su ogni token
consumato dentro un'istanza — che è il difetto che ha fatto ritirare due passi su quattro.

## Chiusura: il salto di tier `radius/full`, in due giri

Il secondo giro ha ripuntato gli **override dentro le istanze** che il primo non poteva
vedere. `setBoundVariable` su un nodo dentro un'istanza **funziona** per i campi raggio: 2044
campi su 449 nodi, zero falliti, e la guardia per nodo (raggio effettivo prima/dopo) non è mai
scattata.

| | campi | nodi |
|---|---:|---:|
| giro 1 — le main | 1136 | 285 |
| giro 2 — gli override | 2044 | 449 |
| **totale** | **3180** | **734** |

Residuo finale: **4 campi su Foundations**, lo `Spacer` del campione di `radius/full` nella
Scala Primitiva. Vanno lasciati.

**Cancello identico al baseline su tutte e quattro le bande.**

> ⚠ **Il 6740 era gonfiato 3,3× dai riflessi.** Ripuntati gli override dentro le main di
> Content sections e Display, quattro partizioni di `Pages` che il censimento dava a 1768
> hanno risposto **zero**. È la seconda volta nello stesso giro (la prima: 1744 legami → 285
> nodi). *Si corregge dal tier più alto e si ri-misura; preventivare sul conto grezzo porta a
> pianificare un lavoro tre volte più grande di quello che esiste.*
