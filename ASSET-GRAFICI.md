# Asset grafici poste.it — specifiche per componente

Estratto da **«POSTE.IT | LINEA GUIDA ASSET GRAFICI»**, COM/Digital Media, lug-26
(58 pagine, fornito dall'utente il 06/08 e ri-fornito l'08/08). Copia della fonte in
**`docs/Posteit_assetGrafici_agenzie_20072026.pdf`**, testo estratto in
`docs/…_20072026.txt` — i **diagrammi delle aree focus** stanno solo nel PDF. È l'unica
fonte di queste misure: **non stanno nel DOM né nel CSS**, perché descrivono ciò che il
*grafico deve produrre*, non ciò che il browser rende. Il kit le assume e non le dichiara.

Va letto insieme al resto del metodo con una avvertenza: qui la verità **non** è il DOM
renderizzato. È un documento, e i documenti invecchiano — se una misura del DOM contraddice
questa tabella, vince il DOM e questa riga va segnata come sospetta. Il §7 è la verifica
incrociata: la partizione di banda misurata sul kit per ogni coppia di asset.

> **Questo file esisteva dal 06/08 e non l'ho consultato per due giorni.** Nel frattempo ho
> misurato dal DOM che «82 immagini cambiano file col breakpoint» e l'ho annunciato come una
> scoperta: era già scritto qui, in forma migliore, dal lato di chi gli asset li produce.
> **Un documento di progetto che non viene riletto costa come non averlo.** Prima di aprire
> un'indagine su una misura, cercare se il repo la contiene già.

---

## Perché conta, in una riga

Un'immagine che cambia forma col breakpoint **non è un effetto collaterale del CSS: è il
modello.** Ogni componente ha un numero *dichiarato* di asset — Concept B ne vuole
**quattro**, Card Picture **tre** — e il `<picture><source media>` ne sceglie uno. In Figma
questo significa che una famiglia responsive deve portare **immagini diverse per banda**,
non la stessa immagine ridimensionata, e che il numero di riempimenti immagine di un
componente è **un dato del componente**, verificabile senza il kit.

## Breakpoint (p.4)

Bootstrap 3, gli stessi tagli già in uso nel progetto:

| nome | banda | note dell'agenzia |
|---|---|---|
| Smartphone | **< 768** | portrait e landscape |
| Tablet | **768 – 991** | «il breakpoint che, secondo le statistiche d'uso, è **meno visualizzato**» |
| Small desktop | **992 – 1199** | tablet landscape, piccoli laptop |
| Desktop | **≥ 1200** | |

## I tre gruppi (p.5)

- **Card** — blocco di contenuto sintetico, si adatta al layout.
- **Intro** — **può espandersi in altezza** per adattarsi al contenuto. È la differenza
  formale con i banner.
- **Banner carousel** — **altezza fissa indipendentemente dal contenuto**, ed è «una
  sequenza paginata di **intro concept B**» (p.17-18): sul piano grafico non è un
  componente a sé, è Concept B messo in carosello.

## Nomenclatura dei file (p.7)

```
<nomeComponente>-<nomeAsset>-<descrizione>@<scala>.<estensione>
```

- `<nomeComponente>` — il componente UI (`conceptB`, `cardPicture`, `cardReactive`, …)
- `<nomeAsset>` — il tipo (`sfondo`, `soggetto`, `orizzontale`, `verticale`, `estesa`, …);
  **facoltativo** se l'asset è unico
- `<descrizione>` — il contenuto, a discrezione dell'editor (`postepayEstate`, `promoFebbPacchi`)
- `@<scala>` — `@2x`; se assente si assume `@1x`
- `.<estensione>` — `.webp`, `.svg`, `.jpg`

Esempi dal documento: `cardPicture-orizzontale-postepayEstate@2x.webp`,
`conceptB-soggettoXS-promo300Digital@2x.jpg`, `conceptB-background-ipsum.svg`,
`pillsShowcase-verticaleBasso-appBancoPosta.webp`.

> ⚠ **Il kit non segue questa nomenclatura**: i file veri sono `content-abstract-xs-01`,
> `cards-detailed-bg-01a/b`, `pills-showcase-02a/b` — numerazione progressiva più suffisso
> `a`/`b`. La convenzione è **prescrittiva per le consegne future**, non descrittiva
> dell'esistente. Per ritrovare gli asset attuali serve la mappa del §7.

## Area focus (p.6)

> «Per garantire la visibilità del soggetto della creatività su tutti i device, per alcuni asset
> grafici il designer dovrà considerare una specifica **focus area** intorno alla porzione
> dell'immagine che deve essere **sempre visualizzata, in qualsiasi breakpoint**.»

È una **porzione dichiarata dell'asset**, con misura e origine `X/Y` e un ancoraggio
(`alto-sx`, `alto-cx`, `centro`, `basso-sx`). L'asset è più grande: il codice applica una
maschera, e ciò che sta fuori è materiale sacrificabile. Dove il documento dice
`Area focus: n/a` la scelta è libera — e non è un caso: **le n/a sono esattamente i
componenti la cui immagine scala intera** (Reactive, Campaign Alfa estesa, Trendy
soggetto). Non c'è focus area perché non c'è niente da sacrificare.

Su **Card Detailed BG** e **Pills Showcase verticali** l'ancoraggio è un parametro di
consegna: «l'area focus può rimanere ancorata in alto (**default**), al centro o in basso.
È importante specificare la posizione del focus al momento della consegna» (p.44, p.49).

## Stile (p.9-11)

