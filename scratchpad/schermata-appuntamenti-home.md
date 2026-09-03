# `appuntamenti-home` — Σ 655,36 → 1,81 (21/08)

Prima della fascia **post login**, aperta con `classifica.py --form`.

| | xs | sm | md | lg |
|---|---|---|---|---|
| kit | 1933,64 | 1711 | 1189 | 1215 |
| Figma | 1933,65 | 1710,10 | 1188,55 | 1214,55 |
| Δ | **+0** | −0,90 | −0,45 | −0,45 |

Blocchi 8×8: **17,88 / 9,19 / 10,03 / 7,76 % → 16,08 / 8,03 / 8,77 / 6,80 %**, e il resto del
calo a xs lo ha portato l'assorbimento del pixel (v. sotto). Cancello: **200 altezze su 200,
solo questa schermata si muove.**

## Le due card appuntamento: nessun asse responsive, due token e una scatola

Il backlog diceva «le card non rifluiscono, servono varianti di breakpoint». Falso: misurate
dal DOM su 4 larghezze, le due card **non hanno nessuna regola responsive propria**. Cambiano
due cose sole, ed erano già token del file:

| | xs | sm+ |
|---|---|---|
| padding del `.panel-wrap` | 16 | 24 | `component/card/default/panel-padding` |
| `margin-bottom` del `.btn-container` | 8 | 0 | `component/button/group/margin` |

Tutto il resto della differenza fra le bande **è testo che va a capo**, e viene da sé una volta
che la cella ha la larghezza giusta.

> **Un difetto che a xs allunga di 48 e a sm sparisce non è un asse mancante: è una
> larghezza.** Le celle `col-xs-7 col-md-8` erano `FILL` (251 dove il kit dà 197,67), quindi
> l'etichetta stava su una riga invece di due e l'indirizzo su due invece di tre. Legata la
> larghezza a `component/card/appointment/col-7-width` — **al netto del gutter**, perché è una
> riga *annidata* e oltre il primo livello il numero va calcolato, non cercato — le due card
> escono **315 e 267 a xs, 275 e 275 da sm**: il kit al pixel, senza inventare un'altezza.

**Struttura corretta** (il kit non ha spazio fra heading, body e footer — Figma aveva `gap 16`
sul wrap):

```
wrap  pad = panel-padding, gap 0
 ├ panel-heading   pad 0
 │   ├ info        pad-bottom 24 (il `mb-4` sta sulla RIGA, non sulla cella)
 │   └ border-bottom  36 + 8 + 1 = 45   ← stroke INSIDE + strokesIncludedInLayout
 ├ p  (= .panel-body)  pad 24 sopra (il `mt-4`) e 8 sotto (il `mt-2` del .btn-container)
 │   └ cards-content   minHeight = component/card/appointment/content-min-height
 └ button-group    pad-top 8 (margin del .btn) + pad-bottom = component/button/group/margin
```

> **Il tag e il badge sono `span.abs.abs-top.abs-right`, cioè ASSOLUTI: non alzano la riga.**
> Modellati in flusso, il badge da 56 faceva `panel-heading` **108** invece di 93 — cioè un
> difetto di 15px su una card la cui altezza totale sembrava «quasi giusta».

> **L'equalizzazione è un `minHeight`, e a xs vale 0.** `.equalize-3` pareggia le due
> `.cards-content` al **massimo delle altezze naturali** (56, quella della card ufficio); a xs
> `doEqualize` è spenta, ed è *per questo* che nel kit le due card a xs sono alte diverse. Il
> nodo `cards-content` esiste apposta per portarlo: metterlo su `p` avrebbe funzionato lo
> stesso, ma con un numero che è «56 più i due padding» invece del valore misurato.

> **Il bordo era `OUTSIDE`.** `strokesIncludedInLayout: true` da solo non basta: con
> `strokeAlign: OUTSIDE` il box resta 44 invece di 45. È la coppia incoerente già descritta
> nella skill, e vale 1px per card.

## Il blocco che portava la rampa sbagliata

`content-main mb-4 mb-sm-5` aveva il `paddingBottom` legato a
`component/main/section/margin-bottom` (16/24/32/32) dove la classe dice `mb-4 mb-sm-5`, cioè
`utility/spacing/4-sm-5` (**24/32/32/32**). Due token plausibili, ed è il **nome della classe**
a dire quale: −8 a xs e −8 a sm, cioè quasi tutto il residuo che restava dopo le card.

