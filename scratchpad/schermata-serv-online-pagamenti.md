# `serv-online-pagamenti` — Σ 859,65 → 136,35 (20/08)

Prima del grappolo dopo `scheda-default`. Delta di partenza **+788,65 / −11 / −50 / +10**:
quasi tutto a xs, il che è già una diagnosi — un difetto che morde a una banda sola e non
alle altre tre.

## La scomposizione torna alla cifra su tutte e quattro le bande

Confrontando `h + margin-bottom` del kit con l'altezza del blocco in Figma (che il padding
del blocco include):

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 0 `concept-a` | 0 | **−104** | −8 | **+22** |
| 1 `content-main` | **+819,62** | +92 | −3 | −3 |
| 2 `campagna` | **−33** | **−33** | **−33** | **−33** |
| 3 `accordion` | +2 | +34 | −6 | +24 |
| **somma** | **+788,64** | −11 | −50 | +10 |

Le somme coincidono col delta di pagina: la scomposizione è giusta, e nomina due cause
prima di aprire un nodo.

## Blocco 1: la larghezza delle card, non la loro altezza

Le 8 card di `#content-main` sono `.panel-cards-default-icon`, **tutte identiche** nel kit
(stesso titolo, stesso testo, stessa icona `ico-generic-document`). Misure del kit:

| banda | card | riga | `margin-bottom` | padding del `.panel-wrap` |
|---|---|---|---|---|
| xs | **390** × 128,55 | 1 per riga | 16 | `16/16/16/96` |
| sm | **348** × 169 | 2 per riga | 24 | `24/24/24/104` |
| md | 297,33 × 193 | 3 per riga | 24 | `24/24/24/104` |
| lg | 364 × 169 | 3 per riga | 24 | `24/24/24/104` |

Il `padding-left` di 96/104 è `padding + icona 64 + gap 16`: l'icona sta **a sinistra**, non
in cima — questa pagina non porta `mode-xs-center`, che è invece la firma di `brand`.

In Figma le card erano **232 a xs e 224 a sm** (md e lg già giuste): il testo andava su sei
righe invece di due, e la card usciva 224 invece di 128,55. Più il gap di riga a 24 dove il
kit dà 16 a xs. L'aritmetica del difetto: `8 × 95,45 + 7 × 8 = 819,6` — cioè esattamente il
delta del blocco.