Design «commerciale ma rassicurante»; le immagini **supportano** il contenuto senza
distogliere l'attenzione. Accessibilità: contrasto e immagini semplici
(<https://www.w3.org/WAI/tutorials/images/>). Palette: nessun conflitto con i colori
istituzionali, «in particolare con l'**header giallo, che incornicia le hero**». Dove il
colore di sfondo è dell'asset (background di Concept B e di Card Trendy) il requisito è
**numerico**: contrasto **4,5:1** con i due soli colori di testo ammessi, **`#1A1C1E`** e
**`#FFFFFF`**. Su Concept B «il colore che l'editore dovrà utilizzare per il testo deve
essere **specificato nel naming dell'asset**» (`conceptBbackground-coloretesto-ipsum.svg`).

---

## Le tre INTRO, che sono i «concept»

Il concept è una proprietà **dell'introduzione (l'hero)**, non dei blocchi che stanno sotto.
Nessuna regola CSS `.concept-a`/`.concept-b` tocca `.advantage-detail-spec` — verificato — ma
`.concept-a` ha **44** regole e `.concept-b` ne ha **45**: sono due rese complete e diverse.

| | dove si usa | asset | forma |
|---|---|---|---|
| **Concept A** | pagine prodotto (foglia) e gamma | **1** | immagine dentro un «balloon» circolare; cerchio di sfondo celeste **#F2F8FF parte del componente, da non produrre** |
| **Concept A PROMO** | pagine foglia e gamma | **2** | desktop: balloon; **XS: immagine orizzontale**, con sagoma ellittica al bordo inferiore **applicata dal componente** |
| **Concept B** | pagine prodotto di maggiore rilevanza commerciale; home e landing **dentro il Banner Carousel** | **4** | multilayer, immagine ancorata al **vertice basso-sinistro**; testo nero su fondi chiari o bianco su fondi scuri |

### Concept A — asset unico (p.31)
`526*526 px` @1x · area focus **alto-sx** `377*303 px` a `X 45 Y 87` · webp @2x trasparente
`1052*1052` sRGB · `conceptA-ipsum@2x.webp`

Consigli (p.32): ✅ si può sfruttare la trasparenza e **uscire dai bordi della maschera**
senza eccedere le dimensioni; ❌ il soggetto non va mai tagliato dalla maschera; ❌ non va
inserito **totalmente** dentro l'area focus — la focus area è il minimo garantito, non il
contenitore.

