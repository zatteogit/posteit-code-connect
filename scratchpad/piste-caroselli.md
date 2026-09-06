# Le piste dei caroselli: 18 nodi, e l'ombra rasata (02/09)

Chiuso il commento «ombra croppata». Cancello: **quattro parti identiche alla cifra**
(168658,6424 · 131318,0096 · 130040,3335 · 129861,4197 = **559878,4052**), zero sbordi,
zero stantie — 18 piste corrette **senza muovere un pixel**.

## Il fatto del kit

`.slick-list` (`core.css:12694`, **nessuna media query**): `padding: 8px 6px 15px 6px`,
`margin: -8px -6px`, `overflow: hidden`. Misurato dal DOM su `a02` alle quattro larghezze:

| | 414 | 768 | 1024 | 1334 |
|---|---:|---:|---:|---:|
| contenuto del container | 390 | 720 | 940 | 1140 |
| **box della `.slick-list`** | **426** | **756** | **976** | **1176** |
| prima card, x | 12 | 24 | 42 | 97 |
| **gioco a sinistra** | **18** | **18** | **18** | **18** |

Cioe' `box = contenuto + 36`, e la card e' **a filo del contenuto**: i 18 sono
`6` (padding della `.slick-list`) `+ 12` (padding della `.col`), col `margin -6` che porta
il box fuori dalla riga. Verticalmente il **netto** e' `8-8 = 0` sopra e `15-8 = 7` sotto.

## Quattro forme, e una sola era quella del kit

| forma | dove | w-genW | x | padX | gioco sx |
|---|---|---:|---:|---|---:|
| **kit** | `index · MyPoste` x12 | +36 | -18 | 18/18 | **18** ✓ |
| A | `home` x6 | 0 | 0 | 0/0 | **0** |
| B | `brand` x4 | +24 | -12 | 12/12 | 12 |
| C | `a02`, `scheda-default` x8 | +18 | 0 | 0/0 | **0 sx, 18 dx** |

## Il rilevatore non chiede il kit: due card identiche con `rb` diverso

> **`absoluteRenderBounds` della prima card contro quello della seconda.** Sulla forma C a
> md: prima **316**, seconda **330**, box 298 tutte e due. L'ombra e' **16 per lato**
> (330 = 298+32); la prima ne rendeva **9**, cioe' 7 rasati dal bordo del ritaglio. Due
> istanze della stessa main, nella stessa riga, con render bounds diversi: la differenza
> *e'* il taglio, e si legge senza aprire il kit. Il kit e' servito solo a dire **quanto**
> gioco serve.

> **A xs il predicato non discrimina, e ha ragione lui.** Nelle cinque piste xs il `rb`
> della prima card **coincide con la sua larghezza**: il kit a xs l'ombra la toglie
> (`.panel-cards:not(.panel-cards-basic)` → `box-shadow: none` + bordo, `core.css:13160`).
> Non c'e' niente da rasare, e la seconda card e' tagliata **per contratto** — a xs il
> carosello mostra una card e uno spicchio. Cinque «DIVERSI» su diciotto che non sono
> difetti: *un predicato che accusa dove il kit e' d'accordo con se stesso va letto, non
> eseguito.*

## Il centraggio e' il portatore del margine negativo

> **Non si scrive nessuna coordinata.** Il genitore e' un auto-layout VERTICALE: con
> `counterAxisAlignItems: 'CENTER'` e la pista `FIXED` a `genW + 36`, la `x` esce
> **-18 da se'** — `(940-976)/2`. E' la stessa mossa che `myposte` gia' faceva, e vale a
> ogni banda senza un valore per modo. Le card, che dentro la pista passano da `x=0` a
> `x=18`, restano **alla stessa posizione assoluta**: cambia solo il rettangolo di
> ritaglio.

