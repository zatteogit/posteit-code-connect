# Verifica della page Foundations (26/08)

Criterio adottato, su indicazione dell'utente: **è una page che parla di DESIGN**, quindi non
si giudica col cancello di fedeltà al kit (parità di pixel con una schermata), ma con i tre
criteri della documentazione:

1. **è vera?** — ogni numero, nome e alias scritto sulla tavola corrisponde al token vivo;
2. **è completa?** — copre tutto ciò che il sistema contiene;
3. **può divergere?** — un campione che *lega* il proprio token non può mentire domani; uno
   che lo *ricopia* mente al primo cambio di valore.

Il kit è stato incrociato **solo dove la tavola fa un'affermazione sul codice**: griglia,
container, elevazione, motion. Per tutto il resto la sorgente di verità sono le variabili e
gli stili del file.

Perimetro: page `Foundations` (2141:5002), 8 sezioni, **3.522 nodi**, 0 componenti, 0 istanze.

---

## 1. Che cosa è stato fatto — e regge

La page è stata **rifatta da zero**: 8 sezioni larghe 1320, fila unica a `y=0`, gutter 80,
sfondo bianco uniforme, zero materiale sciolto, template identico per tutte
(`_Status` → `Divider` → `Content` → gruppi). Ordine di lettura: Color · Typography ·
Breakpoint/Grid & Layout · Spacing · Radius · Stroke · Elevation · **Motion** (nuova).

**Il layout della tavola è tokenizzato.** La collection privata `.Documentation` (27
variabili) porta `section/padding/*`, `content/padding/*`, `content/gap`, `divider/padding`,
`status/padding`, `swatch/corner-radius`, `tier/*`, `section/gap = 80`. È esattamente il
livello che la skill chiama *«the template's own layout is a token layer»*, ed è fatto bene.

**Color — i valori sono veri.** Verifica automatica su **112 righe** semantiche e tematiche,
confrontando la resa del campione *e* la didascalia (`→ alias  #HEX`) col valore risolto del
token: **2 sole divergenze**, entrambe sulle righe drop-shadow, dove il campione mostra
legittimamente un'ombra invece di una tinta. Le 41 pastiglie primitive sono **tutte legate**
al proprio token e le esadecimali scritte a mano coincidono una per una.
Copertura semantica completa: neutral 12/12, text 4/4, display 16/16, interaction 34/34,
feedback 27/27, info 10/10, accessibility 2/2, effect 2/2, elevation 4/4, Theme 13/13.

**Typography — la rampa è esatta.** Risolti gli stili nei modi `xs`, `md` e `lg + pop` e
confrontati con le didascalie: **corpo, interlinea e peso combaciano su tutte e 6 le
intestazioni e tutti e 11 gli stili di testo**, compresi i tre che rampano col `pop`
(`heading/extralarge` 28/42 → 36/44 → 48/56, `heading/medium` 24/36 → 28/42, `body/large`
20/28 → 24/36). Anche il conteggio dichiarato è verificato: **63 stili `component/*`** su 81
totali (81 = 63 + 7 heading + 11 body).

**Spacing · Radius · Stroke — nomi e valori combaciano** con `.Primitives` e `Semantic`:
scala 14 step `0·2·4·8·12·16·24·32·40·48·64·80·96·112`, i tre ruoli `padding`/`gap`/`margin`
con gli alias giusti, `measure/3·10·11` al posto loro, 7 raggi + 4 semantici, 5 spessori + 3
semantici. Le dichiarazioni di conteggio nei sottotitoli («14 step · 3 ruoli», «7 primitivi e
4 token semantici», «5 primitivi e 3 token semantici») sono tutte vere.

**Motion è costruita bene.** Non sono mockup: sono **animazioni keyframe native di Figma**
(timeline cohort, 2,1 s in loop), e i nodi portano l'ancora nel nome —
`.ripple · @keyframes pulse`. Il ripple riproduce il kit **fino alla curva**:
`cubic-bezier(0.165, 0.84, 0.44, 1)`, opacità 0 → 0,6 → 0, scale 0 → 1,5, border-width 20 → 0
(`core.css:712-753`, `poste-it.js:588`). Verificate vere anche: drawer 548 px e
`transition: 0.4s` (`core.css:11997`, `:12011`), accordion 350 ms (`.collapsing` di
Bootstrap), sticky header `all 0.25s` (`core.css:8393`), floating label `0.2s ease-out`
(`:4865`), progress `width 0.1s linear` (`:6544`), slick `speed: 500` + `autoplaySpeed: 8000`
(`poste-it.js:191-405`).

---

## 2. Il difetto di sistema: i campioni hanno smesso di legare il token

`PIANO.md` registra, della Foundations precedente: *«**Ogni campione lega il proprio token** —
le barre di Spacing hanno `width` legata, i quadrati di Radius i quattro raggi, le linee di
Stroke lo `strokeTopWeight`, Elevation applica gli effect style veri. Un campionario con
numeri scritti a mano è una bugia che aspetta di succedere; questo non può divergere.»*

**Quella proprietà non c'è più.** Censimento dei legami per sezione (nodi con
`boundVariables` non vuoto):

| sezione | nodi | con legame | che cosa è legato |
|---|---|---|---|
| Spacing | 306 | 14 | solo il **layout della tavola** (padding di sezione, tipografia dei titoli) |
| Radius | 117 | 15 | idem |
| Stroke | 69 | 12 | idem |
| Elevation | 73 | 16 | idem |

Cioè: **nessuno dei campioni di Spacing, Radius, Stroke ed Elevation lega il token che
documenta.** Le barre, i quadrati, le linee e le ombre sono geometria scritta a mano.

In Color la situazione è a metà: legano le pastiglie **primitive** (41) e i ruoli di
**superficie/sfondo** (46) e 4 Theme; **non** legano ~78 campioni — la rampa `Semantic —
Neutral` (12, letterali accanto ai primitivi che invece legano), i quattro `Aa` di
`Semantic — Testo`, 13 icone, 12 etichette, **20 bordi disegnati con uno stroke letterale**,
4 ombre e 9 righe di Theme. La regolarità è precisa: **lega chi ha ruolo di fondo, non lega
chi ha ruolo di testo, icona, bordo o ombra.**

> **Oggi non si vede, ed è questo il punto.** Ho verificato i valori uno per uno e sono
> giusti: la tavola è vera *adesso*. Il difetto non è un numero sbagliato, è che il numero
> non è più *tenuto* da niente — e il costo si paga alla prima ribasatura di un token, in
> silenzio, su una tavola che nessun cancello di questo progetto misura.

**Elevation è il caso limite**: le tre card di livello portano una `DROP_SHADOW` **letterale**
invece di applicare lo stile d'effetto `elevation/raised`, che esiste. Lo stesso vale per le
tre card `SM/MD/LG` del blocco Responsive.

---

## 3. Il difetto di merito più grave: la tabella col-N è calcolata sul Bootstrap di serie

La tavola «Larghezza Contenuto (col-N)» dichiara, per banda, `col-12` =
**743 · 726 · 946 · 1146**.

Il kit dà `.container` **744 · 964 · 1164** (`vendor/bootstrap/css/bootstrap.css:1584-1604`,
padding 12+12), quindi contenuto **720 · 940 · 1140** — ed è esattamente ciò che portano le
variabili `tech/grid/width/content/col-12` (743 a xs, poi 720 · 940 · 1140).

I numeri della tavola vengono da un'altra parte:

```
750 − 24 = 726      970 − 24 = 946      1170 − 24 = 1146
```

**750 / 970 / 1170 sono i container di serie di Bootstrap 3**, non quelli di questo kit, che
è custom. È lo stesso errore già pagato una volta sulla scala delle utility, e che `CLAUDE.md`
descrive alla lettera: *«chi la verifica contro la doc di Bootstrap trova `-5` sbagliato di
16px e apre una voce che non esiste»* — qui in versione speculare, verificato **contro la doc
invece che contro il kit**.

Sopra ci si somma un secondo errore, di famiglia. I valori per colonna sono
`(N/12) × col-12`, cioè la divisione **con gutter** — la famiglia `container` —, presentata
sotto l'intestazione «Larghezza **Contenuto**». Il contenuto vero è `container − 24`.

| | tavola | `tech/grid/width/content/*` |
|---|---|---|
| xs col-1 · col-6 | 62 · 372 | **40 · 360** |
| sm col-1 · col-6 · col-12 | 61 · 363 · 726 | **38 · 348 · 720** |
| md col-1 · col-6 · col-12 | 79 · 473 · 946 | **56 · 458 · 940** |
| lg col-1 · col-6 · col-12 | 96 · 573 · 1146 | **73 · 558 · 1140** |

**27 celle su 28 divergono**; l'unica giusta è `xs col-12 = 743`, e lo è per coincidenza.

⚠ È la tavola che un designer copia per dimensionare una colonna: è la voce da chiudere per
prima.

---

## 4. Le altre affermazioni false, in ordine di peso

### 4.1 Il numero di colonne: 4 / 6 / 12 / 12
Il demo «Breakpoint & Griglia» disegna **4 colonne a xs e 6 a sm**. Bootstrap 3 ha **12
colonne a ogni banda** — `.col-xs-1…12` esistono tutte — e la stessa tavola, dieci centimetri
più sotto, elenca `col-12` a xs. Anche il sottotitolo della sezione dice «griglia a **12
colonne**». Il 4/6/12/12 è `tech/grid/column-count/simplified`, che è una griglia di
*prototipazione*, non quella del kit. Margin 12 e gutter 24 sono invece corretti
(`tech/grid/margin` → `spacing/3-2`, `tech/grid/gutter-width` → `spacing/3`).

### 4.2 `elevation/overlay` non esiste
La tavola documenta un terzo livello — «Ombra più intensa: offset 0×3, blur 24. Per dialog,
tooltip, popover» — mentre il proprio sottotitolo dice «**2** livelli semantici (flat,
raised)». Nel file gli stili d'effetto sono due (`elevation/raised`, `elevation/responsive`) e
i token semantici sono `elevation/flat/*` e `elevation/raised/*`: **`overlay` non c'è.**
Nel kit non esiste **nessuna** ombra con blur 24: l'unica di produzione è
`2px 2px 8px 8px rgba(0,0,0,.05)` (38 occorrenze), più `0px 1px 4px 0px rgba(0,0,0,.05)` e la
`1px 1px 5px 0px rgba(50,50,50,.65)` del back-to-top.

> Il livello è **mezzo costruito, e il file lo dice**: `effect/drop-shadow/offset-y/2` (3) e
> `effect/drop-shadow/blur/2` (24) esistono in `.Primitives` e **non hanno nessun consumatore
> semantico**. Sono le primitive dell'overlay. O si chiude il livello (semantici + stile
> d'effetto + ancora nel kit), o si toglie la card e si ritirano le due primitive.

### 4.3 Motion — le didascalie di gruppo schiacciano due meccanismi in un intervallo
Le card sono fedeli; a divergere è la riga di riepilogo «Easing · Durata · Proprietà», che
riporta l'intervallo di **uno** dei due meccanismi del gruppo. In tre casi su undici il valore
vero cade **fuori** dall'intervallo dichiarato:

| gruppo | dichiarato | misurato nel kit |
|---|---|---|
| Carousel | 400–500 ms | hero e campagna sono `fade: true, **speed: 1000**` (`poste-it.js:416`, `:537`); i 500 sono solo i caroselli di card |
| Interazioni form | 150–200 ms | il toggle è `left **0.3s** ease` (`core.css:6002`); i 200 sono la floating label |
| Navigazione a scroll | 200–300 ms | il back-to-top è `fadeIn(**1000**)` / `fadeOut('slow')` = 600 (`poste-it.js:89-102`); i 250 sono lo sticky header |

Più tre attribuzioni da correggere:
- «fadeInLeft 0.7s (campaign)» — `fadeInLeft 700ms` è l'utility `.animation-fadeToRight`
  (`core.css:689`), non il carosello campagna, che è uno slick in **fade a 1000 ms**;
- ripple «Easing: ease-out» — è `cubic-bezier(.165,.84,.44,1)`, e le proprietà animate sono
  tre, non due: manca `border-width` (20 → 0), che è ciò che rende l'effetto un **anello**;
- drawer «Easing: ease» — è `0.4s 0s **ease-out**`.

⚠ E un fatto di sistema: **non esiste nessun token di motion nel file**. Nessuna variabile di
durata o easing in nessuna collection. Motion è l'unica fondamenta documentata senza il
proprio livello di token.

### 4.4 I nomi con lo slash al posto del trattino
La tavola Spacing scrive `spacing/1/4`, `spacing/1/2`, `spacing/3/2`; le variabili si chiamano
`spacing/1-4`, `spacing/1-2`, `spacing/3-2`. In Figma lo slash è il separatore di cartella,
quindi `spacing/1/4` **è un percorso diverso e non esiste**: chi lo cerca nel picker non trova
niente. ~11 occorrenze fra scala primitiva e frecce dei semantici. Radius scrive invece
`radius/0-5`, corretto — l'incoerenza è **dentro la stessa page**.

---

## 5. Buchi di copertura

| dove | manca |
|---|---|
| Color, primitive | **19 su 60**: i 12 `color/gradient/bg-color-custom-0N/{from,to}`, `color/purple/30`, `color/orange/focus`, `color/transparent/{dark/1,dark/2,full/0}`, `color/white/overlay-{80,90}` |
| Color, semantici | `color/list/check-surface`, `color/tile/details-surface` |
| Color, stili | i **6 paint style** `component/hero/concept-b/bg-0N` (gli unici paint style del file, i gradienti di Concept B) |
| Color, Theme | la collection ha **due modi** e la tavola mostra **una colonna**: light/dark non è confrontabile |
| Typography | `heading/small-hover` (6 intestazioni documentate su 7) |
| Spacing | l'intera famiglia **`utility/spacing/*`** — 7 costanti + 33 rampe responsive — mentre il sottotitolo promette «spacing responsive per componente … 4 breakpoint» |

> Due delle primitive mancanti non sono neutre: **`color/orange/focus` e `color/purple/30`
> sono i bersagli degli alias di `color/accessibility/border/{focus,selection}`**, che la
> stessa tavola documenta due gruppi più sotto. La catena si interrompe a metà pagina.

---

## 6. Igiene della tavola

- **7 sezioni su 8 sbordano di 6 px in basso**: margini `[0, 0, −6, 0]`. Il frame contenitore
  hugga (es. Color 9485) dentro una SECTION rimasta al valore vecchio (9479). Un margine
  negativo *è* uno sbordamento: si risolve ridimensionando le sezioni.
- **Due convenzioni interne**: Motion tiene il contenuto sciolto nella SECTION con margini
  `[70, 40, 40, 40]`; le altre sette lo avvolgono in un frame unico a margine 0, che porta il
  padding dentro di sé. Una delle due va scelta.
- **Gutter**: 80 su Foundations (= `.Documentation:section/gap`), **76** su `Card`.
  `CLAUDE.md` dichiara ancora **200**: la regola di governo è stale, e va riportata a 80.
- Il grigio di riga `#D5D5D5` (giusto come scelta — serve a far vedere le superfici chiare) è
  **letterale e fuori da entrambe le collection**: dovrebbe stare in `.Documentation` accanto
  a `section/color/*`.

### 6.1 I testi senza stile
**1.154 TEXT su 1.230 (93,8 %) non portano nessun text style.**

| sezione | TEXT | senza stile |
|---|---|---|
| Typography | 372 | 368 |
| Color | 341 | 332 |
| Motion | 140 | 114 |
| Breakpoint/Grid | 165 | 155 |
| Spacing | 102 | 95 |
| Radius | 49 | 42 |
| Elevation | 36 | 28 |
| Stroke | 25 | 20 |

Portano lo stile solo i titoli `_Status` / `Content` / testata di gruppo. `PIANO.md` registra,
della tavola precedente: *«Verificato dopo il redesign: **893 nodi di testo, 0 senza style**»*.

Il caso peggiore è la **tavola Typography stessa**: ogni campione «Poste» ha `fontSize` e
`lineHeight` scritti a mano invece di indossare lo stile che sta documentando. È la tavola in
cui la catena `TEXT → stile → variabile` dovrebbe essere dimostrata, non aggirata.

> Nota: qui non serve inquinare gli stili di prodotto. Basta una manciata di stili di
> **corsia documentale** (`.doc/label`, `.doc/caption`, `.doc/mono`), come `.Documentation` fa
> già per le variabili — la stessa leva, applicata all'altro portatore.

---

## 7. Residui minori, misurati

- **Le barre di Spacing sono disegnate 3× il valore** (2 → 6, 8 → 24, 112 → 336) e quelle di
  Stroke **2×** (0,5 → 1, 8 → 16). Nessuna delle due scale è dichiarata sulla tavola. La barra
  di `spacing/0` disegna **4 px** dove il valore è 0.
- **`radius/4` mostra un raggio di 28** dove dichiara 32: Figma clampa il raggio a metà del
  lato minore e il quadrato è alto 56. Per mostrare 32 il campione dev'essere alto ≥ 64.
  (`radius/full` a 28 è invece corretto: è il clamp.)
- Le quattro righe della tabella «COMPONENTE — token per situazione specifica» in Spacing sono
  token **Semantic** (`spacing/padding/compact-block`, `compact-inline`, `pill-inline`,
  `spacing/gap/media`), non di tier componente. Il cartiglio dichiara il tier sbagliato.
- Refuso: «Come 6 **elemtni** (es. card)…» in Wrap Patterns.
- La tavola usa verde, arancio, rosso e viola come colori decorativi delle bande e dei pattern:
  sono i colori di **feedback** e di **selezione** del sistema, usati qui senza il loro ruolo.
  Su una page che insegna i ruoli semantici è un messaggio contraddittorio.

---

## 8. Ordine consigliato

1. **La tabella col-N** (§3) — è l'unica voce che produce lavoro sbagliato a valle.
2. **Le colonne 4/6/12/12** (§4.1) e **`elevation/overlay`** (§4.2) — due affermazioni false
   sul sistema, entrambe chiudibili in una passata.
3. **Ri-legare i campioni** (§2) — Spacing, Radius, Stroke, Elevation e i ~78 di Color.
   È l'unico intervento che impedisce alla tavola di ri-divergere da sola.
4. **Le didascalie Motion** (§4.3) e i **nomi con lo slash** (§4.4).
5. **Sbordamento di 6 px, convenzione di Motion, gutter** (§6).
6. **Copertura** (§5) e **stili di testo** (§6.1).

## 9. Come è stata fatta questa verifica

Tutto lato Figma con `use_figma` in sola lettura; il kit interrogato solo per le affermazioni
sul codice. I due controlli che hanno prodotto i risultati forti:

- **Il test di verità sul colore**: per ogni riga il cui *nome del nodo* è un nome di token,
  risolvere il token nel modo giusto (Theme → `light`) seguendo la catena di alias, e
  confrontarlo con la resa del campione **e** con la didascalia. 112 righe, 2 divergenze.
- **Il test di verità sulla tipografia**: risolvere `fontSize`/`lineHeight`/`fontWeight` di
  ogni text style nei modi `xs`, `md` e `lg + pop` e confrontarli con le didascalie. 17 stili
  di scala, 0 divergenze.

> **Un censimento che misura il nodo sbagliato accusa i sani.** La prima passata sul colore
> ha riportato «124 campioni semantici tutti grigi `#D5D5D5`, nessuno legato»: aveva preso il
> **frame di riga**, il cui grigio è la vernice di fondo che serve a far vedere le superfici
> chiare, e non era mai sceso al nodo `Swatch`. Il predicato giusto (`n.name === 'Swatch'`)
> ribalta la conclusione. Ed è servito **guardare lo screenshot** per capire che quel grigio
> era una decisione di design e non un segnaposto.

