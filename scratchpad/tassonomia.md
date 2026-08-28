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
