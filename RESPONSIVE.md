# Cosa cambia ai breakpoint e con la variante pop, e cosa no

Questo documento tiene il confronto, famiglia per famiglia, fra **ciò che varia
nel modello Figma** e **ciò che varia davvero nel kit**. Serve a tre cose:
decidere quali token possono uscire dalla collection `Responsive`, trovare i
difetti (che sono i disaccordi fra le due colonne), e non rifare il censimento
ogni volta.

Rilevato il **30/07/2026**. Ogni riga è un numero, non un'impressione: se una
cifra qui non torna col file, ha ragione il file — e allora questo documento va
rifatto, non aggiustato a mano.

---

## 1. I due censimenti, e perché servono entrambi

**Lato Figma** — per ogni variabile in `Responsive` si risolve il valore in
tutti e quattro i modi (`xs`, `sm`, `md`, `lg`), seguendo gli alias fino al
fondo. Se i quattro valori risolti sono identici, il token è **costante**: sta
in una collection a quattro modi senza usarli.

Il perché conta: un token costante dentro `Responsive` fa comparire in Figma la
tendina di scelta del modo su qualsiasi nodo lo tocchi, anche dove non c'è
niente da scegliere. Su Containment quella tendina appariva sul **77%** dei
nodi. È un'affordance falsa: promette una scelta che non esiste.

**Lato kit** — per ogni famiglia si contano le dichiarazioni CSS che stanno
**dentro un `@media`** e che hanno quella famiglia nel *selettore*, non solo
nell'antenato. Distinzione fondamentale: `.abstract-advantage .list-check`
dentro un media query è una regola della famiglia **list**, non di *abstract*,
anche se il selettore comincia con `abstract`.

**Nessuno dei due basta da solo.** Un token costante in Figma può essere:

- un token che *giustamente* non varia (il kit non lo tocca ai breakpoint) →
  può uscire da `Responsive`;
- un token che *dovrebbe* variare e non varia → **è un difetto**, e spostarlo
  fuori lo cementerebbe.

Sono la stessa misura con due significati opposti. Il kit è ciò che distingue.

---

## 2. La tabella

`costanti` = token della famiglia identici su tutti e quattro i modi.
`kit` = dichiarazioni dentro `@media` che colpiscono la famiglia (esclusi i
vendor, contati a parte).

| Famiglia | Token Figma | Costanti | Kit | Breakpoint del kit | Verdetto |
|---|---|---|---|---|---|
| `tag` | 3 | **3/3** | 0 | — | ✅ **uscita** |
| `modal` | 2 | **2/2** | 0 | (solo vendor) | ✅ **uscita** |
| `list` | 17 | **17/17** | 2 | 1200+, solo in `.display-pop` | ✅ **uscita** |
| `panel-card` | 2 | **2/2** | 0 core | (1 in app myposte) | ✅ **uscita** |
| `content-heading` | 2 | **2/2** | 4 | xs, 1200+ | ✅ **uscita** |
| `area-heading` | 2 | **2/2** | 4 | xs | ✅ **uscita** |
| `table` | 6 | **6/6** | 1 | xs | ⏸ in sospeso |
| `data` | 1 | **1/1** | — | — | ⏸ in sospeso |
| `abstract` | 4 | **4/4** | **66** | xs·sm·md·lg | ⛔ **difetto** |
| `divider` | 2 | **2/2** | 1 | xs | ⛔ **difetto** |
| `pricing` | 6 | 5/6 | 12 | xs·sm | ⛔ **difetto** |
| `card` | 24 | 12/24 | **112** | xs·sm·md·lg·print | ⚠ metà costante, da verificare |
| `hero` | 2 | 0/2 | 44 | xs·sm·md·lg + 3 soglie strette | ✔ resta |
| `header` | 14 | 0/14 | 17 | xs·sm·md | ✔ resta |
| `main` | 10 | 0/10 | 6 | xs·sm·md·lg | ✔ resta |
| `feedback` | 3 | 0/3 | 2 | xs·sm | ✔ resta |
| `tile` | 10 | 7/10 | 4 | xs (+1 app) | ✔ resta |
| `button/group` | 4 | 2/4 | 38 | xs·sm·md·lg | ✔ resta |
| `accordion` | 10 | 9/10 | 6 | xs·sm | ✔ resta |
| `breadcrumbs` | 1 | 0/1 | (vendor) | — | ✔ resta |
| `form` | 1 | 0/1 | — | — | ✔ resta |