> **Ricetta, nell'ordine:** genitore a `CENTER` → `minWidth`/`maxWidth` a `null` (su
> `brand` c'era il morsetto, `964/964`) → `layoutSizingHorizontal = 'FIXED'` →
> `resize(genW + 36, h)` → ripristino di `layoutSizingVertical` (⚠ `resize` congela il
> modo) → `padX 18/18` → `clipsContent = true` (a xs due piste non ritagliavano affatto).

## Il nome dichiarava una misura falsa

> Su `brand` i quattro nodi si chiamavano **«slick-list (pista = scatola del .container,
> non il contenuto)»** — una derivazione **fermata a meta'**: la `.row` e' contenuto+24, ma
> la `.slick-list` ci aggiunge il proprio `margin: 0 -6` e arriva a +36. Il nome registrava
> il ragionamento di chi l'aveva scritto, ed e' proprio per questo che nessuno lo ha piu'
> messo in discussione: *un nome che dichiara una misura sbagliata e' una prova falsa, e
> chi verifica la eredita.* Tutte e 30 le piste portano ora lo stesso nome, con la
> scomposizione dei 18 e l'ancora.

## ⚠ Aperta, con la misura: il VERTICALE e' un'altra domanda

Il netto del kit e' **0 sopra / 7 sotto**. In Figma convivono tre valori:

| | padY | scarto dal kit |
|---|---|---:|
| `a02`, `scheda-default` | 0/7 | ✓ |
| `myposte`, `home` (sm·md·lg) | 8/15 | **+16** |
| `brand`, `home` (xs) | 0/0 | **-7** |

**Non e' un difetto di totale ma di distribuzione**: ogni consumatore ha compensato nel
proprio genitore (`row row-space` con padTop 16 su myposte, 32 su home, 32+39 su brand) e
i totali tornano — sono tutte schermate a Σ 0. Correggerlo muove le altezze, quindi si fa
**per schermata con la scomposizione**, non in blocco.

> E c'e' una tensione da dichiarare prima di eseguirlo: il **border box** della
> `.slick-list` e' `traccia + 23` (e' quello il rettangolo che ritaglia, 8 sopra e 15
> sotto), mentre lo **spazio occupato nel flusso** e' `traccia + 7`. In Figma un nodo solo
> non puo' essere tutti e due. La convenzione del file modella il flusso (0/7) e accetta
> che il ritaglio verticale sia 8 corto per lato — che e' la stessa scelta gia' scritta il
> 21/08, e che sull'ombra costa quanto costava l'orizzontale.

## Ri-censita il 04/09: la voce era stale, e l'«8 senza causa» non si riproduce

Il giro del 02/09 ha chiuso l'orizzontale su 38 nodi; la voce 4 di `RESIDUI.md` descriveva
ancora lo stato **precedente** («otto righe come la scatola CSS, sei senza il padding del
vendor, tre che non ritagliano»). Censimento di oggi sui 200 frame — **69 `slick-list`, 11
firme**:

| firma | n | che cos'è |
|---|---:|---|
| `padV 0/0 · padH 0/0 · clip=false`, più **stretta** del genitore di 2÷1060 | **32** | caroselli **fade** (hero, `banner-campaign`): una slide alla volta, la pista non scorre |
| `padV 8/15 · padH 18/18 · clip=true · +36` | **16** | la ricetta CSS completa ✓ |
| `padV 0/0 · padH 18/18 · clip=true · +36` | 6 | orizzontale giusto, verticale a 0 |
| `padV 0/0 · padH 8/8 · clip=true · +0` | 3 | `home` sm·md·lg |
| `padV 0/0 · padH 0/0 · clip=false · +0` | 8 | `a02` |
| `padV 0/33 · padH 0/0 · clip=false · +0` | 3 | `scheda-default` |
| `padV 0/21 · padH 0/0 · clip=true · +0` | 1 | `carte` xs |

