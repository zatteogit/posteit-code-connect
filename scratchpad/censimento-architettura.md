# Censimento architetturale — apertura della fase (27/08)

Primo giro della fase aperta da `PIANO-ARCHITETTURA.md`. Domanda misurata: **quali assi
variante sono davvero assi, e quali sono valori travestiti da struttura.**

Strumento: `tools/gate/censimento_assi.js` (read-only, una chiamata per page).
Perimetro: le 10 page di libreria — **195 component set**.

| page | set | | page | set |
|---|---:|---|---|---:|
| Section | 42 | | Input | 20 |
| Card | 36 | | Feedback | 14 |
| Containment | 28 | | Data display | 11 |
| Navigation | 23 | | Layout | 5 |
| Action | 12 | | Overlay | 4 |

## 0. Il difetto della prima corsa, e perché conta

La prima firma includeva il **nome della radice** della variante — che porta gli assi
(`Size=default, Type=primary, …`). Ogni variante risultava unica **per costruzione**:
`uh == v` su tutti e 48 i set delle prime due page, cioè il censimento rispondeva
«nessun collasso è possibile» su qualunque file gli avessi dato.

> *Un censimento che accusa — o assolve — tutta la popolazione sta descrivendo il suo
> predicato, non il file.* È la stessa trappola del 27/08 sugli stati vuoti, in forma
> speculare: là scartavo la radice e perdevo le differenze, qui la tenevo intera e le
> inventavo. Si tiene la radice e le si sostituisce **il nome**.

## 1. Il risultato che decide dove NON lavorare

**Gli assi `breakpoint` sono quasi tutti giustificati.** Su ~45 assi di breakpoint
censiti, **tre soli** sono strutturalmente invarianti a tutte le combinazioni, cioè
riproducibili con variabili per modo:

| set | asse | invarianza | varianti |
|---|---|---|---:|
| `Card/wizard/default` | `breakpoint` (2) *e* `variant` (2) | 2/2 e 2/2, `uh=1` | 4 |
| `.atoms/carousel-b-item` | `breakpoint` (3) | 5/5 | 15 |
| `abstract/search` | `breakpoint` (4) | 1/1, `uh=1` | 4 |

Parzialmente invarianti, da guardare voce per voce: `main-pills` (3/5), `Modal` (2/4),
`Box-message/frame` (1/2), `.building-blocks/abstract-advantage` (1/5).

Tutti gli altri — `hero/intro` 0/3, `banner-campagna` 0/2, `Footer` 0/2, le venti
`abstract/*` 0/1, `box-message/default/medium` 0/7 — **cambiano davvero struttura**.

> Il Ciclo Assi responsive del 06/08 aveva fatto il suo lavoro: la direttiva «non creare
> una variant per breakpoint» è **già rispettata**, e il residuo è tre set più quattro
> parziali. *Il numero che sposta la stima non è 45 ma 3.*

## 2. Assi a valore unico — 8 assi su 7 set

`.atom/button-group/chip/single` `Checked` · `advantage-detail-spec/boxed` `type` ·
`Media/default` `family` · `abstract/myposte-bacheca` `option` · `list/content`
`breakpoint` · `box-message/default/large` `breakpoint` · `table/row-cap` `columns`
**e** `state`.

⚠ **E i template Code Connect li documentano già, con la ragione.** Si dividono in due
classi opposte, e il censimento da solo non le distingue:

- **deliberati** — `Media/default` («non è una property inutile, è il posto dove andranno
  le altre»), `list/content` («sotto sm non rende»), `box-message/default/large` («non è
  una svista»);
- **segnalati come difetto dal template stesso** — `chip/single` `Checked` («non ha senso
  sui radio»), `myposte-bacheca` `option` (DIVERGENZE §3), `table/row-cap` `columns`+`state`
  («due property che non possono essere…»).

> *Prima di cancellare un asse a valore unico, leggi il suo template: metà di questi sono
> decisioni scritte.* È la regola del grigio deliberato del piede, applicata agli assi.

## 3. Matrici non confrontabili — 3 assi su 2 set

`chip/multiple` `Selected` (2 valori), `square-control` `ratio` e `selection` (2 valori
ciascuno): **nessun gruppo con due membri confrontabili**, cioè gli assi non sono
ortogonali fra loro o la matrice ha buchi. Da leggere, non da riempire.

## 4. Set a struttura unica — 23 set, 86 varianti

Nessuna variante differisce per struttura: `link/lever`, `wizard/default`,
`picture/default`, `advantage-detail-spec/boxed`, `.atom/media/trendy/background`,
`tile/field`, `.atom/carousel-dot`, `abstract/search`, `.atom/top-menu-action`,
`.atom/menu-navigazione/item`, `.atom/top-menu-item`, `.atom/user`, `.atom/input/OTP`
(10 varianti!), `square-control`, `.atom/slider-item/track`, `.atom/tag` (7),
`.atom/steps/item` (6), `popover`, `scrim`, `.atom/table/figcaption`,
`table/responsive-viewport`, `table/row-cap`, `.atom/skip-link`.

> **Non è una lista di collassi.** La maggioranza sono assi di **stato** (hover, active,
> selected) o di **tono**, cioè valori scelti *per istanza*: e una variabile Figma non si
> sceglie per istanza, la sceglie il modo del contenitore. Per quelli la variant resta
> l'unico portatore possibile. È una misura di **coerenza** — e come tale dice che quei
> 23 set sono modellati bene.

## 5. Due domande enumerate come esiti — `Card/bg/default` · **misurato e NON da fare (28/08)**

L'asse `breakpoint` ha **sei** valori: `xs · sm · md · md-col-8 · lg · lg-col-8`. La lettura
di forma è giusta — sono **due domande indipendenti**, banda × larghezza di colonna — ma la
conclusione «12 varianti oggi, 8 dopo la fattorizzazione» è **sbagliata**, e provarla è
costato 24 pixel su una schermata chiusa.

**Che cosa dice la misura.** I due valori in più sembrano differire dalle sorelle per il solo
morsetto di radice: `maxWidth` legato a `tech/grid/width/content/col-8` (487·472·619·752)
invece che a `tech/container/inner-max-width` (743·720·940·1140) — e su tutti e quattro i
consumatori vivi quel morsetto **non morde**. Il censimento dei consumatori lo confermava:
quattro istanze in tutto il file, tutte su `home`, tutte `FIXED` e page-authored, nessuna
istanza dei `-col-8` su nessuna page di libreria. Le cinque famiglie sorelle `bg/*` portano
tutte il morsetto standard a quattro bande: `bg/default` era l'unica con due valori in più,
cioè un'incoerenza fra fratelli che non chiede il kit.

**Eppure il collasso perde 24px.** Scambiate le due istanze di `home` da `-col-8` alle
sorelle piane, a md la card è passata da **184 a 160** — e il kit dà 184 (DOM su `home` a
1024: card 538,33×184, `.panel-body` **96**; a 1334: 655×160, `.panel-body` **72**). La
causa: a divergere non è solo il morsetto, è la **larghezza interna** — `card-content` modella
la `col-sm-9` della riga (`(riga+24)·0,75−24`), quindi la larghezza della variante decide dove
la lista va a capo. Ripristinato; cancello identico alla cifra su tutte e quattro le parti.

**Che cosa i due valori significano.** Nel kit `.panel-cards-bg` **non ha larghezza propria**
(`core.css:9299-9303`: solo background e `min-height: 166`): gliela dà la colonna Bootstrap del
contesto. `-col-8` nomina il caso della vetrina (`ui-elements-cards.shtml:1003`,
`col-sm-12 col-md-8`); ⚠ `home` sta invece in `col-xs-12 col-md-7` (`home.shtml:99`) e usa il
valore `-col-8` come geometria di partenza, ridimensionando poi a 538,33 / 655. Il nome dice
**una** delle colonne che il kit usa, non l'unica — ed è questa, non la ridondanza, la voce che
resta aperta. La misura e l'avvertimento stanno ora nella descrizione del set.

## 6. Naming — `default` è insieme famiglia e valore

**23 famiglie** portano `default` nel nome (`button/default`, `simple/default`,
`bg/default`, `picture/default`, `call/default`, `wizard/default`, `Accordion/default`,
`Box-summary/default`, `Offcanvas/Default`, `Media/default`, `List/Default`,
`Table/Default`, `abstract/default-12col`, …) — e `default` è **anche un valore** di
almeno sette assi vivi (`Size`, `Margin`, `Icon Position`, `mode`, `state`, `tone`,
`scala`). È la collisione che la direttiva nomina al §9: `Card/default` con `mode=default`
non dice niente a nessuno.

Nota di forma: `List/Default`, `Table/Default`, `Offcanvas/Default`, `Social bar/Default`
usano la **maiuscola** dove tutto il resto del file usa la minuscola.

## 7. Descrizioni — **chiuso il 28/08: 199 set su 199 hanno l'ancora**

⚠ Il criterio con cui questo paragrafo era stato scritto — «`d` sotto i 200 caratteri, cioè
troppo corta per contenere classe + `core.css:riga`» — è un **proxy**, e sbagliava in tutte e
due le direzioni: fra i 13 accusati ce n'erano sei che l'ancora ce l'avevano eccome
(`posteid/logo-spid` la porta in 50 caratteri), e fuori dalla lista ne restavano
**ventuno** con descrizioni lunghe fino a 2546 caratteri e nessun riferimento a un file.

Rifatto il censimento sul **predicato vero** — la descrizione contiene un `@ancora`, oppure
un `file:riga` (`.css`, `.scss`, `.shtml`, `.html`, `.js`) —: **178 su 199** lo passavano,
**21 no**, e di questi **4 non citavano nemmeno un selettore** (`breadcrumbs`,
`.atom/top-menu-item`, `.building-blocks/offcanvas/sites-panel-0`, `layout/page-shell`).