---

## 3. I difetti, in dettaglio

Sono i disaccordi. Ognuno è una cosa che il codice fa e il modello non dice.

### 3.1 `abstract` — il modello dice che non cambia nulla, il kit ha 66 regole

Quattro token, tutti costanti: `abstract/advantage/{font-size,line-height}` e
`abstract/subtitle/{font-size,line-height}`. Il kit cambia `#content-abstract`
e i suoi discendenti in **66 dichiarazioni**, concentrate a `xs` (45 su 66) e
poi `sm` (16), `md` (3), `lg` (2): `padding`, `min-height`, `background-size` e
`-position`, `transform`, geometria degli pseudo-elementi, e sì anche
`font-size` (`_base-element.scss:5816` porta `.abstract-advantage-list-item` a
`1rem` sotto i 768px).

È il difetto più grande del file: la famiglia con più regole responsive del kit
dopo `card` e `hero` è modellata come se fosse immobile.

### 3.2 `divider` — **non è un difetto**, era un mio errore di lettura

L'avevo dato per difetto perché la regola nel media query nomina esattamente le
due proprietà che Figma modella. Ma nominarle non basta: bisogna leggere i
**valori**.

Base, `_forms.scss:24-28`:
```scss
fieldset.separator, hr.separator { border-bottom: 8px solid $color_neutral_95; padding-bottom: 8px; }
```
Override a `max-width:767px`, `_forms.scss:1940-1948`:
```scss
.main-pills-basic.separator, .main-pills-xs-basic.separator {
  border-bottom: 8px solid $color_neutral_95 !important;   /* identico */
  padding-bottom: 8px !important;                          /* identico */
  margin-left: -12px !important; margin-right: -12px !important;
  padding-left: 12px !important; padding-right: 12px !important;
}
```

`border-bottom` e `padding-bottom` **hanno lo stesso valore** sopra e sotto i
768px: la regola li ripete solo per aggiungere `!important`. Quindi i due token
Figma sono costanti a ragione, e la famiglia può uscire da `Responsive` come le
altre sei.

Due cose però restano vere. L'override è **scoped** a `.main-pills-basic` /
`.main-pills-xs-basic`: un `hr.separator` semplice non è responsive per niente.
E l'unica variazione reale — lo **sconfinamento orizzontale** di 12px a xs, che
porta il separatore a filo del viewport — in Figma non è modellata affatto.
Quello sì è un buco, ma è un altro buco.

> **La lezione, che vale oltre questo caso:** una regola dentro un `@media` che
> **ripete lo stesso valore** non è una regola responsive. Confrontare i nomi
> delle proprietà produce falsi positivi; vanno confrontati i valori risolti.

### 3.3 `pricing` — varia dove il codice non varia (confermato coi valori)

Figma fa variare `pricing/line-height` **a `lg`** (28 → 30). Il kit invece
cambia **solo a `xs`**, e a sm/md/lg non tocca niente:

| Classe | xs | sm · md · lg (base) |
|---|---|---|
| `.price-detail .price-value` | 2.25rem / 36px | **2.5rem / 40px** |
| `.price-currency` · `.price-supcurrency` · `.price-subcurrency` | 1.25rem / 20px | **1.5rem / 24px** |
| `.price-subvalue` · `.price-supvalue` | 1.25rem / 20px | **1.5rem / 24px** |
| `.offer-box.previous-offer` | 1rem / 16px | non dichiarato |

(`_base-element.scss:5962-5988` per xs; le basi a `:4360-4434`. A md e lg non
compare **nessun** selettore pricing.)

