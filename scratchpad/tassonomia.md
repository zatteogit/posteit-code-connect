# Tassonomia dei componenti — il censimento, prima della decisione (28/08)

Domanda dell'utente: *«decidere cosa è public component (o come lo vogliamo chiamare), che
cosa è atom, che cosa è building block, che cosa è pattern ecc.»*

Questo file porta **i numeri**, non la decisione: la decisione è di chi possiede il sistema.

## Che cosa c'è oggi

**232 fra COMPONENT_SET e COMPONENT autonomi**, su 11 page di libreria (il totale coincide
alla cifra con quello di `copertura_cc.mjs`).

| prefisso | n | esempi |
|---|---:|---|
| *nessuno* | **154** | `list/default`, `header`, `footer`, `main-pills`, `pagination`, `banner-campagna`, + **37 asset** |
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
`.atom/carousel-servizio`, in entrambi i casi a cancello fermo alla cifra. Cascata: i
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
> `Card/picture/stretch` e il 27/08 su `.atom/carousel-servizio`, ogni volta a cancello
> fermo. Il costo vero della rinomina non è il rischio: è la **cascata sui nomi dichiarati**,
> e quella la verifica un gate in una riga.

## Che cosa resta

- **29 set col punto istanziati dalle pagine** con conteggio costante: serve il confronto
  fra il contenuto dello slot sull'ISTANZA e quello sul MAIN. È la misura che discrimina
  ereditato da autorato quando la varianza tace.
- **~29 set col punto che nessuna pagina istanzia**: interni per davvero, niente da fare.
- **`.pattern/page-background`**, categoria con un membro solo, e i **37 asset senza
  prefisso** che falsano di un quarto il conteggio dei «pubblici»: due scelte ancora aperte.