Scritte le 21 mancanti più le 7 che il vecchio criterio aveva individuato bene: **199 su 199**.
Cancello identico alla cifra sulle quattro parti (555 630,4052) — una descrizione non muove un
pixel, ed è ciò che rende questa la classe col miglior rapporto valore/rischio della fase.

> **Un proxy che misura la lunghezza al posto del contenuto sbaglia in entrambe le direzioni,
> e la direzione che costa è quella che assolve.** I 13 accusati erano un lavoro da mezz'ora;
> i 21 taciuti erano il lavoro vero, e stavano tutti sopra la soglia — fra loro le descrizioni
> più lunghe del file. *Prima di ordinare un lavoro su una soglia, chiedi che cosa la soglia
> sta approssimando e se sai misurarlo direttamente.*

### Due fatti del kit trovati scrivendo le ancore

- ⚠ **`.panel-cards-picture-stretch` è CSS MORTO**, e la descrizione di `Card/picture/stretch`
  lo dichiarava come propria ancora. La regola esiste (`core.css:9101` e `:9109`) e **zero
  markup la porta**: né in `includes-da/` né in `pages/`. L'ancora viva è `.panel-cards-picture`
  più uno dei quattro `mode-{xs,sm,md,lg}-stretch` (5 `lg`, 3 `md`, 2 `xs`, 1 `sm` fra gli
  include). *Un'ancora falsa è peggio di un'ancora mancante: manda chi verifica su una regola
  che non rende, e quello che trova — o non trova — lo attribuisce al modello.*
- **`panel-cards-default-up` non ha nessuna regola CSS**: è una classe di solo markup, e la
  resa delle due card appuntamento è quella di `.panel-cards-default`. Chi la cerca in
  `core.css` non la trova e conclude che l'ancora sia sbagliata — ora è scritto che non lo è.

## 8. Il registro delle divergenze esiste già — ed è stale

`DIVERGENZE-FIGMA.md`, 1054 righe, si dichiara ricavato da **266 template**; oggi ne
esistono **303**, e **144** portano un blocco `DIVERGENZE FIGMA/CODICE` con **612** voci
numerate. `MEDIAZIONE-FIGMA.md` rilegge la Parte A distinguendo chi dei due sbaglia.

> Metà del backlog architetturale di questa fase **è già scritto**, disperso in 144 file, e
> il documento che lo raccoglie ha un mese e mezzo. *Una lista con dentro un numero va
> ri-censita prima di eseguirla* — e questa lo dichiara da sé, in cima.

## Che cosa NON è ancora misurato

- **coerenza dei NOMI dei layer fra varianti sorelle** (la prova del nove del multi-edit):
  serve una seconda firma, solo tipi+profondità, da confrontare con quella completa;
- **variabili e stili**: 1274 variabili in 9 collection, 109 stili di testo — inutilizzati,
  duplicati per valore+ruolo, salti di tier;
- **ricorrenze nelle 200 bande delle pagine esempio** (le ricette candidate a slot);
- **grafo di dipendenza fra componenti** (tier, fan-in, annidamento verso l'alto).

---

## §8 — Il punto iniziale: 34 nomi che dichiarano la cosa sbagliata (02/09)

Aperto dal commento «Riusciamo a classificare meglio? Table/default, Figure/table …», e
il difetto e' piu' largo del commento.

**In Figma il punto iniziale non e' cosmetico: un componente il cui nome comincia con `.`
(o `_`) NON viene pubblicato nella libreria.** Quindi il prefisso decide se un componente
e' consumabile da un altro file, ed e' una scelta di sistema con una conseguenza tecnica.

Censimento su tutte e **215** le famiglie:

| prefisso | n |
|---|---:|
| `.atom/` | **39** |
| `atom/` | **18** |
| `.building-blocks/` | **10** |
| `building-blocks/` | **16** |
| `.layout/` | 6 |
| pubblico (nessun prefisso) | 126 |

> **La convenzione non regge, e in modo ASIMMETRICO: sugli atomi il col-punto e'
> maggioranza (39 contro 18), sui building block e' il contrario (10 contro 16).** Con
> due maggioranze opposte non c'e' un «uso prevalente» da seguire: la regola va
> dichiarata, non dedotta.

⚠ E la convenzione **c'era**, scritta il 27/08 nel censimento della corsia doc: *«`.atom/*`
→ ATOM, `.building-blocks/*` → BUILDING BLOCK, senza punto → COMPONENTE», e regge su 61
cartigli su 61*. Reggeva sui **cartigli**, cioe' sulle didascalie: nessuno l'ha mai
verificata sui **nomi dei set**, che e' dove ha un effetto.

### Le sei famiglie discordi, che sono sbagliate qualunque politica si scelga

Due fratelli della stessa famiglia non possono stare uno dentro e uno fuori dalla
pubblicazione:

| famiglia | col punto | senza punto |
|---|---|---|
| `atom/table` | `.atom/table/caption` | `atom/table/figcaption` |
| `building-blocks/table` | `.building-blocks/table/row` | `row-bordered`, `row-cap`, `responsive-viewport` |
| `building-blocks/list` | `.building-blocks/list/file/item` | `building-blocks/list/item` |
| `atom/tab` | `.atom/tab/line`, `.atom/tab/vertical-item` | `atom/tab/tab-item` |
| `atom/accordion-header` | `.atom/accordion-header/VOL/open/true` | `atom/accordion-header/closed/lg` |
| `atom/icon` | `.atom/icon/link/arrow-forward` | `atom/icon/link/document` |

> **Tre delle sei stanno su Data display**, cioe' proprio la page del commento. La domanda
> dell'utente nominava due componenti e il difetto ne tocca sei famiglie su cinque page.

> ⚠ **I tre `building-blocks/table/*` senza punto sono anche quelli con la descrizione in
> INGLESE** («BUILDING BLOCK · Poste.it .table-bordered tr for the Table Rows slot…»),
> mentre il resto del file e' in italiano. Stessa provenienza, stessa firma: sono le
> famiglie scritte nell'ultimo giro dell'altra AI.

**Non eseguito.** Rinominare cambia che cosa verra' pubblicato al prossimo publish della
libreria, e la regola del progetto e' che la pubblicazione e' una decisione umana. La
misura e' pronta; serve la politica: **il building block va pubblicato** (perche' i
consumatori esterni devono poterlo mettere negli slot) **oppure no**?

## §9 — `social-bar/default`: non e' un doppione, ma non e' un dato (02/09)

Commento «e' nella page giusta?». Non e' un doppione di `footer/social-bar`: sono due
oggetti diversi con lo stesso markup (`ul.social-bar`), e la descrizione di
`.atom/social-icons` lo dichiara gia' — *«LO STESSO MARKUP SERVE DUE BARRE DIVERSE»*.

| | che cos'e' | ancora | consumatori |
|---|---|---|---|
| `social-bar/default` (Data display) | barra di **condivisione** dell'articolo | `pills-light-content-social.html` | **`hub-scheda`**, 4 istanze |
| `footer/social-bar` (Section) | blocco social del **piede** | include del footer | 9, dentro le varianti di `Footer` |

Nel kit sta dentro `.main-pills-wrap › col-sm-12 › .social-bar-container.social-bar-container-right`
con `border-xs-top border-sm-top mt-4`, cioe' e' **contenuto editoriale di una pillola**.

