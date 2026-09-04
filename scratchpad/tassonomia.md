# Tassonomia dei componenti — il censimento, prima della decisione (28/08)

Domanda dell'utente: *«decidere cosa è public component (o come lo vogliamo chiamare), che
cosa è atom, che cosa è building block, che cosa è pattern ecc.»*

Questo file porta **i numeri**, non la decisione: la decisione è di chi possiede il sistema.

## Che cosa c'è oggi

**232 fra COMPONENT_SET e COMPONENT autonomi**, su 11 page di libreria (il totale coincide
alla cifra con quello di `copertura_cc.mjs`).

| prefisso | n | esempi |
|---|---:|---|
| *nessuno* | **154** | `list/default`, `header`, `footer`, `main-pills`, `pagination`, `banner-campaign`, + **37 asset** |
| `.atom/` | **55** | `breadcrumbs-item`, `carousel-dot`, `tab/tab-item`, `pagination/item`, `tag`, `user` |
| `.building-blocks/` | **22** | `list/item`, `accordion/item`, `tile/field`, `table/row`, `campaign-slide` |
| `.pattern/` | **1** | `page-background` |

> **Una categoria con un solo membro non è una categoria.** `.pattern/` ha una voce sola, e
> nel kit «pattern» non nomina niente di strutturale: è il nome di un'immagine di fondo.

## Il punto davanti al nome NON è una convenzione: è il meccanismo del public/private

In Figma un componente il cui nome comincia per `.` (o `_`) **non compare nel pannello
Assets dei file che consumano la library**. Quindi la domanda dell'utente ha già una
risposta meccanica nel file: **public = senza punto, interno = col punto.** Non c'è niente
da inventare; c'è da verificare che i punti siano al posto giusto.

## E i punti non sono al posto giusto — misurato

Camminando le **50 schermate** (banda lg) e contando quali set le PAGINE istanziano
direttamente — con la regola dello SLOT: entrando in un'ISTANZA il contenuto è del main,
entrando in uno SLOT torna di pagina:

| tier | totale | **istanziati da una pagina** | solo interni |
|---|---:|---:|---:|
| senza punto | 154 | 93 | 61 |
| `.atom/` | 55 | **17 (31 %)** | 38 |
| `.building-blocks/` | 22 | **14 (64 %)** | 8 |
| `.pattern/` | 1 | 0 | 1 |

Fra i più usati in assoluto ci sono **`.building-blocks/list/item` (579 istanze su 100
bande)**, `.atom/breadcrumbs-item` (99), `.building-blocks/accordion/item` (94),
`.building-blocks/tile/field` (88), `.atom/carousel-dot` (78), `.atom/tab/tab-item` (70).

> **Quattordici building block su ventidue sono nascosti ai consumatori e usati dai
> consumatori.** Chi compone una pagina in un file esterno non li vede nel pannello Assets,
> e deve arrivarci copiando un'istanza esistente. Il punto sta dicendo «non ti serve» a
> qualcosa che serve 579 volte.

⚠ Il contrario **non** è un difetto: 61 componenti senza punto non sono istanziati da
nessuna schermata, ed è legittimo — *un componente di libreria è fatto per avere zero
istanze* (regola già scritta, atto 26). Il conteggio non è mai il criterio per cancellare;
qui serve solo a dire **chi il punto lo sta danneggiando**.

## Che cosa i tre nomi separano davvero, oggi

Guardando i membri, la regola che il file segue quasi sempre non è la profondità di
composizione né il numero di istanze: è **la granularità del vocabolario del KIT**.

| tier | che cos'è nel kit | prova |
|---|---|---|
| **componente** | ha un nome nella vetrina (`ui-elements-*.shtml`) **o** una classe propria | `.panel-cards`, `.main-pills`, `.pagination`, `.panel-group` |
| **building block** | la sotto-unità che si ripete dentro un componente, e che il kit nomina con una classe sua | `.panel`, `.tile-col`, `<tr>`, una slide |
| **atom** | la foglia: un `<li>`, un pallino, una chip, un glifo — spesso senza classe propria | `.slick-dots li button`, `.nav-tabs > li > a` |

È una regola sana e **verificabile** (l'ancora c'è già in quasi tutte le descrizioni). Il
problema non è la regola: è che **non ha niente a che vedere con il public/private**, e in
Figma i due significati stanno sullo stesso carattere.

## Le tre scelte da fare, in ordine di conseguenza