> **Le 32 «piste senza padding» non sono un difetto: sono un altro carosello.** Un `fade` non
> ha una traccia che scorre — mostra una slide alla volta — quindi la `.slick-list` non
> sborda e non ritaglia. Un censimento che le mette nella stessa lista degli `slick-h-scroll`
> accusa metà della popolazione e nasconde i 21 casi veri.

## Il modello della slide, misurato

Su `home` (Notizie) e `myposte-index` («Potrebbe interessarti»), a 360 · 375 · 414 · 600 ·
767 · 768 · 1024 · 1334:

```
.slick-list   box = contenuto + 12 (margin 0 -6 + padding 0 6) e + 23 (margin -8/-8 + padding 8/15)
              contenuto = il BOX del .container
.slick-track  larghezza = slide × numero di slide, scritta INLINE da slick
.slick-slide  larghezza = contenuto della lista / slidesToShow, scritta INLINE
  > div       wrapper senza classe
  > .col-*    padding 0 12
  > la card   = slide − 24
```

`slidesToShow` misurato: **1,2 a xs** (414 → 345, si vede una card e un quinto), **2 da sm**
(744 → 372, 964 → 482, 1164 → 582).

> **L'«8 senza causa» — «a xs la slide del kit è card + 8, 422 contro 414» — non si
> riproduce.** Su due caroselli × otto larghezze la card è sempre `slide − 24`, mai `slide − 8`,
> e nessuna coppia dà 422/414. La descrizione della voce si contraddiceva già («è un'**altezza**
> che slick scrive inline» per spiegare una differenza di **larghezza**). Il numero resta
> senza provenienza: chi lo ritrova lo scriva con la pagina e la larghezza da cui viene.

## Che cosa blocca ancora l'esecuzione, e non è l'«8»

La tensione dichiarata il 02/09: il **border box** della `.slick-list` è `traccia + 23` — è
quello a ritagliare, 8 sopra e 15 sotto — mentre lo **spazio che occupa nel flusso** è
`traccia + 7`, perché i margini negativi tolgono 16. In Figma un nodo solo non può essere
tutti e due, e ogni consumatore ha compensato nel proprio genitore: i totali tornano, e sono
tutte schermate a Σ 0. Si fa **per schermata**, con la scomposizione, non in blocco.

## L'«8 senza causa» si riproduce, e non è una larghezza (04/09, seconda sessione)

Il censimento qui sopra lo dava **senza provenienza**: *«su due caroselli × otto larghezze la
card è sempre `slide − 24`, mai `slide − 8`»*. È vero — in **larghezza**. Il numero della voce
è un'**altezza**, e lì si riproduce alla cifra. Sonda:
`scratchpad/sonda-slick-verticale.mjs` (50 pagine × 4 larghezze: genitore · `.slick-list` ·
`.slick-track` · `.slick-slide` · card, più la **catena di fuoriuscita** dei margini) →
`slick-verticale-kit.json`.

Su `home` e `brand` a 414, carosello `equalize-group-3`:

| | 414 | 768 |
|---|---:|---:|
| `col-xs-12` | **422** | 390 |
| `.panel-cards-basic` | **414** (`min-height: 0`) | 390 (`min-height: 390`) |
| `.panel-footer` | 44 | 44 |
| **`.btn-container`** `margin-bottom` | **8** | **0** |

È il `margin-bottom: 8` che `core.css:12744` dà al `.btn-container` **solo a xs**, che
attraversa `panel-footer` → `cards-wrap` → `.panel-cards-basic` — **`padding-bottom: 0` e
`border-bottom: 0` su tutti e tre**, verificato livello per livello — ed esce fino alla `col`.
La card resta 414, la colonna e la traccia diventano 422.

> **La voce diceva «slide» e il numero era della COLONNA; diceva «un'altezza che slick scrive
> inline» e slick non c'entra.** Due imprecisioni che hanno mandato la ri-misura a cercare in
> larghezza e nel vendor — cioè nei due posti dove non era. Il predicato che l'ha trovato non
> confronta slide e card: confronta **la card con il proprio genitore**, e poi scende dentro la
> card a cercare chi ha un margine e chi non lo blocca.