Il modello è quindi invertito: immobile dove il codice si muove (xs), mobile
dove il codice sta fermo (lg).

E c'è un secondo contesto da non confondere: dentro `.abstract-cart`
(`_forms.scss:1999-2040`) i `.price-*` sono forzati a 1.25rem/1.625rem **sia a
xs sia a sm**, e a md/lg la regola sparisce del tutto — quindi il valore
*risale* di colpo a 2.5rem. È una discontinuità del kit, non un errore di
Figma, ma va saputa prima di modellare.

### 3.4 `card` — metà costante, e il kit ha 112 regole

12 token su 24 sono costanti, mentre la famiglia è la più responsiva del kit
(112 dichiarazioni su xs/sm/md/lg più una `@media print`). Non è
automaticamente un difetto — molte proprietà di una card davvero non cambiano —
ma con quel rapporto va verificato token per token, al ciclo di Containment.

### 3.5 `table` — in sospeso

6 token su 6 costanti. Il kit ha **una** regola (`_base-element.scss:6483`,
`max-width:767px`: `.table-bordered caption` perde il bordo e ne prende uno
sopra) e il vero comportamento responsive della tabella arriva dal vendor
(`.table-responsive`, `overflow-x:auto` sotto i 768px) — che Figma non modella
affatto, e forse non deve. Da decidere al ciclo di Data display.

---

## 4. Una cosa che il modello non può esprimere

Il kit usa **tre soglie strette** che non corrispondono a nessuno dei quattro
modi, tutte in `_campaign.scss` e tutte per nascondere le frecce del carosello
hero:

- `@media (min-width:768px) and (max-width:818px)`
- `@media (min-width:992px) and (max-width:1042px)`
- `@media (min-width:1200px) and (max-width:1250px)`

Sono i primi ~50px di ciascun breakpoint. Una collection a quattro modi non può
rappresentarli: `sm` è un valore solo, non un intervallo con un'eccezione in
testa. Non è un difetto di Figma né del kit — è un limite del modello, e va
saputo prima di promettere che la libreria descrive il responsive per intero.

---

## 4-quater. Il terzo portatore, che non è né una variabile né una variante: l'**asset**

Rilevato il **08/08**. Fino a qui il censimento ha guardato due colonne — cosa varia in
`Responsive`, cosa varia nel CSS. Ne mancava una terza: **quale file immagine carica il
browser**. `<picture><source media>` cambia la **sorgente** al breakpoint, e nel kit lo fa
con **rapporti d'aspetto diversi** — non è un ridimensionamento, è un altro taglio.

**82 immagini su 20 pagine**, misurate a 414·767·768·991·992·1199·1334
(`scratchpad/kit-picture-bande.json`, `scratchpad/__picture_bande.mjs`):

| partizione | n. | dove scatta |
|---|---|---|
| `xs \| sm-md-lg` | **41** | 768 |
| `xs \| sm-md \| lg` | **25** | 768 e 1200 — tre file distinti |
| **`xs+lg \| sm-md`** | **8** | **non contigua**: il file di xs torna a lg |
| `xs-sm \| md-lg` | 6 | 992 |

Esempi: `cards-detailed-bg-01` è **743×285** a xs e **310×500** da sm (orizzontale contro
verticale); `cards-picture-02` va da 160×280 a 743×195.

Tre conseguenze per il modello, e sono le tre che questo documento serve a decidere:

1. **Una famiglia responsive deve portare immagini diverse per banda**, non la stessa
   immagine ridimensionata. Dove la partizione ha tre classi servono **tre** riempimenti.
2. **La partizione è del contesto, non del file.** La stessa coppia
   `cards-picture-01b → 01a` scatta a **992 su `home`** e a **768 su `index`**: si legge
   dal `<picture>` della sezione che ospita l'immagine, mai dal nome dell'asset. È la
   forma «la famiglia giusta la decide la cascata, non il nome» applicata agli asset.
