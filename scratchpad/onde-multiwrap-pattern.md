# L'onda del `content-multiwrap-pattern`: 80 nodi, nessuno che rendeva (28/08)

Trovata aprendo il cancello visivo di `a03`, dove il bordo fra il bianco e il blocco cyan
è **curvo nel kit e dritto in Figma**.

## Il fatto del kit, da non ri-derivare

`core.css:8157-8176`. `.content-multiwrap.content-multiwrap-pattern` disegna **due** onde:
`::before` sul **primo** `.content-wrap` e `::after` sull'**ultimo**.

| | valore |
|---|---|
| scatola | `width: 100%`, `height: 28`, `position: absolute`, `z-index: 1` |
| `::before` | `top: -28px`, `background-position: center top` |
| `::after` | `bottom: -28px`, `background-position: center bottom` |
| asset | `bg-pattern-content-0N-cyan.png`, **3300×100**, a grandezza naturale |

Il profilo dell'onda su `a03` a lg, campionato ogni 95px da x=0: **757 · 761 · 763 · 765 ·
765 · 764 · 762 · 759 · 753 · 749 · 747 · 745 · 745 · 746 · 748**.

## Il difetto

Il main `.atom/content-multiwrap-pattern` (`15136:5866`) è **corretto**: 1334×28, con dentro
il RECTANGLE 3300×100 a `x = (1334−3300)/2 = −983` e vincolo `CENTER/MIN`.

Le **istanze** no. Sono `ABSOLUTE` con vincolo `STRETCH`, e la loro scatola era andata alla
deriva:

| | valore osservato |
|---|---|
| larghezza | **9374** su `a03` lg (padre 1334), fino a **10982** altrove |
| `x` del rettangolo interno | da **−3801** a **−33450** |
| `y` dell'`::after` | fino a **212814** su un frame alto 2085 |

Con `STRETCH` la scatola conserva i due scostamenti dai bordi del genitore: una volta che il
genitore è cambiato, la larghezza li segue. Il rettangolo, vincolato `CENTER`, scala il
proprio scostamento con quella larghezza e finisce fuori dal frame — quindi nella banda
visibile non arriva **nessun inchiostro**.

> **`absoluteRenderBounds` non è nullo, e non è una prova che il nodo dipinga qualcosa.** Su
> `a03` lg l'`::before` rendeva `1334 × 28` alla `y` giusta — perché il *frame di pagina* lo
> ritaglia — e nel raster non c'era niente. Ciò che rende è la sua **scatola**, non il suo
> contenuto: il rettangolo dentro stava altrove. Il predicato che discrimina è la larghezza
> contro quella del genitore.

> **Il cancello a blocchi non lo vede, e non per soglia.** Fra un bordo curvo e uno dritto la
> differenza è una falce di 20px su 1334, che su blocchi 8×8 con soglia 24 non accende nulla:
> `a03` lg dava **2256 blocchi prima e 2256 dopo** la correzione. La prova è il **profilo del
> bordo campionato**, che passa da «piatto a 765 su tutti e 15 i punti» a identico al kit su
> tutti e 15.

## La correzione

Per ogni onda, dal genitore: `resize(padre.width, 28)`, `x = 0`, e la `y` **derivata dai
fratelli in flusso** invece che scritta —
`::before` → `primoWrap.y − 28`, `::after` → `ultimoWrap.y + ultimoWrap.height`.

> **La `y` dell'`::after` NON è l'altezza del genitore.** Il `Wrap` include il
> `margin-bottom: 32` dell'ultimo `.content-wrap` nel proprio padding, quindi `p.height`
> sbaglia di 32. Il kit dice `bottom: -28` **rispetto all'ultimo wrap**, e il modello
> fedele è quello: si legge il fratello, non il contenitore.

**Esito: 80 onde su 80** (10 pagine × 4 bande × 2, con `scheda-default` che ne ha due coppie),
tutte larghe quanto il genitore e tutte renderizzanti. **200 altezze identiche alla cifra**
(555 590,4052) — uno strato `ABSOLUTE` non può muovere un'altezza, ed è esattamente la ragione
per cui il difetto è sopravvissuto a ogni cancello numerico.

Pagine toccate: `index · MyPoste`, `bacheca-messaggio`, `a01`, `a02`, `a03`, `a04`, `a05`,
`a06`, `scheda-default` (×2) — **otto delle quali dichiarate chiuse**.

⚠ `home` è l'undicesima pagina con `.content-multiwrap-pattern` nel kit e in Figma **non ha
nessun nodo onda**: voce già aperta, non chiusa qui.

## E il titolo del blocco, che portava il margine dentro l'interlinea

Nello stesso giro, su `a03`, `a04`, `a05`, `a06` × 4 bande: il TEXT `content-heading` era
**`24/44` senza stile** a xs·sm·md e `28/50` a lg. Il kit dà **24/36** (28/42 a lg) più un
`margin-bottom: 8`: qualcuno aveva sommato il margine all'**interlinea**.

Il totale tornava — container 44 e 50 su entrambi i lati — quindi nessuna misura di altezza
poteva vederlo; a divergere era la **posizione del testo dentro la scatola**, 4-5px più in
basso, perché una riga da 36 centrata in 44 non sta dove sta una riga da 36 seguita da 8.

Corretti applicando **`component/section/heading`** (la rampa cross, `24·24·24·28` /
`36·36·36·42`) e mettendo gli 8 come `paddingBottom` del `container`: **16 nodi**, scatola
invariata, **zero pixel**.

> **Un margine ripiegato nell'interlinea è la firma di chi ha copiato il numero invece del
> meccanismo**, ed è la stessa classe già pagata su `form-01` (padding scambiati) e su
> `appuntamenti-home` (ricetta del multiwrap sbagliata): la somma è giusta, la distribuzione
> no, e il cancello numerico approva.

## Aperto su `a03` (e per estensione `a04`–`a06`)

La **tabella** (`abstract-advantage template=tabella`):

- `.abstract-advantage-list-item` è **16/24 a xs** e **20/24 da sm**
  (`core.css:8826`, e `:13004` dentro `@media (max-width: 767px)`); Figma dà 16/24 a tutte
  e quattro le bande. ⚠ 20/24 non è `body/large` (20/28): serve un portatore proprio.
- Il prezzo è `.price-detail.text-emphasis` → **`rgb(0,71,187)`** (469 pixel blu campionati
  nel kit, **zero** in Figma). L'asse `color = default | accent` esiste su
  `advantage-detail-spec/**contenitore**`, non su `…/riga type=price`, che è il nodo che
  porta questo prezzo: il carrier va deciso.
