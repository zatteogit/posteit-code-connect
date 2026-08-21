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

### Il portatore — e qui avevo sbagliato due volte

**Prima versione (sbagliata), tenuta perché la correzione è la lezione.** I due slot ovvi
sembravano occupati — `paddingTop` porta il margine del `.btn`, `paddingBottom` porta
`component/button/group/margin` — e ne avevo concluso che servisse *«il wrapper mancante:
nel kit quel nodo ha un nome, `.panel-footer`»*. Ho quindi costruito un FRAME `panel-footer`
dentro le due varianti di `Card/picture`, con `paddingTop` legato a `utility/spacing/2`.

Rilievo dell'utente: **«button container c'è come simbolo. Andrebbe fatto per bene, con gli
slot»**. Ed è vero due volte.

1. **`button-group/default` (9187:14807) *è* `.btn-container`** — lo dice la sua stessa
   descrizione. Avevo avvolto in un frame grezzo il componente che modella esattamente
   l'elemento di cui stavo cercando il portatore.
2. **La convenzione per quel margine esisteva già, ed era popolata.** Censite le **685**
   istanze sulle pagine d'esempio, il `paddingTop` del gruppo vale:

   | valore | istanze | lettura |
   |---|---|---|
   | 8 | 469 | solo il `margin-top` del `.btn` |
   | **16** | **89** | + `mt-2` |
   | 24 | 49 | + `mt-3` |
   | 32 | 17 | + `mt-4` |
   | 0 | 61 | utility che annulla |

   Cioè quel campo porta **`8 + l'utility del consumatore`**, per istanza, e lo fa già in
   624 casi su 685. La card doveva semplicemente valere **16**, come le altre 89.

> **«I due slot sono occupati» era una conclusione sui campi, non sui valori.** Guardando
> `paddingTop = spacing/margin = 8` sulla main ho letto «questo campo significa il margine
> del `.btn`, quindi è pieno». Ma il default di un campo non è il suo contratto: bastava
> chiedere **che cosa ci scrivono i consumatori**, e la risposta era una distribuzione su
> cinque valori che nomina il contratto da sola. *Un campo con un default sensato e 216
> override non è occupato: è parametrico.*

> **E il wrapper non era neutro.** Aggiungeva un nodo a una main con 100 istanze per
> ottenere lo stesso numero che un letterale già usato da 89 fratelli otteneva senza
> aggiungere niente — cioè introduceva un'eccezione in una famiglia coerente. È il gemello
> di *«prima di costruire un pezzo che manca, guarda se la famiglia ce l'ha già in un'altra
> variante»*, applicato a un campo invece che a una variante.

**Fatto**: wrapper rimosso da entrambe le varianti, `paddingTop` del `button-group` a **16**
con la ragione nella descrizione del set. Il letterale è deliberato: CSS **somma** due
margini che stanno su elementi diversi e Figma lega un solo carrier a `paddingTop`, quindi
non esiste un token che dica il vero — inventarne uno chiamandolo `utility/spacing/3` (16)
sarebbe un'ancora falsa, perché quel 16 non è `mt-3`.

### I bottoni sono contenuto: lo SLOT

Il censimento dice anche *perché* lo slot serve. Su 171 istanze di un quarto delle bande le
firme distinte sono **20**: 1 o 2 bottoni, tre famiglie diverse (`button/default/on-light`,
`button/text/default`, **`button/icon/on-light`**) ed etichette per pagina. Oggi i
consumatori ci arrivavano **nascondendo** un figlio della main — che è esattamente la
«macchina di INSTANCE_SWAP e segnaposto nascosti che sta forzando», cioè il segnale che un
componente voleva uno slot.

Convertito il frame `row` in **SLOT `Bottoni`** su tutte e quattro le varianti, copiando
layout, sizing, padding e i legami (`spacing/gap/sm` su `itemSpacing` e `counterAxisSpacing`),
con `minChildren: 1` e `displayEmptyByDefault: false`.

> **La domanda che decideva il piano non era «lo slot è il modello giusto» ma «gli override
> di 685 istanze sopravvivono alla conversione».** Non l'ho dedotta: prova di fattibilità
> costruita da fuori — main finto, istanza, etichetta sovrascritta e secondo bottone
> nascosto, conversione del frame in slot, rilettura **in chiamata pulita**. Sopravvivono
> tutti e due, e in più il figlio di slot in un'istanza è **rimovibile** (quello ereditato
> no), che è la prova che la pagina lo governa davvero. Materiale di prova cancellato.

