# Schermata `banner` — misurata per intero, un blocco chiuso, il residuo ha un nome

Secondo giro del **ciclo per schermata** (direttiva utente 08/08: *una schermata alla
volta, e si va avanti solo quando quella schermata corrisponde al kit*). Dopo `login`,
scelta con la misura e non a intuito: fra le pagine piccole ancora aperte è quella più
vicina al kit.

| candidata | kit (xs·sm·md·lg) | Figma | delta |
|---|---|---|---|
| **`banner`** | 1008 · 793 · 866 · 866 | 877 · 804 · 804 · 804 | **−131 · +11 · −62 · −62** |
| `assistenza-recupero-credenziali` | 1441 · 979 · 1022 · 1050 | 1283 · 1075 · 1089 · 1101 | −158 · +96 · +67 · +51 |
| `appuntamenti-home` | 1934 · 1711 · 1189 · 1215 | 2059 · 1209 · 1187 · 1183 | +125 · **−502** · −2 · −32 |
| `posteid` | 1904 · 1578 · 1235 · 1231 | 1159 · 915 · 781 · 793 | **−745 · −663** · −454 · −438 |

## Che cosa è la pagina, misurato

`banner` è una homepage con **due soli blocchi** `main > .content`, uguali di numero in
Figma. Struttura del kit (`__struttura`, 4 larghezze):

| | xs 414 | sm 768 | md 1024 | lg 1334 |
|---|---|---|---|---|
| `h1.sr-only` | 1 | 1 | 1 | 1 |
| `.content.content-multiwrap` (+ `margin-bottom` 16) | 665 | 442 | 507 | 507 |
| `.content` (main-pills) | 114 | 130 | 138 | 138 |
| **`main`** | **795** | **588** | **661** | **661** |
| documento | 1008 | 793 | 866 | 866 |

**Testata e piede combaciano al pixel** a tutte e quattro le bande (kit 52·108·108·108 e
161·97·97·97, identici in Figma): **tutto il difetto della pagina sta in `main`**.

## Blocco 2 — chiuso, delta 0 alle quattro bande ✅

Il secondo blocco è `.main-pills` dentro una `.row.row-space.row-fix`. Il kit lo compone
così, e le due parti si annullano a coppie:

```
.container = .row-space margin-top + .main-pills + (.main-pills margin-bottom + .row-fix margin-bottom)
                16·16·24·24            58·74·74·74          +16·24·32·32   −16·24·32·32   → 0
```

quindi **`container` = altezza delle pillole + il solo `margin-top` di `.row-space`** =
74 · 90 · 98 · 98. Verificato dal CSS: `.row-space` è `margin-top: 24px` di base
(`core.css:7791`), **16** a xs (`:12709`) e **16** a sm (`:13600`) — cioè
**16 · 16 · 24 · 24**, esattamente la misura dal DOM.

In Figma quel `margin-top` **non c'era**: il blocco valeva 58 · 74 · 74 · 74, cioè le
pillole nude. Corretto legando `paddingTop` al token **`component/main/row-space/margin-top`**
(`VariableID:12603:39200`, Responsive, 16/16/24/24 — **esisteva già**) sul nodo `row` dei
quattro frame, rinominato `row row-space row-fix`.

**Esito, riletto in call separata: 74 · 90 · 98 · 98 — delta 0 su tutte e quattro.**

> **Il token c'era e il pattern pure: la cosa da cercare per prima è il precedente.**
> `component/main/row-space/margin-top` ha **25 consumatori**, tutti `paddingTop` su un
> frame di pagina chiamato `row row-space row-fix`, dentro lo slot. Non c'era niente da
> progettare — solo da applicare la forma già in uso. *Prima di modellare una spaziatura,
> chiedi chi la porta già.*

> **`.row-space` è un'utility generale, non un fatto di questa pagina**: **53 file** del
> kit la usano. Qui è stata applicata solo a `banner` perché è contenuto di pagina, ma la
> stessa mancanza va cercata sulle altre 49 — il conto dei consumatori (25) dice che
> parecchie ce l'hanno già.

## Il residuo, interamente attribuito ✅

| banda | pagina prima | pagina dopo | kit | residuo | dove |
|---|---|---|---|---|---|
| xs | 877 | **893** | 1008 | **−115** | hero |
| sm | 804 | **820** | 793 | **+27** | hero |
| md | 804 | **828** | 866 | **−38** | hero |
| lg | 804 | **828** | 866 | **−38** | hero |

