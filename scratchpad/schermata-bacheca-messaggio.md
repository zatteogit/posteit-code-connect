# `bacheca-messaggio` — diario del giro

Fascia **post login**, aperta il 21/08 dopo `profilo` e `myposte-index`.

## 0. La base era sbagliata, e di 763 pixel

Prima di misurare qualunque cosa: `bacheca-messaggio.shtml:117` ha
`<img src="//fakeimg.pl/1090x300?font=noto" class="img-responsive mb-5">`, **l'unico
`<img>` di tutto il kit servito da un host esterno**. Senza rete resta a
`naturalWidth === 0` e `img-responsive` lo collassa alla riga di alt — 16 invece di 300.

| | xs 414 | sm 768 | md 1024 | lg 1334 |
|---|---|---|---|---|
| base vecchia | 2645,19 | 1917,19 | 1793,19 | 1703,19 |
| **kit vero** | **2727,16** | **2085,58** | **2022,14** | **1987,19** |
| scarto | +81,97 | +168,39 | +228,95 | +284 |

Rimedio e lezioni in `CLAUDE.md`, §«L'immagine che sta su un altro server». Σ della
schermata: 5172,75 → **5936,06**.

## 1. La scomposizione: un blocco solo

| banda | testata | `#content-abstract` | `#content-main` | piede | doc |
|---|---|---|---|---|---|
| xs | 52 | 73 | **2337,16** | 265 | 2727,16 |
| sm | 64 | 105 | **1739,58** | 177 | 2085,58 |
| md | 64 | 113 | **1668,14** | 177 | 2022,14 |
| lg | 64 | 113 | **1633,19** | 177 | 1987,19 |

Figma: testata **52 · 64 · 64 · 64**, `abstract/default-12col` **73 · 105 · 113 · 113**,
piede **265 · 177 · 177 · 177** — cioè **tutti e tre esatti alle quattro bande**.
`content-main` sta a **454 · 324 · 332 · 332**: il delta di pagina
(−1883,16 · −1415,58 · −1336,14 · −1301,19) è **tutto e solo suo**.

Dentro, il guscio è già giusto (le due onde `::before`/`::after`, `content-wrap bg-cyan`,
`container`, `main-pills`) e il contenuto è un **segnaposto**: un'istanza di
`media-wizard`, cioè lo stesso componente sbagliato già trovato su `cerca-spedizioni`
(«un componente può essere sbagliato pur rendendo un contenuto plausibile»).

## 2. Spec del kit — `#content-main` (non ri-derivare)

```
#content-main  .content .content-multiwrap .content-multiwrap-pattern .pattern-01   p 1/0/1/0
 └ .content-wrap.content-bg.bg-cyan                       m 28/0/32/0   p 16/0/32/0
    └ .container.pt-5.mt-3                                m 16/…/0/…    p 32/12/0/12
       └ .main-pills                                      mb 16 (xs) / 32
          └ .main-pills-wrap                              p 16 (xs) / 24
             └ .row → .col-xs-12
                ├ RIGA 1  180 · 112 · 76 · 82
                │   ├ .col-sm-8   104 · 112 · 76 · 82
                │   │    h2.content-heading.text-left.mt-0   72 · 72 · 36 · 42   mb 8
                │   │    p (data)                            24                  mb 8
                │   └ .col-sm-4    60 ·  68 · 68 · 68
                │        p.text-md-right                     60                  mb 8
                │           3 × a.btn.btn-cta.btn-md.btn-primary  52×52, passo 56,5
                └ RIGA 2  1949,16 · 1395,58 · 1352,14 · 1311,19
                    ├ .col-sm-12  1613,97 · 1108,39 · 1064,95 · 1024
                    │    hr.separator.mb-4.mt-0               16   mb 24
                    │    .main-pills.main-pills-basic.mb-0 → .box-editable-area
                    │       1573,97 · 1060,39 · 1016,95 · 976
                    └ .col-sm-12   295,19 · 287,19 · 287,19 · 287,19
                         h4.area-heading                     28   m 24/0/8/0
                         .box-rack.box-cyan.mt-2  259,19 · 211,19 · 211,19 · 211,19
```

