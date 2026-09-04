# Le spaziature letterali del prodotto, legate dove il precedente è univoco (03/09)

Voce 2 della coda dell'utente — *«assicuriamoci che non ci sia nessun valore hard coded per
gap, padding, ecc»*. Prima metà: il **cartiglio** (arredo della documentazione), chiusa con
3053 legami. Questa è la seconda: il **prodotto**, cioè i nodi dentro i component set delle
undici page di libreria.

## Il criterio, e perché non è «lega tutto»

`CLAUDE.md` dice da agosto che *le spaziature non sono automatizzabili: `itemSpacing = 16` ha
quattro candidati e la scelta dipende dal RUOLO*. Vero — e c'è un caso in cui l'ambiguità la
scioglie il file stesso: **quando la STESSA famiglia lega già un token su quello stesso campo
con quello stesso valore**. Lì la scelta di ruolo l'ha già fatta un essere umano, dentro lo
stesso componente; il letterale accanto è una dimenticanza, non una decisione.

Predicato, in tre condizioni congiunte:

1. **precedente univoco nella famiglia** — `(set, campo, valore)` ha esattamente *una*
   variabile candidata fra i legami già presenti nello stesso set. Con due o più candidati si
   lascia stare: è la classe che la regola di agosto descrive;
2. **il token è COSTANTE** — nessuna variabile della catena di alias varia fra i propri modi.
   Un token per modo risolverebbe un altro numero in un'istanza che pinna un'altra banda, e la
   verifica sulla main non lo vedrebbe;
3. **risolve al letterale nel contesto del nodo** — `variable.resolveForConsumer(nodo).value`
   uguale al valore che il nodo porta. È la guardia che rende la scrittura neutra sul main.

## Il conto

| page | letterali | univoci | ambigui | senza precedente | **legati** | rampe lasciate |
|---|---:|---:|---:|---:|---:|---:|
| Card | 667 | 206 | 52 | 409 | **176** | 30 |
| Section | 1183 | 277 | 23 | 883 | **230** | 47 |
| Containment | 279 | 42 | 0 | 237 | **38** | 4 |
| Feedback | 411 | 34 | 0 | 377 | **34** | 0 |
| Navigation | 414 | 48 | 11 | 355 | **30** | 18 |
| Overlay | 128 | 18 | 0 | 110 | **18** | 0 |
| Action | 77 | 10 | 0 | 67 | **8** | 2 |
| Data display | 96 | 4 | 0 | 92 | **4** | 0 |
| Input | 1023 | 2 | 0 | 1021 | **2** | 0 |
| Layout | 16 | 1 | 0 | 15 | 0 | 1 |
| Extra | 56 | 0 | 0 | 56 | 0 | 0 |
| **totale** | **4350** | **642** | **86** | **3622** | **540** | **102** |

Token usati, tutti costanti: `spacing/gap/{xs,sm,lg,xl}`, `spacing/margin`,
`spacing/padding/{xxs,xs,sm,md,lg}`, `tech/grid/gutter-width`.

**Che cosa resta, e perché non si lega in blocco.** Le **102 rampe** (`component/button/group/
margin`, `component/card/default/panel-padding`, `component/card/detailed/advantage-margin`,
`component/card/panel-wrap/padding`, `component/card/service/body-spacing`,
`component/card/reactive/basic/pre-gap`) sono precedenti *validi* ma per modo: legarle è
giusto solo dove il consumatore vuole davvero la rampa, ed è una decisione di ruolo. Gli **86
ambigui** hanno più candidati nella stessa famiglia. I **3622 senza precedente** sono il grosso
e chiedono la misura kit-side per famiglia — sono il backlog vero, e le prime voci per
frequenza sono `card-default-call` (itemSpacing 8 ×34, paddingBottom 8 ×18),
`card-trendy-single` (i quattro padding 24 ×7), `card-picture-stretch` (paddingRight 15, il
padding del vendor sulla `.slick-list`).

## ⚠ Legare una variabile su una MAIN sovrascrive l'override d'istanza di quel campo

È la scoperta del giro, e non era scritta da nessuna parte. La guardia (3) verifica il valore
**sulla main**: se l'istanza porta un override *diverso*, la scrittura sulla main lo
**cancella** e l'istanza prende il valore del token.

