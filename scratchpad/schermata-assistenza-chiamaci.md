# Schermata `assistenza-chiamaci` — chiusa a Σ 0 (23/08)

## Esito

La schermata partiva da **Σ 1665** (`−609 · −346 · −350 · −360`). Il giro ha
ricostruito il contenuto mancante dell'accordion, corretto la tipografia e la
geometria di `Card/call/default`, assegnato gli asset editoriali del kit e
ripristinato il comportamento mobile del media object.

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 3726 | 3726 | 0 |
| sm | 2935 | 2935 | 0 |
| md | 3183 | 3183 | 0 |
| lg | 3199 | 3199 | 0 |

Il dump globale trova **200/200 frame**, **50 pagine**, zero monche, zero
geometrie stantie e zero sbordamenti. Nessuna schermata già chiusa è stata
riaperta. Diff a blocchi 8×8: **6,73 / 6,16 / 8,35 / 7,36 %**.

## Diagnosi per blocco

- Le quattro card usavano titoli, sottotitoli e corpo con portatori tipografici
  non corrispondenti al kit; il secondo contatto perdeva 8 px da sm in su e la
  pila xs usava spaziature desktop.
- Il primo asset era un'illustrazione assicurativa non pertinente; il secondo
  usava lo stesso swap. Il kit richiede `ico-cloud-assistenza-01` e
  `ico-cloud-online`.
- Il primo pannello dell'accordion era alto 106 px e conteneva il placeholder
  «Contenuto espandibile dell’accordion.» invece del corpo reale.
- A xs il media object restava in due colonne da 166 px: nel kit le colonne
  Bootstrap collassano verticalmente a larghezza piena, con gap 16.
- Sempre a xs, la griglia card usava gap 24 invece del token responsive
  16/24/24/24; l'abstract perdeva gli 8 px finali del sottotitolo.

## Interventi di design system

### `Card/call/default`

- Titolo su `heading/medium`, sottotitolo su `heading/h4`.
- Nuovo style `component/card/call/body`, legato alle variabili responsive
  `component/card/call/body/{font-size,line-height}`: 16/24 fino a md, 18/26 a
  lg.
- La BOOLEAN esistente `has second contact` resta il discriminante: il padding
  inferiore di 8 è sul ramo opzionale, non sulla pagina.
- La pila xs usa gap 8 e conserva il target interattivo del numero telefonico;
  le altezze naturali diventano esattamente **246/414 · 194/318 · 194/318 ·
  204/334**.
- Il carrier editoriale md/lg è standardizzato a 200×128 con fill `FIT`: rende
  `ico-cloud-assistenza-01` a 181×128 e `ico-cloud-online` a 200×120, come il
  DOM.

### Accordion

Creato `.building-blocks/accordion/rich-body` (`15595:5262`): due paragrafi e
due istanze vive di `.building-blocks/list/item` famiglia `check`, gap 8. Il
componente entra nello SLOT `Content` già presente sulle varianti aperte di
`.building-blocks/accordion/item`; nessun duplicato del pannello e nessun
clamp di pagina.

Le istanze misurano **488 · 272 · 272 · 224**; i pannelli aperti **562 · 346 ·
346 · 298** e i gruppi accordion **832 · 616 · 616 · 568**, identici al kit.
`Scopri di più` usa `heading/medium`; il margine CSS finale di 20 px del
`panel-group` è rappresentato dal wrapper auto-layout.

### Asset e consumer responsive

La page `Asset` contiene ora `ico-cloud-assistenza-01` (`15600:46`), 181×128,
con percorso e SHA-256 della PNG del kit nella description. L'asset online
riusa `ico-cloud-online` (`14743:115287`).

Il consumer xs lega la griglia card alla variabile esistente
`component/main/card-grid/row-gap` (16/24/24/24), impila verticalmente le due
colonne del media object con gap 16 e porta entrambe a `FILL`. Il risultato è
83 + 16 + 96 = **195** nel contenuto, **229** nel pill. `Chiama` è centrato solo
a xs, come `.content-heading` nel CSS.