1. **Il punto deve significare una cosa sola.** O «interno» (e allora 31 atomi e 14
   building block lo perdono, perché le pagine li usano), o «granularità» (e allora il
   public/private va detto altrimenti — ma in Figma non c'è un altro posto dove dirlo).
   Le due letture non possono convivere sullo stesso carattere.
2. **`.pattern/` va sciolto**: un membro solo, e la parola nel kit non nomina una categoria.
3. **I 37 asset non sono componenti**: sono il catalogo delle immagini, e stanno nel
   conteggio dei «senza punto» falsandolo di un quarto. Meritano un loro spazio di nomi
   (`asset/…`), che li renderebbe anche cercabili come tali.

## Un'opzione concreta, se serve un punto di partenza

Tre tier per **granularità** (`componente` · `building-block` · `atom`), scritti nel nome
**senza il punto**, e il punto riservato al solo public/private:

```
list/default                  ← componente pubblico
building-block/list/item      ← building block pubblico (579 istanze: i consumatori lo usano)
.atom/list/content-item       ← atomo interno (nessuna pagina lo istanzia)
asset/ico-pin-locker          ← catalogo immagini
```

Costo: **77 rinomine**. Rischio: **basso e misurato** — rinominare un set non cambia gli id,
quindi istanze e template Code Connect (che legano per `url=`) non se ne accorgono; è la
stessa proprietà già sfruttata il 21/08 su `Card/picture/stretch` e il 27/08 su
`.atom/carousel-serviceso`, in entrambi i casi a cancello fermo alla cifra. Cascata: i
`// component=` dei template vanno riallineati, e il gate dei nomi lo verifica in una riga.

⚠ **Da decidere prima di eseguire**, perché nessuna misura può deciderlo: se un building
block usato 579 volte dai consumatori debba essere pubblico (comodità di chi compone) o
restare interno (superficie di libreria più stretta). È esattamente il tipo di scelta che
il piano assegna a chi possiede il sistema.

---

# La decisione, e il primo giro eseguito (28/08)

> **Decisione dell'utente: il punto vuol dire INTERNO.**

Da qui il lavoro non è più una scelta di gusto: è un join fra ciò che il punto *dichiara*
e ciò che le pagine *fanno*. E il primo dato lo chiude quasi subito.

## Nessun componente col punto sta sciolto sulla tela

Camminando le 50 schermate e distinguendo, per ogni istanza autorata di pagina, se sta
**dentro uno SLOT** o **sciolta sul canvas**:

| | n |
|---|---:|
| set col punto istanziati da una pagina | **36** |
| … di questi, sciolti sulla tela | **0** |
| … di questi, dentro lo slot di qualcosa | **36** |

Quindi la domanda «serve al consumatore?» diventa: **il consumatore deve METTERCELO lui, o
lo trova già dentro?** Un contenuto ereditato dello slot arriva col main; uno autorato no.

## La misura che discrimina: il numero di riempimenti VARIA

Non serve un giudizio. Se lo stesso slot contiene **due voci su una pagina e dieci su
un'altra**, quel contenuto non può venire dal main — nessun contenuto ereditato varia. È
autorato, quindi al consumatore serve.

| set | slot ospiti | riempimenti distinti | |
|---|---:|---|---|
| `.building-blocks/list/item` | 83 | **2 · 3 · 4 · 5 · 10** | autorato |
| `.atom/breadcrumbs-item` | 34 | **2 · 3 · 4** | autorato |
| `.atom/carousel-dot` | 12 | **2 · 3 · 4** | autorato |
| `.building-blocks/tile/field` | 12 | **2 · 4** | autorato |
| `.building-blocks/accordion/item` | 8 | **2 · 3 · 7** | autorato |
| `.atom/tab/tab-item` | 4 | **3 · 26** | autorato |
| `.atom/button-group/chip/single` | 3 | **3 · 9** | autorato |
| gli altri 29 | 1–17 | un valore solo | **non deciso** |

> **Un conteggio costante non prova il contrario.** Ventinove set hanno sempre lo stesso
> numero di riempimenti, e questo è compatibile sia con «lo mette il main» sia con «lo
> mette la pagina, sempre uguale». Per quindici di loro il campione è per giunta **un solo
> slot in tutto il file**, quindi la costanza è banale. La misura risponde per sette e tace
> per ventinove: dirlo è il risultato, non un lavoro lasciato a metà.

## Nove scoperti — i sette provati, più due ospiti obbligati

`atom/carousel-dots` e `building-blocks/tile/content` non hanno una varianza propria ma
sono l'**unico modo di raggiungere** un componente provato: senza di loro il consumatore
vede i puntini e i campi nel pannello e non ha dove metterli.

```
.building-blocks/list/item        → building-blocks/list/item
.building-blocks/accordion/item   → building-blocks/accordion/item
.building-blocks/tile/field       → building-blocks/tile/field
.building-blocks/tile/content     → building-blocks/tile/content
.atom/breadcrumbs-item            → atom/breadcrumbs-item
.atom/tab/tab-item                → atom/tab/tab-item
.atom/carousel-dot                → atom/carousel-dot
.atom/carousel-dots               → atom/carousel-dots
.atom/button-group/chip/single    → atom/button-group/chip/single
```

**Si toglie solo il punto.** La granularità (`atom` / `building-blocks`) resta nel percorso
del nome, dove non si confonde col public/private — che è esattamente il difetto che questa
decisione chiude. Il plurale di `building-blocks` contro il singolare di `atom` resta com'è:
normalizzarlo è una seconda decisione, e va presa a parte.

**Cancello**: `tsc` pulito, i tre gate Code Connect senza drift (nomi, property, enum), i
nove `// component=` riallineati, e le quattro parti del dump identiche alla cifra
(555 630,4052).

> **Rinominare un set non cambia gli id**, quindi istanze e template — che legano per `url=`
> — non se ne accorgono: è la stessa proprietà già sfruttata il 21/08 su
> `Card/picture/stretch` e il 27/08 su `.atom/carousel-serviceso`, ogni volta a cancello
> fermo. Il costo vero della rinomina non è il rischio: è la **cascata sui nomi dichiarati**,
> e quella la verifica un gate in una riga.

## Che cosa resta

- **29 set col punto istanziati dalle pagine** con conteggio costante: serve il confronto
  fra il contenuto dello slot sull'ISTANZA e quello sul MAIN. È la misura che discrimina
  ereditato da autorato quando la varianza tace.
- **~29 set col punto che nessuna pagina istanzia**: interni per davvero, niente da fare.
- **`.pattern/page-background`**, categoria con un membro solo, e i **37 asset senza
  prefisso** che falsano di un quarto il conteggio dei «pubblici»: due scelte ancora aperte.

## Il discriminante trovato: dove vive l'ultimo segmento dell'id (28/08)

Le ventinove rimaste non chiedevano un giudizio, chiedevano **una misura che il giro
precedente non aveva**. La domanda è: *le istanze che una pagina contiene, ce le ha messe la
pagina o sono arrivate col main?*

**Il test.** L'id di un'istanza annidata è `I<catena di istanze>;<id locale>`. Si risolve
l'**ultimo segmento** e si risale la catena dei genitori:

| esito | significato |
|---|---|
| arriva a una **PAGE di libreria** | il nodo vive dentro un COMPONENT → **EREDITATO** |
| non arriva a nessuna PAGE (o arriva a «Pagine di esempio») | è contenuto **AUTORATO** nello slot |

Verificato prima su due casi noti: il `boxed` di `milano-cortina` (che sappiamo ereditato da
`abstract-advantage`) risolve su `Section` dentro `COMPONENT: template=boxed`; quello di
`gamma` (autorato nello slot `Corpo` di `Card/detailed/bg`) ha una catena che si ferma a
`FRAME: Corpo` e non raggiunge nessuna page.

> ⚠ **Il test ovvio non funziona.** Avevo provato prima la **scrittura a vuoto** (`n.name =
> n.name`): passa su tutti e due, perché `name` è un campo sovrascrivibile anche sui figli
> ereditati. Il rifiuto che avevo osservato ieri era di `setBoundVariable`, cioè **di quella
> proprietà**, non dell'ereditarietà. *Un rifiuto osservato su una proprietà non è una
> proprietà del nodo finché non lo provi su un'altra.*

## L'esito: 59 set col punto istanziati dalle pagine, 30 autorati e 29 no

**30 hanno almeno un'istanza autorata** — cioè un consumatore ce le ha messe — e per la regola
«il punto vuol dire interno» sono **pubbliche**. **29 sono solo ereditate**: il consumatore non
le raggiunge mai, e il punto è corretto.

| autorati (A) / ereditati (E) | |
|---|---|
| `atom/offer-box` A120 · `atom/content-multiwrap-pattern` A88 · `building-blocks/campaign-slide` A56 · `building-blocks/table/row-bordered` A32 · `atom/level-range/value` A28 · `advantage-detail-spec/riga` A24 · `building-blocks/hero-slide` A17 · `table/row-cap` A16 · `chip/multiple` A12 · `details-content` A12 · `table/figcaption` A8 · `accordion-header/closed/lg` A8 · `accordion/rich-body` A4 · `icon/link/document` A4 · `profile-completion-ring` A4 · `divider/separator` A4 · `table/responsive-viewport` A2 | **E = 0**: autorati e basta |
| `abstract-advantage` A67/E21 · `carousel-arrows` A31/E76 · `atom/tag` A28/E92 · `advantage-detail-spec/contenitore` A24/E40 · `summary/field` A16/E20 · `advantage-detail-spec/boxed` A12/E84 · `carousel-arrow` A10/E214 · `carousel-b-item` A5/E95 | **misti**, e restano pubblici |

> **Misto non è un caso incerto: è la normalità di un building block.** Un componente può
> essere *composto dentro altri* **e** *messo direttamente da una pagina*, e il numero degli
> ereditati non dice nulla contro il fatto che almeno un consumatore lo raggiunga. La domanda
> del punto è «serve al consumatore?», non «quanto spesso».

**Eseguito: 25 rinomine** — i 30 meno i cinque `.assets/*`, che appartengono all'altra
decisione aperta (il prefisso `.assets/` non dice «privato», dice una categoria, e va deciso
insieme ai 37 asset senza prefisso). Famiglie col punto: **69 → 44** su 232.

**Cancello**: `tsc` pulito, gate enum senza drift, gate property 325 template e nessuna letta
non dichiarata, 25 `// component=` riallineati con zero residui, e le quattro parti del dump
identiche alla cifra (555 630,4052).

> **I gate Code Connect chiavano per `url=`, cioè per id, quindi una rinomina è invisibile
> a due dei tre.** L'unico che la vede è quello sui nomi dichiarati, ed è per questo che la
> cascata sui `// component=` va fatta nello stesso commit: un template che dichiara un nome
> che non esiste più non rompe niente **e non lo dice nessuno**.

## Gli asset: la decisione era già presa, e cinque doppioni vivevano su `.backup`

I **37 asset** della page `Asset` sono **tutti senza prefisso** (`ico-cloud-lettera`,
`logo-postepay-brand`, `postepay/cards-picture-01`, …): la convenzione esiste già ed è
coerente. Non c'era nessuna decisione da prendere sul prefisso — c'era da spiegare i cinque
`.assets/*` che il censimento aveva trovato **autorati dalle pagine**.

**Stavano su `.backup`, ed erano doppioni.** Tutti e cinque —
`ico-generic-{placeholder,chiamaci,chatta,scrivici,vieniinposte}` — hanno un gemello nel
catalogo con lo **stesso `imageHash`**: è lo stesso asset, a due misure diverse. **80×80 su
`.backup`, 64×64 in catalogo.**

> **E le 24 istanze rendevano già 64.** Ogni consumatore sovrascriveva la main da 80: è la
> firma già usata due volte questa settimana — *quando ogni consumatore corretto sovrascrive
> la stessa cosa, l'override non è una scelta editoriale, è la firma di una main sbagliata.*
> Lo scambio sul gemello del catalogo è quindi a **zero pixel**, e toglie 24 override.

Fatto: 24 `swapComponent` su `assistenza-home` (quattro bande), poi i cinque componenti su
`.backup` cancellati — camminata su **tutte** le page a confermare zero istanze residue.

> **Un componente vivo su una page che si chiama `.backup` è la stessa classe del token
> orfano: il nome dichiara una cosa e l'uso ne dice un'altra.** Non l'ha trovato un censimento
> degli asset — l'ha trovato il censimento della **tassonomia**, che chiedeva «chi lo mette,
> il consumatore o il main?» e ha risposto «il consumatore» per cinque componenti che nessuno
> si aspettava di trovare fra i pubblici.

**`.pattern/page-background`** era l'altra voce aperta, e la stessa misura la chiude:
**E200, A0** — solo ereditato, mai messo da una pagina. Il punto è corretto, e una categoria
con un membro solo non è un difetto se quel membro è interno per misura.