> ⚠ **Debito accettato, non nascosto**: `createSlot()` genera un id di property nuovo a ogni
> chiamata, quindi il set dichiara **quattro** property `Bottoni`. Dal Plugin API non c'è
> modo di condividerne una fra varianti costruite a mano — stesso debito già pagato su
> `main-pills` e `banner-campagna`. A runtime non costa niente; costa in lettura.

> ⚠ **E una fragilità da sapere**: `setProperties` su figli di slot **ereditati** è mutuamente
> esclusivo fra fratelli (ogni chiamata scarta gli override degli altri). Finché una pagina
> non materializza il proprio contenuto, le 685 istanze stanno su contenuto ereditato: chi ci
> scriverà sopra deve materializzare prima, o scrivere `characters` direttamente.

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
- Dopo la correzione del portatore e la conversione a slot: **196 altezze a delta 0**, **zero
  resti** del `panel-footer`, **685 istanze su 685** con contenitore `SLOT` e **nessuno slot
  vuoto**; le 20 firme di contenuto del censimento «prima» ritrovate identiche nel «dopo»,
  swap a `button/icon/on-light` e bottoni nascosti compresi.

## 5. «Mi pare che i margini cambino col breakpoint» — sì, in due modi diversi (19/08)

Rilievo dell'utente sul giro appena chiuso. Avevo scritto il `paddingTop` del `button-group`
come **letterale**, e un letterale non sa esprimere una rampa: se l'utility del consumatore è
responsive, il valore è sbagliato su qualche banda. Misurati tutti i **474 `.btn-container`**
del kit alle quattro larghezze — `tools/gate/sonda_btn_container.mjs`, nuovo.

La risposta è sì, e i due meccanismi vanno tenuti separati perché hanno portatori diversi:

| | quanti su 474 | portatore in Figma | stato |
|---|---|---|---|
| **`margin-bottom`** — 8 a xs, 0 da sm (`core.css:12744`) | **420** | `component/button/group/margin`, variabile **per modo** | ✅ già giusto |
| **`margin-top`** — `8 + utility`, e l'utility può essere una rampa | **18** | letterale, **per banda** (ogni banda è un frame a sé) | ⚠ 2 sbagliati |

Le 18 rampe, per firma:

```
mt-md-3        →  8/8/24/24        a01 a02 a06 b01 b02 scheda-default vol-01 menu
mt-3 mt-md-4   →  24/24/32/32      assistenza-home gamma login serv-online-pagamenti
mt-2 m-sm-0    →  16/8/8/8         cerca-risultati-luoghi (×4)
mt-n3 mt-sm-n4 →  -8/-16/-16/-16   conti
```

Join col lato Figma sulle 13 pagine coinvolte: **6 già corrette** (tutte le `mt-md-3`, che
rendono 8/8/24/24), **2 sbagliate** — `gamma` e `serv-online-pagamenti` avevano **24 costante**
dove il kit dà `24/24/32/32`, cioè **−8 a md e lg**. Corrette. Le altre 5 pagine non hanno
un'istanza di `button-group/default` in quella posizione: là il `.btn-container` è modellato
altrimenti, ed è un'incoerenza di modellazione da guardare quando toccherà a quelle schermate,
non un difetto di geometria (`cerca-risultati-luoghi` è a Σ0).

> **Il conteggio grezzo del rilevatore diceva 423 su 474 «cambiano», ed era vero e inutile.**
> Quel numero è dominato dal `margin-bottom`, che cambia su *quasi tutti* per una regola sola
> del kit — e che Figma modella già bene con una variabile per modo. La domanda che valeva era
> l'altra, e vale **18**. *Un rilevatore che somma due meccanismi in un flag booleano riporta
> il più frequente e nasconde quello su cui puoi agire: si separano prima di contare.*

> **Un letterale per banda non è sbagliato per principio — è sbagliato quando nessuno lo
> controlla.** In Figma ogni banda è un frame distinto, quindi quattro letterali esprimono
> qualunque rampa. Il difetto non è la forma, è che **nessun cancello se ne accorge**: un
> `mt-md-4` mancante costa 8px a due bande su quattro, cioè esattamente la taglia che passa
> sotto ogni misura di pagina. Il controllo è il join kit ⇄ Figma per banda, e ora c'è lo
> strumento per rifarlo.

Cancello: **4 righe mosse su 196**, tutte e quattro volute (`gamma` e `serv-online-pagamenti`
a md e lg, +8 ciascuna). Le 24 schermate chiuse ferme.