## Cancello visivo e commenti

Gli affiancamenti a scala 1 mostrano la stessa struttura, gli stessi testi e
gli stessi asset su tutte le bande. Restano le normali differenze di
antialiasing fra Chromium e Figma; non emergono elementi mancanti, ritagli o
sovrapposizioni.

I tre commenti noti — due su `list/item > Label` e uno su
`h2.content-heading` — sono coperti dalle correzioni: le label hanno larghezza
piena nel ramo xs e l'heading usa portatore/allineamento corretti. I thread
restano aperti nel file perché non sono disponibili né gli id REST dei commenti
né un token Figma per risolverli in modo verificabile.


---

## Secondo giro (26/08) — sei difetti, **checksum invariato alla cifra**

Numeri: **3726 · 2935 · 3183 · 3199**, il kit al pixel, **Σ 0**. Cancello delle 200
altezze `ok:true`, 200/200, zero monche, zero stantie, zero sbordamenti, somma
**556.492,8827 prima e dopo ognuna delle sei correzioni**. Diff a blocchi 8×8:

| banda | prima | dopo |
|---|---|---|
| xs | 11,92 % | **11,75 %** |
| sm | — | **9,25 %** |
| md | 8,47 % | **8,36 %** |
| lg | 8,54 % | **7,96 %** |

Nessuno dei sei era visibile a una misura di altezza. Li ha nominati tutti il
confronto affiancato a scala 1.

### 1. La colonna dell'illustrazione era FIXED, e mascherava un difetto di 8px

`col-fixed` dell'immagine era `sizV: FIXED` (144 a md, 150 a lg). Nel kit
`.obj-wrap` è `flex align-items-center` e **alto quanto la riga**: a `cards-default-call-02`,
la cui colonna di testo misura 268, l'illustrazione stava inchiodata in cima —
**62px sopra** il punto del kit — e a `call-01` il 144 fissato *era* il numero giusto,
quindi la banda dove il difetto si vedeva era l'altra.

Messa a `FILL` + `CENTER` su md e lg, card-01 è scesa da 194 a **186**: la colonna
fissa stava *dettando* l'altezza della riga e nascondendo che la colonna di testo era
8 corta. Il difetto vero: nel kit il `<p>` di `.cards-content` porta un
`margin-bottom: 8` che **esce** dalla `col-sm-8` (che galleggia, quindi è un BFC) e la
porta a 92; in Figma la **riga 2 quel padding ce l'aveva già** (`pad [0,8]`) e la riga 1
no. *Incoerenza fra fratelli dentro lo stesso componente: si vede senza il kit.*