✅ Confermato dal DOM: `content-abstract-08.webp` **526×526** (il «pallone 526» dell'atto 127).

### Concept A PROMO — 2 asset (p.35)
1. Soggetto SM: `526*526` @1x · focus **alto-sx** `377*303` a `X 45 Y 87` · webp @2x trasparente
   `1052*1052` · `conceptAPromo-ipsum@2x.webp`
2. Soggetto XS: `767*270` @1x · focus **alto-cx** `345*243` a `X 212 Y 0` · webp @2x
   `1534*540`

> **«Su smartphone (XS) viene applicata dal componente una sagoma ellittica al bordo
> inferiore»** (p.34) è la chiusura ufficiale di una cosa ricostruita al pixel nell'atto 127:
> la sagoma **non è nell'asset**, la mette il codice — infatti l'avevo trovata fatta di due
> pseudo-elementi trasparenti con una `box-shadow` solida. Il documento lo dice in una riga.

✅ Confermato: `content-abstract-promo-xs-02` **767×271** → `content-abstract-08` **526×526**
su `scheda-concept-a06-promo`.

### Concept B — 4 asset (p.24-25)
1. Soggetto LG: `580(min)–940(max) * 470` @1x · focus **alto-sx** `404*448` a `X 0 Y 0` ·
   webp @2x trasparente `1160min*940` sRGB · `conceptB-soggettoLg-ipsum@2x.webp`
2. Soggetto MD: `580*470` @1x · focus **alto-sx** `394*435` a `X 0 Y 0` · webp @2x trasparente
   `1160*940`
3. Soggetto XS: `767*270` @1x · focus **alto-cx** `345*243` a `X 204 Y 0` (nella variante
   «promo» `X 211`) · webp @2x `1534*540` sRGB · `conceptB-soggettoXs-ipsum@2x.webp`
4. Background: `4096*470 px` · **svg** · `conceptB-background-ipsum.svg`

> **«L'immagine può estendersi a destra oltre la dimensione minima: l'extra verrà
> visualizzato alle dimensioni più larghe.»** È la spiegazione della partizione
> `xs | sm-md | lg` misurata sul kit e mai spiegata: **non sono tre creatività diverse,
> sono tre ritagli con la stessa focus area**, e a lg si vede la coda destra.

**Variante con sfondo fotografico** (p.23, 26-27): il soggetto LG diventa **940 (min) × 470**
invece di 580, la focus area XS parte da **X 211**, il background perde il `coloretesto` dal
nome. La foto va **mascherata**, con attenzione allo spazio del soggetto dal bordo destro e
alla parte oltre la piega orizzontale.

**Consigli (p.28)**: ✅ maschera di qualsiasi forma, sfondo sagomato ammesso su ogni asset in
modo indipendente; ⚠ le immagini **tagliate sul lato superiore** vanno bene per la home, ma
nelle pagine interne il testo a corredo deve essere minimo «per evitarne il distacco
inestetico dall'header».

✅ Confermato dal DOM: `content-abstract-xs-01` **767×270** → `content-abstract-sm-01`
**580×470** → `content-abstract-01` **580×470**; background `bg-color-custom-0N.svg`
**4096×470** (atto 132, allora senza saperne la ragione). ✅ Confermato anche l'ancoraggio
basso-sinistro, che nell'atto 134 avevo dovuto dedurre da un vincolo `MAX` che si rompeva.

---

## Le card

| componente | asset | dimensioni @1x | area focus | comportamento |
|---|---|---|---|---|
| **Card Reactive** (p.38) | unico | `743*360` | n/a | **scala**, sempre intera, mai tagliata |
| **Card Picture** (p.39-40) | orizzontale | `556*275` | centro alto `456*212` a `X 50 Y 0` | **non scala**: soggetto stessa misura, al centro |
| | estesa | `743*195` | centro alto `274*185` a `X 204 Y 0` ⚠ **refuso della specifica: centrata è `X 234,5`** (il 204 è delle righe da 334; la Card Comparison, stessa scatola, dice 235). In Figma è centrata (commento dell'utente, 28/09) | **non scala** |
| | verticale | `160*280` | alto sx `150*186` ⚠ `X 204` | |
| **Card Comparison** (p.42) | unico | `743*195` | centro `274*195` a `X 235 Y 0` | **non scala**; sempre in relazione a card contigue |
| **Card Detailed BG** (p.45) | estesa | `743*285` | cx `334*275` a `X 204 Y 0` | **non scala** |
| | verticale | `310*500` (min) | `291*258` | **scoperta dal contenuto**; ancoraggio focus in consegna |
| **Card Detailed BG Simulatore** (p.47) | estesa | `743*285` | cx `334*275` a `X 204 Y 0` | |
| | verticale | `310*800` (min) | `291*258` | |
| **Pills Showcase** (p.50) | estesa | `743*285` | alto cx `334*275` a `X 204 Y 0` | **non scala** |
| | verticale | `310*650` (min) | `278*270` | **scoperta dal contenuto**; ⚠ valutare la posizione del blocco di testo |
| **Card Trendy** (p.53) | soggetto | `520*360` | n/a | orizzontale: contenuti e soggetto **affiancati** |
| | background | `1138*1138` | **basso DESTRA** `334*360`, a filo dell'angolo ⚠ | testo e CTA **sul background** |
| **Banner Campaign Alfa** (p.56) | orizzontale | `520*360` | cx `350*360` a `X 85 Y 0` | **non** si ridimensiona al restringersi |
| | estesa | `743*360` | n/a | **scala** intera; su smartphone sta **sopra** i contenuti |

Tutti in **webp @2x**, sRGB; i background di Concept B in **svg**. A tutte le card i
**bordi arrotondati li applica il codice**.

Consigli ricorrenti: ❌ il soggetto non deve uscire dai limiti dell'area focus (tutte);
✅ si possono usare **composizioni diverse per ogni asset** — cioè i tagli non devono essere
lo stesso scatto ritagliato (Picture, Detailed BG, Pills Showcase); ⚠ i soggetti di card
**comparison adiacenti** non devono essere incoerenti fra loro (vincolo sulla *coppia*, non
sul singolo asset); ⚠ su Trendy preferire **soggetti scontornati** per evitare discontinuità
fra gli sfondi, ❌ mai soggetti tagliati lateralmente o in alto.

Su Trendy vale lo stesso requisito **4,5:1** contro `#1A1C1E` / `#FFFFFF` del Concept B.

> ⚠ **Su Trendy la didascalia del documento e il suo disegno si contraddicono, e ha ragione il
> disegno.** p.53 scrive «Area focus: **basso sx** 334*360 px»; il diagramma accanto disegna il
> rettangolo 334×360 **a filo dell'angolo in basso a DESTRA** del quadrato 1138×1138 (misurato
> sul PDF: distanza dal bordo destro 0, dal bordo basso 0). A decidere è il disegno, e lo
> conferma il CSS: `.panel-cards-trendy` ancora lo sfondo con `background-position: 100% 100%`,
> cioè in basso a destra, quindi la focus sopravvive a ogni banda (la card più stretta è 390 >
> 334). Con la lettura «sx» documento e codice sembrerebbero in conflitto — e non lo sono.

---

## Che cosa ne discende, per la library

1. **Copertura**: il kit ha **6 pagine concept-a** (`a01`…`a06-promo`) e **5 concept-b**
   (`b01`…`b05`). *(Voce storica: le quattro famiglie `hero/scheda-prodotto/*` erano ancorate
   tutte a `.content.display-pop.concept-a` e Concept B / A-PROMO non avevano famiglia. Chiusa
   dagli atti 127-134: la famiglia è `hero/intro` **12357:2958**, `concept` (a · a-promo · b)
   × `breakpoint`, e le quattro vecchie sono nella sezione «Deprecati».)*
2. **Il cerchio celeste #F2F8FF del Concept A è del componente, non dell'asset.** Un segnaposto
   Figma che lo includa nell'immagine sta modellando male il confine.
3. **La sagoma ellittica del Concept A PROMO a XS la applica il componente**, non il grafico.
4. **L'area focus è una proprietà dell'asset e va rappresentata**: dove il documento la
   dichiara, l'inquadratura non è una scelta libera. È la risposta alle domande «questa foto può
   essere top, center o bottom?» e «se non cambi la foto, l'inquadramento sul focus non
   funziona».
5. **Il numero di riempimenti immagine è una guardia**, dichiarata e verificabile senza il
   kit: Concept B 4, Card Picture 3, Detailed BG · Pills Showcase · Trendy · Campaign Alfa ·
   Concept A Promo 2, Concept A · Reactive · Comparison 1.
6. **Un asset per banda, non un asset ridimensionato**: dove la partizione ha tre classi
   (`xs | sm-md | lg`) servono tre riempimenti distinti.
7. **Scala o non scala decide il fill.** Reactive e Campaign Alfa estesa scalano intere →
   fill `FIT`, nessun crop. Picture, Comparison, Detailed BG estesa e Pills Showcase
   orizzontale non scalano → fill `CROP` **ancorato all'origine della focus area**, non
   centrato.
8. **Su verticale l'ancoraggio del focus è un parametro** (alto default / centro / basso):
   in Figma è una property, non una scelta fatta una volta.
9. **`@2x` è la versione da importare.** Una sonda a `deviceScaleFactor: 1` scarica la metà
   risoluzione: la scatola non cambia (misurato, 2 casi su 368 con ≤0,5px) ma l'asset sì.
10. **Banner Carousel = Concept B in sequenza**: non serve una famiglia grafica a parte,
    serve il carosello che ospita Concept B.

## Carousel della home ⇄ intro Concept B: la differenza, dal kit

Il documento la dice in una riga — «il carousel mostra in sequenza paginata una serie di
creatività realizzate nel **formato intro concept B**» — e il kit la conferma: è **lo stesso
contenuto in due gusci diversi**, e il discriminante è **su quale nodo sta la classe
`concept-b`**.

| | intro di scheda prodotto | slide del carousel |
|---|---|---|
| markup | `div.content.display-pop.concept-b…#content-abstract` › `div.content-wrap` | `div.hero-h-scroll-element` › `div.content-wrap.concept-b.content-bg` |
| `concept-b` sta su | **`.content`** | **`.content-wrap`** |
| padding del guscio | `24/0/16/0` a xs, `40/0/40/0` da sm | `16/0/32/0` a ogni larghezza |
| sfondo | `#EEF0FF` (o `bg-color-custom-*`) | pieno, `#0047BB` nell'esempio, o immagine inline |
| `::after` | **sì, alto 29** | **no** |
| colore testo | `#1A1C1E` (`mode-light`) | `#FFFFFF` (`mode-dark`) nell'esempio |
| altezza resa | 572 / 370 / 470,19 / 469 | 628 / 405 / 470 / 470 |
| ripetizione | uno per pagina, con `id="content-abstract"` | **cinque** per `content-hero-00.html`, dentro `.hero-h-scroll` |

Dentro, la composizione è la stessa: `abstract-heading`, `abstract-advantage`,
`advantage-detail-spec advantage-detail-spec-boxed`, CTA. Le altezze quasi coincidono a md e lg
(470 contro 470,19) e divergono a xs e sm, ed è **solo** il padding del guscio a farlo.

### Il valore in evidenza è una firma del concept

| | classe del valore |
|---|---|
| `scheda-concept-a05-boxed` (Concept A) | `fs-medium fw-bold mb-0 **text-emphasis**` ×3 |
| `scheda-concept-b04-boxed` (Concept B) | `fs-medium fw-bold mb-0` ×3 |
| `content-hero-00.html` (carousel, Concept B) | `fs-medium fw-bold mb-0` ×9 |

Cioè: **in Concept A il valore è blu, in Concept B no** — e il carousel segue il Concept B,
come deve. È la stessa distinzione che in Figma qualcuno aveva provato a modellare con le
varianti `fill 1` e `fill 2` di `.building-blocks/advantage-detail-spec/boxed`, che infatti
hanno il prezzo nero: la distinzione era vera, il fondo azzurro con raggio 16 no.
*(Ridimensionata subito sotto, punto 2.)*

## Correzioni misurate il 06/08 (atto 127)

Il documento è del grafico, il kit è del browser, e su tre punti non coincidono. Vince il
DOM, come dichiarato in cima.

1. **Nelle cinque pagine `b*` Concept B usa due asset, non quattro.** Il `<picture>` ha tre
   bande (`≥1200`, `≥768`, `≤767`) ma le prime due **puntano allo stesso file**: «soggetto
   LG» e «soggetto MD» lì sono un asset solo. ⚠ **Non generalizza**: sulle pagine `banner`,
   `home`, `landing`, `milano-cortina`, `premium` la partizione misurata è
   **`xs | sm-md | lg`** con **tre file distinti** (`-xs-`, `-sm-`, liscio) — cioè i tre
   soggetti del documento ci sono davvero. La riduzione a due è una scelta editoriale
   *delle pagine concept*, non una regola del componente.
2. **Il valore in evidenza non è una firma del concept.** `text-emphasis` sul
   `.price-detail` compare in `a03`, `a05`, `a06` e **non in `a01`**; in B non compare mai.
   La riga «in Concept A il valore è blu» vale per tre pagine A su quattro con un prezzo, e
   va letta come correlazione editoriale, non come regola.
3. **`mode-promo` non appartiene a Concept A.** Il kit lo mette su `a06` (concept A) e su
   `b05` (concept B). Le undici pagine sono undici punti di una griglia `concept ×
   contenuto`, non undici componenti — ed è la ragione della forma di `hero/intro`.

> ⚠ **Correzione a una correzione** (atto 132, `CLAUDE.md`): la versione precedente di questo
> file diceva «il background `svg` non è mai usato, `.picture-pattern` è commentato via in
> tutte e cinque». La seconda metà è vera, la prima no: confondeva **due asset diversi** —
> `bg-color-custom-0N` (**4096×470**, il background del documento, usato da tutte e cinque le
> pagine `b` e portato in Figma come sei stili di paint) e `.picture-pattern` (**940×470**,
> quello davvero commentato via). **Due asset con lo stesso ruolo apparente si distinguono
> per le misure, non per il nome.**

---

## Mappa asset ⇄ kit ⇄ banda (misurata l'08/08, non dedotta)

Da `scratchpad/kit-picture-bande.json`, sonda a 414·767·768·991·992·1199·1334 su tutte le
pagine con immagini che scattano. La colonna «componente» è l'attribuzione al documento,
fatta **sulle dimensioni**, non sui nomi.

| componente | file del kit | dimensioni | banda misurata |
|---|---|---|---|
| Concept B | `content-abstract-{xs-,sm-,}01` | 767×270 → 580×470 → 580×470 | `xs \| sm-md \| lg` |
| Concept B | `content-abstract-limitless-{xs-,sm-,}0N` | idem (07: 1534×542 → 1160×940) | `xs \| sm-md \| lg` |
| Concept B sfondo fotografico | `content-abstract-promo-xs-01` → `-promo-01` | 767×271 → **940×471** | `xs \| sm-md-lg` |
| Concept A Promo | `content-abstract-promo-xs-02` → `content-abstract-08` | 767×271 → 526×526 | `xs \| sm-md-lg` |
| Card Detailed BG | `cards-detailed-bg-01b` → `-01a` | 743×285 → 310×500 | `xs \| sm-md-lg` |
| Card Picture (estesa→orizzontale) | `cards-picture-mosaic-04a` → `-04c` | 743×195 → 556×275 | `xs-sm \| md-lg` |
| Card Picture (estesa→verticale) | `cards-picture-01b` → `-01a` | 743×195 → 160×280 | **`xs-sm \| md-lg` su `home`, `xs \| sm-md-lg` su `index`** |
| Card Picture (verticale→estesa) | `cards-picture-02a` → `-02b` | 160×280 → 743×195 | **`xs+lg \| sm-md`** (non contigua) |
| Pills Showcase | `pills-showcase-0Nb` → `-0Na` | 743×285 → 310×650 (`02a`: **308**) | `xs \| sm-md-lg` |
| Banner Campaign Alfa | `campaign-alfa-01a` → `-01b` | 743×360 → 520×360 | `xs \| sm-md-lg` |

Conteggio complessivo: **82 immagini su 20 pagine** cambiano file col breakpoint.
Partizioni: `xs | sm-md-lg` ×41, `xs | sm-md | lg` ×25, **`xs+lg | sm-md` ×8 (non
contigua)**, `xs-sm | md-lg` ×6.

> **La banda non è una proprietà dell'asset: è del contesto.** La stessa coppia
> `cards-picture-01b → 01a` scatta a **992 su `home`** e a **768 su `index`**. Chi modella
> in Figma non può leggere la partizione dal nome del file — va letta dal `<picture>` della
> sezione che lo ospita. È «la famiglia giusta la decide la cascata, non il nome» applicata
> agli asset.

**Due righe della sonda che NON sono scambi**, da scartare: `logo-tg-poste@2x.png`
113×41 → 226×82 (**stesso file**, `naturalWidth` letto prima della decodifica) e le tre
righe di `index` con `0x0` (immagini `lazy` mai entrate in viewport). Rumore di misura, non
partizioni.

## Il segnaposto nel componente — regola, e censimento (09/08)

Direttiva dell'utente: **nei componenti va un segnaposto, negli esempi l'immagine vera**; e
*«per le immagini che hanno un'area focus o di ritaglio, la metterei nel placeholder»*.

È la stessa regola già scritta per le icone, applicata agli asset: **l'immagine editoriale è
contenuto di pagina**, il componente deve dichiarare il buco e — dove il documento la
definisce — **mostrare l'area focus**, che è la sola parte dell'asset garantita a tutti i
breakpoint. Un segnaposto che dice solo «manca un'immagine» butta via l'informazione che
questo documento esiste per dare.

**Fatto** su `hero-homepage`: la foto dei 4 main è un rettangolo `#E2E2E6` chiamato
`SEGNAPOSTO — soggetto Concept B, <misure> · focus <ancoraggio> a X… Y… (l'immagine e'
contenuto di pagina)`. Le 20 pagine e le 2 anteprime tengono l'immagine vera.

**Ordine di esecuzione, obbligatorio**: prima l'immagine vera come *override* su ogni istanza,
**poi** il segnaposto sul main. Al contrario, fra le due scritture tutte le pagine mostrano il
grigio. E le istanze si raggiungono **dai frame di pagina**, non da `getInstancesAsync()`: da
lì una ricorsione su `children` trova la foto in 2 casi su 22, perché gli hero vivono dentro
uno SLOT.

**Come disegnare l'area focus nel segnaposto** (progettato, non ancora costruito): il
segnaposto diventa un FRAME col fondo grigio e, dentro, un rettangolo **contornato** alle
misure della focus area, posizionato all'origine `X/Y` dichiarata, con l'etichetta delle
misure. Il nodo di specifica va acceso da un **booleano di componente** (`show-spec`,
default `true`) che le istanze di pagina spengono: senza, il contorno resterebbe sopra la
foto vera. È l'idioma già in uso nel file — presenza → booleano.

### Censimento: dove stanno gli asset dentro i main

157 riempimenti immagine dentro i main, su 29 famiglie. Alcuni sono **già** segnaposto
(`placeholder-flush`, `illu128-placeholder@2x`): la convenzione esiste in parte.

| page | riempimenti | famiglie |
|---|---|---|
| **Containment** | 100 | `Card/bg/default` ×24 · `Card/trendy/single` ×16 · `Card/detailed/bg` ×14 · `.building-blocks/media/detailed/image/vertical` ×6 · `Card/picture/stretch` ×5 · `.pattern/card/picture/mosaic{,-stretch}` ×4+4 · `Card/trendy/stretch` ×4 · `Card/reactive/default` ×3 · `Card/detailed/bg-stretch` ×3 · `.building-blocks/media/picture/image` ×3 · e 9 famiglie con 1-2 |
| **Section** | 55 | `hero/intro` ×22 · `.atom/pill-showcase/image` ×12 · `banner-campaign` ×6 · `pill-showcase` ×6 · `hero-homepage` ×4 (**fatto**) · `Footer-MiCo` ×3 · `OTP-item`, `codice_OTP` ×1 |
| **Input** | 2 | `file-upload` |

Le misure e le focus area di ciascuna famiglia stanno nelle tabelle qui sopra (§ le tre INTRO,
§ le card). Le famiglie senza focus area dichiarata — Reactive, Campaign Alfa estesa, Trendy
soggetto — prendono il segnaposto **senza** contorno: non c'è niente da garantire, perché
l'immagine scala intera.

## Il segnaposto nei componenti — regola, censimento, e il modo giusto di applicarlo (09/08)

Direttiva dell'utente in due tempi: **nei componenti un segnaposto, negli esempi l'immagine
vera**; e *«per le immagini che hanno un'area focus o di ritaglio, la metterei nel
placeholder»*. È la regola delle icone applicata agli asset — l'immagine editoriale è
contenuto di pagina — con in più la sola informazione che questo documento esiste per dare:
**l'area focus**, cioè la parte garantita a tutti i breakpoint.

**Fatto e verificato**: `hero-homepage`. La foto dei 4 main è un rettangolo `#E2E2E6` chiamato
`SEGNAPOSTO — soggetto Concept B, <misure> · focus <ancoraggio> a X… Y… (l'immagine e'
contenuto di pagina)`; le 20 pagine e le 2 anteprime tengono l'immagine vera.

**Da fare**: le altre 28 famiglie. Censimento — **157 riempimenti immagine dentro i main**:
Containment 100 (`Card/bg/default` ×24, `Card/trendy/single` ×16, `Card/detailed/bg` ×14,
`.building-blocks/media/detailed/image/vertical` ×6, `Card/picture/stretch` ×5,
`.pattern/card/picture/mosaic{,-stretch}` ×4+4, `Card/trendy/stretch` ×4, `Card/reactive/default`
×3, `Card/detailed/bg-stretch` ×3, `.building-blocks/media/picture/image` ×3, e 9 famiglie con
1-2), Section 55 (`hero/intro` ×22, `.atom/pill-showcase/image` ×12, `banner-campaign` ×6,
`pill-showcase` ×6, `Footer-MiCo` ×3, `hero-homepage` ×4 già fatto, `OTP-item` e `codice_OTP`),
Input 2 (`file-upload`). Alcuni sono **già** segnaposto (`placeholder-flush`,
`illu128-placeholder@2x`, `.map`): la convenzione esiste in parte.

### Le quattro regole, pagate con un giro andato male e poi ripristinato

Un primo tentativo di conversione di massa ha rotto ~136 nodi delle pagine d'esempio, ed è
stato annullato ripristinando un salvataggio. Quello che ha insegnato va tenuto:

1. **Un no-op non è una scrittura.** Assegnare a `fills` un valore **identico** a quello
   ereditato **non crea l'override**: 643 nodi «fissati», ~149 senza traccia, e quando il main
   è diventato grigio l'hanno seguito. L'override va creato con un paint **ricostruito**
   (`{type:'IMAGE', scaleMode, imageHash}`) e **verificato** su `instance.overrides`, non dato
   per fatto.
2. **L'ordine resta obbligatorio**: prima l'immagine vera sulle istanze, poi il segnaposto sul
   main. Al contrario, fra le due scritture tutte le pagine mostrano il grigio.
3. **Le istanze si raggiungono dai frame di pagina**, non da `getInstancesAsync()`: da lì una
   ricorsione su `children` trova la foto in **2 casi su 22**, perché gli hero vivono dentro
   uno SLOT. Dai frame di pagina la stessa ricorsione li trova tutti.
4. **Ogni giro deve stare dentro un quarto di una page.** Anche una camminata **in sola
   lettura** su 4 page va in timeout: il limite è l'ampiezza del walk, non la scrittura.
   Taglio interlacciato `i % 4 === PARTE`, come per i dump di geometria.

### ⚠ `hero/intro` va escluso: su quei nodi l'override NON si crea

Verificato dopo il ripristino, ed è il motivo per cui il primo giro aveva rotto proprio quelle
pagine. Rifatto il fissaggio del primo quarto **con il paint ricostruito** (154 nodi, 0 errori)
e poi controllato su `instance.overrides`: **1 nodo su 5 ha l'override registrato**. I quattro
scoperti sono `circle` e `photo` di `assistenza-home` e `assistenza-chiamaci`, cioè gli asset di
**Concept A dentro `hero/intro`**.

Non sono contenuto di pagina: l'id è `I12704:75322;12580:49;12704:75326;12357:2870`, cioè un
**figlio d'istanza** annidato dentro lo slot `Contenuto` di `layout/page-shell`. Su quei nodi la
scrittura di `fills` **riesce senza errore e non lascia override** — è il no-op silenzioso in
forma più cattiva, perché il paint ricostruito non basta a smuoverlo.

**Conseguenza operativa**: `hero/intro` (22 riempimenti) **si esclude** dalla conversione di
massa. Le sue immagini si possono spostare nel componente solo dopo aver reso il portatore
raggiungibile dalla pagina — cioè mettendo la foto **dentro uno SLOT**, come già fatto per le
pillole: allora diventa contenuto autorato e il segnaposto nel main non la tocca.

**E la regola generale che ne esce**: prima di convertire una famiglia, **misurare la copertura
degli override** su un campione delle sue pagine. Se non arriva al 100 %, quella famiglia non è
convertibile e va prima resa raggiungibile. `hero-homepage` ha funzionato perché i suoi 20
frame di pagina hanno preso l'override davvero — non perché il metodo fosse diverso.

### La copertura è stata misurata: **[`scratchpad/segnaposto-copertura.md`](scratchpad/segnaposto-copertura.md)**

Non su un campione: su tutte e 50 le pagine, **620 nodi bersaglio, 596 scritti, 0 mancanti**.
**13 famiglie verdi** (30 riempimenti) contro **4 bloccate** (37). Due cose vanno lette lì e
riportate qui perché correggono questo stesso capitolo:

> ⚠ **Il censimento «29 famiglie, 157 riempimenti» scritto qui sopra è gonfio.** Il vero è
> **18 famiglie e 71 riempimenti propri**. Risaliva al «COMPONENT più vicino», e per un nodo
> dentro un'istanza di `.building-blocks/media/trendy/background` posata dentro
> `Card/trendy/single` quel COMPONENT è **la card**: i 20 riempimenti attribuiti alla card sono
> i 10+10 del building block, contati due volte e messi nel posto sbagliato. **Se l'id contiene
> `;`, il nodo appartiene all'istanza annidata** e va escluso. Conseguenza pratica: **il lavoro
> sta sui building block, non sulle card** — undici famiglie di card non hanno nessun
> riempimento proprio e prendono il segnaposto per propagazione, gratis.

> ⚠ **La classe «l'override non si registra» non è solo `hero/intro`**: sono quattro famiglie e
> **185 nodi su 620** — con `box-message/rack/custom`, `.atom/pill-showcase/image` e
> `Card/picture/stretch`. La causa **non** è l'identità del valore (campionati sette nodi: tutti
> e sette identici al main, cinque su sette hanno registrato lo stesso) e **non** è l'alias su
> property variante. Resta aperta; la conseguenza operativa non cambia — quelle quattro non si
> convertono finché la foto non sta in uno SLOT.