---

# Correzioni eseguite (26/08)

Tutte le voci di §2–§7 sono state eseguite sul file, con la direttiva dell'utente:
**usare collection e stili dedicati alla documentazione dove necessario**, e a fine lavoro
**eliminare variabili e stili di documentazione non più necessari.**

## 0. La corsia della documentazione, costruita

Il cartiglio della tavola non aveva un livello proprio: 1.154 TEXT senza stile e dieci grigi
diversi scritti a mano. Ora ha il suo tier, dentro le due corsie che il file già riserva al
materiale di servizio (`.Documentation` per le variabili, un prefisso col punto per gli stili):

- **`.Documentation` +30 variabili**: `typography/{font-family, size/9·10·11·12·13·14·18,
  line-height/16·20·22·32, weight/regular·medium·semibold·bold}` — **alias alle primitive di
  prodotto dove esistono**, letterali solo dove non esistono (i corpi 9-10-11-13, l'interlinea
  16 e il **peso Medium, che il sistema di prodotto non ha**: sta lì apposta, per non farlo
  entrare nella scala vera). Più 11 colori di ruolo (`text/*`, `swatch/backdrop`, `accent/xs·sm·md·lg`).
- **26 stili `.doc/*`**, ognuno legato a quelle variabili e con la descrizione che dice a cosa
  serve e che non è tipografia di prodotto.

> **Il `swatch/backdrop` è chrome, e va detto.** Il grigio `#D5D5D5` dietro ogni riga di colore
> sembrava un segnaposto: serve a rendere visibili le superfici bianche, senza il quale
> `surface/default` sarebbe invisibile. Ora è un token con quella ragione nella descrizione.

> **E i quattro colori di banda non sono colori di feedback.** Verde, arancio e rosso nelle
> tavole di griglia leggevano come `success`/`warning`/`error` del sistema. Sono
> `accent/sm·md·lg` in `.Documentation`, con scritto che sono decorazione della tavola.

## 1. La tabella col-N, ricostruita sui token

28 celle su 28 riscritte da `tech/grid/width/content/col-N`, intestazioni comprese, barre
ridisegnate in scala 0,2982× (la più lunga resta lg col-12). Il sottotitolo dice ora **quale
famiglia** mostra (contenuto, al netto del gutter di 24), quali sono i container del kit
(744 · 964 · 1164, fluido a xs) e dove sta la colonna col gutter incluso.
**Cancello: le 28 celle coincidono col token, verificate in chiamata separata.**

## 2. Le colonne: 12 a ogni banda

Il demo mostrava 4 · 6 · 12 · 12. Ora 12 su tutte e quattro, con le barre a `FILL` e il gutter
in proporzione alla banda (`24 × scala`), e il sottotitolo dice che col breakpoint cambia la
larghezza della colonna, non il loro numero.

## 3. `elevation/overlay` rimosso, e i due livelli veri legati

Card tolta. Al suo posto una nota che dichiara *perché* non c'è (nessun effect style, nessun
token, e nel kit nessuna ombra con blur 24) e che **le sue due primitive esistono senza
consumatori**. `elevation/raised` indossa ora lo **stile d'effetto vero**; `elevation/flat`
porta lo stroke legato a `elevation/flat/border-color`; le quattro card responsive hanno il
**modo della banda appuntato** e lo stile `elevation/responsive`, quindi flat a xs e raised da
sm si risolvono da sole invece di essere disegnate a mano.

## 4. Le didascalie Motion, riscritte sul kit

Diciassette testi, ognuno con l'ancora (`core.css:riga`, `poste-it.js:riga`):

| gruppo | prima | ora |
|---|---|---|
| Feedback di interazione | «ease-out · 1.1s · scale, opacity» | `cubic-bezier(.165,.84,.44,1)` · 1,1s · scale, opacity, **border-width** |
| Carousel | «400–500ms» | **1s** hero e campagna (cross-fade), 0,5s i caroselli di card, auto-play 8s solo nell'hero |
| Interazioni form | «150–200ms» | 0,2s la label, **0,3s** il toggle, 0,1s la pista del range |
| Navigazione a scroll | «200–300ms» | 0,25s lo sticky header, **1s** il back-to-top |
| Feedback contestuale | «ease-out 200–300ms» | linear 0,15s il popover; lo scorrimento dei tab è JS, senza transizione |
| Caricamento contenuti | «200–400ms» | il lazy loading non ha transizione; **lo skeleton è dichiarato una PROPOSTA** — nel kit non esiste |

E tre attribuzioni corrette: `fadeInLeft 0.7s` non è il carosello campagna (è l'utility
`.animation-fadeToRight`), il drawer è `ease-out` e non `ease`, il ripple anima anche il bordo.

## 5. I campioni legano il token

È la voce che rende la tavola incapace di divergere, ed era quella persa.

| dove | prima | ora |
|---|---|---|
| Spacing, scala primitiva | 14 barre disegnate **3× il valore**, zero legami | 14 barre **1:1** con `width` legata alla primitiva |
| Spacing, semantici | 19 barre 1:1, zero legami | 19 barre con `height` legata al token |
| Radius | 7 quadrati a mano, `radius/4` disegnato **28 invece di 32** | 7 quadrati **80×64** coi quattro raggi legati; 4 semantici idem |
| Stroke | 5 linee disegnate **2× il valore** | 5 linee **1:1** con `height` legata; 3 semantiche idem |
| Elevation | 3 ombre letterali | stile d'effetto vero + modo per banda |
| Color | 46 su 124 legati | **124 su 124** — i bordi sullo `stroke`, le ombre sul colore dell'effetto, le «Aa» e le icone sul `fills` |
| Typography | 0 campioni vivi | **modo esplicito per colonna** (xs · md · lg+pop) e lo **stile vero applicato**: i 22 campioni visibili della scala, i 69 dei 63 stili di componente e gli 87 gemelli invisibili |

> **Il cancello di questo passo è che non muove niente.** 813 stili applicati al cartiglio e
> otto sezioni ferme alla cifra; 87 gemelli invisibili stilati e la tavola Typography ferma a
> 12.151. Se un valore fosse stato sbagliato, la scatola si sarebbe mossa.

> **Un difetto che si vede solo legando.** `radius/4` dichiarava 32 e disegnava 28, perché
> Figma clampa il raggio a metà del lato minore e il quadrato era alto 56. Legare il token non
> bastava: è servito portare il campione a 64 di altezza. *Un campionario può essere vincolato
> dalla propria scatola, e allora il legame da solo non lo salva.*

## 6. Copertura chiusa

- **7 primitive di colore** che mancavano davvero: `orange/focus` e le due `white/overlay-*`
  aggiunte alle rampe esistenti; due rampe nuove **Purple** (il viola della selezione) e
  **Transparent** (i tre trasparenti, su fondo grigio perché si vedano).
  > Due delle mancanti erano i bersagli degli alias di `color/accessibility/border/{focus,selection}`,
  > documentati sulla stessa tavola: la catena si interrompeva a metà pagina.
- **I 12 primitivi di gradiente e i 6 paint style restano FUORI, per decisione dell'utente**
  (26/08): *«i gradienti sono solo esempi, non li inserirei»*. Sono i fondi editoriali di
  Concept B, non fondamenta della palette — il blocco che avevo costruito è stato rimosso.
  ⚠ Questo cambia la natura della voce: da **buco di copertura** a **esclusione dichiarata**.
  Non va riaperta al prossimo censimento; sta scritta qui e in `CLAUDE.md`.
- **2 ruoli semantici**: `color/list/check-surface` e `color/tile/details-surface`, in un blocco
  «Altri ruoli».
- **Theme**: ogni riga ha ora **due campioni**, light e dark, col modo appuntato sul campione —
  e le 13 didascalie dicono entrambi i bersagli invece del solo light.
- **`heading/small-hover`**: la settima intestazione, che mancava.
- **`utility/spacing/*`**: il blocco che il sottotitolo prometteva e che non c'era. 7 costanti +
  34 rampe, con i quattro valori per banda e la primitiva d'arrivo; in testa la nota che **non è
  la scala di Bootstrap** (passo 5 = 32 contro 48, passo 6 inesistente).
- Corretto il nome di uno stile sulla tavola: `component/card/phone-number-link` →
  **`component/card/call/phone-number-link`**, che è come si chiama davvero.

## 7. Igiene

Le sette sezioni sbordavano di 6px: ora **zero margini negativi** su tutte e otto. Origine
(0,0), tutte a `y=0`, gutter **80** uniforme (= `.Documentation:section/gap`), zero materiale
sciolto. Corretti i nomi con lo slash (`spacing/1/4` → `spacing/1-4`, 8 testi), il refuso
«elemtni», e il cartiglio «COMPONENTE» sulla tabella dei token di caso specifico, che sono
**semantici**.

## 8. La pulizia, e perché ha cancellato una variabile sola

Censimento dei consumatori di ogni variabile e stile di documentazione su **tutte le page**
(nodi, stili, alias entranti). Esito: **26 stili `.doc/*` su 26 hanno consumatori**, e delle
57 variabili di `.Documentation` una sola era davvero morta.

> **Il censimento per page accusa i sani.** Su Foundations dodici variabili risultavano a zero
> consumatori. Otto di quelle — i sette `tier/*` e `section/spacing/default` — sono usate su
> **Action, Card, Data display e Feedback**: 47 legami la sola `section/spacing/default`.
> Cancellarle sarebbe stata la classe di errore che questo progetto ha già pagato. *«Zero
> riferimenti» è un'affermazione sui portatori che hai interrogato, e su Figma anche sulle page
> che hai caricato.*

Cancellata **`section/color/surface/main`** (`#EEEEEE`, il fondo grigio delle sezioni: oggi
sono tutte bianche, zero legami su tutte le page). Tenute e **descritte** le tre che restano a
zero per costruzione: `section/gap` (Figma non lega la distanza fra due SECTION — è la forma
scritta di una convenzione, e il cancello la verifica misurando le x) e i due `meta/document-version*`
(metadato della library, da stampare sulla Cover). Ora la loro descrizione dice perché sono
lì, così il prossimo censimento non le ri-accusa.

## 9. Che cosa resta, dichiarato

- **80 TEXT senza stile dentro Motion**: sono il contenuto delle schede, cioè bottoni, card e
  drawer **simulati** a corpi liberi (17px, 15px, 34px). Non sono campioni di un token: sono
  l'illustrazione di un componente in movimento. Dargli uno stile di prodotto sarebbe falso e
  uno di documentazione pure. Restano letterali, e la ragione è questa.