E il gap: un `itemSpacing` solo valeva 16 fra Heading e riga 1 (giusto: `mb 8`
dell'`h2` + `mt-2` della riga) **e** fra riga 1 e riga 2 (dove il kit dà solo 8).
Spostati gli 8 dell'`h2` sul `paddingBottom` dell'Heading e messo `itemSpacing: 8`.

Dopo: illustrazione **181×128 a dy 8** (md) e **13** (lg), **200×120 a dy 74** (md) e
**82** (lg) — il kit al pixel su tutte e quattro, con **0,75** di scarto orizzontale
costante, che è la larghezza della colonna (203 contro 204,5), non questa card.

> **La scatola di un'immagine non deve seguire l'asset quando il fill è `FIT`.** Avevo
> aperto il giro convinto che servissero due scatole — 181×128 per `assistenza-01`,
> 200×120 per `online` — perché sono due asset con rapporti diversi dentro **un solo
> nodo** che le pagine scambiano. Con `scaleMode: FIT` una scatola 200×128 letterboxa
> **entrambi alla loro misura naturale**: l'inchiostro esce esatto per costruzione, ed è
> anche il modello del kit (`img-responsive` a dimensione naturale, `justify-content-center
> align-items-center`). A essere sbagliato non era mai stato il nodo dell'immagine.

### 2. Un morsetto `minHeight` senza ragione scritta

`631:7366` (colonna di testo a lg) portava **`minHeight: 154`**: il valore giusto,
raggiunto per la strada sbagliata. Con quello dentro, la somma dei figli faceva 146 e
nessuno se ne accorgeva. Quarto morsetto trovato in questo file dopo `a01`,
`Card/picture/stretch` e `Card/bg/config-01` — e la firma è sempre la stessa: **una
geometria che non si lascia scrivere e campi che tornano tutti**, perché
`overriddenFields` non elenca `minWidth`/`maxWidth`/`minHeight`/`maxHeight`.

### 3. Un'istanza su sedici aveva il fill annullato

`ico-cloud-assistenza-01` su md portava `fills: [{SOLID, visible:false}]` sovrascritto
sopra l'`IMAGE` della main: l'illustrazione **non renderizzava** con geometria,
visibilità e opacità tutte corrette. Ripristinato copiando i `fills` della main.
È l'ultima di una serie: le altre otto erano già state riparate su `ico-cloud-online`.

### 4. Il filetto era un fratello, e stava 12px a destra

Otto frame `border` larghi 12 con `minWidth = maxWidth = 12` e uno stroke
**`OUTSIDE`** sul lato sinistro. In CSS `border-left` e `padding-left` stanno **sullo
stesso elemento**: il filetto del kit è al bordo del *padding box* della `col-sm-4`,
cioè a `contenuto + 12`, e gli altri 12 stanno **dopo** il filetto. Con il fratello, il
gap valeva 24 e il filetto usciva 12 a destra — misurato al pixel (kit 512, Figma 524 a
md).

Rifatto con la ricetta già scritta per `a01`: **stroke sul lato, `INSIDE`,
`strokesIncludedInLayout: true`, sul nodo che porta il padding**, `paddingLeft: 12`
sulla colonna contatto, `itemSpacing: 12` sulla riga. Dopo, md: filetto a **513**
contro i 512 del kit.

E a **xs il filetto non deve esistere**: `.border-sm-left` è dentro
`@media (min-width: 768px)` (`core.css:2628` + `:2773`) e a 414 il DOM dà
`border-left: 0px`. I due frame xs portavano filetto **e** un rientro di 12 che
disallineava il telefono dal testo sopra. Rimossi.

### 5. Lo split a lg era col-8/col-4 dove il kit dà col-9/col-3

Le classi sono `col-sm-8 col-lg-9` e `col-sm-4 col-lg-3 border-sm-left`: a 1200 il kit
misura **602,63 / 183,88**, Figma dava **534 / 255**. Un difetto di ~68px che nessuna
altezza poteva vedere, perché a cambiare è una ripartizione orizzontale dentro una riga
la cui altezza la detta il testo.

### 6. La `h2` di `main-pills` è centrata a xs

`core.css:13375`. Misurato sul DOM alle quattro larghezze: `h1.abstract-heading`,
`h2.content-heading` e la `h2` dentro `.main-pills-wrap` sono tutte e tre **`center` a
xs** e `start` da 768. In Figma le prime due lo erano già; la terza no. Corretta **sul
solo nodo di questa pagina**, che è la forma che la voce aperta chiedeva — *un join per
nodo, non una passata*: nella stessa pagina il kit ha `h2` centrate e `h2` a sinistra,
e a discriminare è il breakpoint, non la famiglia.

### Residui dichiarati

- **Scarto orizzontale costante di 0,75–2px** su tutta la card: la riga Figma è 663
  dove il kit dà 661,5 (md) e 813 contro 811,5 (lg). È la modellazione del gutter della
  griglia, non di questa famiglia.
- **Il marchio «Crescere sostenibili» del footer è un grigio dichiarato**, non un buco:
  il logo è deprecato e la censura è voluta (direttiva utente, 26/08).
- **xs resta all'11,75 %** con la schermata chiusa al pixel: su una banda da 414 ogni
  blocco di testo pesa molto, e tutte le regioni in cima al diff hanno il minimo a
  `dx=dy=0` o `dy=+1`, cioè rasterizzazione.