3. Le **otto non contigue** sono la stessa firma già nota del `core.css` in bande chiuse
   (`§ dump troncato` in `CLAUDE.md`): una banda chiusa non cascata, e uno strumento che
   sa esprimere solo partizioni contigue la sbaglia.

`@2x` è un asse diverso e **non è responsive**: 368 immagini cambiano file fra dPR 1 e 2,
ma la scatola cambia in **2 casi su 368, di ≤0,5px**. Il descrittore di densità non tocca
l'impaginazione — ma è la versione da importare in Figma.

> **La specifica esiste e va letta prima**: [`ASSET-GRAFICI.md`](ASSET-GRAFICI.md), estratto
> dalla linea guida dell'agenzia (`docs/Posteit_assetGrafici_agenzie_20072026.pdf`). Dichiara
> **quanti asset servono per componente** (Concept B 4, Card Picture 3, …), la **focus area**
> di ognuno con origine X/Y — che *è* il crop, non un'inquadratura a scelta — e soprattutto
> **chi scala e chi no**: Reactive e Campaign Alfa estesa scalano intere e non hanno focus
> area (fill `FIT`); Picture, Comparison, Detailed BG estesa e Pills Showcase orizzontale non
> scalano (fill `CROP` ancorato al focus). È questa distinzione, non il breakpoint, a spiegare
> perché di alcuni componenti servano tre tagli e di altri uno.
>
> **Guardia che ne discende, e costa una chiamata**: il numero di `<img>` di una pagina è
> **costante alle quattro bande** — `<picture>` scambia la sorgente, non aggiunge elementi.
> Verificato su tutte e 20 le pagine con immagini che scattano. Se il modello Figma ne
> conta un numero diverso per banda, i quattro frame non sono la stessa pagina.

---

## 4-ter. Il secondo asse: la variante pop

Rilevata sul kit il **30/07/2026**. Sta tutta in un file solo,
`assets-da/core/css/dls/_pop_theme.scss` — 31 occorrenze di `.display-pop`, 14
blocchi di regole, e **nessun'altra occorrenza in tutto il kit** (nessun JS la
tocca, nessun altro CSS la nomina). Nel markup compare **134 volte su 48 pagine**,
quindi non è marginale: la usano home, tutte le `scheda-*`, brand, gamma, i form,
cerca, assistenza, myposte.

### Dove morde

**Tutti e 14 i blocchi stanno dentro `@media (min-width: 1200px)`.** I blocchi per
xs, sm e md nel file esistono ma sono **vuoti**. Quindi pop non ha alcun effetto
sotto i 1200px — è la conferma misurata di [TIPOGRAFIA.md](TIPOGRAFIA.md) §2, ed è
il motivo per cui in Figma solo il modo `lg` di `Responsive` aliasa
`Typography Variant`.

### La tabella default → pop

Tutti i valori a ≥1200px, radice 16px.

| Elemento | Proprietà | Senza pop | Con pop |
|---|---|---|---|
| `h1` · `.h1` · `.title-extralarge` | font-size | 2.25rem · **36px** | 3rem · **48px** |
| ″ | line-height | 2.75rem · 44px | 3.5rem · 56px |
| ″ | letter-spacing | 0.24px | 0.32px |
| `h2` · `.title-medium` dentro card e pills | font-size | 1.5rem · **24px** | 1.75rem · **28px** |
| ″ | line-height | 2.25rem · 36px | 2.625rem · 42px |
| ″ | letter-spacing | 0.16px | 0.19px |
| `.fs-large` | font-size | 1.25rem · **20px** | 1.5rem · **24px** |
| ″ | line-height | 1.75rem · 28px | 2.25rem · 36px |
| `.abstract-subtitle` | font-size | 1.25rem · **20px** | 1.5rem · **24px** |
| ″ | line-height | 1.75rem · **28px** | 2.25rem · 36px |
| `.abstract-advantage .list-check` | font-size | *nessuna base* → eredita **16px** | 1.125rem · **18px** |
| ″ | line-height | 1.5rem · 24px | 1.625rem · 26px |
| `.list-check li` (dentro pills e card detailed) | font-size | *nessuna base* → **16px** | 1.125rem · **18px** |
| ″ | line-height | 1.5rem · 24px | 1.625rem · 26px |
| `.box-editable-area p`, `.cards-content p` | font-size | *nessuna base* → **16px** | 1.125rem · **18px** |
| ″ | line-height | *nessuna base* | 1.625rem · 26px |
| `#homepage … .line-clamp:after` | **height** | 1rem · 16px | 1.125rem · 18px |
| `#homepage … .line-clamp-1…5` | **max-height** | 24 · 48 · 72 · 96 · 120px | 27 · 54 · 81 · 108 · 135px |

