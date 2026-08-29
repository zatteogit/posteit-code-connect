# `b04 · Concept B (Boxed)` — cancello visivo (29/08)

Σ **0** (2135 · 1743 · 1919,1875 · 1960, il kit alla cifra), blocchi 8×8
**15,21 / 9,32 / 11,31 / 10,60 %**, 200 altezze **555 590,4052** identiche alla cifra prima e
dopo. Tutte le regioni in testa al diff minimizzano a **`(0,0)`** con diff 6,5 ÷ 8,1: sono
l'hero, cioè foto + pattern, dove il residuo è compressione e antialiasing. I tre box del
prezzo sono al posto giusto al pixel — bordi a `42..185 · 193..336 · 344..487` a md e
`97..272 · 280..456 · 463..639` a lg, contro gli stessi valori del kit.

## Il difetto: una variante che dichiara una banda che il frame contraddice

Il frame `b04 — md` montava **`template=boxed, breakpoint=lg`** mentre l'hero accanto montava
`breakpoint=md`. È l'incoerenza fra due istanze dello stesso frame — il rilevatore che non
chiede il kit — ed è la classe già chiusa il 14/08 per i pin di modo, vista su un **asse
variante** invece che su una collection.

Censita su tutti i 48 frame concept: **sei** casi, tutti a md e tutti sulle Concept B
(`b01 b02 b03 b04 b05 menu`), tutti su `abstract-advantage`.

> ⚠ **E il censimento ne ha accusati altri dodici che sono corretti.** Il `footer` a lg monta
> `area=pubblica, breakpoint=md`, e il suo asse ha **tre soli valori** (`xs | sm | md`):
> `md` è l'ultimo, quindi copre md *e* lg. Il predicato «la banda del frame deve comparire
> nel nome della variante» non conosce la partizione dell'asse, ed è esattamente l'errore
> contro cui la regola del 06/08 mette in guardia — *confronta i tagli, non le etichette*.

## Perché era inerte, e perché va corretto lo stesso

Ogni variante di `abstract-advantage` **pinna il proprio modo `Responsive`**, quindi la
tentazione è concludere che montare `lg` a md faccia risolvere tutto ai valori di lg. Falso:
**il pin sta sulla main, e l'istanza risolve al modo del proprio contesto.** Misurato su
`b04 — md`: `Box.maxWidth` legge **444,6** — il valore *md* di
`component/abstract/advantage/specs-max-width` — non i 541,8 di lg. Il render combacia col
kit al pixel prima e dopo.

Resta un difetto di **modello**: il nome della variante afferma una banda che il frame nega,
e la struttura delle due varianti può divergere in qualunque momento. Che possa divergere non
è un'ipotesi — su `elenco-np` divergeva già:

## `elenco-np`: la property cablata su UNA variante su venti

Portando `b02 — md` da `lg` a `md` la pagina è **scesa di 24** (1979,1875 → 1955,1875): per
`template=elenco-np` le due varianti **non** sono equivalenti. `lg` ha un `FRAME row`
orizzontale che avvolge lo slot `Voci` più un `col-md-4 (vuota)` — 1px alto, `width` legata a
`component/abstract/advantage/price-width`, `visible` cablato sulla BOOLEAN
**`list-col-md-8`** — e `md` non ce l'aveva.

Il kit dice chi ha ragione, e dice che servono **tutte e due**:

| | lista nel markup | reso a md |
|---|---|---|
| `a02` | `col-xs-12` | 538,33 (piena) |
| `b02` | `col-xs-12 **col-md-8**` | 350,88 |

Due consumatori dello stesso template che divergono **da md in su**: è precisamente il caso
per cui la BOOLEAN esiste. Ed era cablata su **una variante su venti** — la settima
occorrenza della classe «una property che esiste e non pilota niente», qui in forma
dimezzata: pilotava, ma solo a lg. `b02` rendeva giusto **montando la variante sbagliata**.

Costruita la riga sulla variante `elenco-np, md` con la stessa forma della gemella (il `col`
nasce `visible: false`, e la property ha default `false`, quindi **`a02` non si muove di un
pixel**): `b02 — md` torna a 1979,1875 con `Voci` a **350,60** contro i 350,88 del kit, e le
quattro parti del cancello tornano identiche alla cifra.

> **Un difetto di modello inerte non resta inerte: aspetta la prima divergenza.** Qui la
> divergenza c'era già, su un altro template della stessa famiglia — e a scoprirla non è stato
> un censimento ma la **correzione**, che su `elenco-np` ha mosso 24 pixel dove sugli altri
> quattro template non ne ha mossi.

⚠ Trappola di lettura: con `figma.skipInvisibleInstanceChildren = false` la camminata dello
slot `Bottoni` mostra un `button/text/default` con l'etichetta di default «Button» su b02, b04
e b05 — le tre pagine che nel kit hanno **un** bottone. È `visible: false` e non rende: il
discriminante è `visible`, e leggerlo come contenuto è lo specchio del difetto «contenuto di
default dello slot».