## Il cancello visivo, che ha trovato sei cose a delta di altezza ZERO

Le 200 altezze sono rimaste **identiche alla cifra** (543.297,6788 prima e dopo) mentre si
correggevano sei difetti veri. Nessuno era visibile a nessuna misura di geometria.

1. **`textCase: UPPER` sui titoli e sugli indirizzi**, ereditato dagli stili
   `component/data/title` e `component/data/body`: «Ladispoli» rendeva **LADISPOLI**. Il kit
   dà `h3.h2.cards-text-heading` 24/36 senza trasformazione, cioè `heading/medium`; il
   `<p>` è `body/medium/regular`. È il gemello del difetto della barra slim: *comporre con la
   famiglia sbagliata non si vede nella struttura, si vede nel corpo del testo* — e qui
   nemmeno lì, perché i valori (24/36 e 16/24) erano giusti.
   ⚠ L'indirizzo della card *ufficio* è maiuscolo **nel markup**, quindi lo stile sbagliato
   rendeva la cosa giusta su una delle due card.
2. **Due icone sbagliate**, e il kit dichiara l'id dello sprite:
   `026a-schedule-m` (un orologio) rendeva `012a-calendar-month-m`, e
   `061a-edit-location-alt-m` sul bottone «Cambia ufficio postale» rendeva una freccia — che
   era il **default della property `Icon Type`**, la trappola già pagata su `bacheca`.
3. **`123m` invece di `170m`** nel tag della distanza.
4. **Le tre card icona del blocco 3 rendevano il titolo di default** («Card simple icon»)
   mentre la property `heading (solo CTA-on-title=false)` **portava già** «Lorem», «Chatta»,
   «Scrivi». Il contenuto era stato scritto sul portatore **inerte**: la card è su
   `CTA-on-title=true`, dove il titolo è l'etichetta del `link/default` annidato — che il set
   **non espone**. Va scritta lì, per banda.
5. **Le tre illustrazioni erano la stessa**: il default di `Icon Type`
   (`Badge-80x80/Info/Prosegui in app`, un telefono viola), che per la prima card è
   *casualmente* giusto. Aggiunti alla page `Asset` `ico-generic-chatta` e
   `ico-generic-scrivici` (64×64, la misura di `background-size: 64px`), per la cascata degli
   asset: in library non esistono né come illustrazione né come badge.
6. **Il badge del consulente è un equivalente dichiarato**: il kit ha il cerchio **giallo**,
   `Badge-80x80/Info/Consulente` offre solo Default/Grigio/Rosso/Verde/Viola. Scelta scritta
   nel nome del nodo, voce aperta in `SEGNALAZIONE-LIBRARY.md` §10.

> **Una `get_screenshot` può servire un raster in CACHE.** Dopo le correzioni la stessa
> chiamata ha restituito un `image_url` **nuovo** con i **byte vecchi**, e il confronto
> affiancato diceva che non era cambiato niente. Il controllo che non mente è
> `await node.screenshot()` dentro `use_figma`, che rasterizza al momento. *Un URL diverso non
> è una prova che l'immagine sia diversa.*

> **Uno swap si porta dietro gli override del nodo che sostituisce, e qui li ha resi
> INVISIBILI.** Le due illustrazioni nuove sono arrivate con un `fills: [SOLID, visible:false]`
> ereditato dal badge precedente, che maschera l'immagine del componente: geometria giusta,
> spazio riservato, **niente disegnato**. `resetOverrides()` sull'istanza foglia. È la stessa
> lezione di `landing` (lì il colore, qui la presenza).

## Il pixel del titolo `sr-only`

Il blocco 2 del kit è **613** mentre le sue celle sommano 614: il `<h2 class="content-heading">`
dentro `col-sm-12 sr-only` porta il `margin: -1px` della ricetta screen-reader di Bootstrap e
alza tutta la fila di 1 — **solo a xs**, dove le `col-sm-*` non galleggiano e i margini escono.

Assorbito come `paddingTop 15` invece di 16 sulla riga, **con la causa scritta nel nome del
nodo**. Non è cosmesi: quel pixel sposta *ogni glifo della metà inferiore della pagina*, e il
diff a blocchi lo conta su tutti — a xs valeva quasi due punti percentuali.

## Residuo dichiarato: −0,45 per riga di card icona