### Tre cose che smentiscono quello che davo per buono

**1. Pop non è un asse solo tipografico.** Sei blocchi su 14 cambiano `height` e
`max-height` — il sistema `.line-clamp` che tronca il testo delle card. Sono
derivati dall'aumento del font, ma restano proprietà di layout, e in Figma non
sono modellati. (Solo su `#homepage`: sulle altre 47 pagine quelle regole non
agganciano nulla.)

**2. Metà delle regole pop non ha un valore di base.** `.list-check`,
`.box-editable-area p`, `.cards-content p` non hanno **nessuna** dichiarazione di
`font-size` fuori da pop: girano sulla tipografia ereditata dal body (16px). Pop
quindi non «ingrandisce un valore esistente» — in quei casi **è l'unico posto in
cui quel valore viene scritto**. Modellarlo come `default → pop` è comodo ma dice
una cosa che nel codice non c'è: il default è un'eredità, non una scelta.

**3. Tre regole nel file di pop NON sono governate da `.display-pop`.** Stanno
nello stesso `@media (min-width:1200px)` ma il selettore non contiene la classe,
quindi **valgono per ogni pagina a ≥1200px**, pop o non pop:

```scss
_pop_theme.scss:18-22   .content-heading { font-size:1.75rem; line-height:2.625rem; letter-spacing:0.19px; }
_pop_theme.scss:99-103  #content-abstract-hero h2.h1 { font-size:3rem; line-height:3.5rem; letter-spacing:0.32px; }
_pop_theme.scss:104-106 .slick-prev, .slick-next { top:-53px; }
```

Questa è la più importante, perché **Figma le modella sull'asse sbagliato**:
`Typography Variant:component/content-heading/*` dice 24 → 28 *in pop*, mentre il
kit dà 28 a `lg` **a tutti**. È una variazione di **breakpoint**, non di variante.
Vanno spostate su `Responsive`, modo `lg`. Stanno nel file di pop solo perché ci
sono finite.

### I disaccordi trovati incrociando con Figma

| Token Figma | Figma dice | Il kit dice | |
|---|---|---|---|
| `component/content-heading/*` (in `Typography Variant`) | 24 → 28 in **pop** | 28 a **lg per tutti** | ⛔ asse sbagliato |
| `component/abstract/advantage/font-size` | 18 → 18 (nessuna variazione) | 16 base → 18 pop | ⛔ il default è sbagliato |
| `component/abstract/subtitle/line-height` | 30 → 36 | **28** → 36 | ⛔ default sbagliato |
| `component/panel-card/heading/font-size` | 20 → 28 | la regola pop sugli `h2` delle card parte da **24** | ⚠ default da verificare |
| `component/pricing/*` | 20 → 28, 30 → 42 | **nessuna regola pop sui `.price-*`** | ⚠ probabilmente inventato |
| `list-item/line-height` | non modellato | 24 → 26 in pop | ⚠ manca |
| `.line-clamp` height/max-height | non modellato | 5 valori che cambiano | ⚠ manca |
| `variant/heading/*` (aliasano primitive) | da risolvere | h1 36 → 48, h2 24 → 28 | ⏸ verificare i valori risolti |

---

## 4-bis. L'architettura verso cui andare