- **33 testi del cartiglio con un colore fuori dai ruoli** (#999999, #666666, #3366CC…): sono
  one-off dentro le schede Motion e i badge di banda.
- **La tabella col-N resta scritta a mano**, perché `characters` non si lega a una variabile
  FLOAT. Mitigazione: il sottotitolo nomina il token, quindi il numero è falsificabile in un
  click. È l'unico punto della tavola che può ancora divergere in silenzio.
- **Le due primitive `effect/drop-shadow/offset-y/2` e `blur/2`** restano senza consumatore: o
  si costruisce il livello overlay (semantici + stile + ancora nel kit), o si ritirano. La nota
  sulla tavola lo dice.
- **Il cartiglio porta tre scuri vicini** (`text/default` nero 90%, `text/heading` #333,
  `text/strong` #1F1F1F): probabilmente uno è di troppo, ma collassarli cambia il disegno della
  tavola ed è una decisione di chi la disegna. Scritto nelle descrizioni.

---

# Motion riflette tutte le animazioni del kit? (26/08) — no, e il censimento dice quali

Domanda dell'utente. Non l'avevo verificato: nel giro precedente avevo corretto le didascalie
di ciò che c'era, mai censito il kit contro le schede. Fatto ora, e ha prodotto **una mia
correzione da disfare**.

## L'errore che avevo commesso io

Avevo «corretto» la didascalia del carosello togliendo *«fadeInLeft 0.7s (campaign)»* perché
`grep animation-fadeToRight` sul **markup** dava zero file. Quelle classi le aggiunge il **JS**
al cambio slide:

```
poste-it.js:442-447   hero:      .abstract-wrap  → animation-fadeFromRight  (fadeOutLeft 700ms)
                                 picture img     → animation-zooming        (zooming 500ms)
poste-it.js:550-553   campagna:  .picture-wrap   → animation-fadeToRight    (fadeInLeft 700ms)
                                                 → animation-fadeToLeft     (fadeInRight 700ms)
```

La didascalia originale era **vera** e io l'ho sostituita con una mezza verità. Ripristinata,
insieme al «text slideOut» dell'hero che avevo tolto per la stessa ragione.

> **La regola dell'ancora dice «CSS di base, CSS d'app, vendor, TUTTI i markup, JS, stringhe di
> contenuto e stati dinamici», e io mi ero fermato al markup.** Un `grep` che torna a zero è una
> prova solo se ha guardato dove la cosa può stare — e in questo kit le animazioni di carosello
> stanno per definizione nel JS, perché dipendono da quale slide entra. *Un «non esiste»
> ottenuto con uno strumento che non poteva trovarlo non è una prova*, ed è la terza volta che
> questo progetto lo paga.

## Il censimento

Lato kit: **23 `@keyframes`** in `core.css` + 13 `transition` + le animazioni guidate dal JS
(slick, jQuery, collapse, scroll). Lato Figma: **10 timeline, 111 nodi animati**, e i nodi
portano l'ancora nel nome (`span:nth-child(4) · animate-move-04 · triangle`,
`Outgoing text · fadeOutLeft`, `.collapsing · animated height`, `enlargeWidth · 4s`,
`Vertical step 2 · active blink`).

**Coperte — 20 meccanismi su 20 fra quelli che il kit rende davvero**: `pulse` del ripple;
`animate-move-01…07` + `animate-opacity` + `animate-radius` (25s, e le schede modellano anche
i **quattro span che cadono sulla regola base e si sovrappongono**); `animate-DownUp`;
`fadeOutLeft` e `zooming` dell'hero; `fadeInLeft`/`fadeInRight` di campaign-alfa; `fadeIn 4s`
del `picture-pattern`; slick 1000/500/8000; `.side-offcanvas` 0,4s; `.modal.fade` e il
backdrop; `.collapsing` 0,35s; il lazy loading; floating label, toggle e range; `.progress-bar`
0,1s; `enlargeWidth`; `blink` dello step attivo; sticky header 0,25s; back-to-top; `.fade` del
popover; lo scorrimento dei tab.

**Non coperte — 5, tutte vive nel kit:**

| meccanismo | dove | perché conta |
|---|---|---|
| `fadeInUp 1s ease-in-out` | `.animation-fadeInUp` — `cards-detailed-bg-03`, `content-hero-00` | è l'unica animazione **d'ingresso di un blocco** del kit |
| hover della card | `.panel-cards { transition: all .25s }` (`core.css:9019`) | è l'interazione più frequente del sito |
| zoom dell'immagine in hover | `.panel-cards .picture-wrap { all .25s }` (`:9094`) | coppia della precedente |
| hover delle frecce dell'hero | `.hero-arrows .slick-prev-icon { all .5s }` (`:7144`) | mezzo secondo, la transizione più lenta del kit |
| pannelli del menu che si sostituiscono | `.offcanvas-panel { .5s 0s }` (`:12443`) | il drawer c'è, il **drilldown fra i suoi livelli** no |

**Assenti a ragione, ma non dichiarate**: `scrollDown`, `ScrollUp` (`.animation-ScrollDown/Up`:
zero nel markup **e** zero nel JS), `animationPatternAbstract-01` (mai usata nemmeno nel CSS) e
`progress-bar-stripes` (di Bootstrap). Sono **CSS morto**, e la tavola non deve rappresentarle —
ma dovrebbe dirlo, come già fa per lo skeleton.

**In Motion e non nel kit**: solo lo **skeleton**, già dichiarato proposta nel giro precedente.

## ⚠ Correzione: quattro delle cinque «mancanti» non esistono

Ho scritto sopra che mancavano cinque meccanismi e che erano «una categoria, gli stati di
hover». **Falso, e per la stessa ragione di prima**: avevo elencato le dichiarazioni CSS senza
chiedermi se avessero un bersaglio. Verificate una per una:

| candidata | verdetto |
|---|---|
| `fadeInUp 1s` | nel markup sta **dentro un commento HTML** (`<!-- animation-fadeInUp … -->`): non gira mai |
| `.panel-cards { transition: all .25s }` | **`.panel-cards:hover` non esiste** — zero regole in tutto `core.css`: una transizione senza uno stato d'arrivo |
| `.panel-cards .picture-wrap { all .25s }` | idem |
| frecce dell'hero `{ all .5s }` | il `:hover` cambia solo `cursor: pointer` e il `::before`; l'elemento con la transizione non lo tocca nessuno |
| **`.offcanvas-panel { .5s }`** | **viva** — `translateX(±488)` + `height 0`, su tre include di navigazione |

> **È la stessa classe di difetto già registrata in `CLAUDE.md` per `ctrl-btn-*`: un handler
> senza bersaglio.** Qui in versione CSS — una `transition` è una dichiarazione *condizionale*,
> e senza una seconda regola che cambi un valore non anima niente. Elencare le `transition` e
> chiamarle «animazioni del kit» è misurare il dichiarato invece dell'effettivo, che è
> esattamente l'errore contro cui questo file mette in guardia da mesi.

**Quindi il conto vero è uno: manca la transizione fra i livelli del menu drilldown**, che è
un oggetto diverso dal drawer che scorre (quello c'è) — i pannelli si **sostituiscono**.

## La scheda costruita

`Motion / Menu panels`, nel gruppo «Pannelli e overlay»: il pannello uscente va a **−488**,
quello entrante viene da **+488**, entrambi in **0,5s** con l'easing `ease` di default del CSS,
e il pannello nascosto è invisibile finché non scorre (nel kit ha `height: 0`, quindi non
sfuma: scatta). Il drawer ritaglia, come `.side-offcanvas { overflow: hidden }`.

E sulla tavola c'è ora la nota **«Che cosa NON c'è, e perché»**, che dichiara le sei animazioni
che il kit possiede e non rende — così l'assenza è una scelta scritta e non una dimenticanza da
riscoprire al prossimo censimento.

## L'API dei keyframe, per la prossima volta

Non è documentata nell'indice: si scopre per tentativi guidati dai messaggi di errore.

```js
node.applyManualKeyframeTrack(
  { type: 'PROPERTY', name: 'TRANSLATION_X' },        // il primo argomento È il campo
  { keyframes: [                                      // e il secondo un OGGETTO, non un array
      { easing: { type: 'LINEAR' },  value: { type: 'FLOAT', value: 0 },    timelinePosition: 1.0 },
      { easing: { type: 'CUSTOM_CUBIC_BEZIER',
                  easingFunctionCubicBezier: { x1:.25, y1:.1, x2:.25, y2:1 } },
        value: { type: 'FLOAT', value: -488 },        timelinePosition: 1.5 } ] });
```

Nomi di campo visti in uso: `OPACITY`, `TRANSLATION_X`, `TRANSLATION_Y`, `SCALE_XY`,
`STROKE_WEIGHT`, `WIDTH`, `BACKGROUND_COLOR`. Il valore è `{type:'FLOAT'|'VECTOR', value}`.
**La timeline è del GRUPPO, non della scheda**: le schede di «Pannelli e overlay» condividono
`15825:7`, durata 3,6s — una scheda nuova si inserisce dentro quella durata, non ne crea una
propria. E `setTimelineDuration` vuole l'**id** della timeline come primo argomento.

---

# «Stare alti, categorizzare, poi gli esempi» (direttiva utente, 26/08)

Principio editoriale per una page di fondamenta. Applicandolo, le sezioni di token lo
rispettavano già — **primitiva → semantica → componente** è esattamente quella forma — e due
punti no:

## Motion non aveva fondamenta

Undici gruppi di esempi e **zero livello alto**: nessun repertorio di easing, nessuna scala di
durate. Ogni scheda dichiarava i suoi numeri ad hoc, quindi il lettore poteva imparare *come si
muove il carosello* ma non *come si muove il sistema*. Costruiti due blocchi prima degli
esempi, coi valori misurati e non inventati:

**Easing — cinque curve, ed è un repertorio chiuso** (conteggio delle occorrenze in `core.css`).
Ogni riga disegna la curva **dai suoi quattro numeri**, quindi non può mentire:

| curva | CSS | usi | ruolo |
|---|---|---|---|
| `linear` | `linear` | 31 | il tempo non si piega: cicli infiniti, avanzamento, dissolvenza di Bootstrap |
| `ease-in-out` | `ease-in-out` | 18 | le slide che entrano ed escono dai caroselli |
| `ease-out` | `ease-out` | 16 | ciò che risponde a un gesto: controlli di form, drawer |
| `ease` | default del CSS | 4 | dove nessuno ha scelto: toggle, accordion, pannelli |
| `out-quart` | `cubic-bezier(.165 .84 .44 1)` | 4 | una sola cosa in tutto il kit: il ripple |

**Durate — il kit non ha una scala, ha tre REGIMI**, e la durata si sceglie dicendo a quale
regime appartiene il movimento:

| regime | intervallo | gradini misurati |
|---|---|---|
| **Risposta** | ≤ 0,5s, transizioni CSS | 0,1 · 0,15 · 0,2 · 0,25 · 0,3 · 0,35 · 0,4 · 0,5 |
| **Ingresso e uscita** | 0,5–1,5s, keyframes e JS | 0,5 · 0,7 · 1 · 1,1 · 1,5 |
| **Ambiente** | 3–45s, cicli infiniti, sempre `linear` | 3 · 4 · 7 · 11 · 12 · 15 · 18 · 20 · 25 · 35 · 45 |

> **Il fatto categoriale è la ragione dei confini, non i numeri.** Sotto i 100ms non si percepisce
> come movimento e sopra i 500ms si percepisce come attesa: è per questo che le transizioni
> stanno in una banda e le animazioni in un'altra. E un ciclo infinito è **sempre** `linear`,
> perché con un easing pulserebbe. Gli 8s dell'auto-play stanno fuori da tutti e tre: sono
> un'**attesa**, non un movimento.

Ordine della sezione, ora: intro → istruzioni → **Fondamenta (Easing · Durate)** → dieci gruppi
di esempi → **appendice** («Che cosa NON c'è, e perché»), che prima stava in testa ed è
materiale da coda.

## Il blocco delle utility era una tabella senza grammatica

Quarantuno righe enumerate e nessuna regola davanti: il caso peggiore di «esempi senza
categoria», e l'avevo costruito io. Ora il testo dice **come si legge un nome** prima di
elencarli — *«si leggono da sinistra: il primo numero vale da xs, ogni infisso dice da quale
breakpoint il valore cambia — `utility/spacing/3-sm-4-md-0` è 16 a xs, 24 da sm, 0 da md»* — e
distingue le **7 costanti** (il valore non cambia mai) dalle **34 rampe** (cambia col
breakpoint). Corretto anche il conteggio, che diceva 33.

**Cancello dopo il giro**: origine (0,0), otto sezioni a `y=0`, gutter 80, zero margini
negativi, **zero sovrapposizioni dentro ogni sezione**, zero stili `.doc/*` orfani.

---

# 11. Controllo su **Stroke** (26/08)

Sezione `15781:9`. Verificata coi tre criteri della documentazione — *è vera? è completa?
può divergere?* — e col kit interrogato solo dove la tavola afferma qualcosa sul codice.

## 11.1 Che cosa reggeva

**I sette campioni legano il proprio token, 1:1, e i valori sono esatti.** Risolti i token e
confrontati con le didascalie, riga per riga:

| campione | lega | valore risolto | didascalia | |
|---|---|---|---|---|
| `stroke/1` | `stroke/1` | 0,5 | «0.5px» | ✅ |
| `stroke/2` | `stroke/2` | 1 | «1px» | ✅ |
| `stroke/3` | `stroke/3` | 2 | «2px» | ✅ |
| `stroke/4` | `stroke/4` | 8 | «8px» | ✅ |
| `stroke/default` | `stroke/default` | →`stroke/2` = 1 | «1px → stroke/2» | ✅ |
| `stroke/strong` | `stroke/strong` | →`stroke/3` = 2 | «2px → stroke/3» | ✅ |
| `stroke/section` | `stroke/section` | →`stroke/4` = 8 | «8px → stroke/4» | ✅ |

`stroke/0` non ha campione e rende `—`: **è la scelta giusta**, e corregge il difetto §7
(«la barra di `spacing/0` disegna 4px dove il valore è 0»). 25 TEXT su 25 con stile.

## 11.2 I quattro difetti trovati

**a. Nessun tier di componente — ed è l'unica delle quattro sezioni di misura a non averlo.**
L'incoerenza fra fratelli lo dice senza bisogno del kit: `Radius` ha il gruppo `Component`,
`Spacing` ha `Utility responsive`, `Elevation` ha `Responsive`, **`Stroke` si fermava ai
semantici**. E i token di componente ci sono, cinque:

| token | catena |
|---|---|
| `component/accordion/item/border-width` | → `stroke/default` (1px) |
| `component/divider/separator/border-width` | → `stroke/section` (8px) |
| `component/table/border-width` | → `stroke/default` (1px) |
| `component/tile/border-width` | → `stroke/default` (1px) |
| `component/table/viewport/border-width` | **xs 1 · sm–lg 0** — l'unico che varia |

Cioè la tavola dichiarava **8 token su 13**, e lasciava fuori l'unico che risponde al
breakpoint — che è proprio il fatto notevole della famiglia.

**b. La scala copre quattro degli otto spessori che il kit rende.** Censimento sui CSS di
produzione (`core.css`, `myp.css`, `cerca.css`, bootstrap, slick) e sugli `stroke-width` di
SVG e markup:

| valore | dove, nel kit | token |
|---|---|---|
| 0 | azzeramenti | `stroke/0` ✅ |
| **0,5** | **mai — zero occorrenze in tutti i CSS** | `stroke/1` — passo senza consumatore |
| 1 | 76 regole + 20 `stroke-width` | `stroke/2` → `stroke/default` ✅ |
| **1,5** | 7 `stroke-width` negli SVG | — |
| 2 | 22 regole + 9 `stroke-width` | `stroke/3` → `stroke/strong` ✅ |
| **3** | 5 regole, `outline-width` del ring di focus (`core.css` 1365 · 1390 · 1438 · 1452 · 10403) | — |
| **4** | anello del pallino `.steps`, `border: .25rem solid #c6c6c9` (`core.css:11961`) | — |
| 8 | 2 regole + 1 `stroke-width` | `stroke/4` → `stroke/section` ✅ |

Il sottotitolo diceva «5 primitivi (0–8px) e 3 token semantici» e si leggeva come l'insieme
completo degli spessori di bordo del sistema. Non lo è.

**c. Sette inchiostri letterali** — `#333333`, che nella corsia documentale è il valore di
`text/heading`: **valore giusto, ruolo sbagliato**. Allargando il censimento agli altri
campionari: **31 inchiostri non legati** in tutto (Spacing 13 e Radius 11 in `#4d80e5`, un blu
che **non corrisponde a nessuna variabile del file**), più **17 fondi `#f8f8f8`** anch'essi
letterali, su cinque sezioni.

**d. Nessun livello alto.** La sezione elencava cinque numeri e non diceva la regola che ogni
superficie del sistema segue — `strokeAlign: INSIDE` + `strokesIncludedInLayout: true`, cioè
il `border-box`. Era tutta esempi, che è esattamente ciò che la direttiva del 26/08 chiede di
non fare («stare il più possibile alti, categorizzare, e poi fare gli esempi»).

## 11.3 Che cosa è stato fatto

1. **Gruppo `Component`** costruito clonando la convenzione di `Radius` (colonna 280 fissa
   `.doc/eyebrow` + colonna FILL, badge `RESPONSIVE`), 5 righe.
2. **Blocco alto `Come si disegna un bordo`**, prima degli esempi, con quattro regole: il
   bordo sta *dentro* la scatola; tre portatori separati (spessore · colore · allineamento);
   lo spessore non è responsive (12 su 13); un bordo trasparente è un bordo.
3. **Nota di coda `Che cosa NON c'è, e perché`**, con la tabella di §11.2b: le tre assenze e
   il passo senza consumatore, **misurati e dichiarati** invece che colmati inventando token.
   Stessa forma della nota di Motion.
4. **Legami**: creati `.Documentation:swatch/ink` (#4d80e5, campioni di *misura*),
   `swatch/rule` (#333333, campioni di *bordo*) e `section/color/surface/muted` (#f8f8f8) —
   **31 + 17 = 48 nodi legati**, colore identico, nessun pixel mosso.
5. **`.doc/prose`** (11/16, interlinea *dichiarata*): `.doc/label` ha `lineHeight: AUTO`, che
   va bene per un'etichetta di una riga ed è stretta per la prosa. 13 testi.
6. Sottotitolo di sezione riscritto; i 7 campioni rinominati `campione — <token>` (si
   chiamavano `Divider`/`Spacer`, che per un campione d'inchiostro è fuorviante).

**Cancello**: sezione 942 → **2048**; 58 TEXT, **0 senza stile**; **0 sbordamenti**; 7
campioni su 7 con token e inchiostro legati; page da (0,0), 8 sezioni a `y=0`, gutter **80**
su sette intervalli.

## 11.4 Tre cose che valgono oltre la sezione

> **Una guardia sulle citazioni impedisce di pubblicare un'affermazione falsa.** Avevo
> scritto in tavola che il colore del bordo lo porta `utility/border/color`, perché è quello
> che dice `CLAUDE.md` (voce del 20/08: «ora hanno il loro token `utility/border/color`, alias
> di `color/gray/80`»). **Quella variabile nel file non c'è**: lo spazio `utility/` contiene
> solo spaziature e un `display/hidden-xs`, e l'unico portatore di `color/gray/80` con un nome
> da bordo è `component/advantage-detail-spec/border-color` — cioè un token di *componente*
> con dentro un ruolo di *utility*. Il controllo costa una riga (`vars.some(v => v.name === n)`
> su ogni token nominato) e va eseguito **prima** di scrivere, non dopo: su una tavola di
> documentazione un token inventato è indistinguibile da uno vero.

> **Una differenza fra fratelli può essere deliberata, e allora si dichiara invece di
> uniformarla.** I 31 inchiostri erano di due colori: il blu su barre e quadrati, il grigio
> scuro sulle linee. La tentazione era una passata sola; il vincolo che la produrrebbe di
> proposito però c'è — *una linea che sta per un bordo si legge come bordo solo se non è
> colorata*. Due token, non uno, con la ragione scritta in entrambe le descrizioni.

> **`.doc/label` ha l'interlinea `AUTO`, e nessuno se n'era accorto perché nessuno l'aveva mai
> mandata a capo.** Su `Radius` e `Spacing` le descrizioni stanno tutte su una riga: il difetto
> non esiste finché il testo non wrappa. È il gemello tipografico del «difetto che si vede solo
> scrivendogli accanto» — e la firma è la stessa, un valore non dichiarato che regge per
> coincidenza del contenuto. ⚠ Restano `AUTO` **19 stili `.doc/*` su 26**: qui è stato aperto
> `.doc/prose` invece di correggere `.doc/label`, perché dichiararne l'interlinea muoverebbe la
> scatola di ogni etichetta della page.

## 11.5 Aperte, misurate, non decise

- **Tre spessori senza token** (1,5 · 3 · 4) e **un passo senza consumatore** (0,5). Aggiungere
  gradini alla scala è una decisione di sistema, non una correzione: la tavola ora li dichiara.
- **`utility/border/color` non esiste** malgrado `CLAUDE.md` lo dia per creato il 20/08. Da
  decidere se ricrearlo (le utility `border-*` del kit sono 1px `#C6C6C9` su 72 usi) o se
  correggere la voce.
- **19 stili `.doc/*` con `lineHeight: AUTO`** — inerte finché il testo non va a capo.

---

# 12. La regola del kit applicata alla tavola (26/08)

Direttiva dell'utente: **ciò che non è nel kit non va scritto qui.** Quindi gli spessori che
il kit rende si mettono, quelli che non rende si tolgono — e lo stesso vale per Motion.

## 12.1 La misura: il grep diceva un'altra cosa

Il §11 aveva censito gli spessori con un `grep` sui CSS. Rifatto **sul DOM renderizzato** —
`tools/gate/sonda_stroke.mjs`, 50 pagine × 4 larghezze, più un passaggio che mette davvero a
fuoco gli elementi perché il ring esiste solo da focus:

| tipo | valore | occorrenze | pagine | che cos'è |
|---|---|---|---|---|
| border | **1** | 16.351 | 50 | il bordo del kit |
| border | **2** | 71 | 7 | focus dei campi, filetto del viewport tabelle |
| border | **4** | 672 | 9 | l'anello delle forme animate di Concept B |
| border | **8** | 6 | 3 | `.separator` |
| outline | **3** | 2.625 | 50 | il ring di focus |
| border | 50 · 100 | 112 · 56 | 9 | ⛔ il triangolo: la proprietà `border` usata per **disegnare una forma** |
| outline | 5 | 35 | 7 | ⛔ il default dello user agent, non del kit |
| svg-stroke | 3,846 · 3,847 | 4 · 4 | 1 | ⛔ un `<path>` inline di una pagina sola |

**0,5 non compare mai** (le due `.5px` di tutto il kit sono correzioni di `padding` in una
`calc`), e **1,5 nemmeno**: i sette `stroke-width="1.5"` che il grep trovava stanno **dentro
lo sprite delle icone**, che il DOM non raggiunge — sono disegno vettoriale, non un bordo di
layout.

> **Il grep e il DOM hanno dato due inventari diversi, e la differenza non era il rumore: era
> il fenomeno.** Il grep dava «1,5 · 3 · 4 mancanti, 0,5 di troppo»; il DOM dà 1,5 **fuori
> perimetro** e aggiunge che il 4 non è dove pensavo (l'anello delle bolle, non il pallino di
> `.steps`) e che 50 e 100 esistono e vanno rifiutati per una ragione **di categoria**, non di
> valore. *Un grep dice cosa è possibile; il DOM dice cosa il kit rende — e su una tavola che
> insegna, la differenza è tutta.*

## 12.2 La scala, rifatta

`0 · 1 · 2 · 3 · 4 · 8` — sei valori, esattamente quelli misurati.

- **Tolto `stroke/1` = 0,5px.** Consumatori in tutto il file: **uno**, il suo stesso campione
  su Foundations. Verificato camminando tutte e 18 le page prima di cancellare.
- **Aggiunti 3 e 4.** Il 3 ha anche il suo semantico, **`stroke/focus-ring`**, gemello di
  `color/accessibility/border/focus` che ne portava già il colore. Il 4 no: non ha ancora un
  ruolo, e *un legame inventato nasconderebbe il buco invece di colmarlo*.
- **Rinominati per VALORE** (`stroke/2`→`stroke/1`, `stroke/3`→`stroke/2`, `stroke/4`→`stroke/8`),
  in ordine decrescente perché i nomi d'arrivo erano occupati.

> **Perché per valore e non per indice, che è la convenzione delle scale sorelle.** `spacing`
> e `radius` sono scale **moltiplicative** su base 8: lì l'indice porta informazione. Gli
> spessori sono sei valori senza passo, e un indice non direbbe niente — peggio, con
> `0 · 1 · 2 · 3 · 4 · 8` l'indice coinciderebbe col valore **cinque volte su sei**, che è
> esattamente il contratto che regge quasi sempre e tradisce chi lo verifica su un campione.
> La ragione sta nella descrizione di tutti e sei.

> **Le didascalie erano la copia stantia di un nome appena cambiato.** Dopo la rinomina il
> pannello semantico continuava a dire «1px → stroke/2». Non si correggono a mano: si
> **rigenerano dal legame del campione**, risolvendo l'alias. È la regola già scritta nella
> skill, e serve tutte le volte che si rinomina.

**Tolta la nota «Che cosa NON c'è»**: la scala ora *è* ciò che il kit rende, e una tavola che
elenca assenze scrive nel file cose che nel kit non ci sono.

## 12.3 Motion: due schede tolte, una curva aggiunta

**Tolto `Motion / Menu panels`** — la scheda che avevo costruito il 26/08 come «l'unica cosa
che a Motion mancava». La transizione `.offcanvas-panel` (translateX ±488 + height 0, 0,5s)
esiste nel CSS e **nessuno la innesca**: `navSideMenu`, `menuPanelOpn`, `menuBack` e
`menuReset` sono commentate per intero (`utilita.js` 494-560).

> **Avevo verificato che CSS e markup c'erano, e non che qualcuno li accendesse.** È la classe
> `ctrl-btn-*` — *un handler senza bersaglio* — vista dall'altro lato: **una transizione senza
> nessuno che cambi lo stato**. Il controllo che la trova non è leggere il CSS: è cercare chi
> scrive la classe, e poi guardare se quel codice è vivo.

**Tolto il gruppo `Caricamento contenuti`**: lo skeleton era dichiarato nella scheda stessa
come «una PROPOSTA di design — nel kit non esiste nessuna classe skeleton», e il lazy loading
(66 immagini) **non ha transizione**, l'immagine appare. Un gruppo di Motion in cui metà è una
proposta e metà non è movimento.

**Tolta la nota delle assenze**, per la stessa ragione dell'omologa di Stroke.

**Aggiunta la sesta curva: `swing`.** Il repertorio CSS è chiuso e verificato — su *tutti* i
CSS del kit ci sono esattamente cinque timing function, e bootstrap non ne introduce una sesta
— ma otto animazioni del kit sono **jQuery `.animate()` senza easing esplicito**, cioè `swing`:
la dissolvenza del back-to-top, quattro scroll dolci, l'altezza del carosello Bootstrap. Tutte
e otto verificate come **codice vivo**, non commentato. È un **coseno, non una bezier**
(`0,5 − cos(πt)/2`), quindi il diagramma è **campionato in 24 segmenti**: approssimarlo con
una bezier disegnerebbe un'altra curva con l'aria di essere quella giusta.

## 12.4 I diagrammi: esatti, e la verifica costa una riga

Ricalcolate le cinque curve CSS dai numeri e confrontate coi vettori sulla tavola. Nel box
104×40 con la `y` invertita, `cubic-bezier(x₁,y₁,x₂,y₂)` è
`M 0 40 C 104x₁ 40−40y₁ 104x₂ 40−40y₂ 104 0`:

| curva | atteso | sulla tavola | |
|---|---|---|---|
| `linear` | `M 0 40 L 104 0` | idem | ✅ |
| `ease-in-out` (.42 0 .58 1) | `C 43,68 40 · 60,32 0` | idem | ✅ |
| `ease-out` (0 0 .58 1) | `C 0 40 · 60,32 0` | idem | ✅ |
| `ease` (.25 .1 .25 1) | `C 26 36 · 26 0` | idem | ✅ |
| `out-quart` (.165 .84 .44 1) | `C 17,16 6,4 · 45,76 0` | idem | ✅ |

E le frequenze dichiarate — 31 · 18 · 16 · 4 · 4 — combaciano **alla cifra** col conteggio su
`core.css`.

## 12.5 Le durate erano sbagliate in tre punti

| dichiarato | misurato |
|---|---|
| Ambiente «3 · 4 · **7** · 11 …» | **7s è un `animation-delay`, non una durata** |
| «Sotto ci sono i valori che compaiono in **core.css**» | 0,35s (accordion) e 0,6s (carosello double) sono di **bootstrap.css** |
| Ambiente «**Sempre** linear» | il lampeggio del pallino attivo di `.steps` è **3s ease-in-out infinite** (`core.css:11984`), e `.steps` è reso da `cerca-spedizioni` |
| Ingresso e uscita «0,5 – 1,5s» | mancavano **2s e 4s** — il `fadeIn` del pattern di sfondo di Concept B |

> **Nella forma abbreviata `animation: 4s ease-out 0s 1 fadeIn` il primo tempo è la durata e il
> secondo il delay, e un censimento che li somma inventa valori che non esistono.** È il motivo
> per cui la lista «ambiente» conteneva un 7 che nessuna animazione dura: 7s è lo sfasamento di
> una bolla. Lo strumento ora li separa, e la tavola lo dice.

## 12.6 Un difetto pre-esistente, trovato dal cancello degli sbordamenti

Le nove didascalie `Info` dei gruppi di Motion sono `WIDTH_AND_HEIGHT`: le due più lunghe
uscivano dalla tavola di **160** e **811** px. Portate tutte a larghezza fissa 1032 e
`textAutoResize: 'HEIGHT'`.

> **La prima correzione le ha allargate invece di stringerle**: `layoutSizingHorizontal = 'FILL'`
> su un testo dentro un frame che *hugga* non vincola niente — fa crescere il frame. Vincola il
> genitore, poi il figlio; e dove il genitore non ha auto-layout, l'unica leva è `resize()`.

> **E l'ultimo «sbordamento» non lo era**: un'ellisse di mockup che esce di 344px dal suo
> viewport, il quale **ritaglia**. `absoluteBoundingBox` ignora il ritaglio, `absoluteRenderBounds`
> no — ed è la seconda lettura a dire se un nodo esce davvero dalla tavola.

**Cancello**: Stroke 53 TEXT / 0 senza stile / 0 sbordamenti; Motion 169 TEXT / 0 sbordamenti
*veri*; page da (0,0), 8 sezioni a `y=0`, gutter **80** su sette intervalli.

---

# 13. Le miniature di easing dei gruppi (26/08) — rilievo dell'utente

*«Feedback di interazione ha easing cubic-bezier, Sfondi animati linear e… hanno lo stesso
diagramma?»* Sì, e la domanda ne ha aperte due.

Ogni gruppo di Motion porta accanto al titolo una **miniatura 64×64 con 17 pallini** — non una
curva tracciata, una striscia di punti. Censite tutte e nove:

| gruppo | miniatura | la didascalia dichiarava | |
|---|---|---|---|
| Feedback di interazione | `ease-out` | **cubic-bezier(.165 .84 .44 1)** = out-quart | ✗ |
| Sfondi animati | `ease-out` | **linear** | ✗ |
| Carousel | `ease-in-out` | **ease** (slick) | ✗ |
| Pannelli e overlay | `ease-out` | ease-out il drawer | ✅ |
| Espansione contenuto | `ease-in-out` | **ease** | ✗ |
| Interazioni form | `ease-out` | ease-out la label | ✅ |
| Progresso e tracking | `linear` | linear | ✅ |
| Navigazione a scroll | `ease` | ease | ✅ |
| Feedback contestuale | `ease-out` | **linear** | ✗ |

**Cinque gruppi su nove portavano la striscia sbagliata**, e `Feedback di interazione` e
`Sfondi animati` — i due che l'utente ha messo a confronto — avevano davvero **lo stesso
identico disegno**, pur dichiarando due curve opposte.

## 13.1 Ma le geometrie erano giuste: il difetto era l'assegnazione

Prima di ridisegnare, ho chiesto **quante geometrie distinte** ci fossero e a quale curva
corrispondessero: quattro, e ognuna combacia con la propria curva a **rms 0,0001**.

| geometria | usata da | combacia con |
|---|---|---|
| A | 5 gruppi | `ease-out` (0, 0, .58, 1) |
| B | 2 gruppi | `ease-in-out` (.42, 0, .58, 1) |
| C | 1 gruppo | `linear` |
| D | 1 gruppo | `ease` (.25, .1, .25, 1) |

Cioè: **nessuna striscia era disegnata male, e nessuna striscia esisteva per `out-quart`.**
Chi ha composto i gruppi ha pescato dalle quattro disponibili quella che sembrava plausibile.

> **La differenza fra «il disegno è sbagliato» e «il disegno è al posto sbagliato» decide che
> lavoro fai.** Nel primo caso ridisegni nove miniature; nel secondo ne costruisci **una** e
> ne sposti quattro. Il controllo che le separa è raggruppare per **firma geometrica** invece
> che per nome: quattro firme su nove nomi dice subito che il problema non è il disegno.

## 13.2 La convenzione di campionamento, ricavata invece che inventata

I 17 pallini non sono equispaziati, né nel tempo né lungo la curva: sono campionati sul
**parametro della bezier**, `t = i/16`, e posati a
`x = 4,5 + 52·x(t)` · `y = 56,5 − 52·y(t)` nel riquadro 64×64. Ricavata verificando la
striscia esistente di `ease-out` sul primo punto e ritrovandola esatta al centesimo.

> **Prima di aggiungere un pezzo a una famiglia, si ricava la regola dei pezzi che ci sono.**
> Con un campionamento uniforme nel tempo la striglia nuova sarebbe stata *plausibile* e
> diversa da tutte le altre — cioè il difetto peggiore, perché nessuno lo verifica.

## 13.3 Fatto

Tutte e nove ridisegnate **dalla curva che la loro didascalia dichiara**, con lo scarto
massimo dal valore atteso a **0** su tutte e nove. `out-quart` esiste ora come quinta striscia;
`ease-in-out` non è più usata da nessun gruppo — resta nella tavola Easing, dove il kit la
usa 18 volte.

Assegnazione, dove la didascalia ne dichiara più di una: si prende **la prima**, cioè quella
del movimento principale del gruppo — `ease-out` il drawer per «Pannelli e overlay»,
`ease-out` la floating label per «Interazioni form», `ease` la transizione delle slide per
«Carousel».

---

# 14. Motion, revisione di contenuto (26/08) — tre rilievi dell'utente, una causa comune

*«range è da sistemare… progresso e tracking mostrano due animazioni che non hanno nulla a che
vedere fra loro… se metti le carousel variants nello stesso gruppo dell'hero carousel dovrai
aspettare 60 secondi prima di vedere il loop.»*

Il terzo rilievo nomina il meccanismo che spiega anche il secondo: **la coorte di timeline è il
GRUPPO**, non la scheda. Quindi la durata la detta la scheda più lunga, e il raggruppamento —
che sembrava una scelta editoriale — governa i tempi.

| coorte, prima | durata dichiarata | schede | fine reale | tempo morto |
|---|---|---|---|---|
| Sfondi animati | **60s** | background · particelle | 28 / 60 | **32s** |
| Carousel | **14s** | hero · variants | 14 / 4,05 | **~10s** |
| Feedback di interazione | **2,1s** | ripple | 2,1 | — |

E c'era di peggio: dopo lo spostamento delle schede, la coorte «Ingresso» **dichiarava 2,1s
mentre le sue schede arrivavano a 14** — cioè metà del contenuto veniva tagliato.

## 14.1 Il range non ha nessuna animazione nel kit

| | kit | scheda |
|---|---|---|
| pista | `0.2rem` → **3,19px** | 4 |
| riempimento | `0.4rem` → **6,4px**, larghezza scritta dal JS **senza transizione** | 6, animato |
| pomello | 24×24, **`border: 0`** | stroke animato 4→6→4 |
| anello di focus | `box-shadow` **commentato** (`core.css:6378-6386`) | è quello che lo stroke simulava |
| «0,1s la pista del range» | **non esiste**: `.form-range-track` non dichiara transizioni | scritto in didascalia |

La sola transizione dichiarata — `background-color, border-color, box-shadow 0,15s` sul pomello
— **non ha uno stato d'arrivo**: `:active` rimette lo stesso `#0047bb` del riposo, `:hover`
cambia solo il cursore, il `box-shadow` è commentato, il bordo è 0. **Quarta occorrenza** della
classe «transizione senza bersaglio» su questa page. Scheda rimossa.

## 14.2 Progresso e tracking erano tre regimi in una scheda

- `.progress-bar` — `width .1s linear` (`core.css:6544`): **risposta** a un valore che cambia.
- `enlargeWidth 4s ease-out` — e il kit lo usa **solo** su `.tracking-wrap .progress-bar`
  (`core.css:11896`): **ingresso**, una volta sola al caricamento.
- il lampeggio del pallino attivo di `.steps` — 3s ease-in-out **infinite**: **ambiente**.

Tre schede, una per regime. E la barra di avanzamento era disegnata come **una spazzata di
0,8s** dove il kit dà 0,1s: riscritta come una serie di scatti da 0,1s con le pause in mezzo,
che è ciò che una transizione su `width` produce davvero.

## 14.3 La riorganizzazione: gruppi = regimi

Scelta dell'utente. I nove gruppi per famiglia UI diventano tre per regime — gli stessi che il
blocco `Fondamenta — Durate` già dichiarava, quindi gli esempi ora seguono la categorizzazione
invece di contraddirla.

| gruppo | coorte | schede | fermo peggiore |
|---|---|---|---|
| **Risposta** — segue un gesto | 5,8s | drawer · modal · accordion · form · progress bar · sticky · popover | 2,2s |
| **Ingresso e uscita** — entra o esce da solo | 14s | ripple · hero · carousel variants · tracking bar · back-to-top | 2,0s |
| **Ambiente** — non finisce mai | 40s | intro B background · particelle · stepper blink | 1,0s |

Il tempo morto peggiore passa da **32s a 2,2s**. Dove una scheda era più corta della coorte, la
sua sequenza si **ripete** invece di congelarsi — il che è anche più fedele, perché nel kit
quelle animazioni sono `infinite`.

`Scroll navigation` è stata spezzata anche lei: lo sticky header è risposta (0,25s), il
back-to-top è uscita (1s, jQuery swing).

## 14.4 La miniatura di easing scende sulla scheda

Su un gruppo per regime una curva sola sarebbe sbagliata per costruzione — un regime attraversa
più curve. Le miniature sono passate dalle intestazioni alle **15 schede**, ognuna con la
propria: `out-quart` il ripple, `linear` la progress bar, `ease` l'accordion (`.collapsing` non
dichiara la curva, quindi prende il default), `ease-out` il modale (`bootstrap.css:5870`),
**`swing`** il back-to-top — quest'ultima campionata nel tempo, perché è un coseno.

## 14.5 Quello che la misura ha smentito, e la lezione

Leggendo il CSS avevo concluso che le regole `nth-child` delle bolle **ridichiarano `animation`
senza durata**, e che la shorthand la rimette a `0s` — cioè che sei span su dieci **non si
animano affatto**. Aritmetica giusta, conclusione falsa: il DOM dice che le durate ci sono, e
sono **per span**.

| span | 1 | 2 | 3 | 4 | 5 | 6 | 7-10 |
|---|---|---|---|---|---|---|---|
| durata | 25s | **12s** | **20s** | **18s** | **12s** | **15s** | 25s |
| delay | 3s | 2s | 4s | 2s | 4s | 3s | 0s |

Il gruppo `-02`/`-03` (le particelle) è invece omogeneo: **tutti gli span a 25s**, delay
`0·2·4·0·0·3·7·15·2·0`. Da lì esce il numero che serviva: il ciclo completo del gruppo è
**25 + 15 = 40s**, non 60 — ed è per questo che la coorte Ambiente ora vale 40.

> **Un `grep` sulle shorthand non legge la cascata.** La regola sta in una dichiarazione
> `animation-duration` separata che il mio pattern non catturava, e la conclusione «sei span
> fermi» era abbastanza clamorosa da meritare una misura invece di una riga di rapporto.
> ⚠ E la sonda ovvia non serviva: `sonda_dom.mjs` **inietta `animation: none !important`** per
> congelare la pagina prima di misurare, quindi rispondeva `animationName: none` su tutto.
> *Uno strumento che spegne la quantità che vuoi misurare non dà un dato sbagliato: ne dà uno
> vuoto, che si legge come una conferma.*

## 14.6 L'API dei keyframe, ricavata dagli errori

Non è nell'indice; il messaggio di validazione la elenca per intero.

```
node.applyManualKeyframeTrack(campo, { keyframes: [...] })

campo = { type: 'PROPERTY', name: <enum> }
        enum: CORNER_RADIUS · STROKE_WEIGHT · STACK_SPACING · STACK_PADDING_{LEFT,TOP,RIGHT,BOTTOM}
              WIDTH · HEIGHT · RECTANGLE_{TOP_LEFT,TOP_RIGHT,BOTTOM_LEFT,BOTTOM_RIGHT}_CORNER_RADIUS
              BORDER_{TOP,BOTTOM,LEFT,RIGHT}_WEIGHT · STACK_COUNTER_SPACING · OPACITY
              GRID_ROW_GAP · GRID_COLUMN_GAP · TRANSLATION_{X,Y,XY} · ROTATION
              SCALE_{X,Y,XY} · PATH_TRIM_{START,END}
campo = { type: 'INDEXED_ITEM', collection: 'fills'|'effects', index: N }   ← i colori
```

`node.timelines` → `[{id, duration}]`, **una sola**, quella del frame di gruppo che lo contiene;
`node.setTimelineDuration(id, s)` la cambia. `manualKeyframeTracks` è chiavato **per proprietà**
(e per `fills` ha un secondo livello per indice di vernice) — non per timeline, che è la ragione
per cui `Object.values(...).length` su di esso legge zero sulle tracce di colore.

> **Due controlli positivi hanno reso sicura tutta la ristrutturazione, e costano due chiamate.**
> I keyframe sopravvivono a un cambio di gruppo (cambia solo l'id della timeline) e a `clone()`
> — verificato spostando e clonando una scheda vera, rileggendo la firma e rimettendo a posto.
> Senza, avrei progettato attorno a un limite immaginario o rotto quindici schede.

> **Un clamp che «porta dentro» una pista la appiattisce.** Tagliando le particelle a 28s, 16
> piste restavano con meno di due keyframe e le ho forzate a `[0, 28]`: così una si perde il
> delay e il ciclo, e diventa una deriva lenta invece di un'animazione. Le ho ricostruite dai
> **numeri del kit** (`[delay, delay+25]`), che è l'unica fonte che sapeva dove andavano.

## 14.7 Correzione, subito dopo: i regimi erano nominati sull'asse sbagliato

Rilievo dell'utente: *«secondo quale criterio il ripple non segue un gesto?»* Nessuno — il
ripple parte da un **mouseup** (`poste-it.js:583`), e il back-to-top da uno **scroll**
(`:89`). Quindi «entra o esce da solo» era **falso per due schede su cinque**, e l'errore non
nasceva dal raggruppamento: nasceva dal blocco `Fondamenta — Durate`, dove quella frase l'avevo
scritta io nel giro precedente e da lì l'ho propagata nei nomi dei gruppi.

**La partizione è giusta, il nome no.** Quello che separa davvero i tre gruppi non è *chi* li
innesca — è quanto durano, e cosa questo fa alla percezione:

| | | |
|---|---|---|
| **Risposta** | ≤ 0,6s, transizione fra due stati | troppo breve perché l’occhio la segua: non percepisci il movimento, percepisci che qualcosa è cambiato — e si ferma dove la lasci |
| **Ingresso e uscita** | 0,5 – 4s, keyframes a iterazione singola | abbastanza lunga perché l’occhio la segua dall’inizio alla fine, e **percorre un arco intero**: una volta partita arriva in fondo |
| **Ambiente** | cicli infiniti | non finisce |

L'innesco è **ortogonale** e va detto, perché è l'informazione che il nome del gruppo non porta
più. Le quindici didascalie hanno ora la forma **`che cosa lo innesca › meccanismo e durata ›
ancora nel kit`** — «Click, sul mouseup», «Lo scroll oltre la soglia», «Il caricamento della
pagina», «Niente: parte al caricamento e non finisce».

> **Un nome che descrive un asse diverso da quello su cui hai partizionato è peggio di un nome
> generico**: la partizione regge, ma chi la legge deduce una regola falsa e la applica al caso
> successivo. E il modo di scoprirlo non è rileggere il nome — è che qualcuno chieda «secondo
> quale criterio?» del caso che non ci sta.

> **La guardia sull'indicizzazione ha rifiutato invece di scrivere a metà.** La prima passata
> sulle didascalie cercava la scheda per **testo del titolo** e non trovava le tre di Ambiente
> («Intro B · background geometrico» contro la chiave «Intro B background»): con un `if (!k)
> continue` avrei riscritto dodici schede su quindici e lasciato tre didascalie vecchie in
> mezzo alle nuove. Indicizzate per **nome di nodo**, che è stabile, con la guardia sul numero
> atteso.

## 14.8 La miniatura copriva il sottotitolo

Rilievo dell'utente. Le schede sono `layoutMode: NONE` con i figli posati in assoluto: ho messo
la miniatura a `x = 1008` (64 di larghezza, margine destro 40, simmetrico al sinistro) senza
guardare che il sottotitolo è largo **1000 da x = 40**, cioè arriva a 1040. **Sovrapposizione di
32px su tutte e quindici**, e sulle tre schede il cui testo va a capo il difetto si vedeva.

Sottotitoli portati a **944** = 1008 − 40 − 24 di gutter. Dopo: ogni sottotitolo finisce 24px
prima della miniatura, e il distacco minimo dal contenuto sotto è **10px** (una sola scheda,
`Transient feedback`, ha avuto bisogno di 12px di respiro in più).

> **In un frame senza auto-layout una decorazione si posa a coordinate, e nessuno la ferma.**
> Le stesse quindici miniature dentro una riga auto-layout non avrebbero potuto sovrapporsi a
> niente: il difetto è la conseguenza diretta della scelta di tenere le schede in assoluto. Il
> controllo che lo trova costa una riga — `testo.x + testo.width − miniatura.x` — e va fatto
> **quando si posa**, non quando qualcuno lo vede.

## 14.9 Auto-layout dove è opportuno — e dove no

Direttiva dell'utente, che è anche una regola già scritta in `CLAUDE.md`: *auto-layout finché è
possibile; un frame posizionato in assoluto è l'eccezione da giustificare.* Il difetto di §14.8
ne era la conseguenza diretta.

Censimento su tutta la page: **87 frame senza auto-layout** con più di un figlio — 78 in Motion,
2 in Color, 7 in Breakpoint. La domanda non è quanti, è **quali sono l'eccezione giustificata**:

| resta assoluto | perché |
|---|---|
| le **stage** e i **viewport** delle animazioni | i figli si sovrappongono e vengono mossi per traslazione; l'auto-layout combatterebbe col keyframe |
| i **binari** dei caroselli, gli `objgroup` delle bolle | stessa ragione: la posizione *è* il dato animato |
| le **15 miniature di easing** | 17 pallini a coordinate calcolate dalla curva |
| i sei schemi di **wrap** di Breakpoint | sono diagrammi: le celle devono cadere esattamente sulle colonne della griglia |
| i due **`Swatch`** di overlay in Color | rettangoli sovrapposti, che è come si mostra una traslucenza |

**Convertite le 15 schede di Motion**, che sono l'unico posto dove il contenuto cambia e dove
il difetto è nato. Modello:

```
scheda   VERTICAL, padding 28/40/40/40, gap 32, HUG in altezza
  ├ testata  HORIZONTAL, gap 24, FILL
  │   ├ testi  VERTICAL, gap 4, FILL      → Titolo + sottotitolo (FILL)
  │   └ miniatura di easing  64×64        ← NEL FLUSSO
  ├ esempi   HORIZONTAL (o VERTICAL di righe, dove ce ne sono due)
  └ ABSOLUTE: cursori, caret, puntini      ← decorazioni, dentro un genitore auto-layout
```

**La miniatura entra nel flusso**: è questo a rendere la sovrapposizione impossibile, non un
numero più prudente. Lo scarto fra sottotitolo e miniatura è ora **−24 su tutte e quindici**,
cioè il gutter, e non è più un valore da mantenere a mano.

Ne è uscita anche la normalizzazione di due ritmi che erano arbitrari: il distacco fra
sottotitolo ed esempio andava da **10 a 58** px a seconda della scheda, e il padding inferiore
da **32 a 144**. Ora 32 e 40 per tutte, e l'altezza della scheda è **derivata** invece che
dichiarata (Accordion 650 → 554, Carousel variants 650 → 524).

> **`layoutPositioning = 'ABSOLUTE'` impostato DOPO che il genitore è diventato auto-layout
> perde la posizione del figlio.** Il cursore della scheda di controllo è finito a `x = 40`:
> quando il frame passa ad auto-layout i figli vengono impilati, e dichiararli assoluti dopo
> li lascia dove l'impilamento li ha messi. Si cattura `x`/`y` **prima**, si converte, e si
> riscrive la posizione — spostata del **delta del contenuto**, perché i cursori puntano a
> qualcosa dentro il viewport e devono seguirlo. È la stessa forma di «stampa lo stato di
> partenza: non è igiene, è l'undo».

> ⚠ **`figma.createFrame()` nasce `FIXED 100×100` e RITAGLIANDO.** I primi wrapper hanno
> schiacciato il contenuto a 300px di scheda (il viewport da 390 dentro un `esempi` rimasto a
> 100) — e il ritaglio è la trappola già scritta qui per le righe di `home`. Ogni frame creato
> in questo file va dichiarato `clipsContent = false` e portato a `HUG` sui due assi.

---

## §15 — Le animazioni di esempio contro i keyframe del kit (26/08)

Domanda dell'utente: *«le animazioni di esempio sono fattivamente quanto espresso in kit?»*
Fino a questo giro avevo verificato le **didascalie** contro il kit, mai i **valori dei
keyframe**. Estratti tutti i `@keyframes` e le `transition` di produzione, dumpate le 15 schede
traccia per traccia, confrontate. **Risposta: in larga parte sì, ma no.** Dodici scarti, otto
sostanziali.

### Quello che era già fedele

Modal (backdrop 0,15s linear + `translateY −84,5 = −25%` in 0,3s), Accordion (`height` 0,35s
`.collapsing`), Side drawer (0,4s ease-out, −548px), pomello del toggle (`left 0.3s ease`, corsa
16px), carosello card (`speed: 500`), struttura del ripple (ciclo 1,1s, stop al 3 %, scale 0→1,5,
opacity 0→0,6→0), particelle (ciclo 25s coi delay del kit `0·2·4·0·0·3·7·15·2·0`), progress bar
(`width 0.1s linear`), `fadeOutLeft` dell'hero (0,7s) e `zooming` (0,5s).

### I dodici scarti, e la correzione

| # | scheda | Figma prima | kit | ancora |
|---|---|---|---|---|
| 1 | Stepper blink | `#404040 ⇄ #fff` | **`#0047bb` ⇄ `#fff`** (il bordo resta blu) | `core.css:923`, `:11978` |
| 2 | Back-to-top | 0,5s in e out | **fadeIn(1000) = 1s**, **fadeOut('slow') = 600ms** | `poste-it.js:89-102` |
| 3 | Hero carousel | battuta 7 e 6s | **`autoplaySpeed: 8000`** → ciclo 9s | `poste-it.js:403-416` |
| 4 | Tracking bar | `width` parte da **1** | **20** — `.progress-bar { min-width: 1.25rem }` | `core.css:6552` |
| 5 | Floating label | `scale 0,7` | **0,875** (`font-size: .875rem` da 1rem) | `core.css:4870` |
| 6 | Sticky header | 0,7s / 1,0s | **0,25s** | `core.css:8393` |
| 7 | Carousel variants | `fadeInLeft` 0,49s + stagger inventato | **700ms**, nessuno stagger | `core.css:689` |
| 8 | Transient feedback | indicatore che **scivola** 0,4s, etichette e contenuti in dissolvenza | **nessuna transizione**: l'indicatore è un `::after` sul `<li>` attivo e i `.tab-pane` del kit non portano **mai** `.fade` | `core.css:10510` |
| 9 | Ripple | `border-width` con plateau fino al 3 %, fine a 0,01; easing ease-out generico | 20 → 0 **lineare su tutta la durata** (il 3 % muove solo l'opacità), easing **out-quart** `(.165,.84,.44,1)` | `core.css:712-739` |
| 10 | Toggle pista | `#e2e2e2 → #474747` | **`#e2e2e6` → `#dae2ff`**, e il pomello `#fff → #0047bb` in `0.1s ease` | `core.css:5985`, `:6018-6023` |
| 11 | Side drawer mobile | traccia `WIDTH 296 → 320,74 → 320` | nessun riscontro: `calc(100vw − 24px)` è costante | — |
| 12 | Popover | `opacity 0,95` | **1** — il kit non dichiara nessuna opacità | `core.css:9811` |

Più due dettagli chiusi di conseguenza: il `picture-pattern` dell'hero aveva una dissolvenza
propria di 4s che nel kit non c'è (la fa già la slide che lo contiene), e `zooming` non aveva lo
**stop al 50 %** (dove l'opacità arriva a 1 e poi resta piatta).

### Il battito dell'hero costringe la coorte

Il ciclo del kit è **8s di attesa + 1s di crossfade = 9s**, e la timeline è del **gruppo**: per
farci stare due cicli esatti il gruppo `Ingresso e uscita` è passato da **14 a 18s**. Perché la
coda morta non tornasse a crescere — che è la ragione per cui i gruppi erano stati rifatti — le
altre schede sono state riempite con lo **stesso passo che già avevano**: ripple da 6 a **8 cicli**
(periodo 2,1s), carosello con una **quarta passata** replicando la finestra `[4,05 · 8,10)` a
`+8,10`, tracking bar con la coda a 18 (`forwards`: nel kit resta piena). Resta ferma solo la
back-to-top negli ultimi 4,2s, ed è quello che fa anche il kit.

> **Verificare le didascalie non è verificare le animazioni, e la didascalia giusta rende lo
> scarto invisibile.** Quella dell'hero diceva già `Auto-play, ogni 8s › Cross-fade 1s`: era
> **corretta**, e i keyframe sotto battevano a 7 e a 6 secondi. Chi legge la scheda legge la frase
> e conferma; chi la guarda non ha un cronometro. L'unico controllo che discrimina è il confronto
> **numero contro numero**, e va fatto sui keyframe, non sul testo che li descrive.

> **Un valore inventato che sta nella stessa classe di quello vero è il più difficile da vedere.**
> `scale 0,7` per la floating label è plausibile (una label che rimpicciolisce), e il vero è
> `0,875`; `#474747` per la pista del toggle è plausibile (uno switch che si «accende» scuro), e il
> vero è `#dae2ff`, cioè un azzurro. Nessuna misura di geometria e nessun censimento dei legami
> possono trovarli: la scheda non impagina niente e i nodi non hanno legami sbagliati. Si trovano
> **solo** rileggendo il CSS accanto ai keyframe.

> **Il dettaglio che si legge come una svista di grafica era una svista di kit.** Il ripple stava
> su un `btn-default` bianco con il tratto grigio; nel kit `.ripple` ha `border-color: #fff`
> (`core.css:739`) e si accende su **ogni** `.btn` tranne `btn-cta`, `btn-link`, `back-side-panel`,
> `disabled` e `readonly` — quindi anche sui `.btn-default`, dove essendo bianco su fondo
> trasparente **non si vede**. Il caso che il kit rende leggibile è `.btn-primary`: bersaglio
> portato a blu, tratto a bianco. *Modellare un caso in cui il kit non rende nulla non è fedeltà: è
> copiare il numero e perdere il fenomeno.*

> **`applyManualKeyframeTrack(campo, {keyframes: []})` CANCELLA la traccia.** È il modo di togliere
> un'animazione senza toccare il nodo — usato due volte qui (la `WIDTH` del drawer mobile e
> l'opacità del pattern dell'hero).

### Cancello

Rilettura in chiamata pulita di tutte le tracce toccate: **18 su 18 ai valori del kit**, gruppo a
18s, screenshot del gruppo `Risposta` invariato nella struttura. Le cinque didascalie che ora
dicono qualcosa di più (blink, back-to-top, toggle, tab, tracking) sono state riscritte con la riga
di CSS che le regge.

---

## §16 — Otto rilievi sulle schede Motion (26/08)

Rilievi dell'utente, tutti sul comportamento delle schede. Sette erano difetti veri, uno era
una domanda a cui la misura risponde «non serve». In coda alla sezione nasce il blocco
**`Fondamenta — Dichiarato e non reso`**, che raccoglie le nove righe di CSS e JS che
descrivono un movimento che il kit non rende mai.

### 1. «Se il tab non ha animazione, togliamolo»

Fatto. La scheda `Transient feedback` perde la metà tab e diventa **`Motion / Popover`**, che
è l'unica delle due che il kit anima davvero (`.fade` di Bootstrap, 0,15s linear). La misura
che l'aveva giustificata — l'indicatore è un `::after` sul `<li>` attivo senza `transition`, e
i `.tab-pane` del kit non portano **mai** `.fade` — non va persa insieme alla scheda: è la
prima voce del blocco nuovo.

> **Togliere una scheda toglie anche la prova che l'ha resa sbagliata.** L'assenza va scritta
> dove qualcuno la ritrovi, altrimenti la si riscopre costruendola una seconda volta.

### 2. Il cursore del ripple, e perché l'ultimo del ciclo sembrava più naturale

L'osservazione era esatta e conteneva la diagnosi. Con sei tap, ogni `TRANSLATION_X` andava
`(b+0,15) = 0 → (b+0,7) = −100` e il keyframe successivo era quello del **tap dopo**, a
`b+2,25 = 0`: fra 0,7 e 1,6 — cioè mentre il cursore era ancora visibile — Figma lo
interpolava **all'indietro**. L'ultimo tap non aveva un keyframe successivo, quindi restava
fermo: per questo era l'unico che si vedeva bene.

Rimedio generico, applicato a tutti i cursori della sezione: dopo la fine del gesto una
**tenuta** al valore raggiunto, e il ritorno a zero diventa uno scatto di un millesimo mentre
l'opacità è già 0. **Sei cursori su sedici** avevano la deriva — ripple, i tre di
`Carousel variants`, back-to-top e lo scroll dello sticky: cioè esattamente quelli con più di
un gesto. Gli altri dieci ne hanno uno solo e l'ultimo keyframe li teneva fermi per costruzione.

> **Un difetto che si vede su N−1 casi su N e non sull'ultimo non è casuale: la differenza fra
> l'ultimo e gli altri è che dopo di lui non c'è niente.** Nell'interpolazione di keyframe il
> valore fra due keyframe non è «quello che hai scritto», è la retta fra i due — e l'ultimo
> keyframe è l'unico che tiene.

### 3. Mouse contro touch: misurato, e non si costruisce

La domanda è se distinguere puntatore e dito abbia senso «per l'hover». Due misure sul kit
rispondono di no:

- **`@media (hover: hover)`, `(pointer: coarse)` e `(pointer: fine)` non compaiono mai** in
  `core.css`. Il kit non si ramifica sul dispositivo di input.
- **Nessuno stato `:hover` è animato**: zero regole `:hover` che dichiarino una `transition`,
  e zero selettori che dichiarino una `transition` e abbiano anche una variante `:hover`
  (censimento sui blocchi di regola di `core.css`). Ogni cambiamento di hover in questo kit
  è istantaneo.

Quindi una distinzione mouse/touch su Motion modellerebbe una differenza che il kit non ha —
lo stesso difetto dell'indicatore di tab che scivolava. **Quello che paga è un'altra cosa: che
il glifo corrisponda al gesto**, ed è il punto 4. È leggibilità, non fedeltà.

### 4. Lo sticky header si scorre, non si tocca

Il cursore era il solito pallino da tap. Sostituito con un **mouse con la rotella**, e alla
seconda passata portato alla forma standard su rilievo dell'utente: **40×60** (contro i 32×32
dei pallini da tap), corpo 36×56 raggio 18 con tratto 2, rotella 4×12; **il mouse resta
fermo**, centrato nel viewport, e a muoversi è solo la rotella — tre passate in giù mentre la
pagina scorre, ferma nell'attesa, tre in su al ritorno.

> **Un glifo che si sposta insieme a ciò che indica non indica niente.** Nella prima versione
> il mouse portava la stessa traslazione della pagina: leggibile come «qualcosa scende», non
> come «qualcuno scorre». L'indicazione standard è l'opposto — il dispositivo è il punto fermo
> e il movimento è tutto nella rotella.

### 5. Il campo di form: caret e sottolineatura

Misure dal DOM su `form-01` (`.form-group.form-group-abs`): input **40 alto**, `padding: 0 8`,
`border-bottom: 1px #909194`; al focus **`border-width: 2px`** e **`border-color: #0047bb`**
(`core.css:4949-4954`), con la sola transizione di *colore* (0,15s, da Bootstrap) e lo
spessore che scatta. La label flottante va anche a **`left: 0`** (`core.css:4874`), non solo
in alto.

Corretti: il caret stava a **16px dal bordo e 3px sopra il campo**, ora è a `padding-left: 8`
e centrato nei 40; la sottolineatura era **`#595959` letterale** ed è `#909194`, con la
transizione al focus che la porta a 2px `#0047bb` **crescendo verso l'alto** — in CSS il bordo
sta dentro il box e il fondo non si muove, quindi in Figma servono due tracce, `HEIGHT` e
`TRANSLATION_Y = −1`.

### 6. I −24px del drawer mobile: dichiarati, mai resi

Il kit scrive `width: calc(100vw − 24px)` (`core.css:12834`) — ma **la riga immediatamente
precedente è `width: 100% !important`**, e vince. Misurato dal DOM su `menu`: a 414 il drawer
rende **414**, a 768 e 1334 rende 548 con padding `84/24/24/48` (a xs `60/0/24/24`). Il nodo
Figma era largo giusto e **nominato sbagliato**; ora il nome dice quale delle due righe rende.

> **Un `!important` messo sulla riga sbagliata è un difetto che si legge come una feature.**
> Chi legge il CSS trova il `calc`, ci crede, e modella 24px che nessuno vede.

### 7. L'hero: la righina nera, e le frecce che il kit ha davvero

Il riempimento dei due indicatori partiva da **1px** e lasciava una scaglia scura nel dot
vuoto: portato a 0 nei keyframe **e nello stato statico** (Figma accetta 0,01, che è
invisibile).

E le frecce: la nota che avevo scritto in `CLAUDE.md` — *«nel kit le frecce non si rendono
affatto»* — riguardava **`.hero-h-scroll-controls`**, un altro contenitore. `.hero-arrows`
esiste, e il DOM lo dimostra: **36×36, raggio 4, fondo trasparente, a 8px dal bordo,
`top: 40px`** — reso a **414 e a 1334**, spento a 768 e 1024 da **tre media query strette**
(`768-818`, `992-1042`, `1200-1250`, `core.css:7475-7492`). Una partizione non contigua, e la
banda su cui avevo misurato la prima volta cadeva dentro una delle tre.

La scheda ora mostra **due transizioni con innesco diverso**: a 4s la pressione della freccia
destra — con l'indicatore che **riparte da zero a metà corsa**, che è ciò che fa slick
riavviando l'autoplay — e a 13s la transizione automatica dopo un'attesa piena di 8s. Il
gruppo torna a **14s**, e il conto chiude: `4 + 1 + 8 + 1 = 14`, quindi l'ultima transizione
finisce esattamente sul punto di loop, con la slide A e i due indicatori a zero.

> **Con due slide il loop chiude solo se le transizioni sono in numero pari E l'ultima cade
> sulla fine della timeline.** A 18s con due transizioni entrambe le attese erano costrette a
> 8s, cioè entrambe automatiche: la pressione manuale non era esprimibile. Accorciando a 14 le
> attese diventano 4 e 8 e il caso manuale entra senza inventare un tempo. *La durata della
> coorte non è un parametro estetico: decide quali casi la scheda può mostrare.*

⚠ E la conseguenza da non dimenticare: tornando da 18 a 14 vanno **disfatti i riempimenti**
aggiunti per i 18 — 8 cicli di ripple, la quarta passata dei caroselli, la coda della tracking
bar. Restare oltre la durata non dà errore: la traccia viene semplicemente troncata e il nodo
resta all'ultimo valore raggiunto, poi salta al loop. Guardia in coda al giro: **zero keyframe
oltre la durata su tutti e tre i gruppi**, e l'ultimo keyframe di ognuno cade esattamente sulla
sua durata (14 · 40 · 5,8).

### 8. Il regime «Risposta» si contraddiceva

Titolo *«sotto il mezzo secondo»*, nota *«≤ 0,6s … sopra i 500ms si percepisce come attesa»*.
Verificato: **lo 0,6s è vero** — è il carosello Bootstrap di `content-hero-double-01`, l'unica
pagina del kit che usa `.carousel` invece di slick. **Lo 0,5s no**: le due occorrenze in
`core.css` sono l'icona delle frecce dell'hero (`:hover` cambia solo `cursor`) e il pannello
del drilldown (le funzioni che lo aprono sono commentate) — due transizioni senza bersaglio.
E il terzo 0,6s, quello di Bootstrap sulla progress bar, **il kit lo riscrive a 0,1s**.

Titolo → **«Risposta — la transizione fra due stati»**, banda → **0,1 – 0,6s**, scala →
`0,1 · 0,15 · 0,2 · 0,25 · 0,3 · 0,35 · 0,4 · 0,6`, e la soglia percettiva resta scritta
insieme all'unico valore del kit che la supera.

> **Quando un fatto misurato contraddice una regola scritta, si scrive il fatto e si nomina
> l'eccezione — non si aggiusta il numero per far tornare la frase.**

---

## §17 — Due bordi e due sovrapposizioni (26/08)

Rilievo dell'utente, uno screenshot: il titolo `Risposta — la transizione fra due stati`
scritto **sopra** le card del blocco `Durate`.

**Il numero l'avevo già calcolato e l'ho archiviato.** Nel censimento dei blocchi fatto un'ora
prima c'era scritto, riga per riga, `Fondamenta — Durate 993–1472` e
`Risposta — … 1424–4995`: **48px di sovrapposizione**, e nel mio ragionamento la frase era
«overlapping? … Let me not trust». Il gate di igiene di `CLAUDE.md` elenca al punto 4 *«zero
sovrapposizioni fra fratelli»* — avevo la regola e avevo il numero, e non ho eseguito il
controllo.

Censimento completo dei gutter della sezione:

| fra | gap |
|---|---|
| Motion instructions → Easing | 40 |
| Easing → Durate | 40 |
| **Durate → Risposta** | **−48** |
| Risposta → Ingresso e uscita | 27 |
| **Ingresso e uscita → Ambiente** | **−8** |
| Ambiente → Dichiarato e non reso | 27 |

Due sovrapposizioni e tre gutter diversi: i blocchi non erano impilati da una regola, erano
stati **posati a mano** e le altezze sono cresciute sotto — `Risposta` quando ne ho riscritto
la nota lunga, `Ingresso` quando la didascalia dell'hero si è allungata. Ri-impilati i sei
blocchi di contenuto con gutter **40** uniforme (l'unico valore pulito già presente): gap
`40 · 40 · 40 · 40 · 40`, **zero sovrapposizioni**.

> **Un numero che contraddice un invariante non si spiega, si verifica.** «Overlapping?» seguito
> da «non mi fido di questo conto» è la forma in cui un difetto misurato sopravvive: il costo di
> guardare era una riga di aritmetica, il costo di non guardare è stato che l'ha visto l'utente.
> *Un gate citato non è un gate eseguito* — questa volta non era nemmeno citato: era calcolato.

> **E la causa non era la posa, era il modello.** Una SECTION non ha auto-layout, quindi la
> colonna dei blocchi è una convenzione che nessuno applica: ogni volta che un blocco cresce, i
> successivi vanno rispostati a mano. Finché resta così, il controllo dei gutter va rifatto
> **dopo ogni scrittura che cambia un'altezza**, non a fine giro.

### Il secondo difetto, che si vedeva nello stesso ritaglio

Guardando la giunzione appena riparata: i tre blocchi **`Fondamenta —`** allineavano il titolo a
**80** e i tre **regimi** a **104** — insieme al titolo della sezione, che è il bordo vero.
Preesistente (`Easing` e `Durate` erano già così, e l'appendice l'ha ereditato clonando
`Durate`), quindi nessuna misura di questo giro poteva trovarlo: due famiglie internamente
coerenti, due bordi sinistri sulla stessa tavola.

Portato il padding orizzontale dei tre `Fondamenta` da 40 a **64**: nove titoli su nove a 104,
altezze invariate (468 · 479 · 429), nessun testo che va a capo diversamente.

Corretto per strada il titolo del regime Ambiente, che diceva **«non finisce»** mentre il frame
dichiara «non finisce mai».


---

## §18 — Un cursore ancorato alla card perde la mira a ogni riflusso (26/08)

Rilievo dell'utente: *«popover si è spostato (ora è centrato) ma il cursore no»*. Esatto, e la
causa vale per tutti e diciassette: **ogni cursore è un figlio `ABSOLUTE` della card con x/y
scritti a mano**, mentre il bersaglio vive dentro `esempi`, che è auto-layout. Qualunque cosa
faccia riflusso — centrare il contenuto, una didascalia che guadagna una riga — sposta il
bersaglio e lascia il cursore dov'era. **Non fallisce niente**: l'animazione continua a girare,
il cursore si muove, e semplicemente indica il vuoto.

Il controllo che li trova tutti in un colpo non ha bisogno di sapere quale sia il bersaglio:
si proietta il **punto d'arrivo** (centro a riposo + la prima traslazione non nulla) e si
prende il **nodo più piccolo che lo contiene**. Se è un bottone, una freccia, un innesco, va
bene; se è lo sfondo della card o il contenitore, il cursore è fuori mira.

Su 17 cursori, **due**:

| cursore | atterrava su | causa |
|---|---|---|
| `Popover · popover` | 244px a destra dell'innesco | il centraggio di `esempi` dopo la rimozione dei tab |
| `Hero carousel · arrow tap` | `FRAME Slide outgoing` | la didascalia cresciuta di una riga **nella stessa chiamata** in cui avevo calcolato la posa |

Riportati sul bersaglio ricalcolando la posa dall'`absoluteBoundingBox` **vivo**: centro a
riposo = centro del bersaglio − traslazione. Dopo: **zero fuori mira**.

> **La posa di un cursore non si scrive, si deriva.** Un numero copiato da una lettura fatta
> prima di una scrittura è stantio nel momento in cui lo scrivi — e qui l'ho fatto nella
> **stessa chiamata**: ho calcolato la posizione della freccia, poi ho allungato la didascalia,
> e la card è cresciuta di 20px sotto il valore che avevo appena fissato. Lo scarto era
> esattamente una riga di testo.

### Il mouse dello sticky header a lato

Secondo rilievo: portarlo di fianco al contenuto invece che sopra. Collocato nel **corridoio
fra il bordo destro delle righe di pagina e il bordo del viewport** — calcolato dai figli, non
scelto a occhio: `x = destra delle righe + (viewport − destra − larghezza)/2`, e centrato in
verticale sulla banda delle righe. Restano 15px per lato.

---

## §19 — Il giro dei rilievi minuti (26/08)

Sei rilievi dell'utente in fila. Nessuno muove un'altezza; il cancello che li trova è
guardare, e in un caso **guardare il fotogramma fermo**.

### La freccia del popover: era sotto l'icona

Era un **fratello** del popover con una traccia d'opacità propria, e stava **prima**
dell'innesco nell'ordine dei figli: essendo il popover uno strato flottante, la punta finiva
**dietro il disco bianco della ⓘ**. Ora è **figlio del popover** (quindi eredita la
dissolvenza, senza traccia propria), il popover è in coda ai figli del viewport (cioè in cima),
`clipsContent: false` perché la punta sporge, e la punta è sovrapposta di 1px al corpo per non
lasciare la cucitura di antialiasing.

> ⚠ **Un nodo ruotato ha `x`/`y` sull'origine NON trasformata.** La punta è un `POLYGON`
> ruotato di 180°: scrivendole `x = 92` la scatola resa finiva a 76, cioè spostata di
> esattamente la sua larghezza. Si posa **per delta sulla scatola resa**
> (`x += desiderato − absoluteBoundingBox`), mai scrivendo la coordinata calcolata. E la
> rilettura di `absoluteBoundingBox` **nella stessa chiamata della scrittura è stantia**:
> conferma il valore vecchio, quindi il controllo va fatto in una call pulita.

### I −24px del drawer: non li avevo risolti, li avevo documentati

Rilievo dell'utente, giusto. Il nodo era **296 in un viewport da 320**, cioè modellava proprio
il `calc(100vw − 24px)` che il kit **non rende** — lo batte il `width: 100% !important` che lo
precede. Portato a **320**, e il difetto del kit è ora una voce in
`CENSIMENTO.md` §«Difetti del kit da segnalare al team», che è il posto dove i difetti del kit
vivono. *Rinominare un nodo non è correggerlo, e una nota sulla tavola non è una segnalazione.*

### «Dichiarato e non reso»: via

Decisione dell'utente. Sulla tavola sta solo ciò che il kit rende — la stessa direttiva che nel
giro 3 aveva già fatto togliere una nota analoga, e che avevo disatteso ricostruendola. Le nove
misure restano dove servono: qui e in `CLAUDE.md`.

### «Niente:» non era un innesco

I tre sottotitoli d'ambiente cominciavano con *«Niente: parte al caricamento…»* — un buco
riempito con una parola, che si legge come una frase rotta. Un innesco ce l'hanno tutti e tre:
**il caricamento della pagina** per le due animazioni di sfondo, **il passo che diventa attivo**
per il lampeggio dello stepper. Il «non finisce» è del meccanismo, non dell'innesco, e sta nella
metà giusta della didascalia.

### I dot dei caroselli: un'ellisse dove il vendor dà una pillola, e un reset che non esiste

`accessible-slick-theme.css:158-183` non lascia margine: `.slick-dots li button` è
**16 × 13,2 con `border-radius: .825rem` = 13,2**, bordo `1px #909194`, fondo bianco; l'attivo
è **28** con fondo e bordo `#0047bb`; `li { margin: 0 8px }` → **gap 16**. E **non c'è nessuna
`transition`**: il cambio è **istantaneo**.

Da lì entrambe le osservazioni:

- *«bruttini con quell'ellisse»* — erano `ELLIPSE`, e un'ellisse allargata a 20×8 è una lente,
  non una pillola. Rifatti come `RECTANGLE` con raggio metà altezza.
- *«comportamento strano al reset»* — la larghezza era animata fra keyframe lontani, quindi fra
  una slide e l'altra il dot **tornava indietro interpolando** per tre secondi. Ora il cambio è
  discreto (uno scatto di un millesimo), come nel vendor.

Con tre dot solo il secondo e il terzo si spostano quando l'attivo cambia (il totale resta 92):
la posizione è una `TRANSLATION_X` discreta di −12, non un riflusso di auto-layout — che in
riproduzione non è garantito.

> **`applyManualKeyframeTrack` accetta `{type:'INDEXED_ITEM', collection:'strokes', index:0}`.**
> Il messaggio di validazione elencava solo `fills` ed `effects`; provato, funziona — e serve,
> perché nel kit il dot attivo cambia **fondo e bordo** insieme.

### Il ripple: tre differenze, e la più vistosa si vedeva a fermo

L'utente non sapeva dire cosa, «perché è un'animazione molto rapida». Erano tre, e nessuna nei
numeri dei keyframe (che erano già esatti: `scale 0→1,5`, `opacity 0→0,6@3%→0`,
`border-width 20→0`, 1100ms out-quart, `strokeAlign INSIDE`, bottone che ritaglia con
`.btn { overflow: hidden }`):

1. **Lo stato a riposo.** `.ripple` ha `opacity: 0` nella regola base; il nodo Figma stava a
   **1**, quindi a tavola ferma c'era un arco bianco da 20px **sopra l'etichetta**.
2. **L'ordine di disegno.** `poste-it.js:583` appende lo `<span class="ripple">` come **ultimo
   figlio** del `.btn`: essendo assoluto dipinge **sopra** il testo. In Figma stava per primo.
3. **L'origine.** `relX`/`relY` vengono dal puntatore: il ripple nasce **dove si clicca**, non
   al centro. Spostato a un punto plausibile del bottone, col cursore che ci atterra sopra —
   suggerimento dell'utente, e più fedele.

E il primo ha aperto un censimento: **stato a riposo contro primo fotogramma**, su tutta la
sezione. **18 nodi disallineati** — il ripple, il modal e il suo backdrop, i due overlay dei
drawer, tutte e dieci le bolle, il bottone back-to-top, il cursore di scroll, l'immagine in
entrata dell'hero. Tutti mostravano, a tavola ferma, uno stato che nel kit non si vede finché
non lo si innesca.

> **Un fotogramma fermo è uno stato, e va confrontato come tutti gli altri.** Il controllo è di
> due righe — `node.opacity` contro il valore del primo keyframe della sua traccia `OPACITY` —
> e nessuna misura di geometria, nessun censimento dei legami e nessun confronto di keyframe
> poteva trovarlo: i valori animati erano tutti giusti.

### Cancello

Blocchi: gutter `40 40 40 40`, zero sovrapposizioni, nove titoli su nove a 104. Keyframe: zero
oltre la durata sui tre gruppi, ultimo esattamente su 14 · 40 · 5,8. Cursori: **17 su 17** sul
bersaglio, **zero derive** su traslazione e opacità. Stato a riposo: **zero disallineati**.

### §19-bis — I due strati della tavola, che avevo invertito

Rilievo dell'utente, in due tempi: prima *«sul ripple … era meglio quando era in b/n così non
si confondeva»*, poi — dopo che avevo messo **i cursori** in bianco e nero — *«parlavo degli
elementi UI in b/n, non del cursore che andava bene blu!!»*.

Aveva ragione, e la lettura giusta rende ovvio tutto il resto. La tavola Motion ha **due
strati**:

| strato | che cos'è | colore |
|---|---|---|
| **UI simulata** | i finti bottoni, card, pannelli, dot, campi | **scala di grigi** |
| **annotazione** | i cursori, le curve di easing, le didascalie e i loro rimandi | **blu** |

Il blu è il colore di ciò che **parla della** pagina, non di ciò che **è** la pagina. Io li
avevo scambiati tutti e due nella stessa sessione: avevo colorato la UI coi valori veri del kit
(il bottone `#0047bb`, il dot attivo `#0047bb`, il lampeggio `#0047bb`, la pista del toggle
`#dae2ff`, la sottolineatura al focus `#0047bb`) e poi, per togliere la confusione che ne
nasceva, avevo tolto il blu **all'annotazione**.

> **Su un wireframe la fedeltà di colore non è fedeltà, è rumore.** Quelle card grigie non sono
> le card vere e nessuno lo pretende; dipingere di blu il solo bottone perché nel kit è blu non
> avvicina la tavola al kit — la rende incoerente con sé stessa, e mangia il colore che serviva
> a distinguere l'annotazione. **Il colore vero sta nella didascalia**, dove è verificabile:
> «background-color #0047bb ⇄ #fff», «pista 0,3s ease #e2e2e6 → #dae2ff». La forma porta il
> movimento, il testo porta il valore.

Rimessi: 17 cursori in blu (`#0047bb` al 20% con tratto 2px, e il mouse dello sticky header con
tratto e rotella blu); e in grigio il bottone del ripple, i sei dot dei due caroselli
(93 keyframe rimappati), il lampeggio dello stepper (40), la pista e il pomello del toggle (7),
la sottolineatura al focus (1). Censimento finale: **zero blu sulla UI simulata**, e gli unici
sei vettori blu che restano sono le curve del blocco `Easing`, cioè annotazione.

> **E il ripple in bianco e nero è diventato PIÙ fedele, non meno.** Il kit ha due casi: bianco
> sui bottoni colorati, e **`#5d5e61` su `.btn-default` dentro `.concept-b`/`.panel-cards-trendy`
> non in `mode-dark`** (`core.css:745-748`). Un bottone chiaro con l'anello grigio non è una
> concessione al wireframe: è la seconda riga del CSS.

Sul ripple, la seconda richiesta: il cursore restava acceso per metà animazione. Ora la
dissolvenza chiude a **b+1,15**, cioè 0,15s dopo la fine del tocco e appena dopo la partenza
dell'anello (b+1), invece di b+1,6.

### §19-ter — Il ritorno a riposo va fatto al buio, e «al buio» lo dice l'opacità

Terzo rilievo sullo stesso cursore: *«c'è ancora qualcosa che non va sul cursore di card
scroll»*. C'era, ed era **la mia correzione precedente**.

La prima guardia contro la deriva usava come àncora *«il keyframe successivo che torna a
zero»*, e ci metteva la tenuta un millesimo prima. Su `forward tap` quel keyframe stava a
**4,15** — che è **esattamente l'istante in cui l'opacità torna a 1**. Risultato: il cursore
**riappariva sulla freccia**, si teletrasportava a riposo e rifaceva il viaggio. Un difetto
peggiore di quello che avevo corretto, e con la stessa firma: un movimento che non c'entra col
gesto.

> **La finestra invisibile è un fatto della traccia OPACITY, non della distanza fra due
> keyframe.** «Il buco è lungo» è un *proxy* della cosa che serve sapere — *«qui il cursore non
> si vede»* — e un proxy sbagliato mette lo scatto nel punto peggiore possibile. L'àncora giusta
> è il **primo istante in cui l'opacità raggiunge 0** dopo il gesto.

Ora ogni cursore ha la stessa forma: `rest → target` (il gesto), **tenuta sul bersaglio fino
allo spegnimento**, scatto di un millesimo a riposo, e poi piatto fino alla comparsa successiva.
Esempio, `forward tap`:
`0,1=0 · 0,45=56 · 0,9=56 · 0,901=0 · 4,15=0 · 4,5=56 · 4,95=56 · 4,951=0 …`

**E la guardia va riscritta con lo stesso criterio**, perché quella vecchia — «segnala i tratti
più lunghi di 1,2s» — lasciava passare la deriva del cursore della freccia hero, che dura 0,9s.
La regola che tiene non ha soglie:

> **Un tratto il cui valore torna a 0 deve essere uno scatto di ≤2ms, e i suoi due estremi
> devono stare a opacità ≈0.** Tutto il resto è un gesto, e un gesto finisce su un bersaglio,
> non a riposo.

Con quella: **5 cursori corretti** (ripple, i tre del carosello, back-to-top) più quello della
freccia hero che la soglia vecchia non vedeva, e ogni gesto rimasto appeso chiuso dallo
spegnimento. Due keyframe erano finiti a **14,001** su un gruppo che dura 14 — riportati dentro
invece che persi, perché oltre la durata la traccia si tronca in silenzio.

Cancello finale: gutter `40×5`, un bordo solo a 104, **zero** keyframe oltre la durata (ultimo
esattamente su 14 · 40 · 5,8), **zero** ritorni lenti, **zero** scatti visibili, **zero** stati
a riposo disallineati.

---

## §20 — I sei commenti aperti su Foundations (26/08)

Letti dalla REST (`GET /v1/files/:key/comments`, l'unico posto dove stanno: né il Plugin API né
gli strumenti MCP li espongono — verificato, `fetch` non esiste nel sandbox del plugin e
`figma` non ha nessuna chiave di commenti). **475 commenti, 362 radici, 77 aperte**; proiettando
i pin sui nodi, **sei** cadono su Foundations, tutte del 26/08.

### 1 · Color — «mettiamolo a parte» (campione `focus` nella rampa arancione)

`color/orange/focus` = **`#E47701`**, l'anello di focus del kit (`outline: 3px solid`,
`core.css:1367`). Non è un gradino di una scala: è un valore singolo con un ruolo proprio, e
stava fra il 95 e il 20 della rampa.

**Chiusa dall'utente, e la sua soluzione è migliore della mia.** Io avevo costruito una riga
`Ramp — Fuori scala` per ospitare il campione; l'utente l'ha tolta. Ha ragione: quel valore
**è già documentato** dove conta, nel gruppo **Semantic — Accessibilità**, dove la riga
`color/accessibility/border/focus` risolve `→ color/orange/focus  #E47701`. Un campione
primitivo per un valore il cui unico ruolo è già in tavola è un **doppione**, e una riga intera
per un campione solo è peggio del difetto che correggeva.

⚠ Stessa forma, e ora si sa come si chiude: **`Ramp — White`** mescola il numerico `100` con
`overlay-80`/`overlay-90` — che però *non* hanno un semantico che li documenti altrove, quindi
lì il campione serve.

### 2 · Color — «il purple non mi sembra sia usato nel kit… se confermi, lo togliamo»

**Confermato, e tolto.** Censimento su **tutto** il kit (CSS, markup, JS, SVG — non solo i
fogli di stile, perché i fondi di Concept B sono gradienti dentro asset): `#9200DC` **non
compare mai**. Gli unici viola del kit sono tre, tutti **editoriali**: `#161684` dentro
l'illustrazione `ico-cloud-raccomandata`, e `#7f00d9`/`#580097`, i due stop di
`bg-gradient-7f00d9-580097.svg` (fondo PosteMobile) — e i gradienti sono già un'esclusione
dichiarata di questa tavola.

E il ruolo che lo consumava modellava una cosa che il kit non ha: **`::selection` è un FONDO
`#EEDC00` con testo `#1A1C1E`** (`core.css:649-657`), non un bordo. Rimossi il primitivo
`color/purple/30`, il semantico `color/accessibility/border/selection` e le due righe: zero
consumatori fuori da questa tavola (gli unici due legami erano i campioni che li documentavano).

⚠ **Aperta, e non costruita di mia iniziativa**: il kit *ha* `::selection`, quindi un ruolo
`color/accessibility/background/selection` → giallo sarebbe fedele. Decisione di chi possiede
il sistema.

### 3 e 6 · Radius e Stroke — «avvicinare queste label»

Il badge `RESPONSIVE` finiva al bordo destro della riga, a ~700px dal valore che qualifica,
perché la cella del valore era **`FILL`** e si mangiava lo spazio. Portata a **`HUG`**: il badge
ora sta 12px dopo il valore. Tre righe in tutto (2 su Radius, 1 su Stroke) — l'inizio della
colonna del valore non si muove, perché la colonna del nome è `FIXED 280`.

### 4 · Spacing — «se questi non sono responsive perché sono nella sezione utility responsive?»

Perché il blocco teneva **sette costanti e trentatré rampe sotto un titolo solo**, e il titolo
diceva «responsive». Il blocco si chiama ora **`Utility`**, l'introduzione distingue i due
gruppi, e le sette costanti hanno la loro etichetta di ruolo (`Costanti · lo stesso valore a
ogni banda`) con la stessa forma che il blocco semantico usa già. Le rampe l'avevano già
(`sotto-intestazione rampe`, con le colonne XS/SM/MD/LG): l'etichetta che avevo aggiunto lì era
un doppione, ed è stata tolta.

### 5 · Spacing — il check, e la mediazione da dichiarare

**Check**: **18 token semantici** `spacing/(padding|gap)/*` più `spacing/margin`, e **tutti
hanno consumatori** — nessuno morto, nessuno sulla tavola che il file non usi. `spacing/margin`
da solo ha **1270** legami di nodo.

**Mediazione**, ora scritta nell'introduzione del blocco: *il kit ha `padding` e `margin`, Figma
ha `padding` e `gap`, e non si corrispondono uno a uno.* Il padding passa diretto; il `gap` di
Figma **in CSS non esiste** (nel kit la distanza fra elementi in fila è un `margin` del figlio o
il gutter della griglia); il `margin` del kit **in Figma non esiste** e diventa padding del
contenitore **oppure** gap della riga — e la scelta ha una regola, non è di gusto: **se il nodo
che emette il margine dipinge, il padding cadrebbe dentro la vernice**, quindi il portatore è il
padding del nodo adiacente. Più il fatto che due margini adiacenti in CSS **collassano** e in
auto-layout **si sommano**: dove il kit li fa collassare si scrive `max(a,b)`, non `a+b`.

> **Un commento che chiede «confermi?» chiede una misura, non un'opinione** — e la misura va
> fatta col perimetro giusto. Il grep sui soli CSS diceva «zero viola in tutto il kit», ed era
> una risposta sbagliata data con sicurezza: i viola ci sono, in tre asset. La risposta giusta
> non è «non c'è», è **«c'è in tre punti, tutti editoriali, e nessuno è un colore di UI»** —
> che porta alla stessa conclusione ma la regge.

> **Un pin non dice di cosa parla.** `client_meta` dà un `node_id` (quasi sempre il frame di
> sezione) e un `node_offset`: si proietta il punto e si prende **il nodo più piccolo che lo
> contiene**. Su sei commenti, sei bersagli diversi da quello pinnato.

> **Prima di ricostruire qualcosa che è sparito, chiedi PERCHÉ è sparito.** La riga
> `Ramp — Fuori scala` è stata creata, confermata dal log della scrittura, e alla rilettura in
> chiamata pulita non c'era più. Ho letto la sparizione come una scrittura persa — il file ha
> più di un autore, è successo altre volte — e l'ho ricostruita. Era invece una **decisione
> dell'utente**, che l'aveva tolta perché il campione era un doppione. Ricostruendo ho disfatto
> una scelta, e la diagnosi «scrittura persa» me l'ha resa invisibile: *un'ipotesi che spiega la
> sparizione non è una ragione per annullarla.* Il costo di chiedere era una riga.

### §20-bis — Ricontrollo dei sei, e il sommario che ripeteva la parola contestata

Ri-letta la REST a fine giro: **475 commenti, 362 radici, 75 aperte**, e su Foundations ne
restano **quattro**, su tre nodi — esattamente i quattro che avevo lavorato senza chiuderli.
Le altre due (il viola, il `focus` fuori scala) **non sono più nell'elenco delle aperte**: i
loro nodi sono stati cancellati e i thread risolti. Quindi «sei lavorati» e «quattro aperti»
sono lo stesso insieme visto in due momenti, non due conti in disaccordo.

| commento | nodo | stato verificato nel file |
|---|---|---|
| «avvicinare queste label» | `15824:14` Radius | badge `RESPONSIVE` a **HUG**, x 381 e 419 dentro `Contenuto` (era spinto a ~1100) |
| «avvicinare» | `15824:15` Stroke | idem, x 621 |
| «se questi non sono responsive perché sono nella sezione *utility responsive*?» | `15824:13` Spacing | blocco rinominato **`Utility`**, role-label `Costanti · lo stesso valore a ogni banda` prima dei sette |
| «fai un check che siano gli unici usati… mediazione padding+margin ⇄ padding+gap» | `15824:13` Spacing | censimento dei consumatori scritto in `15749:116`, con la mediazione dichiarata |

> **Rinominare il blocco e lasciare il sommario è correggere l'esempio e non la categoria.** Il
> cappello della sezione diceva ancora *«…e utility responsive»* — cioè **la parola esatta del
> commento**, e la prima riga che si legge aprendo la sezione. Chi riapre il thread la trova lì
> e conclude, giustamente, che non è stato fatto niente. Corretto in `Scala primitiva, token
> semantici (padding · gap · margin) e **utility**.`; il conteggio che segue («7 costanti e 34
> rampe») porta già la distinzione. *Quando un commento contesta un NOME, il censimento da fare
> è di tutte le occorrenze di quel nome nella sezione, non del nodo su cui è appuntato il pin.*

**Fuori Foundations, e fuori dalla richiesta**: nella stessa lettura sono comparse **tre radici
nuove del 26/08 su «Pagine di esempio»** (`12603:27577`, `12634:52209`, `14272:107472` — *«mi
sembra ci siano ancora problemi»*, *«sborda ancora»*, *«qui non manca qualcosa?»*, più *«icona
ancora sbagliata»*) e **due su Action** (`15831:1441` bottoni su fondo scuro, `15831:1455` icone
da togliere). Non toccate: sono di un altro perimetro.

## §21 — La sezione Accessibility (26/08)

Direttiva dell'utente: *«aggiungiamo una sezione accessibilità, improntata agli accorgimenti
di design, secondo le regole vigenti e secondo quanto previsto in kit»*. Due criteri, e vanno
tenuti tutti e due: la norma dice **che cosa** va garantito, il kit dice **con che cosa** —
e dove il kit non ha niente non si inventa un token, si dichiara la misura.

**Sezione `Accessibility` 16264:333**, page Foundations, x 11200 (in coda a Motion, gutter
80), 1320 × 3722, otto blocchi. Costruita clonando la shell di `Stroke`, così eredita i
legami (`section/color/surface/default`, `section/padding/*`, `divider/padding/inline`) e le
convenzioni di riga invece di ri-derivarle.

### Lo strumento: `tools/gate/sonda_a11y.mjs`

50 pagine servite e renderizzate a 414 e 1334 col protocollo di `sonda_dom.mjs` (eager,
niente scroll, carosello fermo, transizioni spente **dopo** il carosello). Raccoglie quattro
cose: le coppie testo/fondo **effettive** con conteggio, i bersagli interattivi, l'anello di
focus tabulando 40 volte per pagina, e i corpi di testo resi.

### Che cosa dice il kit, misurato

| | |
|---|---|
| coppie di colore rese | **34**, nessuna sotto AA; 25 anche AAA, 9 ferme ad AA |
| coppia più stretta | `color/text/accent` su `color/display/surface/brand` — **5,68** |
| bersagli | **4.194**, di cui 1.356 sotto 24×24 → 1.092 in linea, 264 spaziati, **0 bocciati** |
| anello di focus | **1.984 tabulazioni, 0 senza anello**; 3px `#E47701`, quattro portatori |
| nome accessibile | **213 controlli su 213**: 206 `<label for>`, 7 `aria-*`, zero senza |
| link rapidi | `nav#skiplink` con tre voci su **55 pagine su 55** |
| alternative testuali | 198 `<img>`: 180 descrittive, 17 `alt=""` decorative, 1 senza (il segnaposto di rete) |
| `h1` | 48 pagine con uno, 5 con due, 1 con nessuno |
| corpi di testo | 12 · 13,6 · 14 · 16 · 18 · 20 · 22 · 24 · 28 · 32 · 36 · 40 · 48 |

### Le cinque lezioni del giro

> **Il testo per soli lettori di schermo non è un difetto di contrasto, e senza una guardia
> che lo escluda la sonda ne inventa cinque.** Il kit lo produce in tre modi — puntino slick
> (`font-size:0; color:transparent`), etichetta della freccia (`.slick-sr-only`), `.sr-only`
> di Bootstrap (`clip: rect(0,0,0,0)`) — e tutti e tre danno una coppia colore==fondo, cioè
> **rapporto 1,00**: il numero più allarmante possibile, su testo che SC 1.4.3 esclude
> esplicitamente. La guardia esiste solo se dichiara **che cosa ha scartato**: senza il
> campione degli esclusi non è falsificabile, ed è come non averla.

> **SC 2.5.8 ha due esenzioni, e senza di loro il verdetto si ribalta.** Contando la sola
> scatola, 1.356 bersagli su 4.194 sono «troppo piccoli» e il rapporto chiede di ridisegnare
> ogni carosello del kit. Con l'esenzione **in linea** (1.092) e quella di **spaziatura** —
> un cerchio di 24 centrato sul bersaglio che non tocca quello del vicino (264, i puntini:
> 16 di larghezza e 16 di gap fanno 32 fra i centri) — i bocciati sono **zero**. Le esenzioni
> non sono cavilli: sono parte del criterio, e un censimento che le ignora produce un numero
> falso con l'aria di essere rigoroso.

> **L'anello di focus non sta sull'elemento che ha il fuoco, e cercarlo lì produce difetti
> che non esistono.** Il kit lo mette su **quattro** portatori: l'elemento stesso (1.936 su
> 1.984), il suo `::after` (18 — `a.stretched-link` ha `outline:none` perché l'anello va sulla
> lastra che copre la card), il `<label>` **fratello** (15) e lo `<span>.lever` (9), perché
> checkbox, radio e switch sono `opacity: 0` e il segnale deve andare su ciò che si vede. Tre
> letture successive hanno accusato il kit di 9, 20 e 10 controlli «senza anello»: erano tutte
> e tre la mia sonda. *Il portatore lo decide chi si vede, non chi ha il fuoco.*

> **Un anello dell'user-agent su un nodo invisibile ha larghezza e colore, e vince la ricerca
> del portatore.** `auto 5px rgb(16,16,16)` su un `input` `opacity:0` è un anello che nessuno
> vedrà mai, e senza una guardia sulla resa (nodo **e antenati**) batte il portatore vero
> prima ancora che lo si guardi. È il gemello del `clipsContent` che tagliava le ombre altrui:
> una proprietà che si legge bene e non disegna niente.

> **Ho letto un fotogramma della transizione, di nuovo — e questa volta con il cascade
> davanti.** `getComputedStyle` sull'etichetta di una checkbox a fuoco dava `solid 0px
> currentColor` mentre `CSS.getMatchedStylesForNode` elencava `outline: #e47701 solid 3px`
> applicato: il valore stava interpolando da 0 a 3, e il numero intermedio era plausibile.
> Ha chiuso la questione il **campionamento pixel** — 1.626 pixel arancioni attorno
> all'etichetta. *Quando la cascata e il valore calcolato non concordano, non ha ragione
> nessuno dei due: si guarda il raster.*

E una trappola di strumento, nuova: **in Chromium recente anche una `CSSStyleRule` ha
`cssRules`** (lista vuota, per il CSS annidato). Uno scanner che discrimina «regola contenitore
vs regola di stile» su quel campo **salta ogni regola senza fallire** e risponde «nessuna regola
corrisponde» su un selettore che corrisponde. Si discrimina su `selectorText`.

### Che cosa la sezione contiene, e perché in quest'ordine

Il criterio dell'utente per Foundations — *stare il più possibile alti, categorizzare, poi
fare gli esempi* — qui vale doppio, perché una sezione di accessibilità scritta come elenco di
esempi diventa una checklist e smette di insegnare a decidere.

1. **Il livello di conformità** — WCAG 2.2 AA come riferimento operativo, e il confine: cinque
   cose le decide il design, tutto il resto lo decide il markup e in Figma non ha un portatore.
2. **Le cinque decisioni** — contrasto · focus · bersaglio · movimento · testo che non si vede,
   ognuna col criterio e col meccanismo del kit.
3. **Contrasto** — 11 coppie di ruolo, campione + rapporto + livello.
4. **Focus** — l'anello reso in tre stati, i quattro portatori, il contrasto dell'anello.
5. **Bersaglio** — i puntini col cerchio di esenzione disegnato.
6. **Il testo che non si vede** — nome accessibile, `.sr-only`, link rapidi, `alt`, `h1`.
7. **Movimento e selezione** — SC 2.2.2, SC 2.3.1, `prefers-reduced-motion`, `::selection`.

**Due token nuovi**, e nascono perché il kit ce l'ha: `color/accessibility/surface/selection`
(→ `color/yellow/87`) e `color/accessibility/label/selection` (→ `color/black/10`), cioè la
coppia di `::selection` (`core.css:654`), rapporto 12,10. Chiude la voce lasciata aperta il
26/08. Guardia prima di legare: si verifica che il primitivo valga davvero ciò che il kit
dichiara, altrimenti si rifiuta.

### Il cancello, e il controllo che rende la tabella non falsificabile

Igiene: **zero sbordamenti, zero TEXT senza stile, zero frame che ritagliano, zero nodi
invisibili**; margine `[70, 40, 40, 40]` come le sorelle, gutter di fila 80 su tutte e nove le
sezioni, tutte a `y = 0`.

E un controllo che vale più di tutti: per ognuna delle 11 righe di contrasto si rilegge il
**colore risolto** del campione e del suo «Aa» lungo la catena di alias, si **ricalcola** il
rapporto WCAG e lo si confronta col numero stampato e col livello dichiarato. **11 su 11
tornano al centesimo.** La tabella non può divergere: se qualcuno cambia un token, il campione
si muove e il ricalcolo lo dice.

> **Un difetto trovato guardando, che nessun cancello vedeva.** Un occhiello lungo 348px in
> una colonna da 280 non va a capo — `.doc/eyebrow` è `WIDTH_AND_HEIGHT` — e **invade la
> colonna della prosa**, coprendone l'inizio. Non sborda dalla sezione, quindi il gate di
> igiene lo approva; la convenzione ereditata da `Stroke` regge solo finché le etichette sono
> corte, e nessuno l'aveva mai messa alla prova. Corretti tutti e 29 gli occhielli a `HEIGHT`
> + `FILL`: i corti non si muovono di un pixel, il lungo va a capo.

Residuo dichiarato: gli accenti erano stati scritti come apostrofo (`conformita'`, `e'`,
`piu'`) — 36 nodi corretti e 15 rinominati, zero residui. *Su una tavola pubblicata un accento
sbagliato non è un dettaglio: è la prima cosa che si vede e l'ultima che qualcuno segnala.*

## §22 — Il taglio dei contenuti, le coppie vere, e il contrasto delle tavole (26/08)

Tre rilievi dell'utente nello stesso giro, e il primo smentisce una mia misura.

### 1. «Non credo che le combinazioni di colore elencate siano tutte quelle usate nel kit»

Vero due volte. Ne mostravo **11 su 34**, e il censimento stesso era incompleto per
costruzione: misurava **solo il testo**, **solo allo stato di riposo**, e **saltava chi sta
su un gradiente**. Allargata la sonda (`--solo=focus` a parte, ora accende i cinque drawer,
i 325 pannelli d'accordion chiusi e le 45 tab non attive prima di misurare, conta le coppie
**non testuali** e dichiara i testi su immagine):

| | prima | dopo |
|---|---|---|
| coppie di testo | 34 | 34 (le stesse: la palette è davvero così stretta) |
| bersagli | 4.194 | **7.100** — gli stati chiusi contenevano quasi tremila controlli |
| coppie **non testuali** (bordi, icone) | non misurate | **49**, di cui 12 sotto 3:1 |
| testi su gradiente o foto | nascosti dalla guardia | **1.634**, dichiarati non calcolabili |

In tavola ci sono ora **tutte e 26 le coppie di colore distinte**, raggruppate per ruolo
(contenuto · interazione · servizio · feedback), ognuna col campione che lega i due token e
col rapporto ricalcolato.

> **Le dodici coppie non testuali sotto 3:1 non sono dodici difetti.** Sono filetti fra le
> sezioni e bordi di card: SC 1.4.11 vale per ciò che serve a **identificare** un componente
> o il suo stato, e una card si riconosce dall'ombra e dal contenuto. L'unico bordo che
> identifica un controllo e sta al limite è quello del puntino non attivo del carosello, a
> **2,95**. Un censimento che li conta tutti come difetti chiede di ridisegnare metà libreria.

### 2. «Il taglio è decisamente da rivedere: a volte fin troppo tecnica, a volte entra nel merito di quello che si dovrebbe fare»

L'audit del mio stesso testo, riga per riga: **5 righe parlavano del metodo di misura**
(«la sonda è tools/gate/sonda_a11y.mjs…», «quello che il conteggio nudo direbbe»), **12
portavano l'ancora nel codice in chiaro** (`utilita.js:691`, `core.css:1466-1487`,
`clip: rect(0,0,0,0)`, `<label for>`), **6 prescrivevano un processo** («prima di costruire,
chiedi…»). Riscritta per intero.

> **Il criterio: ogni riga risponde a «che cosa ha deciso il design system», non a «come lo
> so» né a «che cosa dovresti fare tu».** L'ancora nel codice resta — nella **descrizione**
> del token e della sezione, dove è verificabile e non occupa lo schermo. La provenienza
> della misura scende a una riga sola. Sei blocchi invece di otto: *Le cinque decisioni ·
> Colore · Focus · Bersaglio · Testo · Movimento e selezione.*

Esempio del cambio di registro, sulla stessa cosa:

| prima | dopo |
|---|---|
| «Il kit lo decide due volte: con `:focus-visible` in CSS e con la classe `.focus-mouse` che il JS aggiunge quando il fuoco arriva da un mousedown (`utilita.js:691`)» | «L'anello si accende quando il fuoco arriva dalla tastiera e resta spento quando arriva dal mouse: chi ha appena cliccato sa già dove si trova.» |
| «18 sul suo `::after` (`a.stretched-link`, che ha `outline:none`…); 15 sul `<label>` FRATELLO e 9 sullo `<span>.lever`, perché checkbox e radio sono `opacity:0`» | «Nei controlli in cui l'elemento che riceve il fuoco è nascosto — caselle di spunta, scelte singole, interruttori — l'anello si disegna intorno all'etichetta o alla levetta, cioè intorno alla forma che l'utente riconosce come il controllo.» |

### 3. «Anche nelle tavole di Foundations i contrasti devono essere rispettati ;)»

Censiti tutti i **1.799 testi** delle nove sezioni contro il fondo effettivo: **490 sotto
soglia**. Ora **2**. Le cause, in ordine di taglia:

| causa | nodi | correzione |
|---|---|---|
| `text/caption` = `#A6A6A6` (2,43 sul bianco) | 163 | → **`#6E6E6E`**, 5,10 sul bianco e 4,55 sul fondo grigio peggiore |
| `text/eyebrow` = `#737373` (4,24 sui blocchi grigi) | 126 | → **`#6E6E6E`** |
| testo **attenuato con l'opacità** invece che col colore | 270 + 70 | opacità a 1 e colore dal token |
| grigi letterali (`#999`, `#8c8c8c`, `#808080`, `#a6a6a6`) | 71 | legati a `text/caption` |
| i quattro accenti di banda, come testo 10px e come fondo di badge | 32 + 28 | luminosità abbassata a tinta e saturazione invariate |
| campioni «Aa» di token chiari sul fondo grigio dei campionari | 10 | chip proprio, chiaro o scuro secondo il token |

> **Il modo di attenuare un testo non è l'opacità, è il colore.** Un `#000000` al 40 % su un
> fondo grigio rende `#808080` e vale **2,70**, e nessun token lo dichiara: il valore scritto
> è nero, il valore visto è grigio, e ogni censimento sui colori legati dice che va bene.
> Erano 340 nodi, in due sezioni diverse, e nessuno l'aveva mai visto.

> **La correzione al posto sbagliato ne rompe un'altra.** Scurendo la riga intera per
> rendere leggibile il campione «Aa» di un token chiaro, sono finiti sul nero il nome e il
> valore del token — 18 nodi che prima passavano. Il fondo scuro va sul **campione**, non
> sulla riga: un chip di 8 px di padding, e le altezze non si muovono di mezzo pixel.

> **Il residuo irriducibile è un colore, non una tavola.** `#4270E4` — il blu di hover e
> fuoco dei link — non arriva a 4,5 né contro il bianco né contro il nero: sul bianco puro
> fa **4,4975**, cioè manca la soglia per **25 decimillesimi**, e sul `#FDFDFD` del `body`
> scende a **4,42**. È l'unico colore di testo della libreria che non regge, ed è invisibile
> a ogni censimento statico perché né hover né fuoco esistono in una pagina ferma. Voce in
> `CENSIMENTO.md` e riga dichiarata nella sezione.

> ⚠ **CORREZIONE (26/08). Il 3,79 che avevo scritto qui era sbagliato, e la sua smentita era
> nella riga sopra.** Le due frasi consecutive di questo stesso paragrafo dicevano «4,50 tondo
> è il meglio disponibile» e «vale 3,79 sul bianco» — sullo stesso colore, contro lo stesso
> fondo — e per due giri non ho letto l'una accanto all'altra. Il valore vero è **4,4975**;
> ricalcolato con una funzione validata contro un numero che la sonda aveva prodotto per conto
> suo (blu su giallo = **5,68**, riprodotto alla cifra), che è la terza misura indipendente che
> la regola del progetto chiede quando due numeri litigano. *Una contraddizione fra due righe
> adiacenti non si trova rileggendo: si trova quando qualcuno chiede «sicuro?».*

> **E la domanda che l'ha aperta era un'altra: hover è davvero una violazione?** Non del tutto,
> e la risposta sta nel selettore — la dichiarazione è `a:hover, **a:focus**`. Su `:focus` non
> c'è margine (è lo stato in cui legge chi naviga da tastiera, e nessuna delle cinque eccezioni
> di SC 1.4.3 lo copre); su hover l'applicabilità è discussa da anni, perché WCAG valuta il
> contenuto *presentato* e uno stato raggiungibile col solo mouse è argomentabile — ma nessuna
> esenzione scritta lo copre e la pratica corrente lo tratta come vincolante. **SC 1.4.1 invece
> regge**: la stessa dichiarazione porta `text-decoration: underline`, quindi il colore non è
> mai l'unico veicolo. *Il peso della voce sta nello stato che non avevo guardato.*

### 4. «Sulla tipografia: vanno specificati gli altri parametri, e va reso evidente il carattere»

Due difetti veri, trovati misurando prima di scrivere.

- ~~**87 campioni erano dipinti a opacità 0**, quindi invisibili.~~ **CORREZIONE, e la
  correzione è dell'utente**: quelle opacità **le aveva messe lui**, perché ripetere la
  stessa specifica in una colonna che non cambia è ridondante. Non era un difetto: era la
  scelta di non mostrare due volte lo stesso campione. Le ho accese tutte, e vanno rimesse.
- **La specifica dichiarava tre parametri su sette.** Diceva peso, corpo e interlinea in px e
  rem; taceva **spaziatura fra le lettere** (che varia: 0 · 0,16 · 0,17 · 0,19 · 0,24 · 0,3 ·
  0,6 · −0,16 · −0,6), **spazio fra i paragrafi**, **maiuscolo**, **sottolineato**, **barrato**.
  Le 68 righe sono ora **rigenerate dallo stile**, quindi non possono divergere.

Nuovo blocco **«Il carattere»**, in testa alla sezione, coi quattro tagli mostrati a corpo 34.
Fatti misurati sul kit: `font-family: "Inter", sans-serif` sul corpo del documento, peso 400,
colore `color/text/default` (`core.css:138-142`); **nove tagli caricati** via `@font-face`
(Thin 100 → Black 900, `.ttf`, `font-display: swap`, `text-rendering: optimizeLegibility`) di
cui **quattro in uso** negli 81 stili — Semi Bold 32, Regular 28, Bold 19, Italic 2; la misura
più diffusa nelle pagine è **16** (5.272 occorrenze), poi 14 (3.017) e 20 (938); **le cifre
tabulari non sono attivate** (nessun `font-feature-settings` in tutto il kit).

> **Cinque tagli su nove non sono usati da nessuno stile e da nessuna regola.** Sono peso di
> scaricamento, non scelte tipografiche — e finché non è scritto da qualche parte, nessuno
> sa che si possono togliere.

### §22-bis — «I valori a opacità zero li ho messi io»

Rilievo dell'utente, ed è la **seconda volta in un giorno** che tratto una sua scelta
editoriale come un difetto (la prima era `Ramp — Fuori scala`). Le 87 opacità a zero della
sezione Typography nascondevano le colonne che **ripetono una specifica già mostrata nella
stessa riga**: dove uno stile non cambia fra le bande, il secondo campione non porta
informazione.

**Ripristinati 71 su 87.** La regola è ricostruibile — una colonna la cui specifica resa
(peso · corpo · interlinea · spaziatura · maiuscolo · decorazione) ripete una già vista nella
riga — e nasconderla non può togliere niente a nessuno. **I 16 che restano non li so
collocare**: nessuno dei criteri provati arriva a 87.

| criterio | ricostruisce |
|---|---|
| campione duplicato per `styleId + corpo` | 59 |
| colonna duplicata, chiave `styleId` | 61 |
| colonna duplicata, chiave **specifica resa** | 61 |
| + le righe il cui campione **non è la parola «Poste»** (`1.234,56`, `,99`, `24`) | **71** |

> **Non avevo registrato lo stato di partenza, ed è una regola scritta da me in questo
> stesso file**: *«Stampa lo stato di partenza» non è igiene, è l'undo.* Una passata che
> tocca 87 nodi senza stampare il loro valore precedente è irreversibile per costruzione, e
> il costo si paga esattamente quando si scopre che quei nodi non erano un difetto.

> **Un difetto sistematico e pulito è quasi sempre una decisione.** 87 nodi a opacità
> **esattamente 0**, tutti nello stesso ruolo (il secondo campione di una riga), tutti in
> una sola sezione: nessun errore si distribuisce così. La firma di una scelta editoriale è
> la sua regolarità, e va letta come tale **prima** di correggerla — la domanda da farsi non
> è «è un difetto?» ma «quale regola lo produrrebbe di proposito?».

**Conseguenza sulla sonda**: un testo dipinto a opacità 0 è **nascosto di proposito**, non un
fallimento di contrasto. Il gate ora lo esclude e lo **dichiara** — `nascostiEsclusi: 79` —
invece di contarlo fra i difetti. Senza quella guardia, una scelta editoriale si presenta
come una lista di lavori.

Gate dopo il ripristino: **1.799 testi, 79 nascosti dichiarati, 2 sotto soglia** — e i due
sono sempre il blu di `a:hover, a:focus`, che non ha un valore migliore disponibile.

### §22-ter — «Puoi toglierli in realtà»

Decisione dell'utente: le colonne che ripetono una specifica già mostrata non vanno
nascoste, vanno **rimosse**. Tolte **69 colonne** su 70 righe di stile — l'elenco completo
(riga · colonna · contenuto) è nel commit, ed è l'undo che al giro prima non avevo.

Il criterio è quello dell'utente, non mio: *una colonna la cui specifica resa — peso ·
corpo · interlinea · spaziatura · maiuscolo · decorazione — ripete una già mostrata nella
stessa riga non porta informazione.* Le righe il cui campione non è la parola «Poste» ma il
testo del componente (`1.234,56`, `,99`, `24`, `€/mese`, `per 12 mesi`) erano sfuggite al
primo criterio, che cercava «Poste»: incluse.

**Cancello**: 0 duplicati residui · 0 testi nascosti con l'opacità · 0 frame vuoti non
dichiarati · altezza della sezione **invariata** (12.752).

> **Togliere una colonna `FILL` non lascia un buco: ridistribuisce.** Su `heading/medium` la
> colonna rimossa stava **in mezzo**, e le due successive sono scivolate a sinistra di 152px,
> uscendo dall'allineamento con tutte le altre righe. Il conto che l'ha trovato è quello che
> confronta le `x` dei campioni **rimasti** prima e dopo: **una riga su settanta**. Rimesso
> lo **spazio** (uno `Spacer` dichiarato nel nome) e non il contenuto, e portate le tre
> fessure a 304 fisse come nella riga di riferimento — così la posizione non dipende più da
> quante colonne sono rimaste.

> **Il verbale prima della scrittura è l'unica differenza fra i due giri.** Al giro
> precedente avevo acceso 87 opacità senza registrare quali: irreversibile per costruzione, e
> ne ho potute ripristinare 71. Qui l'elenco di ciò che stavo per togliere è stato stampato
> **prima** di toglierlo, e una rimozione con l'elenco davanti si rifà in un comando.

### §23 — «Mettila comunque e segnalalo. Ps ma sicuro che hover sia una violazione?»

Due richieste in una riga, e la seconda ha smentito la prima prima che la eseguissi.

**Il numero era mio, ed era sbagliato.** La voce diceva **3,79 sul bianco**; il valore vero è
**4,4975** sul bianco puro e **4,42** sul `#FDFDFD` del `body`. Ricalcolato con una funzione
WCAG validata contro un numero che la sonda del kit aveva prodotto per conto suo — blu su
giallo = **5,68**, riprodotto alla cifra — che è la terza misura indipendente che la regola
del progetto chiede quando due numeri litigano.

> **La smentita era già scritta, due righe sopra, nello stesso paragrafo.** §22 diceva «4,50
> tondo è il meglio disponibile» e, nella frase seguente, «nel kit vale 3,79 sul bianco» —
> stesso colore, stesso fondo, due numeri diversi. Ci sono passato sopra due volte rileggendo.
> *Una contraddizione fra righe adiacenti non si trova rileggendo: si trova quando qualcuno
> chiede «sicuro?».*

**E la domanda era fondata: hover, da solo, sarebbe discutibile.** Ma la dichiarazione è
`a:hover, **a:focus** { color: #4270e4; text-decoration: underline }` (`core.css:153-155`):
una regola sola per due stati.

| | applicabilità |
|---|---|
| `:focus` | **nessun margine** — è lo stato in cui legge chi naviga da tastiera, e nessuna delle cinque eccezioni di SC 1.4.3 (testo grande, incidentale, componente inattivo, decorativo, logotipo) lo copre |
| `:hover` | **discussa** — WCAG valuta il contenuto *presentato*, e uno stato raggiungibile col solo mouse è argomentabile; ma nessuna esenzione scritta lo copre, e la pratica corrente lo tratta come vincolante |
| SC 1.4.1 | **regge** — la stessa dichiarazione porta `text-decoration: underline`, quindi il colore non è mai l'unico veicolo |

> **Il peso della voce stava nello stato che non avevo guardato.** Avevo scritto «il blu del
> passaggio del mouse», e il selettore diceva anche `:focus` da sempre. *Quando si giudica
> l'applicabilità di un criterio a uno stato, si legge il selettore, non il nome che gli hai
> dato tu.*

**Sul bianco manca per venticinque decimillesimi**, e questo cambia la lettura: il colore
sembra scelto *per* fare 4,5, ed è il `#FDFDFD` del `body` a spingerlo sotto. Il difetto
nasce dalla **coppia**, non dal colore — e infatti la seconda strada (lasciar fare alla
sottolineatura) non chiede di toccare la palette.

**Costruito**: gruppo `SOTTO SOGLIA · l'unica coppia di testo del sistema che non regge` in
coda al blocco Colore, due righe (`color/blue/50 · senza ruolo semantico` su
`surface/default` = 4,4975 e su `surface/page` = 4,42), e la nota in prosa riscritta col
numero giusto e col peso su `:focus`.

> **Un campione che DIMOSTRA una coppia sotto soglia va dichiarato nel gate, non contato.**
> Il campione «Aa» è 18px Medium, cioè non è testo grande: la sua soglia è 4,5 e la riga la
> fallisce **di proposito**. È la stessa classe dei testi a opacità 0 — intenzionali, non
> difetti — e la dichiarazione sta **nel nome del nodo** (`Contenuto — DIMOSTRA la coppia
> sotto soglia, escluso dal gate di contrasto`), che è dove in questo file vivono le ragioni.
> Gate dopo: **1.739 testi, 8 nascosti dichiarati, 10 dimostrativi dichiarati, 0 sotto soglia
> non dichiarati.**

> **L'altezza della SECTION non segue il suo frame, e allungare un blocco la fa sbordare in
> silenzio.** Aggiunte le righe, il frame è passato da 4494 a 4683 e la sezione è rimasta a
> 4494: margine inferiore **−189**, cioè un blocco fuori dai bordi. Nessuna scrittura
> fallisce. La convenzione della fila è `section.height === frame.height` (5 sezioni su 9 la
> rispettano alla cifra; Color e Spacing hanno 38 e 42 di residuo stantio). *Il gate della
> tavola va rieseguito dopo ogni scrittura che cambia un'altezza, non a fine giro.*

> **Il rapporto stampato in tavola si ricalcola dai colori RISOLTI, e la guardia ha fermato
> la prima scrittura.** `color/display/surface/default` è un alias: `valuesByMode[0]` non
> risolve a un colore e la guardia si è rifiutata — la chiamata è transazionale, quindi non
> era stato scritto niente. L'API che risolve nel contesto è `variable.resolveForConsumer(nodo)`.
> Residuo dichiarato: Figma tiene i colori in float e il round-trip dà **4,4972** dove
> l'esadecimale del kit dà **4,4975**; in tavola sta il numero del kit, che è la sorgente.

### §24 — «Focus però ha anche il ring»

Rilievo dell'utente, ed è quello che ha aperto il reperto più grosso della sessione.

**Ha ragione sul fatto**: `a:focus:not(.stretched-link)` prende `outline: 3px solid #E47701`
(`core.css:1370`), spento per il fuoco da mouse (`:not(:focus-visible)` e `.focus-mouse`).
Quindi l'anello c'è **esattamente** nel caso da tastiera, cioè quello che avevo chiamato non
discutibile.

**Ma l'anello risponde ad altri criteri.** SC 2.4.7 («il fuoco si vede») e SC 1.4.1 («il
colore non è l'unico veicolo») sono soddisfatti dall'anello; **SC 1.4.3 no**, perché riguarda
il *leggere le lettere* e un contorno attorno a una parola non alza il contrasto della parola.
Il verdetto sul testo non cambia.

> **Quello che cambia è la correzione, ed è un miglioramento vero.** Se l'anello segnala già
> il fuoco, la schiaritura del testo **su `:focus` è ridondante**. Separando il selettore —
> `:focus` che resta a `#0047bb` (7,88), la schiaritura che sopravvive per il solo `:hover` —
> cade la metà **non discutibile** del difetto senza toccare la palette, e resta esposto solo
> il caso su cui l'applicabilità è argomentabile. Nessuna delle due strade che avevo scritto
> ci arrivava: le avevo dedotte dal colore, non dallo stato.

### E la domanda ha trovato un difetto più grosso di quello che stavamo discutendo

Se l'anello è il portatore del segnale, allora **il segnale ha una soglia sua** — SC 1.4.11,
3:1 contro il colore adiacente. Non l'avevo mai misurata: `sonda_a11y.mjs` contava la
**presenza** dell'anello (1.984 tabulazioni, 0 senza) e mai il suo contrasto.

Estesa la sonda a leggere anche **su cosa poggia** l'anello — e la sottigliezza che decide è
che un `outline` si disegna **fuori** dal border box, quindi il colore adiacente non è quello
dell'elemento a fuoco ma quello del primo antenato che dipinge. Misurato su 50 pagine × 2
larghezze, **1.995 anelli**, `outline-offset: 0` su 1.992:

| fondo | rapporto | anelli | |
|---|---|---|---|
| `#FFFFFF` | **3,03** | 859 | ✓ |
| `#FDFDFD` | 2,98 | 421 | ✗ |
| `#EEDC00` | **2,14** | 300 | ✗ |
| `#F2F8FF` | 2,83 | 275 | ✗ |
| `#0047BB` | 2,65 | 132 | ✗ |
| `#EEF0FF` · `#FFE9E5` | 2,67 · 2,60 | 8 | ✗ |

**1.136 su 1.995 — il 57% — sotto la soglia.** Voce 13 di `CENSIMENTO.md`.

> **La stessa firma del difetto 12, su un valore indipendente.** L'anello fa **3,03 sul
> bianco puro** e scende sotto ovunque; il blu di hover fa **4,4975 sul bianco puro** e scende
> a 4,42 sul `#FDFDFD`. Due colori diversi, due criteri diversi, e tutti e due tarati contro
> un fondo **che il corpo del documento non usa**. *Quando due valori indipendenti mancano la
> loro soglia della stessa frazione, il sospettato non è nessuno dei due: è il fondo su cui
> sono stati calibrati.*

> **La tavola lo diceva già, e senza numeri era invendicabile.** Il blocco Focus portava
> «l'arancione ha 3,03 contro il bianco, appena sopra la soglia, e scende sotto su tutte le
> altre superfici»: la frase era **giusta e calcolata**, mai misurata, e non diceva quanto
> spesso il caso si presenti — che è l'informazione che decide se il rimedio serve. Ora porta
> i quattro rapporti e il fatto che più della metà degli anelli del kit ci cade dentro. *Una
> frase vera senza il suo numero non è falsificabile e non è azionabile: sono due difetti in
> uno.*

> **E il rimedio la libreria ce l'ha già**: un filo bianco fra il controllo e l'anello, il
> modello del cursore della barra di scorrimento, che è il terzo esempio del blocco. Nel kit
> è applicato a **3 anelli su 1.995** — gli unici con `outline-offset: 8px`.

> ⚠ **La sezione era sbordata di nuovo, per UNA riga di testo.** Riscritta la frase, il frame
> è passato da 4683 a 4699 e la SECTION è rimasta indietro di 16. Seconda volta in due giri.
> *Il gate d'igiene non è una cosa di fine giro: è la riga dopo ogni scrittura che tocca
> un'altezza.*