> **La page e' sbagliata, e la page giusta dipende da un criterio che il file non ha
> dichiarato.** `Data display` ospita Lists e Tables & figures — cose che *mostrano dati*;
> una barra di condivisione e' **un gruppo di azioni con un'etichetta**, quindi starebbe con
> `button-group` su **Action**. Ma `footer/social-bar` sta su Section perche' appartiene al
> `Footer`, e con quel criterio (l'appartenenza al blocco che la ospita) andrebbe su
> Containment, dove stanno le pillole. *Due criteri difendibili, due destinazioni: e' una
> scelta di vocabolario, non una correzione.*

## §10 — Il punto iniziale: eseguito, con il criterio che lo decide (02/09)

Decisione dell'utente: *«se i building block non possono essere usati se non pubblicati, sì,
vanno pubblicati. Se invece evita che vengano usati fuori da public component, possono
rimanere non pubblicati.»*

**Vale il primo ramo, e la condizione dell'utente non si realizza.** In Figma un nome che
comincia con `.` o `_` non entra nella libreria pubblicata: da un altro file **non e'
istanziabile affatto**. Non esiste un meccanismo «usabile solo dentro i public component» —
o il componente e' pubblicato, o lo slot del componente pubblico resta col solo contenuto di
default. Quindi:

> **Va pubblicato (niente punto) cio' che riempie lo SLOT di un componente pubblicato, o che
> viene composto direttamente in pagina. Resta privato (col punto) cio' che vive solo nella
> struttura interna dei suoi consumatori, dove arriva gia' istanziato.**

⚠ **Il primo predicato era gonfiato e l'avrei eseguito.** Registravo lo slot *attraversato*
invece del genitore diretto, quindi tutto cio' che sta dentro un'istanza messa in uno slot
risultava «in uno slot» — e la lista dei da-pubblicare era il doppio. La camminata giusta
**non scende dentro le INSTANCE** se non attraverso i loro SLOT, ed e' la regola gia'
scritta per i censimenti: *entrando in uno SLOT il contenuto e' di pagina, entrando in
un'ISTANZA torna a essere del main.*

⚠ **E il criterio aveva un buco: «sta in uno slot» non copre «viene composto direttamente in
pagina».** Senza quel controllo avrei reso privati undici componenti togliendo a chi consuma
la libreria la possibilita' di inserirli. Misurato sulle pagine di esempio distinguendo le
istanze **autorate** da quelle **ereditate**: **0 autorate contro 229 ereditate** su tutti e
undici. Il criterio regge, ma la prova andava cercata.

**Eseguito: 20 rinomine**, quattro parti del cancello identiche alla cifra (559 878,4052).

| | n | |
|---|---:|---|
| col punto → **pubblicati** | **9** | `atom/carousel-servizio` · `atom/list/content-item` · `atom/tab/vertical-item` · `atom/table/caption` · `building-blocks/drilldown/item` · `building-blocks/drilldown/separator` · `building-blocks/footer/accordion-item` · `building-blocks/list/file/item` · `building-blocks/table/row` |
| senza punto → **privati** | **11** | `.atom/button-group/chip/{single,multiple}` · `.atom/carousel-arrow` · `.atom/carousel-arrows` · `.atom/carousel-dots` · `.atom/content-multiwrap-pattern` · `.atom/icon/link/document` · `.atom/offer-box` · `.atom/tag` · `.building-blocks/advantage-detail-spec/contenitore` · `.building-blocks/summary/field` |

Conteggio dopo: `.atom/` 44 · `atom/` 12 · `.building-blocks/` 7 · `building-blocks/` 19.

> **Le famiglie discordi scendono da 6 a 4, e le 4 rimaste sono GIUSTE.** Avevo scritto che
> *«due fratelli della stessa famiglia non possono stare uno dentro e uno fuori dalla
> pubblicazione»*: e' **falso**, e la misura lo dimostra. `advantage-detail-spec` ha
> `contenitore` privato (struttura) e `riga`/`boxed` pubblici (slot); `atom/tab` ha `line`
> privato e `tab-item`/`vertical-item` pubblici. *La discordanza dentro una famiglia e' un
> difetto solo fra fratelli con lo STESSO ruolo.*

⚠ **Rinominare un main non rinomina le sue istanze**: dopo la passata i figli degli slot si
chiamano ancora `.building-blocks/drilldown/item`. Un censimento fatto sui nomi delle
**istanze** legge quindi il passato — si guarda `mainComponent`.

## §11 — La sezione di destinazione, e la regola di secondo livello (02/09)

Decisione dell'utente: *«se sono atomi o building block, vanno nella section del componente
che li consuma. Da decidere per quelli cross, se ce ne sono.»*

Censimento su 83 privati: **44 gia' nella sezione giusta**, **5 da spostare**, **15 cross**,
**19 senza consumatori** (restano dove sono).

> ⚠ **Il criterio applicato al SINGOLO componente spezza le famiglie, e quattro dei cinque
> «spostamenti puliti» hanno un fratello cross.** `advantage-detail-spec/boxed` e `/riga`
> andrebbero in `Section › Abstract` mentre `contenitore` e' cross fra Card e Abstract;
> `.atom/carousel-b` andrebbe in Abstract e `.atom/carousel-dots` in Banner campagna mentre
> `carousel-b-item`, `carousel-dot`, `carousel-arrow` e `carousel-arrows` sono cross. Serve
> una **regola di secondo livello: la famiglia si sposta intera, e il cross si decide sulla
> famiglia, non sul singolo pezzo.**

**I cinque «da spostare», raggruppati per famiglia:**

| famiglia | dove sta | consumatori | esito |
|---|---|---|---|
| `content-multiwrap-pattern` | Section › Abstract | `.layout/content-multiwrap` | **isolato: spostabile in Layout** |
| `advantage-detail-spec/*` (3) | Card › Detailed | Card › Detailed **+** Section › Abstract | famiglia **cross** |
| `carousel-*` (8) | Section › Carousel servizi | Carousel servizi **+** Abstract **+** Banner campagna | famiglia **cross** |

> **La famiglia `carousel-*` non e' «di Carousel servizi»: e' condivisa fra tre sezioni**, e
> `.atom/carousel-b` e' il carosello dell'**hero**, non dei servizi. La soluzione piu'
> economica non e' spostare otto componenti in tre posti: e' **rinominare la sezione in
> «Caroselli»**, che e' cio' che gia' e'.

**I quindici cross**, per numero di sezioni consumatrici: `.atom/tag` (7), `building-blocks/list/item`
(8), `atom/breadcrumbs-item` (2: Breadcrumbs + Abstract), `.atom/social-icons` (2: Social bar +
Footer), `.building-blocks/advantage-detail-spec/contenitore`, `.building-blocks/summary/field`
(PosteID + Box summary), `building-blocks/accordion/item` e `.atom/accordion/indicator`
(Accordions + Offcanvas), `building-blocks/tile/content` (Tiles + Offcanvas),
`.atom/carousel-{arrow,arrows}`, `atom/carousel-{b-item,dot}`, `.atom/input/state` (Selects +
Text inputs, dentro la stessa page), `building-blocks/drilldown/item` (Drilldown + sciolto).

> **`.atom/tag` e `building-blocks/list/item` non sono cross: sono TRASVERSALI.** Sette e
> otto sezioni consumatrici, cioe' pezzi di vocabolario che appartengono a tutta la
> libreria. Per loro «la sezione del consumatore» non ha una risposta, e la sezione giusta
> e' quella del **tipo** (`Feedback › Tag`, `Data display › Lists`), che e' dove stanno gia'.

## §12 — I tre tier, e il criterio che li decide (02/09)

Direttiva dell'utente che chiude §10 e §11: *«sentiti libero anche di spostare i component da
public a bb a atom se lo ritieni corretto. L'atom in pratica non viene usato dall'utente, ma
e' un elemento ripetibile/variabile.»*

> **Questa definizione fa collassare due domande in una.** «Va pubblicato?» e «di che tier
> e'?» sembravano indipendenti — la prima tecnica, la seconda di vocabolario. Non lo sono:
> **atom = non usato dall'utente = non pubblicato**, e il prefisso col punto e' esattamente
> il meccanismo con cui Figma lo realizza. Il nome smette di essere una convenzione da
> ricordare e diventa **derivabile dal ruolo**.

| tier | l'utente lo usa? | pubblicato | prefisso | prima | dopo |
|---|---|---|---|---:|---:|
| componente | si, lo compone in pagina | si | nessuno | 126 | **128** |
| building block | si, lo inserisce negli SLOT | si | `building-blocks/` | 16 | **30** |
| atom | no, struttura interna | no | `.atom/` | 39 | **47** |
| — | | | `atom/` (incoerente) | 18 | **0** |
| — | | | `.building-blocks/` (incoerente) | 10 | **4** |

**36 rinomine in due passate**, quattro parti del cancello identiche alla cifra a ognuna
(559 878,4052), zero sbordi, zero stantie. E **30 template Code Connect** riallineati sul
campo `// component=` — che dopo una rinomina e' stale, mentre `url=` no.

### Le tre riclassificazioni, e perche'

- **11 da `atom/` a `building-blocks/`** — riempiono lo slot di un componente pubblicato,
  quindi l'utente li inserisce: `breadcrumbs-item`, `carousel-b-item`, `carousel-dot`,
  `carousel-servizio`, `level-range/value`, `list/content-item`, `tab/tab-item`,
  `tab/vertical-item`, `table/caption`, `table/figcaption`, `accordion-header/closed/lg`.
- **3 da `.building-blocks/` a `.atom/`** — non pubblicati, quindi nessuno li inserisce, e un
  building block che non si puo' inserire non e' un building block:
  `advantage-detail-spec/contenitore`, `level-range`, `summary/field`.
- **2 da `atom/` a componente** — `divider/separator` e `profile-completion-ring`, che nelle
  pagine di esempio sono **composti direttamente** (catena `slot Contenuto → row → col`, senza
  istanze in mezzo).

⚠ **I quattro `.building-blocks/offcanvas/*-content` restano come sono, e non sono un
residuo di nomenclatura**: hanno zero consumatori, e gli slot di `offcanvas/default`
contengono nodi generici (`side-offcanvas-obj`). Accanto vivono `offcanvas/panel` e
`offcanvas/item`, che sono la generazione nuova: quei quattro sono **materiale da
riconciliare**, non da rinominare.

### Due predicati corretti prima di eseguirli, e sarebbero passati entrambi

> **Registravo lo slot ATTRAVERSATO invece del genitore diretto.** Tutto cio' che sta dentro
> un'istanza messa in uno slot risultava «in uno slot», e la lista dei da-pubblicare era il
> doppio. La camminata giusta non scende dentro le INSTANCE se non attraverso i loro SLOT —
> ed e' la regola gia' scritta per i censimenti, applicata qui per la prima volta a una
> classificazione.

> **E «sta in uno slot» non copriva «e' composto direttamente in pagina».** Senza quel
> secondo controllo avrei reso privati undici componenti, togliendo a chi consuma la libreria
> la possibilita' di inserirli. Misurato distinguendo le istanze **autorate** dalle
> **ereditate**: **0 contro 229**. Il criterio reggeva, ma la prova andava cercata — e sugli
> altri due (`divider/separator`, `profile-completion-ring`) lo stesso controllo ha dato il
> risultato opposto e li ha promossi a componenti.

⚠ **Rinominare un main non rinomina le sue istanze.** Dopo la passata i figli degli slot si
chiamano ancora `.building-blocks/drilldown/item`: un censimento fatto sui nomi delle
**istanze** legge il passato, e va fatto su `mainComponent`.

## §13 — Il quarto tier ha un colore suo (02/09)

Direttiva utente: *«individua un nuovo colore (grigio?) per gli atom»*. Fino a oggi ATOM e
BUILDING BLOCK condividevano `tier/internal` (viola): **il colore codificava due livelli e la
pill tre**, quindi il cartiglio smentiva la propria etichetta.

Creati `tier/atom/{surface,border,pill,label}` nella collection `.Documentation`, con la stessa
struttura delle tre sorelle e valori presi dalla scala grigi del sistema — surface `#f5f5f7`
(`color/gray/97`), border `#c6c6c9` (`gray/80`), pill `#5d5e61` (`gray/40`), label `#ffffff`.

| tier | surface | pill | contrasto pill ⇄ label |
|---|---|---|---|
| public | `#f0f9f2` | `#1a8a42` | 4,95 |
| internal (building block) | `#f7f5ff` | `#7a5af8` | 4,53 |
| **atom** | **`#f5f5f7`** | **`#5d5e61`** | **6,49** |
| example | `#fef7ee` | `#e47701` | 3,03 ⚠ |

Ri-vestiti **16 cartigli ATOM su 16**; la descrizione di `tier/internal/surface` è stata
ristretta ai soli building block (diceva «building block o atomo», cioè descriveva la
sovrapposizione invece di correggerla).

> **Il grigio non è una scelta estetica: è l'unico colore che dice «materiale del sistema».**
> Verde, viola e arancio nominano tre ruoli *verso l'utente*; l'atomo l'utente non lo usa mai —
> il prefisso `.` lo esclude dalla libreria pubblicata — quindi il suo cartiglio non deve
> promettere niente. Un colore saturo su un componente non instanziabile è un invito che il
> file non può mantenere.

Cancello: **204 altezze identiche alla cifra** (168 658,6424 · 131 318,0096 · 130 040,3335 ·
129 861,4197 = **559 878,4052**), zero stantie, zero sbordi — i cartigli vivono sulle page di
libreria e non possono muovere i frame delle pagine d'esempio.

## §14 — I nomi: «default» che non e default, e i bottoni che non sono componenti (02/09)

Due direttive dell'utente nello stesso giro, e la misura le ha unite: *«dubito che il button
sia un public component per quello che ci siamo detti»* e *«ci sono un sacco di cose chiamate
default che default non sono su kit»*.

### Il tier: zero bottoni composti in pagina

Censite le istanze sui 51 frame campionati, col predicato giusto — non «e composto in pagina?»,
che qui non discrimina (tutto vive nello slot di `.layout/body`), ma **di CHI e lo slot che ti
contiene**. Risultato per la famiglia bottoni: **24 «in pagina» e 57 dentro un componente**; e
guardando il genitore diretto dei 24, **nessuno e composto davvero in pagina** — stanno tutti
dentro un `.btn-container` (che *e* `button-group/default`) oppure dentro un FRAME grezzo che
porta il nome del componente stesso, spesso col nome vecchio (`FRAME button/default/on-light`).

> **Il predicato ovvio non discrimina, e quello che discrimina non e una profondita: e una
> relazione.** «Composto direttamente in pagina» conta 51 nodi su ~2000 — il solo guscio — e
> assolve tutti. La domanda che separa i tre tier e *di chi e lo slot*: se e di un `.layout/*`
> la pagina ti compone, se e di un componente vero qualcuno ti INSERISCE. E la conferma finale
> non viene dal conteggio ma dal **genitore diretto**: un wrapper grezzo che porta il nome del
> componente e la firma di chi ha emulato a mano il contenitore.

### Il nome: `.btn-default` esiste, e in Figma si chiamava altrimenti

`.btn-default` e una classe vera del kit — **234 occorrenze nel markup** — e in Figma si
chiamava `button/text/default`, mentre `button/default` modellava `.btn-primary`/`.btn-secondary`,
che nel kit quel nome non ce l'hanno. Direttiva: *«seguiamo il kit il piu possibile»*.

| oggi | ancora kit | prima |
|---|---|---|
| `building-blocks/button/default` | **`.btn-default`** | `button/text/default` |
| `building-blocks/button/default/on-intro` | `.concept-b .btn-default` | `button/text/on-intro` |
| `building-blocks/button/solid` | `.btn-primary` · `.btn-secondary` | `button/default` |
| `building-blocks/button/icon` | `.btn-icon` | `button/icon` |
| `building-blocks/link` | `.btn-link` | `link/default` |
| `building-blocks/link/lever` | `.link-lever` | `link/lever` |
| `building-blocks/link/icon` | — | `link/icon` |

> **Il riciclo di un nome e pericoloso, e le due decisioni prese insieme lo tolgono.** Riportare
> `default` sul `.btn-default` significherebbe usare `button/default` per una cosa diversa da
> ieri: ogni commento e ogni template scritto prima diventerebbe ambiguo **senza che niente lo
> segnali**. Ma il ri-tiering cambia il prefisso di tutti e sette, quindi
> `building-blocks/button/default` e un nome che non e mai esistito e il vecchio sparisce del
> tutto. *Due decisioni che prese da sole hanno un costo, prese insieme lo annullano.*

> **`solid` non e nel kit, e la descrizione lo dichiara.** Cercata la vetrina dei bottoni: non
> esiste come pagina, quindi il kit non ha nemmeno un «nome umano» per il ramo. `.btn-primary` e
> `.btn-secondary` non hanno un cappello: «solid» nomina il tratto che li accomuna — gli unici
> due `.btn` con un fondo dipinto. Dove il kit non ha una parola si sceglie un nome descrittivo
> e **si scrive nella descrizione che non e un'ancora**, altrimenti chi verifica lo cerca nel
> CSS e apre una voce che non esiste.

### E nove «default» che non discriminavano niente

Per ogni famiglia con `/default` in coda ho contato i **fratelli sotto lo stesso prefisso**:
dove non ce ne sono, `default` non distingue nulla ed e un segmento vuoto.

- `comparison` · `wizard` · `tile` · `media` · `object-related` · `table` · `social-bar` —
  `/default` tolto, l'albero perde un livello e non perde informazione.
- `simple/call` (era `call/default`) e `simple/news` (era `news/default`) — **non era un
  suffisso vuoto, era un ramo sbagliato**: nel kit sono `.panel-cards-default-call` e
  `.panel-cards-default-news`, cioe due modificatori di `.panel-cards-default`, che in Figma e
  `simple/default`. Quattro membri della stessa famiglia del kit stavano in tre rami paralleli.

Restano dodici `/default` **legittimi** — quelli che distinguono il caso base da varianti
nominate (`bg/default` vs `bg/stretch`, `list/default` vs `list/file`, …) e quello di
`simple/default`, che e letteralmente `.panel-cards-default`.

Cancello: **204 altezze identiche alla cifra** (559 878,4052) dopo entrambe le passate, `tsc`
pulito, **16 template Code Connect** riallineati (9 + 7), zero rename senza template.

⚠ Aperti, e nominati dalla rigenerazione dei cartigli: due blocchi **MISTI**. `Action · button/text`
contiene i due bottoni text **e `navbar/object`**, che modella `.navbar-object` (la barra slim
dell'header, zero istanze) ed e finito li per associazione visiva — nel kit non e un `.btn`, e
il suo posto e Navigation. `Card · advantage-detail-spec` mescola l'atomo `contenitore` coi due
building block `riga`/`boxed`. Tutti e due si chiudono col giro degli spostamenti.

## §15 — Singolare o plurale: la risposta e' 63 su 68 (02/09)

Domanda dell'utente: *«dobbiamo decidere i plurali/singolari: `.atom/` e `building-blocks/`
secondo te e' corretto?»* Non e' una questione di gusto: si conta.

Censiti i **68 segmenti contenitore** dei nomi delle 215 famiglie — cioe' ogni segmento che
non e' l'ultimo. Al plurale sono **cinque**, e tre non sono nemmeno una scelta:

| segmento | n | e' una scelta? |
|---|---:|---|
| `building-blocks` | 41 | **si** — l'unico plurale deliberato |
| `offcanvas` | 7 | no, e' invariabile |
| `steps` | 1 | no, e' l'**ancora**: la classe del kit e' `.steps` |
| `slider-items` | 1 | **no, e' un difetto** — il fratello si chiama `slider-item` |

Quindi **63 su 68 sono singolari**, e il file aveva gia' deciso: `button/`, `card/`, `list/`,
`table/`, `simple/`, `picture/` sono tutti singolari *anche quando contengono piu' cose*.
`building-blocks/` → **`building-block/`**, 41 famiglie e 42 template.

> **Il segmento qualifica il nodo, non lo contiene — ed e' questo che decide il numero.**
> `.atom/tag` si legge «tag: e' un atomo»; `building-block/campaign-slide` «campaign-slide: e'
> un building block». Al plurale la stessa riga suona come un percorso di cartelle, che e'
> un'altra promessa: una cartella la apri e ci trovi dentro delle cose, un qualificatore lo
> leggi e sai cosa hai in mano. La convenzione esterna (l'atomic design dice «atoms») perde
> contro la coerenza interna, perche' e' l'albero che chi lavora vede tutti i giorni.

> **E il censimento del NUMERO ha trovato un difetto di PUBBLICAZIONE.** Quattro famiglie si
> chiamavano `.building-blocks/offcanvas/*` — **col punto**, quindi escluse dalla libreria
> pubblicata — mentre le altre 37 no. Dopo la decisione dell'utente («se i building block non
> possono essere usati se non pubblicati, vanno pubblicati») erano un residuo, e nessuno dei
> censimenti sul tier le aveva viste: il predicato cercava `^\.?building-blocks/`, cioe' il
> punto **opzionale**, quindi le contava fra le sane. *Una tolleranza in un predicato e' anche
> un difetto che quel predicato non potra' mai trovare.*

Cancello: **204 altezze identiche alla cifra** (559 878,4052), `tsc` pulito, **42 template**
riallineati sul campo `component=` e **76 riferimenti nei commenti** di 39 file — perche' un
nome vecchio citato in prosa fa divergere i due vocabolari esattamente come uno nel campo.

## §16 — «default» e' l'ancora, «base» e' il caso base (02/09)

Rilievo dell'utente: *«dobbiamo anche risolvere la card "default" del kit, che su figma si
chiama simple»*. Vero, ed era **l'unica eccezione su nove rami**: ogni altra famiglia di `Card`
prende il nome dal suffisso dopo `.panel-cards-` (`bg`, `picture`, `reactive`, `comparison`,
`wizard`, `trendy`, `detailed`, `service`) — solo `.panel-cards-default` si chiamava `simple`.

Ma rinominare il ramo apriva la domanda del caso base, perche' i fratelli usano tutti
`<ramo>/default`. La regola scelta dall'utente e' piu' forte del rename che l'ha suggerita:

> **«default» e RISERVATO all'ancora: lo porta solo chi nel kit ha davvero una classe che
> finisce in `-default`. Il caso base di un ramo si chiama «base».**

Prima la stessa parola diceva due cose — «la classe `.btn-default` del kit» e «la variante
senza modificatori» — e chi legge un nome non poteva sapere quale delle due. Ora il nome e'
falsificabile: se dice `default`, il kit ha quella classe.

| resta `default` | perche' |
|---|---|
| `building-block/button/default` | `.btn-default`, 234 occorrenze nel markup |
| `bg/default` | `.bg-config-default`, `core.css` 9306 · 13322 |

| diventa `base` | |
|---|---|
| `default/base` (era `simple/default`) · `default/icon` · `default/call` · `default/news` | il ramo prende il nome del kit |
| `picture/base` · `reactive/base` · `button-group/base` · `accordion/base` · `box-summary/base` · `list/base` · `offcanvas/base` | |

> **Il censimento ha impedito una rinomina sbagliata, con la firma che aveva gia' salvato il
> bottone: la classe del kit citata nella descrizione.** `bg/default` sembrava un caso base
> come gli altri sei; `.bg-config-default` invece esiste davvero — sta su `.panel-cards-bg`
> nudo, con `mode-flush` e con `mode-stretch`, e ha per fratello `.bg-config-01`, che in Figma
> e' gia' `bg/config-01`. Il ramo `bg` ha un asse `bg-config-{default|01}` × `mode-stretch`, ed
> era **gia' fedele**. *Prima di applicare una regola di forma a una lista, chiedi a ogni voce
> se il kit ha la parola che stai togliendo.*

Cancello: **204 altezze identiche alla cifra** (559 878,4052), `tsc` pulito, 11 template sul
campo `component=` e 24 riferimenti nei commenti di 25 file.

## §17 — Gli spostamenti, e il punto che rende ridondante il segmento (02/09)

Chiusi i due cartigli misti, i tre spostamenti fra page e il segmento `.atom/`.

### I due misti, e il predicato che si e' corretto da se'

`Action · button/text` conteneva i due bottoni **e `navbar/object`**, finito li per associazione
visiva — nel kit `.navbar-object` e la barra slim dell'header e non e un `.btn`. Spostato in
`Navigation › Headers`, dove la sua famiglia gia' vive. `Card · advantage-detail-spec` mescolava
l'atomo `contenitore` coi due building block `riga`/`boxed`: **spezzato in due cartigli** e
spostato in `Section › Abstract`, come deciso.

> ⚠ **Un cartiglio non si clona per spezzarlo: `clone()` duplica i COMPONENT_SET che contiene.**
> Si clona la sola **testata** — dopo aver verificato con una guardia che non contenga
> componenti — e si ricostruisce il corpo con tre frame vuoti. Il set vero ci si **sposta**
> dentro, non ci si copia.

> **Il secondo segmento nomina la FAMIGLIA di appartenenza, non l'ospite — e il censimento ha
> corretto il predicato che l'aveva aperto.** Confrontando il secondo segmento col nome del
> componente ospite risultavano 11 disallineati: **otto erano falsi positivi**.
> `building-block/table/row-cap` ha per ospite `main-pills` ed e giusto cosi' — e una riga di
> tabella anche quando vive dentro una pillola. I casi veri erano i tre col nome **piatto**, la
> cui madre e una famiglia che esiste: `campaign-slide` → `banner-campagna/slide`, `hero-slide`
> → `hero-homepage/slide`, `carousel-servizio` → `carousel-servizi/item`.

### Il punto basta: `.atom/` era ridondante

Rilievo dell'utente: *«siccome figma comunque mi aggrega sotto "hidden" i componenti che
iniziano per ".", togliamo `.atom/` dal percorso»*. Giusto, e con una conseguenza in piu' di
quella cercata: **senza quel segmento l'atomo sta sotto la propria famiglia**, che e la stessa
regola appena stabilita per i building block.

`.atom/media/picture/image` → **`.media/picture/image`**. Quarantasette famiglie, zero
collisioni; e sette dei 35 rami risultanti hanno una **famiglia pubblica omonima**
(`.button-group`, `.media`, `.accordion`, `.steps`, `.pagination`, `.tab`, `.pill-showcase`),
cioe l'atomo compare ora accanto a cio' di cui e un pezzo.

> **Il predicato del tier cambia con esso, e migliora: non piu' un prefisso da riconoscere ma
> il PRIMO CARATTERE.** `n.charAt(0) === '.'` e la stessa condizione che Figma applica per
> escludere dalla pubblicazione — quindi il censimento smette di approssimare la regola del
> motore e la usa. E' anche il rimedio strutturale al difetto del §15, dove un predicato col
> punto **opzionale** (`^\.?building-blocks/`) non poteva vedere quattro famiglie non
> pubblicate.

⚠ **`.layout/` resta**, e la ragione e' che li' il segmento non e un tier: `body`,
`content`, `content-wrap`, `content-multiwrap`, `grid-row`, `grid-column` sono una **famiglia**
— i sei pezzi del guscio di pagina — e togliere `layout` perderebbe informazione invece di
toglierne di ridondante.

Cancello: **204 altezze identiche alla cifra** (559 878,4052) dopo l'intero giro, `tsc` pulito,
**96 cartigli e zero misti**, 47+3 template sul campo `component=` e 64 riferimenti in prosa.

⚠ Debito d'igiene **preesistente**, nominato e non corretto (sarebbe un giro suo): `Navigation`
ha **7 nodi sciolti al primo livello** e due file di sezioni; `Drilldown menu` sborda di 1832px;
`Section` ha gutter da 225 a 1301 e tre `y` diverse; `Action` ha tre sezioni che sbordano di
16-20px. Quello che questo giro ha introdotto e' stato corretto: il buco di 1596px lasciato in
`Card › Detailed` dal blocco spostato (ricompattato al gutter 24 che il gruppo gia' usava) e la
`Social bar`, arrivata con la convenzione di Data display e portata a filo come le sorelle.

## §18 — L'albero del pannello non e' quello del nome (02/09)

Rilievo dell'utente, con due screenshot del pannello Assets: *«uhm non mi pare ordinata come
soluzione»*. Aveva ragione, e il difetto era **nella mia analisi di stamattina**: avevo scelto
«il tier in testa» ragionando sul percorso del nome, **ignorando che Figma raggruppa gia' per
page e per sezione**.

L'albero vero e' `page › sezione › segmenti del nome`, e su `Card / Detailed` dava:

```
detailed ▸ bg, bg-stretch          ← il primo segmento ripete la sezione
building-block ▸ details-content   ← il tier spezza la famiglia
```

Misurato: **36 famiglie** hanno il primo segmento uguale al nome della sezione, e **17 sezioni**
hanno una cartella `building-block` in mezzo — in molte con **una sola voce**, cioe' un livello
di cartella per un elemento.

> **Un albero si progetta sull'albero che l'utente vede, non su quello che scrivi.** Il nome
> non e' il percorso: e' la parte del percorso che aggiungi a un raggruppamento che esiste
> gia'. Avevo contato «un quarto dei building block non ha famiglia madre» — vero — e ne avevo
> dedotto che il tier dovesse stare in testa; ma il contesto della famiglia lo dava gia' la
> **sezione**, e il prefisso ci aggiungeva un livello che spezzava proprio cio' che volevo
> tenere insieme.

**Decisione dell'utente**: *«creiamo un'unica famiglia building block, i cui figli replicano il
percorso del component di riferimento se presente, altrimenti avranno sottofamiglie per
tipologia di asset»*. Cioe': il ramo `building-block/` resta — il tier deve restare leggibile
dal nome, o il censimento non puo' rifarsi da solo — e **quello che va sistemato e' la sua
struttura interna**.

Censiti i 41: **25 avevano gia' la madre**. Degli altri 16, **undici avevano gia' una
sottofamiglia per tipologia** e il mio predicato non li vedeva — chiedeva una madre *pubblica*,
e `button` non lo e' **perche' i bottoni sono tutti building block**. I casi veri erano cinque
nomi piatti, piu' il caso base di `link`:

| prima | dopo |
|---|---|
| `building-block/details-content` | `building-block/detailed/content` |
| `building-block/breadcrumbs-item` | `building-block/breadcrumbs/item` |
| `building-block/carousel-b-item` | `building-block/carousel/b-item` |
| `building-block/carousel-dot` | `building-block/carousel/dot` |
| `building-block/abstract-advantage` | `building-block/abstract/advantage` |
| `building-block/link` | `building-block/link/base` |

E per la stessa regola i cinque atom del carosello, che erano piatti e appartengono a una
tipologia sola: `.carousel-arrows` · `-arrow` · `-dots` · `-b` · `-indicator` →
**`.carousel/*`**.

Esito: **venti rami di `building-block/`, tutti con una sottofamiglia, zero nomi piatti**. Gli
undici atom rimasti piatti (`.tag`, `.user`, `.offer-box`, …) lo sono legittimamente: sono
soli nella loro tipologia, e una sottofamiglia per un elemento e' il livello di troppo che
questo giro sta togliendo.

Cancello: **204 altezze identiche alla cifra** (559 878,4052), `tsc` pulito, **96 cartigli e
zero misti**, 11 template sul campo `component=` e 33 riferimenti in prosa.

⚠ **Resta aperto il primo dei due difetti**: 36 famiglie hanno il primo segmento uguale al nome
della sezione (`Card / BG → bg/default`, `Card / Picture → picture/base`). Non si toglie
rinominando — senza quel segmento i nomi perdono unicita' (`bg/default` e `picture/base`
diventerebbero `default` e `base`, indistinguibili fuori dal loro contesto) — quindi la scelta
e' fra un livello ridondante nel pannello e nomi non autoportanti. **Da decidere, non da
eseguire.**

## §19 — Il nome autoportante: `card-picture` (02/09)

Il difetto lasciato aperto dal §18 — **44 famiglie col primo segmento uguale al nome della
sezione** — non si toglie rinominando in negativo. La soluzione dell'utente e in positivo:
*«lo risolvi chiamandoli Card/Card-Picture ecc.»* — cioe non TOGLIERE il segmento ma renderlo
**autoportante**, cosi la sezione smette di ripeterlo.

Applicato ai rami della page Card che modellano `.panel-cards-*` e il cui primo segmento e
ambiguo fuori dal proprio contesto: **25 famiglie** prendono il prefisso `card-`.

| prima | dopo |
|---|---|
| `picture/base` · `/stretch` · `/mosaic` · `/mosaic-stretch` | `card-picture/*` |
| `bg/default` · `/config-01` · `/stretch` · `/config-01-stretch` | `card-bg/*` |
| `default/base` · `/icon` · `/call` · `/news` | `card-default/*` |
| `detailed/bg` · `/bg-stretch`, `building-block/detailed/content` | `card-detailed/*` |
| `reactive/*` · `trendy/*` · `appointment/*` · `posteid/data` | `card-*` |
| `comparison` · `service` · `wizard` | `card-comparison` · `card-service` · `card-wizard` |

> **Il criterio non e la ridondanza ma l'AMBIGUITA: si prefissa dove il segmento non regge da
> solo.** «picture», «bg», «detailed», «default» cercati nel pannello non dicono se sono la
> card o l'immagine dell'hero; «abstract», «footer», «offcanvas», «pagination», «breadcrumbs»
> si'. Per questo le 26 ridondanze rimaste — tutte su Section, Navigation e Containment — non
> si chiudono cosi': il loro nome e gia autoportante, ed e la **sezione** a ripeterlo.

Cancello: **204 altezze identiche alla cifra** (559 878,4052), `tsc` pulito, 96 cartigli e zero
misti, 25 template sul campo `component=`.

## §20 — Le sezioni non pagavano il loro costo: pilota su Card (02/09)

Osservazione dell'utente: *«si possono addirittura convertire le sezioni in frame... non ho
capito il vantaggio delle sezioni che non hanno manco l'autolayout per tenere le cose
ordinate»*. Misurato: **67 sezioni, tutte con un fill bianco, ZERO collassate**, e il
`devStatus` non e nemmeno leggibile dal Plugin API in questo runtime. Cioe erano usate come
contenitori con un nome e un fondo — per cui un FRAME basta.

| | SECTION | FRAME |
|---|---|---|
| **compare nel pannello Assets** | **si** — e' il livello di troppo | **no** |
| auto-layout | **no** | si |
| si collassa | si (0 in uso) | no |
| ritaglia | mai | si di default: va spento |

> **Il livello che l'utente vedeva nel pannello non veniva dal nome: veniva dal TIPO di nodo.**
> Per due giri ho cercato la soluzione nel percorso — togliere il tier, prefissare le card —
> e il portatore era un altro. Convertire la sezione in frame lo toglie e in cambio da'
> l'auto-layout, che e la regola che questo file gia' dichiara («auto-layout finche' e'
> possibile... vale per i componenti *e* per i contenitori di composizione») e che le sezioni
> **non possono rispettare**.

Pilota su `Card`: **13 sezioni → 13 frame auto-layout verticali**, GROUP intermedi appiattiti,
`clipsContent = false` (una SECTION non ritaglia mai), gutter interno 24 e padding 70/40 —
la convenzione che la page gia' usava. Fila unica a y=0, ordine alfabetico, gutter 76: **zero
sbordi, zero sovrapposizioni**.

> ⚠ **Un GROUP svuotato si cancella da se': `remove()` dopo aver spostato tutti i figli
> solleva** («The node with id … does not exist»), e la chiamata e transazionale, quindi
> annulla anche le dodici conversioni riuscite prima. Serve la guardia `if (!g.removed)`.

> ⚠ **Appiattendo un GROUP i margini si sommano due volte.** Il group stava a `y=70` dentro la
> sezione e i suoi figli a `y=70` dentro il group: portando i figli nella sezione con
> `y = gy + fy` il primo blocco finisce a 140, e il padding calcolato dal minimo esce **140/0
> invece di 70/40**. Il padding non si deriva dai figli appena spostati: si prende dalla
> convenzione della page, misurata prima di toccare.

Cancello: **204 altezze identiche alla cifra** (559 878,4052) — le pagine d'esempio non
dipendono da come sono contenuti i main.

⚠ **Da verificare nell'UI, che l'API non puo' misurare**: il pannello Assets deve ora leggere
`Card / card-picture ▸ base` invece di `Card / Picture / card-picture ▸ base`. Se conferma, si
convertono le altre **54 sezioni**; se no, la conversione si annulla ricreando le sezioni dai
frame.

## §21 — ⚠ CORREZIONE al §20: il livello non veniva dalla sezione (02/09)

Il §20 dichiarava, con tanto di tabella: *«SECTION → compare nel pannello Assets; FRAME → no»*.
**E' l'opposto.** L'utente ha convertito, guardato, e riportato i due fatti che l'API non puo'
misurare — il pannello Assets e' UI, e nessuna chiamata lo interroga:

1. **un FRAME chiamato `" "` appare come cartella VUOTA**; una SECTION no;
2. **una SECTION appare solo se ha un nome.**

Da cui la ricetta vera, e il perche' del breadcrumb `Card / Detailed / detailed / bg` da cui
tutto e' partito: `Detailed` non era la sezione, era il **`GROUP Detailed` che ci stava
dentro**. Il livello lo creava il contenitore intermedio, non il tipo di nodo.

| | appare nel pannello? |
|---|---|
| SECTION con nome | **si** |
| SECTION con nome `""` | **no** |
| FRAME (anche con nome `" "`) | **si**, e vuoto |
| GROUP intermedio | **si** — era lui |

> **Avevo costruito una tabella di comportamenti che non avevo misurato, e l'avevo scritta come
> se lo fossi.** Il §20 dice «misurato» e nella riga che conta non lo era: le proprieta' delle
> sezioni le avevo lette (fill, collassate, devStatus), il **comportamento del pannello** l'ho
> dedotto da uno screenshot e da un'inferenza sul percorso. Costo: una conversione avanti e una
> indietro su 13 sezioni. *Quando una conclusione riguarda l'interfaccia e non il documento,
> l'unica misura possibile e' qualcuno che guarda — e va chiesta prima di eseguire, non dopo.*

**Ricetta finale, applicata a `Card`:**
- **SECTION** (non FRAME), perche' e' l'unico contenitore che il pannello ignora;
- **nome `""`** — la stringa vuota, che una SECTION accetta e un FRAME no (li' Figma
  la rimpiazza con «Frame»);
- **nessun contenitore intermedio**: i GROUP sono stati appiattiti, ed erano loro il livello;
- **titolazione interna** con la ricetta di Action — `_Status` («UI LIBRARY - POSTE.IT»),
  `Divider`, `Title` (titolo + una riga di descrizione) — che restituisce sul canvas il nome
  che la sezione non ha piu'.

Mappa dei nomi tolti, che ora vivono solo nella titolazione: Default → «Card base» · BG → «Card
con fondo» · Picture → «Card con immagine» · Reactive → «Card reattiva» · Detailed → «Card
dettagliata» · Trendy → «Card in evidenza» · Call → «Card contatto» · Comparison → «Card
comparativa» · Service → «Card servizio» · PosteID → «Card PosteID» · Wizard → «Card wizard» ·
News → «Card notizia» · Appointment → «Card appuntamento».

> ⚠ **Un figlio `FILL` dentro un genitore che HUGGA collassa il genitore.** Aggiungendo la
> titolazione con `layoutSizingHorizontal = 'FILL'` dentro i frame auto-layout, le larghezze
> sono scese da 1320-2150 a **708** e le altezze sono esplose (`Detailed` a 32 272 px, quattro
> volte il vero). La larghezza va fissata **prima** di mettere i figli a FILL.

> ⚠ **Un GROUP svuotato si cancella da se'**: `remove()` dopo aver spostato i figli solleva, e
> `use_figma` e' transazionale — annulla anche le conversioni riuscite prima. Guardia
> `if (!g.removed)`.

Cancello: **204 altezze identiche alla cifra** (559 878,4052). Igiene di `Card`: 13 sezioni,
**13 nomi vuoti**, zero materiale sciolto, margine **70/40/40/40 uniforme**, gutter **76**,
fila unica a y=0, zero sovrapposizioni.

⚠ **Le sezioni non si trovano piu' per nome**: chi le cerca in uno script usa il TEXT dentro
`Title`. I cartigli invece hanno nomi propri (`blocco — …`) e i censimenti sul tier non sono
toccati.

## §22 — I nomi piatti su tutto, e i cartigli riallineati (02/09)

Il §21 aveva chiuso la forma del contenitore; restava il **nome** di cio' che ci sta
dentro. Applicata a tutte e dieci le page la convenzione che Card gia' portava: le
slash diventano trattini, perche' il livello nell'albero lo danno **page e frame**, e
il nome dev'essere autoportante.

**149 famiglie rinominate.** Il punto resta il primo carattere degli atom (e' il
predicato di pubblicazione, non una convenzione grafica) e `building-block-` resta il
marcatore di tier — quindi la tabella dei tier in `CLAUDE.md` dice ora
«`building-block-` in testa».

Tre nomi ripetevano la propria famiglia e si sono accorciati — `text-field/text-field`
→ `text-field`, `text-area/text-area` → `text-area`, `tab/tab` → `tab`. E **nove
portavano `-base`**: con il livello dato dal frame, il caso base non ha bisogno di un
marcatore (`card-picture-base` → `card-picture`, `offcanvas-base` → `offcanvas`).

> **La verifica di una rinomina di massa non e' contare i rinominati: e' il join fra
> i due lati.** 256 bersagli locali dei template Code Connect contro i nomi vivi in
> Figma, id per id: **zero drift**. I quattro `!null` sono i template orfani
> `carousel/h-scroll/*`, gia' noti da prima. Un conteggio che torna (149 rinomine,
> 149 campi `// component=` aggiornati) e' un indizio, non una prova: due errori
> simmetrici lo lasciano intatto.

### I cartigli: da 97 a 108, e una firma sola

L'aggregazione dei cartigli era per **tronco** (`card-bg`, `.media-trendy`), e col
nome piatto il tronco non e' piu' il nome di niente. Criterio nuovo, e sta in una riga
perche' dev'essere applicabile senza giudizio:

> **Un cartiglio tiene insieme piu' famiglie solo quando il suo titolo e' il nome di
> UNA di esse.** `card-default` + `card-default-icon` stanno insieme, perche' la
> seconda e' un modificatore della prima; `card-bg-default` e `card-bg-config-01` no,
> perche' `card-bg` non esiste.

Otto cartigli divisi, **+12** (97 → 108, il nono — `.content-pattern` — resta unito
perche' il suo nome fa da tronco a `.content-pattern-reverse`). Lo split e' stato
meccanico perche' **il corpo aveva gia' un sotto-frame per famiglia**: si clona il
blocco e si tiene un sotto-frame per copia.

E i titoli: **zero titoli che non siano il nome di una famiglia contenuta**, verificato
con un predicato che non chiede il kit — `f.includes(t.characters)`.

> **Il titolo non si traduce.** La titolazione dei frame di Card diceva «Card
> appuntamento», «Card con fondo», «Card in evidenza»: parole che nel file non esistono.
> Ora e' `«page» «frame»` — **Card Appointment**, Card BG, Card Trendy — cioe' le stesse
> parole che si leggono nel pannello Assets. La descrizione resta in italiano: e' prosa,
> non un indirizzo.

### L'uniformita', e le due differenze che c'erano davvero

Firma grossolana su 108 cartigli: prima **9 gruppi**, ora **4**, e i quattro
differiscono *solo per il tier della pill*. Le differenze erano due:

1. **22 cartigli senza stili di testo** (Data display e Feedback): geometria identica,
   `.documentation/block-title` e `.documentation/tag-bold` mai applicati.
2. **15 cartigli di vecchia generazione su Section**: `testata/filo/corpo` diretti,
   senza i due wrapper. Ricostruiti clonando la ricetta da un modello — e la
   ricostruzione e' uscita **neutra**: 14 blocchi su 15 alla stessa identica misura di
   prima.

> ⚠ **`—` nel censimento voleva dire «non misurato», non «assente».** La prima firma
> leggeva lo stile del titolo passando dal wrapper, che sui vecchi era `null`: quei 15
> risultavano «senza stile» e lo stile ce l'avevano. Un valore mancante e un valore non
> letto vanno scritti diversi, altrimenti il censimento ordina un lavoro che non esiste.

> ⚠ **Il predicato per nome ha mancato 14 cartigli di Feedback perche' il loro wrapper
> si chiama `" "` invece di `Frame 1`.** Non ha fallito: ha risposto «niente TEXT in
> testata» su tutti e quattordici. Il finder che regge non cerca il wrapper per nome,
> cerca **il figlio che contiene la testata**.

### La colonna della descrizione, e il FILL che schiaccia

I 15 vecchi e `button — on dark` non avevano proprio la colonna della descrizione: e'
stata costruita con la ricetta del modello — `corpo` HORIZONTAL gap 24, `col` del
contenuto, `col` FISSA a 380 con dentro `desc` e il TEXT su `.documentation/body`.

> ⚠ **In un blocco che HUGGA, la colonna del contenuto va HUG, non FILL.** Messa a FILL,
> `abstract-search` e' uscita con la colonna a 1119 e dentro 1258 di contenuto: 139px
> ritagliati, con l'altezza invariata e nessun errore. La prova controllata su un solo
> blocco e' costata una chiamata e ha evitato di ritagliare quindici cartigli.

> ⚠ **E un figlio `FILL` in VERTICALE dentro un genitore che ora hugga collassa allo
> stesso modo.** `button — on dark` e' passato da 880 a 258 di altezza: il contenuto
> aveva `layoutSizingVertical: FILL` ereditato da quando il genitore aveva un'altezza
> propria. Rimesso a HUG, il blocco e' tornato **alla misura esatta di prima**.

**98 descrizioni scritte** (su 108: le altre dieci erano gia' scritte), in linguaggio di
design invece che di codice — che cos'e' il componente e quando si usa, non la classe e
la riga di `core.css`. L'ancora resta dov'e' verificabile: nella descrizione della
famiglia.

### Igiene

Quattro sezioni sbordavano dopo l'allargamento (`Abstract` di 1247px) e sono state
rifilate al margine della propria page. Poi **dieci page riportate a fila unica, y=0,
gutter 76** — che era la convenzione di Action, Card e Containment e ora e' di tutte;
prima Data display stava a 171, Feedback a 124, quattro page a 200 e Section aveva
sovrapposizioni. `Navigation` resta fuori: ha quattro nodi sciolti e sezioni su due
righe, ed e' un giro suo.

Cancello: **204 altezze identiche alla cifra** — 168 658,6424 · 131 318,0096 ·
130 040,3335 · 129 861,4197 = **559 878,4052**, zero stantie e zero sbordi. Le page di
libreria non entrano nella base, ma la rinomina tocca i **main** che le 204 bande
istanziano: che non si muova un pixel e' esattamente cio' che prova che una rinomina
e' una rinomina.

## §23 — La forma nuova su tutte le page, e i 102 cartigli che mancavano (02/09)

Card era l'unica page nella forma decisa: **frame auto-layout titolato**. Le altre dieci
erano SECTION, e il censimento ha trovato tre famiglie di forma:

| | n | che cosa c'era | che cosa serviva |
|---|---:|---|---|
| A | 16 | SECTION che avvolge un contenitore **gia' titolato** | sciogliere la sezione |
| B | 13 | SECTION che avvolge un contenitore **senza titolazione** | sciogliere + costruire |
| C | 8 | SECTION con piu' figli sciolti | contenitore + titolazione |

> **La sezione e il frame dentro avevano lo stesso nome, e nel pannello facevano due
> livelli.** `SECTION«Links»` conteneva `FRAME«Links»`: il percorso letto dal pannello era
> `Action › Links › Links › building-block-link`. Non era una scelta, era un residuo — e
> si vede solo dal pannello, che nessuna chiamata interroga. Sciolta la sezione, il livello
> torna uno.

**Esito: zero SECTION rimaste su undici page**, tutte a frame auto-layout `VERTICAL`,
`gap 24`, `padding 70/40/40/40`, con `_Status` + `Divider` + `Title`. Le 13 titolazioni
che avevano il solo titolo hanno ora anche la riga di descrizione.

### I cartigli: da 108 a 210

Il censimento delle famiglie **fuori da ogni cartiglio** ne contava **102** — Navigation 34,
Section 30, Input 21, Layout 7, Overlay 4, e sei sciolte a livello di page (i «collocare»
dei commenti). Costruiti tutti, con titolo, tier e descrizione.

> **Un cartiglio non si clona: si clona la sua TESTATA.** Il modello di tier contiene la
> famiglia che documenta, e clonarlo intero **duplicherebbe un COMPONENT_SET** — cioe'
> creerebbe componenti nuovi nella libreria pubblicata. Si clona `Frame 1` (testata + filo,
> che portano il colore del tier per legame a variabile) e si costruisce il resto.

Verifica finale: **210 cartigli, 4 firme — una per tier**, zero famiglie scoperte, zero
titoli che non siano il nome di una famiglia contenuta, zero descrizioni segnaposto. E i
conteggi di tier in `CLAUDE.md` sono stati ripresi dal file: **117 componenti, 40 building
block, 52 atom**.

> ⚠ **Un cartiglio creato al posto di una famiglia sciolta nasce dove stava la famiglia.**
> Le sei sciolte stavano a livello di page, quindi i loro cartigli sono diventati
> contenitori di primo livello — Navigation e' passata da 7 a 11 «sezioni». «Collocare» non
> era mettere il componente in un cartiglio: era mettere il cartiglio nella sua sezione.

Cancello: **204 altezze identiche alla cifra** (559 878,4052), zero stantie e zero sbordi,
zero nodi sciolti su undici page, fila unica con gutter 76.

## §24 — I 66 cartigli sepolti, e il main che prendeva la misura dal cartiglio (02/09)

I commenti recenti dell'utente — `collocare` ×6, `riordinare` ×4, `fix`/`fixare` ×5,
«è nella page giusta?», «questo va qui?», «sborda» — avevano **una causa sola**: la
convenzione nuova mette i cartigli come figli diretti del frame di famiglia, e **66 su
207 erano sepolti dentro wrapper di vecchia generazione**, fino a **sette livelli**
(`Input > Toggles > toggles > Container > Main Container > Main Container > Form
Controls Container > cartiglio`). Nel pannello assets un componente là sotto non si
trova; sulla tela l'ordine è arbitrario.

Fatto, in cinque passi verificabili: appiattimento dei wrapper **anonimi** (tenendo
quelli che *nominano* un raggruppamento — `colonna — …`, `riga — …`), rimozione dei
gusci ormai vuoti, riordino per tier (**componente → building block → atom**, stabile
dentro il tier), uniformazione delle larghezze, rifilatura delle file. Esito: **190
cartigli diretti su 207**, **36 famiglie conformi all'ordine, zero fuori ordine, zero
sbordi, zero fuori fila**; i 17 che restano annidati stanno nella riga **dichiarata**
di `Section/Abstract`.

> **Un raggruppatore si tiene se il suo nome dice perché esiste, si scioglie se no.**
> Il predicato non è la profondità né il tipo: è se il nome porta informazione.
> `Container`, `Main Container`, `Frame 690721`, `frame ▸ frame` non ne portano;
> `colonna — COMPONENTE · abstract/*` e `01 · Public components` sì. Sciogliendo i
> primi si guadagna il pannello assets; sciogliendo i secondi si perde una scelta di
> presentazione — ed è successo: appiattendo la riga di `Abstract` la famiglia è
> passata da 19 370 a **31 634** di altezza, perché i cinque gruppi affiancati sono
> finiti in colonna. Ripristinata la riga, e rinominata con la ragione dentro.

> ⚠ **Le corsie di `Data display/Lists` erano CARTIGLI DI VECCHIA GENERAZIONE, non
> raggruppatori.** `Tier — Public components` ha la struttura di un cartiglio
> (`Frame 1` / testata / pill / `Frame 2` / corpo) con la descrizione segnaposto
> «Descrizione componente.» e il nome vecchio (`List/default`): un doppione del
> cartiglio nuovo che stava dentro. Rimosse. *Un nodo che ha la struttura di un
> cartiglio e non il suo nome è un cartiglio, e va confrontato col nuovo prima di
> essere trattato come contenitore.*

### Il difetto di fondo: 60 main prendevano la larghezza dal cartiglio

Uniformando le larghezze delle famiglie, **`form-privacy — sm` è calata di 24**. La
catena, che vale oltre il caso: **60 componenti main erano `FILL` dentro la colonna del
cartiglio**, quindi la loro larghezza *era* quella della famiglia; cambiandola è
cambiata la misura del componente, e con lei l'andata a capo dei suoi testi.

> **Il cartiglio documenta il componente, non lo dimensiona.** Un main FILL rende la
> misura di un pezzo del design system dipendente da una scelta di impaginazione della
> documentazione — e nessun censimento la vede, perché il main è internamente coerente
> a ogni larghezza. Congelati tutti e 60 a `FIXED` sulla larghezza che avevano, l'intera
> uniformazione è passata a **cancello invariato**: è la prova che il legame era il
> difetto, non il valore.

> **E il ripristino della larghezza non ha ripristinato la pagina.** Rimesse le famiglie
> ai valori di partenza, `form-privacy` restava a 2275: perché il TEXT dell'istanza
> aveva un **override di `layoutGrow` senza override di `width`** — segue il main, e il
> main era tornato a 690 dando al TEXT 623 invece dei 603 che l'istanza avrebbe
> calcolato da sé. *Un override parziale è peggio di un override intero: la proprietà
> che manca continua a seguire il main, e il nodo diventa una miscela di due contesti.*

> **La causa vera era un piano più su, e l'ha nominata il kit.** Il `box-body` di tre
> istanze era `HUG` dove main e altre bande dicono `FILL`: il testo non andava mai a
> capo. Corretto, `form-privacy` è tornata a **2299 con i box-rack a 86/62/62 — il kit
> alla cifra** — e il modello è ora onesto. *Un difetto preesistente e mascherato si
> scopre quando qualcosa lo perturba: il giro che lo fa emergere non l'ha introdotto.*

### Due difetti veri trovati dai commenti

- **`social-bar`: due icone su quattro capovolte** (`rotation = -180` su `linkedin` e
  `mail`), non una come diceva il pin. Raddrizzate a posa assoluta invariata (4536,509
  e 4574,509 prima e dopo), e le quattro tornano allineate a `y=10` con passo 38.
  *Quando un rilievo nomina un difetto su un caso, misura la stessa proprietà su tutti
  i fratelli: il caso segnalato è quasi sempre quello in cui si vede di più, non l'unico.*
- **`social-bar` era su `Action`** mentre il suo atomo (`.social-icons`) e i fratelli
  (`footer-social-*`) stanno su `Section`. Nel kit è `ul.social-bar` dentro
  `pills-light-content-social.html`, cioè un blocco di contenuto: creata la famiglia
  **`Section/Social`** con il componente e l'atomo. *Il secondo segmento nomina la
  famiglia a cui il pezzo appartiene, non chi lo ospita — e vale anche per la page.*

- **`building-block-table-row-bordered`: 18 varianti su 30 erano `layoutPositioning:
  ABSOLUTE` dentro il set** — posate a coordinate invece che nella griglia. È il
  «sborda» del commento. Con loro, quattro componenti di `Footer` erano ABSOLUTE a
  x=2608, fuori dal proprio cartiglio: residuo del contenitore orizzontale appiattito.

> ⚠ **Il mio primo predicato di sbordo aveva il segno sbagliato**: misurava
> `(rb.x+rb.width) − (bb.x+bb.width)` e riportava `−144` come sbordo, che è il contrario
> (contenuto più piccolo del contenitore). Un predicato di sbordo si scrive con due
> `Math.max(0, …)`, uno per lato — altrimenti accusa i nodi sani e tace su quelli rotti.

## §25 — Le ancore, i tier e la perturbazione che ha creato 408 override (02/09)

Chiusi cinque commenti recenti con la misura; il conto onesto è che **due sono stati
chiusi bene, due hanno prodotto una risposta scritta invece di una correzione, e uno mi
è costato un giro intero per un errore mio.**

### `.level-range` e il suo valore: il tier lo decide la RAGGIUNGIBILITÀ

Il commento chiedeva «bb o atom» sul contenitore e «questo dovrebbe essere un atom» sul
valore. Misurato: `.level-range` sta **sempre** dentro `.advantage-detail-spec-contenitore`
(5 istanze su 5, mai composto in pagina) → **atom, com'era**; il valore ha **42 istanze,
tutte nello slot `numbers` di quell'atom** → e lo slot di un componente **non pubblicato**
non lo raggiunge nessuno.

> **La forma dice «building block», la raggiungibilità dice «atom», e vince la seconda.**
> La regola era già scritta — *«non esiste un usabile solo dentro i public component: o il
> componente è pubblicato, o lo slot resta col solo contenuto di default»* — e qui il
> componente che ospita lo slot è un atom. `building-block-level-range-value` →
> **`.level-range-value`**, col cartiglio riportato al tier atom e il template Code Connect
> allineato (che si chiamava già `atom-level-range-value`: il nome del file sapeva la cosa
> giusta e il `// component=` no).

### Le ancore: 172 su 191, e le 19 mancanti erano tutte recenti

Il predicato `[kit]` ne accusava 19; **quattro le avevano in un'altra forma** (inglese, con
`@ancora` o la sola classe). Le altre 15 no, ed erano **tutte famiglie costruite di recente**
— offcanvas, drilldown, `footer-*`, `tab-panel`/`tab-content`, `form-fieldset`,
`content-editable-area`, `.layout-grid-*`. Scritte tutte e 18 misurando dal kit: ora
**190 su 190**.

> **La lacuna non era distribuita: era una coorte.** Le famiglie vecchie hanno l'ancora
> perché ci sono passati sopra i cicli di misura; quelle nate dopo no, perché nessuno le ha
> ancora dovute verificare. *Il censimento delle ancore è anche una fotografia di quali
> parti del file sono state messe alla prova.*

### `has summary`: la richiesta è ragionevole, il default non è neutro

«Di default queste card dovrebbero essere espanse». Portato a `true`, `myposte-index — xs`
sale di **500** (le cinque card senza riepilogo crescono di 100 ciascuna, contro il kit che
le dà a **114** mentre le altre cinque stanno a 214/238). E **non tornano indietro**:
l'override esplicito `false` si scrive, la property risolve `false`, il nodo del riepilogo è
spento — e la scatola dell'istanza resta 214.

Provate e fallite, una per una: perturbazione dell'`itemSpacing`, round-trip di
`layoutSizingVertical` e di `primaryAxisSizingMode`, `visible` off/on sul figlio e
sull'istanza, `swapComponent` sulla stessa main, `resize` del `panel-body`. **Sul MAIN lo
stesso round-trip funziona** (era stantio da prima: 214 → **114**, cioè il valore del kit).

> **`resize` sull'istanza funziona, `HUG` la riporta indietro — e il colpevole è il figlio.**
> La card in `HUG` ricalcola 214 perché il suo `panel-body` è congelato a 116 con dentro 16,
> e quello è struttura interna dell'istanza: `resize` lì è il no-op silenzioso già
> documentato. Non c'è API che lo scriva.

Default riportato a **`false`**, richiesta **scritta nella descrizione del set** con la
misura e l'elenco delle leve provate. Le cinque card di xs portano ora `FIXED 114` — il
valore del kit — con la ragione nel nome del nodo.

> ⚠ **E l'override `height` che ha reso irreversibile la faccenda l'ho creato io.** La
> perturbazione dell'`itemSpacing`, applicata «a ogni nodo auto-layout dell'istanza» per
> sciogliere la geometria, ha scritto **408 override** su quaranta istanze — fra cui
> `height`, `primaryAxisSizingMode` e `counterAxisSizingMode`. È la leva giusta *sul nodo
> giusto*: applicarla a tappeto su un sottoalbero d'istanza non scioglie niente e lascia
> dietro di sé override che nessuna lettura successiva distingue da scelte d'autore.
> *Una leva di perturbazione si punta sul nodo la cui altezza è cambiata, non sull'albero.*

### E il commento «bianco o trasparente?» chiedeva una misura, non una preferenza

`.steps > li:last-child::before` è **bianco** (`core.css:11974`), e non è intercambiabile
con trasparente: il kit disegna un tratto **blu continuo** per tutta l'altezza della lista
(`.steps::before`) e poi lo copre a pezzi. Il bianco è vernice coprente. In Figma il tratto
continuo non è modellato — è coperto al pixel dai singoli passi — quindi su fondo bianco
trasparente renderebbe uguale; ma su un fondo colorato no. Scritto nel componente.