> **Superato il 30/07 sera.** La discussione si è chiusa nella direzione opposta
> al diagramma qui sotto: **forma A** — i componenti consumano `Semantic`
> direttamente, senza lo strato `Component`, che è stato sciolto e ridotto a
> `modal/title/{font-size,line-height}` (letterali dal kit). Ragioni, numeri ed
> esecuzione in `HANDOFF.md` §0. Questa sezione resta come resoconto del
> ragionamento intermedio: il **meccanismo** che descrive (un token a un modo può
> puntare a uno a più modi) resta vero e la forma A lo usa allo stesso modo.

Il meccanismo che scioglie il nodo: **un token in una collection a un modo può
puntare a un token a più modi**, e la variazione si risolve nel contesto del
nodo che lo consuma. È lo stesso meccanismo per cui l'effect style
`elevation/raised` rende bene pur legando token di `Semantic`.

Da qui discende una forma sola, che risolve tre problemi insieme:

```
.Primitives  →  Semantic  →  Component
                    ↑            │
                    │            ├─→ Semantic            (non varia)
                    │            ├─→ Responsive          (varia al breakpoint)
                    │            └─→ Typography Variant  (varia in pop)
```

- **`Component` (un modo) è la casa unica del tier component.** Non è un
  doppione: è lo strato che dichiara *quale asse segue* quel componente.
- **Nessuna famiglia si spezza.** `card` sta tutta in `Component`; i suoi token
  costanti puntano a `Semantic`, i 12 che variano puntano dentro `Responsive`.
  La regola «esce solo la famiglia intera» (§5) serviva solo finché lo
  spostamento era fisico: con questo schema decade.
- **La tendina dei modi compare esattamente dove serve**, perché Figma risolve
  attraverso la catena: un token che punta in `Responsive` fa comparire la
  scelta, uno che punta in `Semantic` no.
- **La tipografia si centralizza** con la stessa mossa: `Semantic:typography/*`
  tiene *tutti* i ruoli, e quelli che variano puntano al gemello in
  `Responsive`. Chi cerca «heading size medium» lo trova sempre in `Semantic`,
  senza dover sapere su quale asse capita di variare.

**Il costo, che va detto:** l'alias corre da meno modi a più modi, il contrario
dell'invariante che questo repo ha seguito finora. L'invariante serviva a
impedire che una variabile *perdesse* variazione; qui non se ne perde, perché il
token è un puntatore e la variazione vive a valle. Ciò che si perde è la
possibilità di **capire dal nome** se qualcosa varia — e per questo la
descrizione deve dirlo.

**Stato al 30/07/2026:** fatto il primo pezzo, quello che era anche una
correzione. Sei token di `Component` erano **letterali** e sono stati collegati
ai gemelli in `Typography Variant`: la variante pop di `area-heading`,
`content-heading` e `panel-card/heading` **non era mai stata cablata**, e ora lo
è (24 → 28, 36 → 42, 20 → 28, 30 → 42). Con `list/item/font-size` collegato
allo stesso modo — e il default riappoggiato su `Semantic:typography/body/size/medium`
invece di ripetere il numero — gli orfani in `Typography Variant` sono **zero**.
Resta un solo letterale in `Component`: `modal/title/line-height` = 37.

---

## 5. La regola per spostare

> **Esce solo una famiglia interamente costante.**

Il costo di portare i costanti fuori da `Responsive` è che il tier component
finisce in due collection. Con questa regola nessuna **famiglia** si spezza:
chi cerca i token del tag li trova tutti in `Component`, chi cerca quelli
dell'header li trova tutti in `Responsive`. Una famiglia con anche un solo
token variabile resta **interamente** dov'è.

Il secondo filtro è il kit: costante in Figma **e** zero regole responsive nel
codice. Costante solo in Figma significa difetto (§3), e spostarlo lo
renderebbe permanente.