> **Dove si registra l'override**: sull'**istanza antenata più vicina**, non sulla radice.
> `layout/page-shell` ne elenca 2 in tutto mentre `Card/reactive/default` ne elenca 10 e contiene
> la voce cercata. E se il nodo **è** esso stesso un'istanza, il giro va cominciato **da lui**.
> Una sonda che parte dalla radice dà 0 % su tutto e sembra una scoperta.

### Come deve essere il segnaposto

- **Un grigio per ruolo**, non uno solo: Card Trendy ha `soggetto` 520×360 e `background`
  1138×1138, Detailed BG e Picture hanno estesa/verticale/orizzontale. Col grigio unico il nome
  li distingue e la resa no.
- **La focus area disegnata dentro**, dove il documento la dichiara: un rettangolo contornato
  alle misure della focus area, all'origine `X/Y`. Va acceso da un **booleano di componente**
  (`show-spec`, default `true`) che le istanze di pagina spengono — le istanze
  sovrascrivono il *fill*, non la struttura, quindi senza booleano il contorno resterebbe sopra
  la foto vera.
- **Senza contorno** dove non c'è focus area: Reactive, Campaign Alfa estesa, Trendy soggetto.
  Lì l'immagine scala intera e non c'è niente da garantire.

## La page «Assets e utilities» (09/08)