> **Succede su una card sola, e la ragione è la ricetta della superficie.** A xs le altre card
> prendono il bordo di `.panel-cards:not(.panel-cards-basic)` (`core.css:13160`), e **un bordo
> blocca il collasso del margine**: sul carosello gemello della stessa pagina, con card
> `picture`, colonna e card misurano 389 tutte e due. `basic` è l'unica che il kit lascia senza
> padding e senza bordo.

> **E le due condizioni si spengono insieme, il che fa sembrare il fenomeno legato al
> breakpoint.** Da sm `doEqualize` scrive un `min-height` sulla card *e* il `margin-bottom` del
> `.btn-container` è già 0: nessuna delle due regge, e l'8 non c'è. *Quando un difetto compare a
> una banda sola, conta quante cause cambiano a quella banda prima di attribuirlo a una.*

## Chiusa il 05/09: il congelamento era il compenso di un difetto di CARD

Voce 4 di `RESIDUI.md` chiusa, e voce 28 da 14 piste a **8**. Cancello: **quattro impronte
identiche al baseline** — 3722701944 · 3799039282 · 3548158092 · 3036692565, somme
167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052** — zero stantie,
zero sbordi. Le otto bande di `brand` e `home` non si sono mosse di un centesimo.

### La ri-misura ha cambiato il difetto

La voce dichiarava «cinque piste congelate»: sono **sei** (`home` xs ×2, `brand` ×4), e i due
caroselli di `home xs` erano **scambiati** — il mosaic ha box 389 con card 389 (taglia 0), le
Notizie box 422 con card 430 (taglia 8). Ma soprattutto: la voce diceva che correggere avrebbe
*mosso* la resa fino a 47px. Non era la pista a essere corta, era **la card a essere alta**.

| | card kit | card Figma | Δ |
|---|---:|---:|---:|
| `home` xs · sm · md · lg | 414 · 390 · 468 · 390 | 430 · 406 · 484 · 406 | **+16** |
| `brand` xs · sm · md · lg | 414 · 390 · 468 · 390 | 438 · 414 · 492 · 414 | **+24** |

**Due cause, separate dal censimento dei consumatori** — 56 istanze vive di
`card-default_news`, **tutte e sole su `home` e `brand`**, 7 per banda:

1. **`paddingBottom: 16` sulla main**, che il kit non ha da nessuna parte. Vale +16 su tutte
   e 56.
2. **un override `primaryAxisSizingMode: AUTO` sul `panel-heading-subinfo`** delle sole 28
   istanze di `brand`. Vale +8 su quelle.

> **La main era GIÀ giusta, e la differenza fra i due consumatori lo dimostra.** Il
> `panel-heading-subinfo` è `FIXED 24` sulla main — la **line box** del kit, dove il
> `padding-bottom: 8` dello `span.news-date` **inline** non alza la riga. Su `home` le istanze
> lo seguono e rendono 24; su `brand` un override lo porta a `AUTO` e lo span, che in Figma è
> un frame, lo alza a 32. Nessun confronto col kit serviva ad aprire il caso: bastava che due
> consumatori della stessa main rendessero due numeri.

> **E l'override non toccava l'ALTEZZA, solo la modalità.** `overriddenFields` dice
> `["itemSpacing","primaryAxisSizingMode"]` — il rumore della perturbazione del 02/09 — e
> `height` non c'è. Rimettendo `primaryAxisSizingMode = 'FIXED'` il nodo **riprende i 24 della
> main**, senza che si debba scrivere un numero: `resize()` lì sarebbe stato il no-op
> silenzioso noto. *Quando un override congela una modalità e non il valore, ripristinare la
> modalità ripristina il valore.*

### Il 16 non andava tolto: andava LEGATO