L'aritmetica chiude alle quattro bande, e il conto dipende dal **prefisso** della classe
— la regola già scritta per `cerca-spedizioni`: `col-xs-*` galleggia sempre, `col-sm-*`
solo da 768. A xs i margini dei figli **escono** dalla cella e collassano (riga 1 = 104 +
60 + 8 + 8 = 180); da sm la cella galleggia, è un BFC e li **contiene** (riga 1 =
max(112, 68) = 112).

### `.box-editable-area` — il DEM

| | xs | sm | md | lg |
|---|---|---|---|---|
| `img.img-responsive.mb-5` (nativa 1090×300) | 355,95×97,97 | 669,94×184,39 | 889,98×244,95 | 1090×300 |
| 6 `<p>` 16/24, mb 8 | 120·96·144·144·192·72 | 72·48·72·72·96·48 | 48·48·48·72·72·48 | 48·48·48·48·72·24 |
| `p.btn-container.btn-container-center.my-3` | 52 | 52 | 68 | 68 |
| `p.small` **13,6/24** (`.small` = 85 %) | 552 | 312 | 264 | 216 |
| **totale** | 1573,97 | 1060,39 | 1016,95 | 976 |

Il `.btn` è `btn-responsive.btn-primary`: **36 a xs·sm** (14/30, pad 20) e **52 da md**
(16/46, pad 24); il `p.btn-container` ha `m 16/0/16/0` (`my-3`) e vale `8 + btn + 8`.

### Il pezzo «Download»

- **`hr.separator`** (`core.css:4797`): `border-bottom: **8px** solid #f0f0f3` +
  `padding-bottom: 8`, `border-top: none`, `margin-bottom: 0` — l'altezza 16 è
  `8 di padding + 8 di bordo`, **non** un filetto da 1px. Il `mb 24` è l'utility `mb-4`.
- **`h4.area-heading`**: 20/28 peso 600 (`heading/h4`), `margin-top: 24 !important`
  (`core.css:346`), `margin-bottom: 8`.
- **`.box-rack.box-cyan.mt-2`**: fondo `#F2F8FF`, raggio 8, padding 16, **nessuna ombra
  e nessun bordo**, `m 8/0/16/0`.
- **`ul.list-file.list-black.m-0`** (`core.css:11062`): `li` `margin-bottom: 1.1rem =
  **17,6**` tranne l'ultimo; `li a` `padding: 3px 0 3px **35px**` con l'icona come
  `background-size: 24px` a `left 2px` → icona 24×24, gap **11**; `.list-black` porta il
  testo a `#1A1C1E`. Voce = `3 + 24 (titolo) + 18 (nota `fs-extrasmall` 12/18) + 3` = **48**.

> ⚠ **`list-file-pdf`, `-doc` e `-excel` disegnano tutte e tre la STESSA icona**
> (`076a-description-m`, `core.css:11103-11141`): il nome della classe promette un
> formato e la cascata dà il documento generico. Modellarne tre in Figma sarebbe copiare
> una distinzione che il kit non rende.

## 3. Difetti del kit già noti su questa pagina

`DEM_contenuto`, `spacer-xs-top-40` e `spacer-xs-bottom-40` **non hanno nessuna regola
CSS** in tutto il kit: sono classi di un template di posta elettronica rimaste nel
markup. Non si modellano — e non spiegano nessun pixel, perché non rendono niente.

## 4. Costruita — Σ 0 (21/08)

**2727,17 · 2085,59 · 2022,15 · 1987,2** contro un kit di 2727,16 · 2085,58 · 2022,14 ·
1987,19: residuo **0,01 alle quattro bande**, cioè float. Da Σ 5936,06 a **Σ 0**.

Nessun componente nuovo: la sezione esisteva già in libreria e bastava comporla.

| pezzo del kit | in Figma |
|---|---|
| `hr.separator` | **`.atom/divider/separator`** — la sua ancora scritta è *questa pagina* (`hr.separator`, `bacheca-messaggio.shtml`) e aveva **zero istanze** |
| 3 × `a.btn.btn-cta.btn-md.btn-primary` | **`button/icon/on-light`** `Type=primary, Size=default` = 52×52 esatti |
| `.btn.btn-responsive.btn-primary` | **`button-group/default`** `responsive=true, layout=inline` |
| `h2.content-heading` | stile `component/section/heading` (la rampa cross 24·24·24·28) |
| `h4.area-heading` | stile **`heading/h4`** (20/28 Semi Bold) — non `component/section/heading-h4`, che è la rampa di `.h4.content-heading` |
| icone | istanze remote della library (`base/036a-delete-m`, `dettaglio/076a-description-m`, `base/017a-file-download-m`), con la guardia che rifiuta un main non `remote` |

