# Il vocabolario dei nomi: 30 set rinominati, zero collisioni (27/08)

La direttiva chiede «naming con alias tecnico tracciabile» e di evitare le collisioni su
`default`. Misurato prima di toccare: **232 component set, ZERO collisioni di nome pieno.**
Il censimento degli assi diceva «23 famiglie chiamate `default`» — contava il **segmento
foglia**, che è una convenzione legittima (`link/default`, `button/default`, `bg/default`):
il percorso disambigua già.

Le incoerenze vere erano altre quattro, e tutte e quattro **di vocabolario**, non di
struttura.

## 1. Due prefissi per lo stesso tier

`.atom/` (una trentina di set su sei page) conviveva con **`.atoms/`** (6 set, tutti su
Section) — e per giunta **dentro la stessa famiglia**: `.atom/carousel-dot`,
`.atom/carousel-indicator`, `.atom/carousel-serviceso` accanto a `.atoms/carousel-arrow`,
`.atoms/carousel-b`, `.atoms/carousel-dots`. Un prefisso di tier che esiste in due grafie
non è un dettaglio estetico: è ciò su cui ogni censimento filtra.

## 2. La stessa famiglia scritta in due modi su tre page

`Box-message/*` (Containment: `frame`, `rack/custom`, `rack/file`, `rack/payment-card`)
contro `box-message/*` (Feedback: `default/large|medium|small`; Section: `head-my-poste`).
**Stessa famiglia, due grafie, tre page** — e chi cerca `box-message` ne trova metà.

## 3. `Default` maiuscolo contro `default` minuscolo

17 `default` contro 4 `Default` (`List/Default`, `Table/Default`, `Social bar/Default`,
`Offcanvas/Default`). Stesso ruolo, due grafie.

## 4. Un nome con lo spazio

`Social bar/Default` era l'unico con uno spazio, dove il file usa il trattino
(`button-group`, `box-message`, `progress-bar`).

## La convenzione, letta dalla maggioranza

**205 set su 232 erano già minuscoli**: la convenzione non andava decisa, andava *applicata*.
Minuscolo per le parole strutturali, trattino dentro il segmento, barra per la gerarchia,
prefissi di tier `.atom/` · `.building-blocks/` · `.pattern/`.

Restano con la maiuscola **tre soli set**, e sono acronimi di prodotto:
`.atom/accordion-header/VOL/open/true`, `text-field/OTP`, `.atom/input/OTP`. Un acronimo non
è una parola strutturale.

## Le 30 rinomine

`.atoms/` → `.atom/` (6) · `Box-message/` → `box-message/` (4) · `Box-summary/` →
`box-summary/` (2) · `Accordion/` → `accordion/` (2) · `PosteID/` → `posteid/` (2, che
unifica col `posteid/data` già minuscolo) · `Embed/video` · `List/file` · `Media/default` ·
`Object-related/default` · `Password/requirement` · `Tile/default` · `Figure/Table` →
`figure/table` · `List/Default` → `list/default` · `Table/Default` → `table/default` ·
`Offcanvas/Default` → `offcanvas/default` · `Social bar/Default` → `social-bar/default` ·
`Modal` → `modal` · `Footer` → `footer` · `Footer-MiCo` → **`footer/milano-cortina`**.

L'ultimo è l'unico che cambia forma e non solo grafia: `Footer-MiCo` era un nome di famiglia
a sé per quella che è la **variante Milano Cortina del footer**, e `footer/milano-cortina`
la mette dove il file mette le sorelle (`header/cart-bar`) — con la sigla sciolta, che nel
nome di un componente vale più della brevità.

## Perché è sicuro, e come si verifica

**Rinominare non cambia gli id**, quindi le istanze seguono e i template Code Connect —
che legano per `url=` — non se ne accorgono. Le tre prove:

1. **232 set, zero duplicati, zero nomi mancanti** dalla mappa;
2. i **30 template** Code Connect allineati sulla riga `// component=`, con `npx tsc
   --noEmit` pulito e **zero residui** di nomi vecchi (`grep` su `// component=`);
3. il cancello delle **200 altezze identico alla cifra** — un cambio di vocabolario si
   verifica dal fatto che NON muove niente.

⚠ I nomi vecchi restano nei **commenti** di sei strumenti (`cablaggio.js`, `scatti.mjs`,
`ancore.mjs`, `superficie.mjs`, `confronta.mjs`) e nei documenti di governo: sono la
**storia**, e riscriverla renderebbe illeggibili le diagnosi che la citano. Verificato che
nessuno di quei nomi compare in codice **eseguibile**: il `grep` che esclude le righe di
commento risponde vuoto.
