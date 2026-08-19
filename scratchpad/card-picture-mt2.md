# `Card/picture`: gli 8 pixel che una riga congelata teneva nascosti (19/08)

Aperto per chiudere la **voce 1 delle aperte del 19/08** — «la `row-group` del blocco 8 di
`landing`/`premium` non è auto-layout: 9 celle in assoluto dove il kit ha **tre**
`.row.equalize-group`». Il lavoro dichiarato era una conversione strutturale; misurando è
uscito prima un difetto di **famiglia**, e i due andavano fatti insieme.

## 1. Il difetto: `.btn-container mt-2` non era modellato

Kit, `includes-da/object/cards-picture-01.html`:

```html
<div class="btn-container mt-2 clearfix">
    <a href="#" class="btn btn-xs btn-primary">Button label</a>
</div>
```

Sopra il bottone il kit somma **due margini che stanno su elementi diversi**:

| | valore | portatore CSS |
|---|---|---|
| `mt-2` sul contenitore | 8, costante | utility `.mt-2` |
| `margin-top` del `.btn` | 8, costante | `.btn-container .btn` (`core.css:9118`) |

`.panel-footer` misura quindi **52** a sm·md·lg (8 + 8 + 36) e **60** a xs (in più il
`margin-bottom: 8` di `.btn-container`, `core.css:12744`). In Figma il nodo
`button-group/default` portava **un solo 8** (`paddingTop` legato a `spacing/margin`): il
`mt-2` non aveva casa.

**Conseguenza: ogni `Card/picture` era corta di 8 px, a tutte e quattro le bande.**

| banda | kit `.panel` | Figma prima |
|---|---|---|
| xs | 383 | 375 |
| sm | 391 | 383 |
| md | 415 · 391 · 391 | 407 · 383 · 383 |
| lg | 415 · 391 · 367 | 407 · 383 · 359 |

Uno scarto **costante su tre larghezze di colonna diverse e quattro bande** non è testo che
va a capo: è una causa sola.

### Il portatore: un `panel-footer` che nel kit esiste e in Figma mancava

I due slot ovvi erano occupati — `paddingTop` porta il margine del `.btn`, `paddingBottom`
porta `component/button/group/margin` (8 a xs, 0 da sm). Sommarli su un nodo solo avrebbe
reso illeggibile quale margine è quale. È il caso in cui *«due fratelli che chiedono inset
diversi sono un wrapper mancante, non una ragione per arrendersi»*: nel kit quel wrapper ha
un nome, `.panel-footer`.

Costruito su **entrambe** le varianti (`mode=default`, `mode=center` — e gli include
corrispondenti, `cards-picture-0N` e `cards-picture-center-01`, portano tutti e due il
`mt-2`): FRAME verticale, `paddingTop` legato a **`utility/spacing/2`**, dentro il
`button-group`. Il `paddingTop` del button-group è passato da `spacing/margin` (il semantico
generico) a **`component/button/margin-top`**, che ha la stessa cifra e l'ancora giusta —
così i due 8 si leggono come due margini distinti.

> ⚠ Gli include `cards-picture-stretch-*` e `-mosaic-*` **non** hanno `mt-2`. Sono altre
> famiglie: la correzione non li tocca, e chi le modellerà non deve copiarla.

Consumatori censiti camminando i 196 frame (non con `getInstancesAsync`, che su alberi con
SLOT sbaglia in entrambe le direzioni): **100 istanze, 4 pagine** — `landing` 9, `premium` 9,
`myposte-index` 3, `scheda-default` 4, per banda.

## 2. La riga sciolta, e perché il difetto era invisibile

Il kit (`landing.shtml:315`) ha **una** `.col-xs-12` che contiene tre `.row.equalize-group`
(5, 6, 7) di 4 · 3 · 2 card. In Figma c'erano **9 celle in assoluto** dentro un frame
`layoutMode: NONE` alto **1245**, cioè il numero giusto.

Ed è lì che i due difetti si incontrano. Il frame congelato distribuiva così:

```
Figma:  24 + 407 + 32 + 383 + 32 + 359 +  8 = 1245
kit:     0 + 415 + 24 + 391 + 24 + 367 + 24 = 1245
```

**Stesso totale, ogni pezzo sbagliato.** Le card erano corte di 8 (il `mt-2`) e i vuoti
gonfiati di altrettanto: un contenitore congelato al valore giusto rende cieco ogni cancello
di altezza — è la forma estrema di *«attenzione alle cose che sfuggono alle misure ma non a
una comparazione visiva accurata»*.

### Misure del kit, da non ri-derivare

`.panel.panel-cards.panel-cards-picture` ha `margin-bottom` **16 a xs, 24 da sm** (non 32:
quello è `.panel-cards` generico). La cella vale `card + margin-bottom`, e la riga è la somma
delle linee **senza gap aggiuntivo**:

| | eq-5 | eq-6 | eq-7 | somma = row-group |
|---|---|---|---|---|
| xs (390) | 1596 | 1197 | 798 | 3591 |
| sm (720) | 830 | 830 | 415 | 2075 |
| md (940) | 439 | 415 | 415 | 1269 |
| lg (1140) | 439 | 415 | 391 | 1245 |