Creato un solo stile: **`component/note/legal`** (13,6/24 Italic) per `<p class="small"><i>`.

**La catena del blocco mancava di tre valori**, e li porta ora la struttura del kit:

| nodo | prima | dopo | perché |
|---|---|---|---|
| `container` | pad 0/0 | **`utility/spacing/5`** / **`component/main/section/margin-bottom`** | `pt-5` = 32 e il `margin-bottom` di `.main-pills` (16·24·32·32) |
| `content-wrap` | paddingTop 16 | **32** | i 16 propri più il `mt-3` del `.container` |
| `content-main` | paddingBottom 33 | **1** | su questa pagina il blocco non ha `margin-bottom`: il 32 era contato due volte |

> **Il segnaposto è del KIT, non di Figma.** L'immagine del messaggio è
> `//fakeimg.pl/1090x300`: un rettangolo grigio *è* la resa fedele. È l'unico posto del
> file dove un segnaposto non è un buco di libreria da segnalare.

> **La regola del prefisso, applicata due volte nella stessa pagina.** `col-xs-*` galleggia
> sempre, `col-sm-*` solo da 768: da sm i margini dei figli restano **dentro** la cella
> (riga 1 = `max(112, 68)`), a xs **escono** e collassano sulla riga (riga 1 = 104 + 8 + 60
> + 8). Le due bande hanno quindi lo stesso albero e due portatori diversi — il padding sta
> sulla cella da sm e sulla riga a xs — e la ragione è scritta nel nome dei nodi.

> **Che i sei paragrafi escano 48 · 48 · 48 · 48 · 72 · 24 al primo colpo è la verifica.**
> Un'altezza si azzecca col valore sbagliato; sei punti di andata a capo no.

> ⚠ **Un separatore di riga finale conta come una riga.** La nota legale è uscita 240 invece
> di 216: quattro `<br>` fra quattro paragrafi sono **tre**, non quattro.

## 5. La regressione che il cancello ha nominato, e che non era di questa schermata

Il totale delle 200 altezze si è mosso di **+5844,11** invece dei +5936,11 della sola
schermata: 92 in meno, tutti su **`home`** (−46 a sm, −23 a md, −23 a lg), che non avevo
toccato. Non era una propagazione: le scritture su `container`/`content-wrap` sono override
d'istanza, e su `home` quei nodi sono rimasti a 0/0.

Erano **quattro `slick-list (pista)` con `counterAxisSizingMode: FIXED`**: la scatola
dichiarava 390 dove i figli chiedevano 413, cioè i **23 di padding del vendor**
(`.slick-list` 8 sopra e 15 sotto, `accessible-slick-theme.css`). Rimesse ad `AUTO`,
`home` torna **6702,8408 · 5236,5386 · 5569,6924 · 5138** — i valori del kit, alla cifra.

> **Il rilevatore non chiede il kit: è la scatola contro la somma dei propri figli.** Su 200
> bande ne trova sei, e quattro erano il difetto. Le altre due (`home — xs` e `brand — xs`,
> 422 dove i figli fanno 414) sono l'errore di segno opposto e vanno guardate a parte.

> **Un difetto introdotto da una passata precedente può restare invisibile finché non lo
> libera un ricalcolo.** Il giro sulle piste è del 21/08 mattina e il cancello di allora
> tornava; questo lo ha visto solo perché il dump forza `absoluteBoundingBox` sui
> discendenti. *Un cancello che passa non prova che il file sia a posto: prova che a quel
> momento le scatole dicevano quello.*

## 6. Il cancello visivo — tre difetti, zero pixel (22/08)

Diff a blocchi 8×8: **xs 23,66 → 22,82 %**, **sm 18,37 → 17,70 %**, **md 12,67 %**,
**lg 9,57 → 8,91 %**. Le 200 altezze restano a **555.051,7888 alla cifra** dopo ognuno dei
tre interventi, e gli invarianti di forma sono costanti alle quattro bande (2 blocchi,
2 riempimenti immagine) come nel kit.

### Il gruppo bottoni rendeva i due bottoni EREDITATI dello slot