Costo reale: **5 righe su 200** mosse al cancello — `login` −4 a xs e sm,
`assistenza-recupero-credenziali` +6 a sm, md e lg — su due schermate **chiuse a Σ 0**.

> **Le altezze sono il rilevatore completo di questa classe, e a due condizioni.** Un override
> sovrascritto con lo stesso valore non muove niente (innocuo); uno sovrascritto con un valore
> diverso muove la geometria, quindi il cancello lo vede — **se** il campo governa un'altezza.
> Il campo che governa solo una larghezza resta fuori, ed è il residuo da censire a parte.

Censito il residuo di larghezza: dei **2246 nodi d'istanza** che portano un override su un
campo ora legato, **nessuno è un padding** (sono tutti `itemSpacing`) e **222 stanno su un
contenitore orizzontale in `HUG`**, cioè gli unici in cui il gap decide una larghezza. Sono
**cinque nodi distinti**, ognuno con **un solo valore su tutte le 200 bande** — `right` gap 8
(136), `span.news-date` gap 8 (56), il `wrap` del profilo gap 16 (24), `Tags` gap 8 (4),
`extended` gap 8 (2). Un clobbering produrrebbe **due valori** per lo stesso nodo (le pagine
che l'override ce l'avevano contro quelle che no): l'uniformità è la prova che non è successo.

## Le due regressioni: l'override mascherava un difetto della MAIN

In tutti e due i casi la riparazione **non** è stata rimettere l'override — è stata correggere
la main, che era sbagliata rispetto al kit, e lasciare che le istanze la seguissero.

### `abstract-login` · `Text Container`

Il kit dà all'`h1` e a `.abstract-subtitle` `margin-bottom: 8` a ogni banda
(`login.shtml`, `.abstract-heading`: 42 + 8 + 56 + 8 + 24 + 8 = **146**). In Figma le varianti
`breakpoint=md` e `lg` legano `component/main/heading/margin-bottom` (= 8 ai quattro modi);
**`xs` e `sm` portavano un letterale 4**, e le istanze di `login` compensavano con un override
di 8. Legato il token anche su xs e sm: `Text Container` 102 → 106, hero 182 → 186, il kit al
pixel.

### `media-wizard` · `layout=media` · il `Container` del testo

Kit a 768 (`ARC`, `.media-wizard`): `media-wrap` **76** = `h2` 36 + `mb` 8 + `p` 24 + `mb` 8,
e `.media-wizard` **78**, cioè l'altezza dell'icona. Il gap fra `h2` e `p` è **8 a ogni banda**.
In Figma la variante `breakpoint=xs` aveva 8 e la `sm` **16** — *incoerenza fra varianti
sorelle*, che non chiede il kit per essere vista — e le istanze di ARC compensavano con 8.
Portate tutte e quattro le varianti `layout=media` a `spacing/gap/sm`.

> ⚠ `layout=grid` non si tocca: è la forma che usa `cerca-risultati`, l'altro consumatore, e
> lì il gap 8 c'era già. Il censimento dei consumatori **per variante** è ciò che ha reso
> mirata la correzione.

> ⚠ **Dopo aver corretto la main, le istanze restano stantie e nessuna LETTURA le scioglie.**
> Il BFS del cancello legge `absoluteBoundingBox` su ogni discendente e le quattro istanze di
> ARC continuavano a dare 84 con il gap già a 8. Le ha sciolte la **scrittura di
> perturbazione** (`itemSpacing = 8,01` e ritorno), che poi va seguita dal ri-legamento —
> scrivere `itemSpacing` dentro un'istanza **cancella il legame a variabile**.

## Cancello

Quattro parti **identiche alla cifra** al baseline, zero stantie, zero sbordi:

```
167650.6424 · 130525.0096 · 129174.3335 · 128995.4197 = 556345.4052
```

*Un cambio di carrier si verifica dal fatto che NON muove niente* — e le due righe che si
erano mosse sono tornate al **valore del kit**, non al valore di prima: `login` 1445 · 1295 ·
1309 · 1285 e `assistenza-recupero-credenziali` 1441 · 979 · 1022 · 1050.