`.row-space` dà `margin-top` 16·16·24·24; `.row-fix` dà `margin-bottom` −16 a xs e −24 da sm,
che **mangia il margin-bottom dell'ultima card**. La `.col-xs-12` chiude così a tutte e
quattro le bande:

```
col-xs-12 = 24 (margin-top dell'h2, dentro il BFC della colonna flottata)
          + h2 (36 · 36 · 36 · 42)
          + 8  (margin-bottom dell'h2)
          + row-space
          + row-group
          − margin-bottom della card        ← .row-fix
```

→ 3659 · 2135 · 1337 · 1319, che sono i numeri misurati dal DOM.

### La ricetta applicata (la stessa del blocco 6, chiuso il 19/08)

```
row row-space row-fix row-group   VERTICAL, gap 0, paddingTop → component/main/row-space/margin-top
  ├ row equalize-group-5   HORIZONTAL + WRAP, itemSpacing 24, counterAxisSpacing + paddingBottom
  ├ row equalize-group-6   → component/card/row-group/margin-bottom (16·24·24·24)
  └ row equalize-group-7   ⚠ paddingBottom 0: lo annulla .row-fix
      celle: FILL + width → tech/grid/width/content/col-N
                          + minWidth → tech/grid/wrap/<ricetta>
                          + maxWidth → tech/grid/width/content/recipe/<ricetta>
```

Il gutter Bootstrap è **`itemSpacing: 24`** e non il margine negativo: qui i bordi esterni
non hanno gutter, quindi la larghezza delle celle esce da sola —
`(1140 − 3×24)/4 = 267`, `(1140 − 2×24)/3 = 364`, `(1140 − 24)/2 = 558`, cioè il kit al
pixel, con le `x` a 0/291/582/873, 0/388/776, 0/582.

`col-sm-push-3` sulla terza cella di eq-6 **non è uno scostamento, è un centraggio**:
`primaryAxisAlignItems: CENTER` la porta a `x = (720 − 348)/2 = 186`, il valore del kit.

## 3. Lo scongelamento, e la leva che funziona

Cambiare la main **non ha mosso una sola istanza**: `absoluteBoundingBox` confermava la
scatola vecchia, quindi non era una lettura stantia ma geometria congelata. Provate, in
ordine, e **fallite**:

| leva | esito |
|---|---|
| round-trip `primaryAxisSizingMode` sulla **card** | id non risolvibile («Node … not found») |
| round-trip `primaryAxisSizingMode` sulla **cella** | nessun movimento |
| `layoutMode` HORIZONTAL→VERTICAL sulla cella | nessun movimento |
| `visible` off/on su cella o card | id non risolvibile |
| perturbare la **larghezza** della cella | ✅ solo a xs |
| ri-toccare il `paddingTop` sulla **main** | nessuna propagazione |
| round-trip `primaryAxisSizingMode` sul **wrap interno** della card (`348:1013`) | ✅ **ovunque** |

> **La leva minima non è sul nodo che misuri: è sul nodo che porta l'altezza.** Il `wrap`
> interno (quello col padding 24) è il frame la cui altezza cambia quando il footer cresce;
> tutti gli antenati la ereditano. Round-trip lì, e la catena si scioglie fino all'istanza.

> **E il difetto non era cosmetico.** Su `landing — sm` le card congelate avevano il `wrap`
> esterno a **383** con dentro un contenuto da 218: il `wrap` **ritaglia**, quindi il bottone
> spariva dal render. Le due letture che lo distinguono da un semplice arrotondamento sono
> `absoluteRenderBounds` (415 contro i 423 dei fratelli sani) e lo screenshot — una scatola
> incoerente coi propri figli è sempre un ritaglio che aspetta.

**Residuo dichiarato**: su `landing — lg` due istanze su nove tengono ancora la scatola
vecchia (383 e 359) mentre il loro `wrap` — il nodo che dipinge — è **391 e 367**, giusto, e
`absoluteRenderBounds` coincide coi fratelli sani. La riga prende comunque il massimo, quindi
riga, colonna e pagina sono esatte, e lo screenshot lo conferma. Nessuna delle sette leve le
muove.

## 4. Il cancello

- **196 altezze, 189 ferme.** `landing` e `premium` **invariate a tutte e quattro le bande**
  (6245 · 6341 · 7520 · 11536,98 e 6659 · 6761 · 7786 · 11812,98): la conversione è neutra per
  costruzione, perché i 24 di `row-space` sono passati dal vuoto interno del frame congelato
  al `paddingTop` della riga.
- Le altre 7 sono le due pagine che consumano la card e **non erano ancora al kit**:
  `myposte-index` Σ 5078 → **5022**, `scheda-default` Σ 14227,68 → **14203,68**. Entrambe
  stavano *sotto* il kit, quindi gli 8 le avvicinano.
- **Le 24 schermate chiuse: tutte ferme.**
- Screenshot di `landing — lg` e `premium — sm`: nove card, bottoni presenti, altezze pari
  dentro ogni riga, settima card centrata a sm.
