# `component/main/*` — la famiglia chiusa (28/08)

Trenta variabili in `Responsive`. Il censimento del 27/08 sui quattro carrier ne dava
**otto senza consumatori**; questo giro le ha misurate una per una contro il kit.

| esito | n |
|---|---:|
| deprecate con la ragione scritta | **8** |
| cablate | **1** (`multiwrap/pattern-band-height`) |
| corrette di modello altrove | 1 (`section/shadow`, che orfana non era) |

**Cancello: le quattro parti del dump identiche alla cifra** — 167 922,6424 ·
130 124,0096 · 129 016,3335 · 128 567,4197 = **555 630,4052**, zero sbordi.

## La misura che le ha condannate, in un colpo

`main` e `main > .content` misurati dal DOM su **quattro pagine × due larghezze**
(`assistenza-home`, `home`, `form-01`, `conti` a 414 e 1334), tutti i blocchi:

| proprietà | reso | campioni |
|---|---|---|
| `border-radius` | `0px` | 36 su 36 |
| `border-*-width` | `0px` | 36 su 36 |
| `box-shadow` | `none` | 36 su 36 |
| `margin-left` / `margin-right` | `0px` | 36 su 36 |

E nel CSS non c'è **una sola regola** che dia a `.content` un bordo, un'ombra o un
raggio: le uniche tre righe che la nominano sono `core.css:7993` (`margin-bottom`),
`:8002` e `:8006` (il footer dell'ultimo blocco).

## Le otto deprecate

| token | valori | ragione |
|---|---|---|
| `radius` | 0·8·8·8 | nessun raggio su `main` né su `.content` |
| `margin-x` | 0·24·24·24 | nessun margine orizzontale: il rientro lo porta il `.container` |
| `section/border` | trasp · #F0F0F3 | `.content` non ha bordo — **e #F0F0F3 è il grigio sbagliato di un gradino**, lo stesso già rimosso il 01/08 come `component/card/default/border-color` |
| `section/divider` | #F3F3F3 · trasp | nessun filetto fra due blocchi, a nessuna banda |
| `section/show-divider` | true · false | accende un filetto che non esiste |
| `section/margin-top` | 40·24·24·24 | `.content` non ha `margin-top`: lo stacco lo porta `section/margin-bottom`, che ha l'ancora ed è vivo |
| `gap` | 4·24·32·32 | doppione di `section/margin-bottom` col valore di xs sbagliato |
| `section/shadow` | none · raised | v. sotto — era l'unica con un consumatore |

> **Sei di queste otto sono la RICETTA DEL PANNELLO applicata al contenitore di pagina.**
> Raggio 8 da sm, bordo grigio da sm, ombra `raised` da sm, niente a xs: è, riga per riga,
> la superficie di una card. Qualcuno ha modellato `main` come se fosse un pannello, e i
> valori sono internamente coerenti — per questo nessun censimento sui *valori* poteva
> vederli. A nominarli è stata l'**ancora**: sei token che parlano di `main` e nessuna riga
> di `core.css` che li produca.

> **La firma che chiude il caso non è che i valori siano strani: è che siano PLAUSIBILI e
> nella stessa combinazione di un'altra famiglia.** Il grigio `#F0F0F3` è la prova materiale:
> è lo stesso valore sbagliato che il 01/08 aveva fatto rimuovere il bordo della card. Due
> token di famiglie diverse che portano lo stesso errore di un gradino vengono dalla stessa
> generazione.

Nessuna cancellata: la library è pubblicata, quindi «zero consumatori in questo file» non è
«zero consumatori» — la guardia che autorizzerebbe (`hiddenFromPublishing`) qui non vale.

## L'unica cablata, e la sua descrizione era stale

`component/main/multiwrap/pattern-band-height` = 28, ancora
`core.css:8157-8173` (`.content-multiwrap-pattern .content-wrap:first-of-type::before` e
`:last-of-type::after`). La sua descrizione diceva «La fascia decorativa **NON è ancora
disegnata**» — falso dal 19/08: le onde esistono come `.atom/content-multiwrap-pattern`
(`pattern` 01|02 × `bordo` top|bottom), rese su `a01` e `scheda-default`. Le quattro
varianti portavano un **28 letterale**; ora hanno l'altezza legata. Zero pixel mossi.

> **Un token orfano può esserlo perché il suo consumatore è stato costruito dopo, e nessuno
> è tornato a collegarli.** Il difetto non era nel token né nel componente: era nel fatto che
> il secondo è nato senza sapere del primo, e la descrizione del primo continuava a
> dichiarare un'assenza che non c'era più.

## `section/shadow`: l'unica con un consumatore, ed era il consumatore a sbagliare

Non era nella lista delle otto perché **aveva dodici legami**. Cercandoli: le **sei varianti
di `pill-showcase`** (`.main-pills.main-pills-showcase`), che portavano un'ombra
**letterale** — raggio 8, spread 8, **offset 0,0** — con il solo *colore* legato a questo
token. Il kit, misurato su `brand`@414 e @1334:

| | xs | da sm |
|---|---|---|
| ombra | **nessuna** | `rgba(0,0,0,.05) **2px 2px** 8px 8px` |
| bordo | 1px `#E2E2E6` | 1px `#F3F3F3` |

cioè la ricetta della superficie di questo file. Applicato lo stile d'effetto condiviso
**`elevation/responsive`**, che guida tutti e cinque i campi per modo; il token è rimasto
senza consumatori ed è stato deprecato con gli altri sette.

> **Un'ombra letterale non è solo un modello sbagliato: nasconde un valore sbagliato.**
> L'offset era `0,0` dove il kit dà `2,2`, e nessuna misura di geometria poteva vederlo —
> un'ombra non impagina. Adottando lo stile il difetto si è chiuso **come effetto
> collaterale**, che è il modo in cui un carrier condiviso ripaga sé stesso.

> ⚠ **E lo stile non si giudica dai suoi `effects`**: `elevation/responsive` legge
> `r0 s0 0,0 trasparente`, perché tutti e cinque i campi sono legati a variabili e
> `style.effects` restituisce i valori **grezzi**. È la trappola già scritta l'08/08, e ci
> sono ripassato sopra: per un attimo lo stile è sembrato vuoto.

## Il censimento delle ombre letterali, e le due voci di backlog che si chiudono

Cercati tutti i `DROP_SHADOW` **senza `effectStyleId`** sulle page di libreria. Restano
quattro gruppi, e due dei tre nomi del backlog dell'08/08 non compaiono più:

| dove | n | ombra | esito |
|---|---:|---|---|
| Foundations, sciolti | 29 | `r10 0,2 a.04` | arredo della documentazione, non il kit |
| `modal` (Overlay) | 10 | `r9 0,3 a.5` | è l'ombra di Bootstrap, valore del kit |
| **`wizard/default`** (Card) | 1 | `r8 s8 2,2 a.05` | **corretta** — v. sotto |
| Section, sciolto | 1 | `r24 0,6 a.12` | decorazione, non una superficie |

`outcome` e `banner-campaign` — le altre due voci aperte l'08/08 — **non hanno più ombre
letterali**: erano già state portate allo stile in un giro precedente senza che la voce
venisse chiusa.

### `wizard/default`, e l'incoerenza fra fratelli che l'ha nominata

Una variante su quattro portava l'ombra. `.panel-cards-wizard` **non ha nessuna regola in
`core.css`**: la sua superficie è quella di `.panel-cards` (bordo `#F3F3F3` + ombra
`2px 2px 8px 8px`, `:8999-9012`), che a xs `.panel-cards:not(.panel-cards-basic)` porta a
`box-shadow: none` + bordo `#E2E2E6` (`:13160-13167`). Le due varianti `variant=default`
indossano ora `elevation/responsive` e `semantic/elevation/responsive/border-color`; le due
`variant=basic` restano senza bordo e senza ombra, ed è corretto — `.panel-cards-basic` è
**escluso** dalla regola xs e non dipinge (`:9038`).

> **Il bordo di xs era legato al token COSTANTE dove il kit è responsive.** `variant=xs`
> usava `color/display/border/default` e la sorella `sm` il gemello responsive: siccome ogni
> variante pinna il proprio modo, tutte e due rendono il numero giusto. A divergere era il
> *significato* — e un token costante su una proprietà che il kit fa variare è la firma di
> chi ha scelto il valore invece del ruolo.