Il conto torna **esattamente**: contributo del blocco hero nel kit (multiwrap + margine)
= 681 · 458 · 523 · 523; in Figma `hero-homepage` = **566 · 485 · 485 · 485**; differenza
−115 · +27 · −38 · −38, cioè **tutto il residuo di pagina**. Nessun pixel è senza nome.

## Che cosa resta aperto su `banner` — la schermata NON è chiusa

### 1. L'hero non risponde fra sm e md

In Figma `hero-homepage` vale **485 a sm, md e lg**. Nel kit l'hero è un **carosello
slick** (`.hero-h-scroll.slick-initialized`) e la sua `.slick-list` misura **411 a sm** e
**476 a md/lg** — cioè cresce di 65. Il blocco che la contiene ha `margin-bottom: 30` sul
carosello e 16 sul `.content`.

⚠ **Il carosello va in autoplay, quindi la slide attiva cambia fra una misura e l'altra.**
Misurando `.slick-slide.slick-active` a 414 esce un `.content-wrap.concept-b.mode-light`
con `.container`, a 768 e 1024 un `mode-dark` con `.container-fluid`: **sono slide
diverse, non una risposta al breakpoint.** La misura stabile è `.slick-list`. Chi riprende
deve fissare la slide (indice 0) prima di misurarne il contenuto — vale la regola già
scritta, *una transizione fa misurare un fotogramma*.

### 2. Il conteggio delle immagini viola l'invariante di forma

Figma rende **4 · 2 · 2 · 2** riempimenti immagine; il kit ha **7 `<img>` nel `main`, di
cui 5 effettivamente resi, costanti a tutte e quattro le larghezze**. L'invariante regge
su entrambe le letture (7 costante, 5 costante), quindi **la varianza 4/2/2/2 è un difetto
per costruzione**. Nota per il censimento: `GATE-VISIVO.md` §2 riporta «kit 7» — è il
conteggio DOM; i **resi** sono 5, e i due conteggi vanno tenuti distinti.

### 3. Tre difetti di larghezza nel blocco 2, misurati ma non corretti

Sono indipendenti dall'altezza (le pillole non vanno a capo), quindi il blocco chiude a
delta 0 **anche con questi aperti** — ma restano sbagliati:

| | kit | Figma | |
|---|---|---|---|
| `col-md-10` a **sm** | non si applica: colonna piena **744** | **596** (10/12 applicato già a sm) | `col-md-*` parte da 992 |
| `main-pills` larghezza | = contenuto della colonna: 390 · 720 · 779,33 · 946 | **336 · 744 · 964 · 1164** | a lg sborda dalla colonna di **218** |
| `content-wrap (wizard)` | piena larghezza | **FIXED 1200** a tutte le bande | il `container` figlio si salva coi clamp `tech/container/*` |

> **Un blocco può chiudere in altezza ed essere sbagliato in larghezza**, e il cancello
> delle altezze non lo dice. Qui la prova è interna: le pillole sono **più larghe del
> loro contenitore** a sm, md e lg — *un'incoerenza fra genitore e figlio non ha bisogno
> del kit per essere un difetto.*

## Prossimo passo, in ordine

1. Fissare la slide 0 del carosello e misurare l'hero del kit a quattro larghezze
   (`.slick-list`, non la slide attiva).
2. Portare `hero-homepage` a 681 · 458 · 523 · 523 di contributo.
3. Le tre larghezze del blocco 2.
4. Il conteggio immagini, e poi i sei controlli del cancello per schermata —
   affiancamento a scala 1 compreso: **finché non è fatto, `banner` non è chiusa.**

## Strumenti nuovi (riusabili su ogni schermata)

| file | che cosa misura |
|---|---|
| `scratchpad/riconciliazione/altezze-kit.mjs` | altezza del documento renderizzato, per pagina × larghezza |
| `scratchpad/riconciliazione/struttura-kit.mjs` | i blocchi `main > .content` in ordine, con altezza, `<img>` e titolo |
| `scratchpad/riconciliazione/dentro-kit.mjs` | l'albero renderizzato sotto un selettore, con margini e padding — *dice dove va l'altezza, non solo quanta ne manca* |