`doEqualize` scrive un `min-height` **intero**. La card icona misura
`246,5469 (wrap) + 2 (bordo) = 248,5469`, e da sm — dove l'equalizzazione è accesa — il kit la
rende **249**; Figma compone 248,55. Fa **0,45 per riga**: due righe a sm (`col-sm-6`) → −0,90,
una a md e lg (`col-md-4`) → −0,45. A xs l'equalizzazione è spenta, la frazione resta, e infatti
la banda chiude a **+0**.

## Aperta

`Card/simple/icon` **non espone il titolo** quando `CTA-on-title=true`: sta sull'etichetta del
`link/default` annidato, e ogni consumatore deve entrarci. Vale per tutte le pagine che usano
quella variante, non solo per questa.

## Le tre icone della card ufficio: colore e passo (28/08)

Rilievo dell'utente sull'affiancamento a xs — *«le icone hanno colore e gap diverso»*. Vero
tutti e due, e nessuno dei due muoveva un pixel di altezza: la riga è alta 28 in ogni caso e
la colonna che la contiene è `FILL`.

**Il kit** (`cards-default-appuntamento-up.html`, misurato dal DOM a 414 e 1334 — **identico
alle due bande**):

| | valore | ancora |
|---|---|---|
| colore del glifo | **`#1A1C1E`** | `.icon.icon-black svg { fill: #1a1c1e }`, `core.css:7886` |
| `<li>` | **34** = `padding: 0 5px` + icona 24 | `.list-inline > li` |
| spazio fra due `<li>` | **4,5** (whitespace fra due inline-block) | — |
| passo icona ⇄ icona | **38,5** | 34 + 4,5 |
| `ul.list-inline` | **111** = 5 + 24 + 14,5 + 24 + 14,5 + 24 + 5 | `margin-left: -5`, `pull-right` |
| bordo destro della `ul` | = bordo destro del contenuto della `col-xs-5` | l'ultima icona resta **5** dentro |

**Figma prima**: glifo `#5D5E61` legato a **`color/text/hint`**, `wrap` con `gap 4` e padding
`2/2` → larghezza 84, passo **28**. Dopo: `gap 14,5`, padding `5/5` → **111**, passo **38,5**,
glifo `#1A1C1E` legato a `color/interaction/default/icon/neutral`. Quattro bande su quattro,
verificate in chiamata pulita; altezze **1933,65 · 1710,10 · 1188,55 · 1214,55**, cioè
invariate (Σ resta 1,81, il residuo di `doEqualize` già argomentato).

> **Il token sbagliato lo era due volte: per valore e per AMBITO.** `color/text/hint` dichiara
> in descrizione «Ambiti: **TEXT_FILL**» ed era legato a tre `VECTOR`. Il gemello giusto
> esisteva già con l'ancora nel nome — `color/interaction/default/icon/neutral`, #1A1C1E,
> «Ambiti: SHAPE_FILL, STROKE_COLOR» — e non lo consumava nessuno. *Prima di modellare un
> ruolo, chiedi chi lo porta già*: qui non c'era niente da creare, e lo scope del token
> dichiarava da solo che il legame era fuori posto.

> **Il colore è propagato dalla main, il gap no — e la firma è proprio questa asimmetria.**
> Corretti tutti e tre i valori sulla main, alla rilettura il padding era arrivato (wrap 90) e
> l'`itemSpacing` era ancora 4. Non è geometria stantia: le quattro istanze portano un
> **override di `itemSpacing`** su quel nodo, invisibile perché coincideva col valore della
> main. Si vede solo in `instance.overrides`, e si ripara **scrivendo il valore della main**
> sull'istanza — azzerare non toglie l'override, lo crea.

> **Il censimento che dice se è un caso o una classe costa una chiamata.** `VECTOR` legati a
> `color/text/hint` in tutto il file: **8** — i 3 di questa card e **5 sui `Close button` dei
> modali** (`Overlay`). Quei cinque sono un'altra ancora e non sono stati toccati: nel kit il
> glifo del `button.close` non ha nessuna classe di colore, e `.icon svg` (`core.css:7806`)
> dichiara solo `height` e `width` — quindi rende al **nero di default dell'UA**, `#000000`.
> Né `#5D5E61` né `#1A1C1E`: da misurare sul modale, che rende solo sulla pagina di galleria.