Corretto portando ogni card alla larghezza della colonna Bootstrap **senza gutter** (la
convenzione del file: la riga Figma è larga quanto il contenuto e il gutter è
l'`itemSpacing`) e il `counterAxisSpacing` al `margin-bottom` della card. Dopo:
**390×128 · 348×168 · 297×192 · 364×168**, il kit al pixel.

> **Avevo letto un livello troppo in basso e ne avevo tratto la diagnosi sbagliata.**
> `riga.children[0].children[0]` è il `wrap` interno della card, e
> `getMainComponentAsync` su un FRAME solleva: ne avevo concluso «sono frame grezzi, vanno
> ricostruiti come istanze di `Card/simple/icon`» — un lavoro da 32 nodi. Le celle **erano
> già** istanze di `Card/simple/icon`, variante `mode=icon, CTA-on-title=true, Icon
> size=default`, cioè quella giusta. Il difetto era una larghezza. *Quando un nodo non
> risponde come ti aspetti, chiedi prima se stai guardando il nodo che credi.*

## Blocco 2: il `+33` vale dove c'è `campaign-scroll`

`−33 a tutte e quattro le bande` è una causa sola, e ha un nome già scritto: il
`margin-bottom: 32` di `.campaign-alfa` più il pixel della riga `.campaign-alfa-controls`.
Il markup di questa pagina è `campaign-alfa campaign-alfa-left **campaign-scroll**`.

> **E qui `scheda-default` NON lo ha, il che spiega perché era a Σ 0,06 con la stessa
> famiglia.** Usa gli include `-00` e `-02`, che non portano `campaign-scroll` e quindi non
> rendono la riga dei controlli. La stessa famiglia Figma serve i due casi; a distinguerli
> è la classe, non il componente. Portato come `paddingBottom: 33` sulla pillola
> `main-pills-basic`, con la ragione nel nome del nodo. Dopo: **blocco 2 a delta 0 su
> quattro bande**.

## L'icona: terzo gradino della cascata

Le 32 card portavano `Icon Type` al **default della famiglia** — `Badge-80x80/Info/Prosegui
in app`, un badge viola che con questa pagina non c'entra. Il kit dà
`ico-generic-document@2x.png` (naturale 162×160, reso **64×64** da `background-size: 64px`).
Cercato in library: non c'è. Cercato nella page `Asset`: non c'era. Aggiunto lì come
COMPONENT 64×64 e messo su tutte e 32.

## ⚠ E il giro ha riaperto `home`

Il `paddingLeft/Right: 1` messo su `.building-blocks/accordion/item` nel giro precedente —
il `border: 1px solid transparent` che Bootstrap mette su ogni `.panel`, misurato e giusto —
**vale 403px di riflusso su `home` a xs**, e il cancello eseguito subito dopo aveva letto
delta 0.

Prova controllata: tolto il padding, `home` xs scende a **6234,76**; rimesso, risale a
**6637,92**; il kit dà **6702,80**. Quindi il padding avvicina di 403 e resta la scelta
giusta, ma `home` non è più a Σ 0: è a **Σ 66,88** (−64,88 / −0 / +0 / +2) e torna in
lavorazione.

> **Il cancello delle 200 altezze legge il frame di pagina, e un riflusso profondo può non
> arrivarci finché qualcosa non forza il ricalcolo.** È la trappola della geometria stantia
> vista dal lato peggiore: il gate non ha *mancato* il movimento, ha letto un numero che al
> momento era ancora vero. Le tre letture successive di `home` xs — 6702,82 · 6728,21 ·
> 6637,92 — sono lo stesso frame che si assesta. Rimedio in uso qui: dopo una passata su una
> famiglia con centinaia di istanze, **scendere di due livelli in ogni frame** prima di
> leggere le altezze; due letture assestate che coincidono sono la prova, una sola no.

## Restano

| banda | blocco 0 `concept-a` | blocco 3 `accordion` |
|---|---|---|
| xs | 0 | +2 |
| sm | **−104** | **+34** |
| md | −8 | −6 |
| lg | **+22** | **+24** |

Più il residuo uniforme del blocco 1 (−4,38 / −4 / −3 / −3), che è l'accumulo
dell'arrotondamento della card (0,55 per card a xs).

---

## Appendice — `home` non era stata rotta: era stata chiusa su geometria non assestata

Il giro ha lasciato `home` fuori dalle chiuse, e la prima diagnosi («l'ho rotta col padding
dell'accordion») era sbagliata. La catena, con i numeri:

| lettura | `home` xs |
|---|---|
| base di stamattina | 6702,82 |
| subito dopo il padding dell'accordion (cancello) | 6702,82 |
| poco dopo, senza scritture in mezzo | 6728,21 |
| poi | 6637,92 |
| prova controllata a padding 0 | 6234,76 |
| padding ripristinato | 6637,92 |
| **con ricalcolo forzato a due livelli** | **6668,07** |
| kit | **6702,80** |

Sei numeri per lo stesso nodo, e nessuna scrittura fra il secondo e il quarto. Il valore
buono è l'ultimo, ed è **−34,73**: `home` è a Σ 34,74, non a 66,88 e non a 0.

La scomposizione per blocco lo localizza in un blocco solo — **`content (trendy coppia)`**,
1006,46 contro i 1041,22 del kit — e dentro quello nelle due `Card/trendy/stretch`:

| | kit | Figma | Δ |
|---|---|---|---|
| card 1 | 518,61 | 529,23 | **+10,62** |
| card 2 | 490,61 | 445,23 | **−45,38** |

e la causa è **strutturale, non di spaziatura**: il kit dà `panel-wrap` **248/220**
(heading 44 + body 172/144 + padding 32) e `picture-wrap` **268,61**; Figma dà `Panel Wrap`
**368/284** (Heading 80, Copy 204/120, button-group 52) e una fascia immagine di **161/161**.
Il testo è alto 120 di troppo e l'immagine 107 di meno. Niente di tutto questo ha a che
vedere con l'accordion: è un difetto che c'era già e che la geometria non assestata teneva
compensato.

> **Una schermata dichiarata chiusa su una lettura non assestata non era chiusa.** Il
> cancello non ha mancato il movimento: ha letto un numero che in quel momento era ancora
> vero. La differenza pratica è tutta nella conclusione — «l'ho rotta io, disfa» contro «era
> già così, misura» — e le due portano a azioni opposte. Il modo di non sbagliarla è il
> ricalcolo forzato prima di leggere, e la prova controllata (togli, misura, rimetti) prima
> di attribuire una causa.

**Il padding di 1px resta**: senza, `home` sta a 6234,76, cioè **468 sotto il kit** invece di
34,73. Una correzione che avvicina di 434 non si disfa perché scopre ciò che copriva.

### E le due card erano larghe 232 dentro una cella da 390

Chiuso. `Card/trendy/stretch` (set **8752:19673**) **non ha l'asse `breakpoint`** — ha solo
`theme = light | dark` — e le sue due istanze su `home` erano **larghe 232 dentro una cella
da 390**. Non è un difetto di spaziatura né di tipografia: con 232 di scatola la colonna di
testo vale 198 invece di 356, e la copia va a capo **sette volte invece di cinque**. Le due
misure sbagliate in direzioni opposte (+10,62 e −45,38) erano lo stesso difetto letto su due
contenuti di lunghezza diversa.

`resize(390, h)` su tutte e due:

| | prima | dopo | kit |
|---|---|---|---|
| card 1 | 232 × 529,23 | **390 × 518,62** | 518,61 |
| card 2 | 232 × 445,23 | **390 × 490,62** | 490,61 |

`home` torna a **6702,8408 · 5236,5386 · 5569,6924 · 5138** contro il kit
**6702,7969 · 5236,5313 · 5569,6875 · 5138** — Σ **0,06**, cioè chiusa. Cancello: 200 frame,
**una sola riga mossa**, ed è `home` a xs.

> **Una famiglia senza asse `breakpoint` non è una famiglia che non riflusce: è una famiglia
> a cui la larghezza la deve dare il consumatore.** `Card/trendy/single` l'asse ce l'ha,
> `Card/trendy/stretch` no — e l'incoerenza fra le due sorelle è il segnale che qui la
> larghezza è responsabilità di chi la monta. Le due istanze la portavano da un'altra banda,
> e nessuna proprietà del componente era sbagliata.

> **Il difetto si vede nel NUMERO DI RIGHE, non nell'altezza.** Le due card sbagliavano di
> +10 e −45: nessuno dei due numeri suggerisce «larghezza», e sommati fanno −35, cioè un
> residuo piccolo su una pagina da 6700. È il conteggio delle righe di copy — sette contro
> cinque — a nominare la causa in un colpo. *Un'altezza si azzecca col valore sbagliato, un
> punto di andata a capo no.*