Direttiva dell'utente: *«inserirei tutte le foto di esempio in una pagina/sezione a parte, che
piano piano popoleremo con le utilities»*, e *«mettici sia quelle presenti ora che le altre nel
kit, ovviamente ordinate»*.

**Creata** la page **`Asset`** (l'utente l'ha poi rinominata da `Assets e utilities`), sezione
**`Immagini di esempio`** — 1760×5982 al 09/08. Un asset per **hash distinto** trovato nelle
pagine d'esempio, ciascuno con l'immagine a scala proporzionale, il nome, le misure native e **il
numero di usi**. È il posto dove le foto vere vivono adesso che i componenti portano un
segnaposto. Tre blocchi: `foto` (**24**, ordinate per numero di usi decrescente),
`core/img/bg — pattern e sfondi` (**23**, per nome), `varianti di focus` (**2 soggetti × 3
consegne**).

**Caricati i primi 24**: tutto `core/img/bg` tranne `bg-sostenibilita.webp`, che va inviato col
**content-type esplicito** (`curl -F` indovina dall'estensione e su `.webp` manda
`application/octet-stream`, che il server rifiuta). Stanno nel blocco `core/img/bg — pattern e
sfondi`, ordinati per nome, ciascuno con misure native.

> **Figma deduplica le immagini per contenuto.** Ricaricare `bg-pattern-abstract-04.png` ha
> restituito **lo stesso `imageHash` già nel file**: il caricamento è **idempotente**, quindi
> ripeterlo non crea copie e non rompe i legami esistenti.