Il `paddingBottom` della card è ora legato a **`component/button/group/margin`** (8 a xs, 0 da
sm), che è il `margin-bottom` che `core.css:12744` dà al `.btn-container` **solo a xs** e che
su una `.panel-cards-basic` — senza padding e senza bordo — **esce dalla card**. Nel kit la
slide misura infatti `card + 8` a xs e `card` da sm.

> **Il token esisteva, con l'ancora giusta in descrizione, e non lo consumava questo nodo.**
> Non è un'ancora forzata: è **la stessa riga di CSS**, vista dal lato di chi la subisce invece
> che di chi la emette. La regola «due ancore diverse che convergono sullo stesso numero
> restano due token» qui non si applica — l'ancora è una sola.

⚠ Costo dichiarato: la scatola della card in Figma vale ora la **slide** del kit, non la card.
Gli 8 sono trasparenti e la `.panel-cards-basic` non dipinge, quindi non si vedono; ma chi
misura la card contro il kit deve saperlo, ed è scritto nel nome del nodo.

### La ricetta, e la conferma che arriva da sola

Il kit, misurato su `brand` e `home` alle quattro larghezze
(`scratchpad/sonda-blocco-carosello.mjs` → `blocco-carosello-kit.json`):

```
.container
  .row.row-space            margin-top 16 (xs·sm) / 24 (md·lg)
    .col-*
      .row.slick-h-scroll-items   margin-bottom 32   ← lo .slick-slider
        .slick-list               padding 8/6/15/6, margin -8/-6/-8/-6
```

Da cui, in Figma, **una regola sola per tutte e dieci le righe**:

| | |
|---|---|
| `paddingTop` della riga | **24** a xs·sm, **32** a md·lg — `margin-bottom` 8 dell'`h2` + `margin-top` 16/24 della `.row-space` |
| pista | **traccia + 23**, `padV 8/15`, `padH 18/18`, `AUTO`, ritaglia |
| `paddingBottom` della riga | **16** — i 32 del `.slick-dotted` meno i 16 che il margine negativo toglie al flusso |

> **La conferma non è che i conti tornino: è che tornino allo STESSO numero.** Il
> `paddingBottom` non è stato scelto, è stato *calcolato* come `riga − padT − pista` su ognuna
> delle dieci, e sono uscite **dieci volte 16** — cioè il valore che la teoria prevedeva. Una
> distribuzione ricavata per differenza che coincide con quella derivata dal CSS è la prova che
> il modello è quello giusto.

E le due che il conto ha corretto per strada: `home sm` mosaic aveva `padT 16 / padB 24` dove
tutte le altre hanno `24 / 16` — stesso totale, distribuzione invertita. *L'incoerenza fra
bande della stessa pagina è il rilevatore, e non chiede il kit.*

### Migrate a `carousel-track`: 16 → 22

Le sei piste FRAME sono ora istanze del componente, con le card nello slot `Slides`.
Contenuto verificato dopo la migrazione (7 card, testi, larghezze); geometria alla cifra.
Restano **8 piste** nella seconda ricetta (`0/18/7/18`: `a02` ×4, `scheda-default` ×4), che
per la voce 28 si fanno nel giro della loro schermata.

> ⚠ **Lo slot `Slides` della main è VUOTO**, e questo toglie il rischio più grosso della
> migrazione: non c'è contenuto ereditato da rimuovere dopo la materializzazione — cioè non
> c'è la trappola che il 04/09 è costata lo svuotamento di 64 istanze di `tile`.

> ⚠ **Una lettura di comodo in fondo alla passata l'ha annullata tutta.** Il primo tentativo
> spostava le sei card e poi leggeva `slot.children.map(c => c.height)`: gli id dei nodi
> appena spostati non risolvevano più, la chiamata è morta e — siccome `use_figma` è
> transazionale — le sei mosse sono tornate indietro. Il rimedio non è ricamminare: è **non
> leggere i nodi che hai appena mosso**. La verifica si fa nella chiamata dopo.