Costruendo il DEM avevo istanziato `button-group/default` e **non avevo autorato il suo
slot**: la pagina mostrava i due bottoni di default del componente, con le etichette di
default e allineati a sinistra, dove il kit ha **un** `.btn.btn-responsive.btn-primary`
«Scopri di più» centrato. Materializzato lo slot (append da solo nella sua chiamata),
tolti i due ereditati, `Has Icon = false` — il kit non dà icona a questo bottone.

Esito: **126×36** a xs·sm e **146×52** a md·lg, centrato a x 594 a lg. Il kit dà 125,97 /
145,97 e x 594,02.

> **Il diff a blocchi lo aveva nominato e lo scostamento lo ha classificato in una riga**:
> nella regione y 1096..1159 nessun `(dx, dy)` fra −3 e +3 abbassava la differenza — 62,10
> piatta. *Uno scarto che non migliora con nessuno scorrimento è contenuto, non
> rasterizzazione.*

### A xs e sm il breadcrumb portava le etichette di DEFAULT del componente

«Home privati / Livello → Foglia» invece di «My Poste / Bacheca → Messaggio». A md e lg le
etichette erano giuste e i **`title`** no. Corretti su tutte e quattro le bande.

> ⚠ **Scrivere dentro un'istanza annidata invalida i fratelli, e ri-risolvere non basta.**
> `getNodeByIdAsync` su un figlio di SLOT dentro un'istanza torna **null**, quindi la
> ricetta «ricamminare per trovare, ri-risolvere per usare» qui non si applica: la forma
> che funziona è **una scrittura per chiamata**, camminando fresco ogni volta. Tre voci ×
> quattro bande = tre chiamate, una per indice.

### `trim` era una property che dichiarava una cosa e ne rendeva un'altra

`.breadcrumb-xs-trim-a` porta **due** regole, e il censimento del 06/08 ne aveva vista una:

| regola | rende? |
|---|---|
| `li + li:not(:last-child) span[data-trim=trim] { text-indent: -9999px }` | **mai** — nel kit nessuno di quegli span ha l'attributo (censito il 06/08, confermato) |
| `li + li:not(:last-child) a::after { content: "..." }` (`core.css:13049`) | **sempre**, perché non chiede `data-trim` |

Il set `.atom/breadcrumbs-item` modellava la prima — un frame `label-clamp` che non fa
niente — e la sua descrizione dichiarava «TRIM-A NON RENDE MAI NEL KIT». Aggiunti i puntini
alle quattro varianti `trim=true` e riscritta la descrizione.

> **Il raggio d'azione è una pagina sola, e ci vogliono due filtri in fila per vederlo.**
> Le 38 pagine col breadcrumb portano **tutte** la stessa combinazione di classi — sembra
> sistemico. Ma in **33** il breadcrumb sta in un contenitore `hidden-xs hidden-sm` e a xs
> rende **0** (misurato su `scheda-default`, `glossario`, `approfondimento`); delle 5 che lo
> mostrano — tutte MyPoste — una sola ha **tre** voci. *Prima di dimensionare un lavoro sul
> numero di pagine che portano una classe, chiedi su quante quella classe fa qualcosa.*

### Residui dichiarati

- **i puntini rendono 13 in Figma e 15,69 nel kit** (l'`<a>` della voce di mezzo misura
  74,03 con lo `<span>` a 58,34): 4,33 contro 5,23 per punto a Inter 14 Semi Bold. Le
  lettere invece combaciano — «Bacheca» 59 contro 58,34 — quindi non è il corpo né il peso.
  Conseguenza: «Messaggio» parte 4 px prima del kit a xs e sm;
- **−1,16 sulla seconda voce a tutte e quattro le bande**, cioè la spaziatura accumulata dei
  separatori. Costante, quindi una causa sola;
- il resto delle regioni accese è antialiasing: `dy = ±1` dimezza la differenza su testata,
  `h2` e paragrafi (diff medio 6-13), e il 22,8 % di xs è la densità della pagina — 1573 px
  di testo su 2727. *La percentuale non è un voto e non è confrontabile fra pagine.*

> **E un difetto che non c'era.** L'invariante delle immagini dava 2 a xs contro 4 alle
> altre bande — varianza dove il kit è costante, cioè un difetto per costruzione. Erano i
> tre strati `content-pattern` di `abstract/default-12col`, tutti con `visible: false` e
> `absoluteRenderBounds: null`: li contavo perché la sonda gira con
> `skipInvisibleInstanceChildren = false` e la mia guardia guardava la visibilità del
> **nodo**, non quella **effettiva** (nodo più ogni antenato). Con la guardia giusta:
> 2 · 2 · 2 · 2.

