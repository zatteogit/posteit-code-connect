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