> **E gli asset «persi» non lo erano.** `bg-circle-source.png` ha restituito `d0c172c2…`, cioè
> esattamente l'hash del `circle` di Concept A che la conversione di massa aveva cancellato
> dalle pagine. **La via di recupero è il ri-caricamento dal repo**, ed è più veloce e più
> verificabile che inseguire l'hash dentro il file — come era stato ipotizzato, ora è provato.

**Restano da aggiungere: gli altri asset del kit.** Elenco pronto in
`scratchpad/kit-asset-foto.json` — **103 file**, che la regola «dove c'è il `@2x` il `@1x` si
toglie» porta a **97** (v. sotto), con nome, misure native e percorso:

| cartella | n |
|---|---|
| `publisher/img/prodotto/generic` | 47 |
| `core/img/bg` | 25 |
| `publisher/img/prodotto/postepay` | 8 |
| `publisher/img/prodotto/{bancoposta,pacchi}` · `publisher/img/area/profilo` | 4 ×3 |
| `publisher/img/area/{myposte,cerca}` · `publisher/img/prodotto/postemobile` | 3 ×3 |
| `publisher/img/area/login` | 2 |

**Perimetro, e perché è questo.** Fuori restano **`core/img/iconset` (308)**, **`core/img/ico`
(88)** e **`core/img/loghi` (25)**: sono icone e marchi, e la regola non negoziabile del progetto
dice che vengono **sempre dalla library esterna** (`wh4cIS4loTocyflgpCl1ce`), mai importati qui.
Se il kit ne usa una che la library non ha, la si segnala — non la si carica. Le 103 sono
fotografie, pattern e sfondi: quelli sì, sono contenuto editoriale.