## Il cancello visivo eseguito (28/08) — un difetto, e una lista di residui che si spiegano

Σ era **0,05** dal giro precedente (+0,014 / +0,012 / +0,009 / +0,013: float); la schermata
stava fra le aperte perché mancava il cancello **visivo**. Eseguito alle quattro bande.

**Passo 0**: 55 radici aperte sul file, proiettate tutte — **nessuna cade su questa
schermata**. Le nove recenti sono su `Asset`, `Card`, `Overlay` e sulle anteprime dell'header;
le altre 46 sono ancore del 2024-25 su page di componenti.

### Il difetto: il bottone del DEM era allineato a sinistra

`bacheca-messaggio.shtml:156` — `<p class="btn-container btn-container-center my-3 clearfix">`.
Misurato dal DOM, il `.btn` sta a **144,02 · 321,02 · 439,02 · 594,02**, cioè centrato a tutte
e quattro le bande. In Figma i quattro contenitori erano `primaryAxisAlignItems: MIN` e il
bottone stava a **29 · 49 · 67 · 122**, a filo sinistro.

Corretto: `CENTER` sui quattro nodi → **144 · 321 · 439 · 594**, altezze invariate
(2727,17 · 2085,59 · 2022,15 · 1987,20). Diff a blocchi 8×8
**21,33 / 17,60 / 12,37 / 9,24 % → 20,53 / 16,96 / 11,63 / 8,58 %**.

> **Il nome del nodo dichiarava l'ancora e il nodo non la seguiva.** Il frame si chiama già
> `p.btn-container.btn-container-center.my-3 · padding 16 = 8 di my-3 + 8 di margine del .btn`
> — cioè qualcuno aveva letto la classe, scritto la ragione del padding e non applicato
> l'allineamento che quella stessa classe porta. È la firma già vista su `myposte-index`
> («la posizione di questo comando è corretta?»), e nessun censimento sui valori la vede:
> il nodo è internamente coerente.

> **E l'occhio mi ha detto il contrario della misura.** Nell'affiancamento a xs il bottone
> *sembrava* centrato in tutti e due; campionando l'inchiostro blu, il kit lo dà a **144..269**
> e Figma a **29..154**. In una striscia stretta un bottone a un terzo della larghezza si legge
> come «più o meno al centro». *Il confronto visivo sceglie dove misurare, mai il verdetto.*

**Censimento**: `btn-container-center` / `mode-center` con `layoutMode HORIZONTAL` e
allineamento diverso da `CENTER`, su tutti i 200 frame → **zero residui**. I quattro erano
tutta la classe.

### I residui, e perché restano

| | dove | causa |
|---|---|---|
| il blocco legale in corsivo | ~500px a xs, ~200 a lg | **antialiasing**: il kit è sub-pixel (frange colorate), Figma in scala di grigi. A 4× le due rese sono identiche per forma e posizione; il diff è alto perché il corsivo è tutto diagonali. Righe di base identiche (1484 · 1508 · 1532 · 1556 …) |
| il badge «Crescere sostenibili» | piede, tutte le bande | grigio **deliberato** (decisione dell'utente, 26/08) |
| il breadcrumb | testata | avanzamento sub-pixel: i token misurano uguale (My Poste 62, Bacheca 57, Messaggio 71) e i **gap** differiscono di 1px, cumulando 2. A xs c'è anche l'ellissi del `trim=dots`, più stretta in Figma (residuo già dichiarato: due build di Inter) |
| il segnaposto `fakeimg.pl` | y 455..553 a xs | **identico**: `#DDDDDD` in tutti e due — è la tinta del nostro generatore locale, non di fakeimg |

**Guardie di forma**: blocchi `main > .content` **2 costanti** su tutte e quattro le bande in
entrambi i lati; immagini **9 costanti** nel kit e **2 costanti** in Figma — il conteggio
assoluto non è confrontabile (le `ico-*.png` sono `<img>` di qua e istanze vettoriali di là),
la **costanza** sì.

**Cancello**: 200 frame, `ok: true` sulle quattro parti, zero sbordi e zero stantie, somme
identiche alla cifra (167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 =
**555 590,4052**).
