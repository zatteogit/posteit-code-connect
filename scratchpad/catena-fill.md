# La catena FILL: componenti che i consumatori stirano e che dentro non rispondono

Rilievo dell'utente (12/08), su `box-message/rack/file` ma dichiarato generale:

> *«bisognerebbe creare un frame ("wrapper") fill×hug in modo che l'elemento si adatti al
> suo contenitore»*

È la diagnosi giusta del bug «testo troncato» di `form-privacy`, ed è **più larga di quel
componente**. Qui il meccanismo misurato e il conto.

## Che cosa NON funziona, provato

Tre ipotesi, tutte e tre falsificate con un esperimento controllato invece che ragionate:

1. **Portare il main a `FILL`**: *«FILL can only be set on children of auto-layout frames»*.
   Un main che sta sulla tela non è figlio di niente, quindi non può essere FILL. `Boxes`,
   dove vive `box-message/rack/file`, è una **SECTION**, non un frame auto-layout.
2. **Mettere il main dentro un wrapper auto-layout sulla tela** e portarlo lì a `FILL×HUG`:
   accettato — ma l'istanza creata dopo, dentro un contenitore da 400, esce **`FIXED` a
   600**, cioè congelata alla larghezza del wrapper. **`FILL` non si eredita.**
3. Corollario del 2: **l'esperimento lascia il main a 600.** Ripristinarlo non è una riga,
   perché una radice `HUG` con un unico figlio `FILL` **non ricalcola**: il cappio va aperto
   (figlio a `HUG`, radice torna a 147, figlio di nuovo a `FILL`).

> **Non esiste un default di componente che dica «riempi il contenitore».** La larghezza
> dell'istanza la decide sempre il consumatore. Quello che il componente può — e deve — fare
> è **rispondere** quando viene stirato: ed è esattamente il wrapper `FILL × HUG` che
> l'utente descrive.

## Il predicato, e il conto

Un componente **non risponde** se la sua radice non ha **nessun figlio `FILL`** (né
`layoutGrow: 1`): stirare l'istanza allarga la scatola e lascia il contenuto dov'è. È il bug
del «testo troncato» in forma generale.

Censite le **200 pagine d'esempio**: 387 main distinti istanziati. Filtro «i consumatori lo
stirano davvero»: almeno 3 istanze e almeno il 60% in `FILL`.

**21 famiglie, circa 325 istanze.**

| main | set | istanze (di cui FILL) | radice | primo figlio |
|---|---|---|---|---|
| `formato=estesa` | `.building-blocks/media/picture/image` | **132** (132) | FIXED/FIXED | segnaposto FIXED |
| `layout=single` | `progress-bar` | 32 (32) | FIXED/FIXED | `Track` FIXED |
| `State=enabled, Icon Position=trailing` | `link/default` | 36 (24) | **FILL**/HUG | tutti HUG |
| `theme=light` | `.building-blocks/media/trendy/background` | 12 (12) | FIXED/FIXED | segnaposto FIXED |
| `Variant=PrenotaAppuntamento` | `Hero/Cross` | 12 (12) | FIXED/FIXED | `CROSS` FIXED |
| `breakpoint=lg` · `md` · `xs` | `abstract/default-12col` | 11+11+11 (33) | FIXED/HUG | `container` FIXED |
| `…/detailed/image/wide` | `Detailed media and advantage` | 9 (9) | FIXED/FIXED | segnaposto FIXED |
| `family=object` | `Media/Default` | 8 (8) | HUG/HUG | `media-object` FIXED |
| `Embed/Video` | `Embed` | 8 (8) | FIXED/FIXED | `Play background` FIXED |
| `family=rack-cyan` | `Box summary/Default` | 8 (8) | HUG/HUG | `box-body` HUG |
| `placement=bottom` | `Figure/Table` | 8 (8) | FIXED/HUG | `Table` FIXED |
| `style=bordered` | `Table/Default` | 8 (8) | FIXED/HUG | `Caption` FIXED |
| `Variant=UP` | `Hero/Cross` | 8 (6) | FIXED/FIXED | `CROSS` FIXED |
| `breakpoint=md-lg` · `sm` | `carousel-services` | 6+3 (9) | **FILL**/HUG | item FIXED |
| `formato=orizzontale` | `.building-blocks/media/picture/image` | 4 (4) | FIXED/FIXED | segnaposto FIXED |
| `Social bar/Default` | `Social bar` | 4 (4) | HUG/HUG | `Label` HUG |
| `action=download` | `list/file/item` | 4 (4) | FIXED/HUG | `box-body` HUG |
| `tab/vertical` | `Tabs` | 4 (4) | HUG/HUG | item HUG |

## Come si legge, prima di correggere

**Non sono 21 difetti identici**, e la lista serve a decidere, non a eseguire in blocco.

- **Le tre righe `FILL/HUG` alla radice** (`link/default`, i due `carousel-services`) sono la
  classe già chiusa oggi sui bottoni: la scatola si stira, il contenuto resta a sinistra.
  Si risolve con l'allineamento, non con un wrapper.
- **I segnaposto immagine** (`picture/image`, `trendy/background`, `detailed/image/wide`:
  145 istanze) vanno letti contro **`ASSET-GRAFICI.md`**, che divide i componenti fra quelli
  **che scalano** (fill `FIT`) e quelli **che non scalano** (fill `CROP` ancorato al focus).
  Per i secondi la *cornice* deve comunque riempire il contenitore — è il crop a non
  scalare — quindi `FIXED` sulla cornice è sbagliato lo stesso, ma la correzione non è
  «metti FILL a tutto».
- **`Embed/Video`** è il caso in cui `FIXED` potrebbe essere giusto: nel kit è
  `padding-bottom: 56,25%`, cioè una scatola con rapporto d'aspetto. Va misurato, non
  raddrizzato.
- **`Table/Default` e `Figure/Table`** hanno già una voce aperta sul bordo a xs: si chiudono
  insieme a quella.

**Ordine proposto**: ogni famiglia si corregge **quando tocca alla schermata che la
consuma**, con la misura del kit accanto — come è successo oggi per `box-message/rack/file`,
dove la catena rotta si è manifestata come «testo troncato» e la correzione è stata di due
righe (`box-body` e titolo a `FILL`) con zero effetti sull'ingombro esterno del main
(147×62 prima e dopo) e le tre istanze di `form-privacy` a `390×110 / 86 / 62`, il kit al
pixel.

Le uniche due che meritano un atto proprio, per numero: **`picture/image formato=estesa`**
(132 istanze) e **`abstract/default-12col`** (33 su tre bande).

## La trappola da non ri-scoprire

> **Una radice `HUG` con un unico figlio `FILL` non ricalcola mai la propria larghezza.**
> Resta a quella che aveva l'ultima volta che qualcosa gliel'ha imposta — e siccome il
> numero è plausibile, non sembra un blocco. Per sbloccarla il figlio va portato a `HUG`, si
> lascia che la radice si misuri sul contenuto, e solo dopo si rimette `FILL`. È la versione
> orizzontale del cappio già pagato sull'altezza dell'hero di `banner`.