**Le regole `.display-pop` non contano** ai fini di questo filtro. Il kit ne ha
diverse a `min-width:1200px` sotto `.display-pop` (su `list`, `content-heading`,
`abstract`, `hero`, `card`), ma quella è la **variante pop**, che in Figma vive
nella sua collection `Typography Variant` — un asse ortogonale ai breakpoint.
Vedi [TIPOGRAFIA.md](TIPOGRAFIA.md) §2: pop morde solo a `lg`, ed è per questo
che le sue regole compaiono solo dentro `@media (min-width:1200px)`.

---

## 6. La migrazione, e i tre livelli sbagliati che ho provato prima di quello giusto

Le 28 sono state spostate il 30/07/2026 in una collection nuova, **`Component`**
(un modo solo, chiamato `valore`), col prefisso `component/` tolto dai nomi
perché lo dice già la collection. `Responsive` è passata da 181 a 153 variabili.

Una variabile non si sposta fra collection: si crea la gemella nella collection
d'arrivo, si ripuntano i consumatori, si cancella l'originale. È il **ripuntare**
la parte che si può sbagliare, e l'ho sbagliata due volte prima di azzeccarla.

**Sbagliato — inseguire le istanze.** Il censimento sui nodi legge i legami
*effettivi*, e su un figlio d'istanza il legame effettivo è quello **ereditato
dal componente sorgente**. Scrivendoci sopra non si ripunta niente: si tenta un
override, e su un'istanza il cui main sta su un'altra pagina non attacca
nemmeno. Trenta passate, 510 scritture su un solo token, zero progressi.

**Giusto — ripuntare solo le sorgenti.** Filtrare i nodi il cui id **non
contiene `;`** (il `;` marca un figlio d'istanza) e scrivere solo su quelli. Le
istanze seguono da sole: su Containment i 549 legami vecchi sulle istanze sono
andati a zero senza toccarli, appena sono stati ripuntati i main che stavano su
*Data display*. Una pagina che sembra sporca può essere pulita da un'altra
pagina.

**Ancora sbagliato — le tipografie.** Restavano `fontSize` e `lineHeight` su
nodi TEXT, e lì il ripuntamento **riusciva e mentiva**: venti giri, «applicati»
ogni volta, e alla lettura successiva gli stessi identici quattro legami. Il
sintomo è inconfondibile — *stesso numero trovato a ogni giro* — e la causa è la
regola del portatore: quei legami li porta un **text style**, il nodo riporta
solo ciò che lo style gli detta. Cinque style ripuntati hanno chiuso tutto.

> Prima di ripuntare qualcosa, chiedersi **chi lo porta**: uno style, un
> componente sorgente, o davvero il nodo. Ripuntare al livello sbagliato non
> fallisce con un errore — non fa niente, e dice di averlo fatto.

Restano 4 legami su Backup (`list/label/link`, figli d'istanza): staccati alla
cancellazione, mantengono il colore che avevano. Backup è destinata a sparire.

---

## 7. Come rifare il censimento

**Lato Figma**, in una sola chiamata (nessun cambio di pagina): per ogni
variabile di `Responsive` che comincia con `component/`, risolvere il valore in
ciascuno dei quattro modi seguendo gli alias — usando il modo di `Responsive`
solo quando la variabile attraversata appartiene a `Responsive`, e il modo di
default per le altre collection. Raggruppare per famiglia (il secondo segmento
del nome) e contare quante sono costanti.

**Lato kit**, la parte che è facile sbagliare: contare le dichiarazioni dentro
`@media` **per selettore colpito**, non per presenza del testo nel blocco. Un
grep ingenuo su `accordion` dentro i media query restituisce due falsi: in
`_pop_theme.scss:63-75` `.panel-group-accordion` compare solo dentro un
`:not(:has(…))`, cioè come *esclusione* — le proprietà si applicano a
`.box-editable-area p`, non all'accordion.

Attenzione anche ai nomi: le classi vere non sono sempre quelle che ci si
aspetta. `.pricing` **non esiste** (sono `.price-*`, `.offer-box`,
`.previous-offer`); `.panel-card` singolare **non esiste** (è
`.cards-text-heading`); `#content-main` compare una volta sola e mai dentro un
media query.