Dove più formati portano lo stesso nome si prende il **`.webp`**, che è quello che il kit serve.
Il caricamento va fatto con `upload_assets` del server MCP e poi la posa in griglia, ordinata per
cartella e nome — l'ordine per usi ha senso solo per quelli già in uso.

### Tre direttive dell'utente del 09/08, e cosa hanno cambiato nella sezione

**1. Le varianti di focus si prendono senza il div.** L'utente ha appoggiato sulla page altre
versioni del ragazzo e della ragazza, ciascuna dentro il proprio wrapper di ritaglio
(`.atom/card/detailed/image/verticale` 298×264, `.atom/pill-showcase/image/verticale` 278×304).
Direttiva: *«toglili dal div e prendi solo l'immagine così com'è»*. Il blocco
**`varianti di focus — stesso soggetto, consegne diverse`** tiene ora sei schede piane, immagine
intera a 300 di larghezza e didascalia, come tutte le altre.

> **Le tre consegne differiscono per INQUADRATURA, non per ancoraggio** — e questo si vede solo
> dopo aver tolto il wrapper. Dentro il ritaglio sembravano lo stesso file spostato in su e in
> giù; a immagine intera sono tre scatti da stretto a largo. La progressione è **identica** nei
> due soggetti, e per la ragazza i tre hash sono **esattamente** quelli delle tre varianti del set
> `.building-blocks/media/detailed/image/vertical` (`focus=center-top` · `center` ·
> `center-bottom`): l'ancora dei nomi è il componente, non l'ordine in cui i frame erano posati.
> Per il ragazzo il set `.atom/pill-showcase/image` usa **un solo file per tutti e tre i valori di
> `focus`** e ritaglia, quindi i suoi nomi d'asse non distinguono le tre consegne: lì la
> didascalia dice l'inquadratura e basta.

