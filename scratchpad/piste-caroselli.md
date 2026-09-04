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

---

# L'«8 senza causa» chiuso, e il verticale non è la voce che era scritta (04/09)

Ripresa della **voce 4 di `RESIDUI.md`**, che poneva un prerequisito esplicito: *«resta un 8
senza causa — a xs la slide del kit è `card + 8` (422 contro 414) … è un'altezza che slick
scrive inline. Va chiuso prima di eseguire»*. È chiuso, e **non era di slick**. Sonda nuova:
`scratchpad/sonda-slick-verticale.mjs` → `slick-verticale-kit.json` (50 pagine × 4 larghezze,
genitore · `.slick-list` · `.slick-track` · `.slick-slide` · card, con la catena di
fuoriuscita dei margini).

## L'8 è un margine che esce dalla card, e succede su una card sola

Misurato su `home` e `brand` a 414 (carosello `equalize-group-3`):

| | 414 | 768 |
|---|---:|---:|
| `col-xs-12` | **422** | 390 |
| `.panel-cards-basic` | **414** (`min-height: 0`) | 390 (`min-height: 390`) |
| `.panel-footer` | 44 | 44 |
| **`.btn-container`** `margin-bottom` | **8** | **0** |

È il `margin-bottom: 8` che `core.css:12744` dà al `.btn-container` **solo a xs**, che
attraversa `panel-footer` → `cards-wrap` → `.panel-cards-basic` — **`padding-bottom: 0` e
`border-bottom: 0` su tutti e tre**, verificato livello per livello — ed esce fino alla `col`.
La card resta 414, la colonna diventa 422, e la traccia con lei.

> **Non è una proprietà della slide né un valore che slick scrive**: `.slick-slide` ha
> `margin: 0` e il suo `style` inline porta solo `width`. L'ipotesi «un'altezza inline» era
> l'unica che non richiedeva di guardare **dentro** la card.

> **Succede solo su `.panel-cards-basic`, e la ragione è la ricetta della superficie.** Le
> altre card a xs prendono il bordo di `.panel-cards:not(.panel-cards-basic)`
> (`core.css:13160`), e **un bordo blocca il collasso del margine**: sul carosello
> `equalize-group-4` della stessa pagina, con card `picture`, colonna e card misurano 389
> tutte e due. `basic` è l'unica card che il kit lascia senza padding e senza bordo.

> **E si vede a xs perché a xs `doEqualize` è spenta.** Da sm il JS scrive un `min-height`
> sulla card e il margine del `.btn-container` è già 0: nessuna delle due condizioni regge, e
> l'8 non c'è. Le due cause si spengono insieme, il che è anche il motivo per cui il fenomeno
> sembrava legato al breakpoint invece che al contenuto.

## Il verticale: tre forme, e la voce chiamava «giuste» quelle sbagliate

Censite tutte e **30 le piste** sulle 200 bande (predicato `^slick-list` con figli > 0 — ⚠ lo
stesso nome lo porta anche il **nodo da 4px** che sulla campagna trasporta il
`margin-bottom: 4` della `.slick-list` del vendor: 8 nodi `388×4` senza figli, che non sono
piste).

| padY | righe | dove | scarto dal netto del kit |
|---|---:|---|---:|
| **0/7** | 8 | `a02` ×4, `scheda-default` ×4 | ✓ |
| **8/15** | 16 | `index · MyPoste` ×12, `home` sm ×2 · md · lg | +16 |
| **0/0** | 6 | `home` xs ×2, `brand` ×4 | −7 |

⚠ **La voce 4 descriveva la ripartizione al contrario**: *«otto righe come la scatola CSS
(`padding 8/·/15/·`); sei senza il padding del vendor, quindi 23px più corte»* — cioè dava per
buone le `8/15` e per difettose le `0/0`, ignorando le otto a `0/7`. È **stale**, e in un modo
che costa: eseguita alla lettera porterebbe sei righe in una **terza** forma invece che nella
maggioritaria.

## Il compenso, ricostruito — e il vincolo che decide

Il netto del kit è **0 sopra / 7 sotto** (`padding 8/15` più `margin -8/-8`), mentre il
**border box** — quello che ritaglia — è `traccia + 23`. In Figma un nodo solo non può essere
tutti e due, e il costo si sposta ma non sparisce:

- chi porta **`8/15`** ha il ritaglio del kit e deve togliere 16 al genitore. Ricostruito, e
  torna alla cifra: `index` xs padTop **8** = `16 − 8` del `.row-space`, padBottom **24** =
  `32 − 8` del `.slick-dotted`, **0** = `8 − 8` dove i dots non ci sono.
- chi porta **`0/0`** deve dare 7 in più al genitore: `brand` e `home` xs hanno padBottom
  **39** = `32 + 7`.
- chi porta **`0/7`** non chiede compenso: `a02` e `scheda-default` hanno il genitore a `0/0`.

> **La forma fedele al ritaglio non è universale, ed è questo a rendere la voce una decisione
> e non un'esecuzione.** Portare `a02`/`scheda-default` a `8/15` chiede **−8 sopra** al
> genitore: `row` è a 0, `col-sm-12` è a 0, e il primo antenato con un padTop è
> `content-wrap content-bg`, che ce l'ha **legato a variabile e condiviso**. Un padding
> negativo non esiste e un legame condiviso non si rompe per un consumatore: **su quelle otto
> righe la fedeltà del ritaglio non è rappresentabile.**

> ⚠ **E le tre forme non sono nemmeno lo stesso tipo di nodo.** Su `index · MyPoste` la pista
> è un'**INSTANCE**, su `home`/`brand`/`a02` un **FRAME**: correggere le prime è un override,
> le seconde una scrittura. *Prima di preventivare una passata su una popolazione «uniforme»,
> guarda il `type` dei suoi membri.*

**Che cosa resta da decidere** (voce spostata a 🟡): quale delle due fedeltà vince dove non
possono stare insieme — il **flusso** (`0/7`, e il ritaglio rasa l'ombra 8 sopra e 8 sotto più
del kit) o il **ritaglio** (`8/15`, e il compenso va nel genitore dove è rappresentabile). La
maggioranza oggi porta la seconda; il precedente dell'orizzontale — dove il gioco di 18 è stato
tenuto **proprio per non rasare l'ombra** — tira dalla stessa parte. Ma su otto righe non si
può, e una famiglia con due modelli dichiarati è peggio di una con un modello imperfetto: la
scelta va presa per tutte e 30 insieme.