## L'avatar del consulente, e il titolo che stava 8px più in basso (28/08) — schermata chiusa

Cancello visivo **eseguito** alle quattro bande: blocchi 8×8 **11,94 / 8,01 / 8,95 / 6,80 %
→ 11,56 / — / — / 6,37 %**, e le **200 altezze identiche alla cifra** dopo ognuno dei tre
interventi (parti 167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**,
p0 confrontata riga per riga col baseline). Σ resta **1,81**, il residuo di `doEqualize`
già argomentato.

### L'avatar: il kit lo rende a 51, non a 56

`ico-consulente.png` è **51×51** (il file 1x; l'`srcset` porta solo l'@2x 102×102), reso a
51×51 a **tutte e quattro le bande**, `position: absolute` top-right dentro
`span.abs.abs-top.abs-right`, a filo del contenuto della colonna. La nota di
`SEGNALAZIONE-LIBRARY.md §10` diceva «102×102, reso a **56×56**»: la scatola è quella del
file @2x e il 56 non è mai stato il valore del kit.

Chiuso col **terzo gradino della cascata degli asset**: il busto c'è in library
(`Badge-80x80/Info/Consulente`) ma **senza il fondo giallo**, quindi l'asset esatto non
esiste; non era nella page `Asset`; aggiunto lì come COMPONENT 51×51 dipinto con l'@2x del
kit. Le quattro istanze ora sono 51×51, `y=0`, a filo destro. **La richiesta alla library
resta aperta** — una copia nella page `Asset` rende la pagina leggibile, non fa entrare
l'asset nel design system.

### Il titolo: la ricetta del multiwrap SBAGLIATO, e i due errori si annullavano

«Hai bisogno di assistenza?» stava **8px più in basso**, con l'altezza del blocco esatta.

| | kit | Figma prima |
|---|---|---|
| `padding-top` del primo `.content-wrap` | **32** — `.content-wrap.content-bg`, `core.css:8010` | 16, legato a `component/main/multiwrap/first-padding-top` |
| `margin-top` della `.content-heading` | **0** — `.content-multiwrap .content-wrap:first-of-type .content-heading`, `core.css:8131` | 24 di `paddingTop` sulla colonna |
| `margin-bottom` della `.content-heading` | **8** | 0 |
| **totale del blocco** | **82** (a lg) | **82** |

Cioè il blocco era modellato con la ricetta di **`.content-multiwrap-PATTERN`**
(`padding-top: 16` a `core.css:8150`, `heading margin-top: 24` a `:8135`) su un multiwrap che
il pattern **non ce l'ha** e che invece porta `.content-bg`. `16 + 24 = 32 + 8`: somma
identica, distribuzione sbagliata.

La correzione non introduce nessun numero: `component/main/content-bg/padding-y` (32) sul
wrap e `component/main/heading/margin-bottom` (8) sulla colonna, tutti e due già in libreria
con l'ancora in descrizione. Titolo a **683** a lg e **919** a xs — il kit alla cifra.

> **Il censimento dice dove la stessa ricetta è giusta e dove no, e la risposta non sta nel
> nome del nodo.** `first-padding-top` è legato su **12 nodi per banda**, 11 pagine. Misurato
> dal DOM quale multiwrap sia `-pattern`: `a01`–`a06`, `myposte-index` e `scheda-default` ×2
> **lo sono** — e lì il 16 è corretto, perché
> `.content-multiwrap.content-multiwrap-pattern .content-wrap:first-of-type` (0,3,0) batte
> `.content-wrap.content-bg` (0,2,0). Le tre non-pattern sono `appuntamenti-home`, `landing`
> e `premium`. Corrette tutte e tre (12 nodi), **a pagina invariata**: `landing` e `premium`
> restano ai loro numeri di chiusura.

### Residui dichiarati

- Il badge **«Crescere sostenibili»** — grigio **deliberato** (decisione dell'utente, 26/08),
  ed è la regione più accesa del footer a tutte e quattro le bande.
- L'**antialiasing sub-pixel** del kit contro quello in scala di grigi di Figma: le colonne
  d'inchiostro coincidono entro 1px su ogni sonda (label 30/30, indirizzo 30..376 in
  entrambi), e lo scorrimento trova il minimo a `dy=0` ovunque tranne la banda del titolo,
  che è il difetto appena chiuso.
- **−0,45 per riga di card icona**: `doEqualize` scrive un `min-height` intero.