**2. Dove c'è il `@2x`, il `@1x` si toglie.** Sulla page è stato tolto `bg-sidebar-profilo`
(210×145) e resta `bg-sidebar-profilo@2x` (420×290) — blocco `core/img/bg` da 24 a **23**. Sulla
lista dei pendenti la regola toglie **cinque** voci: `Accesso@1x`, `cards-detailed-bg-01a`,
`cards-detailed-bg-01b`, `mosaic-tab-01`, `pills-description-01`. **103 → 97.**

> **`profilo-menu` è l'eccezione, e la misura lo dice.** Ha un fratello `profilo-menu@2x`, ma
> quello misura **74×52** contro i **592×416** del file base: rapporto 0,12, non 2. Il suffisso
> mente, e il file grande è quello base — quindi **non** si tocca. Una regola scritta sui **nomi**
> avrebbe cancellato l'asset buono e tenuto la miniatura; è la stessa lezione di «`warning` era
> l'errore chiamato con un altro nome», in direzione opposta.

**3. Il wordmark «Poste italiane» è un segnaposto, e va via anche dal componente.** Rilievo
dell'utente: *«il loghetto posteitaliane che appare dietro alcune (.building-blocks/media/detailed/image/ve),
anzi, toglielo anche dal componente (verrà asap tolto pure in kit)»*. Sono **due** immagini,
`f93cb250…` e `9c0b3879…`, entrambe il wordmark grigio su bianco a rapporti diversi, portate come
**fill del frame** dietro l'immagine vera. Tolte da: le tre varianti main di
`.building-blocks/media/detailed/image/vertical`, il frame `picture` (`389:2258`), l'istanza di
`.building-blocks/media/picture/image`, **16 nodi** su Pagine di esempio, e le due schede che le
censivano sulla page Asset (non erano foto: erano il segnaposto). Verificato **zero residui** su
tutte le page tranne `.backup`.

> **Un segnaposto contato come asset è un asset che non esiste.** Le due schede dicevano
> «usato 26×» e «usato 5×» e sembravano i due asset più usati del kit: erano il *retro* di 31
> componenti. Il censimento per hash conta ciò che è dipinto, non ciò che è consegnato — e il
> discriminante non è il numero, è **guardare l'immagine**.

> **Il main non basta, ma quasi.** Cinque delle otto istanze su Containment portavano il wordmark
> solo **per eredità** e si sono pulite da sole togliendolo dal main; tre lo avevano in un
> **override** dei `fills` (in due casi sostituendo un wordmark con l'altro) e andavano toccate
> una per una. Su Pagine di esempio i 16 residui stavano tutti dentro istanze e si trovano **solo
> con la ricorsione esplicita**: `findAll` non attraversa gli SLOT, e infatti Section e Template
> davano zero con `findAll` *e* zero col walk — mentre Pagine di esempio dava 0 con l'uno e 16
> con l'altro.

⚠ **I nomi delle page cambiano sotto le mani.** A metà giro `Overlays` è diventata `Overlay` e
`Assets e utilities` è diventata `Asset`: uno script che le cerca per nome è morto con
`cannot read property 'loadAsync' of undefined`, cioè **senza dire quale nome mancava**. Le
guardie sui nomi di page vanno messe con l'elenco di ciò che è stato saltato.

## Domande aperte verso chi possiede il documento

1. **Card Picture verticale: focus area a `X 204` su un asset largo 160** (p.40). O è un
   refuso copiato dall'estesa, o la X è in un altro sistema di riferimento.
2. **Card Trendy background dichiarato senza `@2x`** (p.53, `1138*1138` in entrambe le
   righe) mentre tutto il resto è consegnato al doppio: voluto o refuso?
3. **`pills-showcase-02a` del kit è 308×650 contro i 310 di specifica** — e `pills-showcase-01a`
   è 310 corretto. Un asset su due: errore di esportazione da correggere kit-side.
4. La **nomenclatura del §4** si applica solo alle consegne future, o gli asset esistenti
   vanno rinominati?
5. `content-abstract-limitless-xs-07` è servito a xs come **1534×542**, cioè l'`@2x` usato
   come sorgente `1x`: voluto?
