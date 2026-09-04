# Schermata `form-esito-01` — chiusa il 12/08 (Σ|Δ| = 0)

Sesta schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`, `approfondimento`.
Scelta con la misura: Σ|Δ| = 144, la più vicina fra quelle aperte.

## Passo 1-2 — tutto il difetto sta in un blocco solo, e cambia segno

Header e footer **combaciano al pixel** alle quattro bande (52·64·64·64 e 265·177·177·177),
e a md e lg combacia al pixel anche il primo blocco (`content-abstract`, 189 e 201). Il
kit ha **due** blocchi `main > .content`, ma a xs e sm il primo è `hidden-sm hidden-xs` e
rende 0×0.

| banda | `content-outcome` kit / Figma | pagina kit / Figma |
|---|---|---|
| xs | 485 / **560** `+75` | 802 / 877 |
| sm | 583 / **552** `−31` | 824 / 793 |
| md | 559 / **552** `−7` | 989 / 982 |
| lg | 559 / **528** `−31` | 1001 / 970 |

> Il segno cambia fra xs e le altre tre bande: è la firma di **due difetti distinti**, non
> di uno solo mal calibrato.

### La scala del kit, misurata dal DOM

`#content-outcome` (`core.css:4783`) ha `padding: 64px 0`, e dentro
`@media (max-width: 767px)` (`:6687`) diventa **`32px 0 40px 0`** *e prende
`background-color: #eedc00`* — a xs il blocco dell'esito è **giallo**.

Dentro: `.container > .row.row-fix > .col-xs-12.col-sm-10.col-sm-push-1 > .main-pills
.main-pills-xs-basic`. Il margine negativo di `.row-fix` (−16/−24/−32/−32) e quello
positivo della pillola si **annullano**, quindi il blocco vale
`padding + altezza pillola`.

Pillola (`main-pills-wrap`, include `pills-light-genericform-esito.html`), scala esatta:

| | xs | sm | md | lg |
|---|---|---|---|---|
| padding-top del wrap | 16 | 24 | 24 | 24 |
| `h1.h2` | 36 | 36 | 36 | 36 |
| gap (h1 `mb 8` + img `mt 8`) | 16 | 16 | 16 | 16 |
| `img.mt-2.mb-4` | **141** | 141 | 141 | 141 |
| gap (img `mb 24` + `.row.my-3` `mt 16`) | 40 | 40 | 40 | 40 |
| `.row.my-3` (il `<p>` + i suoi 8) | 56 | **80** | 56 | 56 |
| gap (`.row` `mb 16`) | 16 | 16 | 16 | 16 |
| `p.btn-container` (8 + btn 52 + 8) | 68 | 68 | 68 | 68 |
| `mb 8` + padding-bottom del wrap | 24 | 32 | 32 | 32 |
| **totale wrap** | **413** | **453** | **429** | **429** |
| pillola (+ bordo 1+1 da sm) | 413 | 455 | 431 | 431 |

**A xs il wrap non ha padding orizzontale** (`main-pills-xs-basic`, `core.css:13371`), e
questo cambia la larghezza del testo, quindi il numero di righe.

Il `<p>` della descrizione sta in una **riga annidata** `col-sm-8 col-sm-push-2`, quindi è
largo `390 · 356 · 478,22 · 589,33` — a sm è **più stretto** che a md, e per questo va su
**tre righe** (72) invece di due (48). È l'unica ragione per cui `sm` è più alta di `md`.

### La scala di Figma, e dove diverge

Il componente `outcome` (asse `breakpoint`) impagina
`padding | Card{Title, img-wrap{Image}, Description} | gap 32 | Button Group | padding`.

| pezzo | Figma | kit | nota |
|---|---|---|---|
| padding del blocco `content-outcome` | **64/64 a tutte le bande** | 32/40 a xs, 64/64 da sm | +56 a xs |
| fondo del blocco a xs | — | **`#eedc00`** | da verificare sul nodo |
| padding della pillola a xs | 16 su quattro lati | 16 verticale, **0 orizzontale** | cambia gli a-capo |
| `Image` | **230×160** | **161×141** | **+19**, ed è esattamente il Δ di xs |
| gap `img-wrap → Description` | 8 | 16 | −8 |
| larghezza `Description` | piena (358·548·731·898) | **390·356·478,22·589,33** | a sm sono 3 righe contro 2 |
| padding-bottom della pillola | 16 xs / 24 sm+ | **32 xs / 40 sm+** | i due `mb 8` di `.btn-container` e del `.btn` |

Somma delle differenze: `+19 −8 +16 −8 = +19` a xs (più i +56 del padding del blocco = **+75**),
e `−31 / −7 / −31` alle altre tre, dominate dalla `Description` a larghezza piena.

## Passo 3 — il piano, poi eseguito

1. `content-outcome`: padding `32/40` e fondo `#eedc00` **al solo modo xs**.
2. `outcome`: padding orizzontale **0 a xs**; padding-bottom `32 · 40 · 40 · 40`.
3. `Image` a **161×141** (l'illustrazione resta l'istanza remota; cambia la scatola).
4. `img-wrap` padding-bottom `24 → 32` (assorbe gli 8 che il gap della Card non può dare:
   la Card ha **un solo** `itemSpacing` e i due salti che deve fare sono 8 e 16).
5. `Description` larga `390 · 356 · 478,22 · 589,33` — è `col-sm-8 col-sm-push-2` di una
   riga **annidata**, quindi fuori da `tech/grid/width/*` come le due larghezze
   dell'advantage: serve una coppia di variabili per modo.

---

## Passo 3-5 — chiusa: Σ|Δ| = 0 alle quattro bande

| | xs | sm | md | lg |
|---|---|---|---|---|
| pagina Figma / kit | **802 / 802** | **824 / 824** | **989 / 989** | **1001 / 1001** |
| blocco `content-outcome` | **485** | **583** | **559** | **559** |
| pillola | **413** | **455** | **431** | **431** |
| blocchi 8×8 diversi | **9,69 %** | **5,87 %** | **4,83 %** | **3,68 %** |

Da Σ144 a **Σ0** in una passata. Le regioni superstiti, lette una per una alle quattro
bande: antialiasing del testo (titolo, descrizione, footer), il marchio «Poste italiane»
(vettore remoto) e **l'illustrazione, che è un buco di library dichiarato** (sotto).

### Che cosa ha portato i 144

1. **`component/main/outcome/padding-y` diceva «non responsive» e non era vero.** La
   descrizione del token — scritta da me — citava `core.css:4782` e concludeva «nessuna
   media query lo tocca». Dentro `@media (max-width:767px)` (`:6687`) c'è
   `padding: 32px 0 40px 0` **e** `background-color: #eedc00`. Il token è stato sdoppiato in
   `padding-top` (32·64·64·64) e `padding-bottom` (40·64·64·64) — l'asimmetria a xs non
   entra in un `padding-y` — e il blocco ha preso il fondo giallo, legato a
   `color/feedback/background/accent` (l'unico semantico che aliasa `color/yellow/87`, ed è
   un fondo di *feedback*: l'esito lo è).
2. **La pillola: cinque numeri, e la Card ha un solo `itemSpacing`.** Il kit chiede 16 fra
   titolo e immagine e 40 fra immagine e descrizione; una `VERTICAL` auto-layout ha **una**
   spaziatura sola. La differenza va nel `padding` del portatore in mezzo:
   `img-wrap` 8 sopra / **32** sotto, con `gap 8`, dà `8+8 = 16` e `32+8 = 40`.
   Gli altri: `itemSpacing` 32 → **24**, `Button Group` con padding 8/8 (i margini del
   `.btn`) → **68**, `paddingBottom` = padding del wrap **+ 8** (il `margin-bottom` di
   `p.btn-container`, che in CSS esce dal contenuto e in auto-layout non ha altro portatore).
3. **A xs la pillola non ha padding orizzontale, né bordo, né ombra, né fondo.**
   `main-pills-xs-basic` (`core.css:13360-13374`) li toglie tutti e lascia il raggio 8. In
   Figma la variante `breakpoint=xs` aveva la ricetta della superficie completa. Ora: xs
   nuda col solo raggio, sm/md/lg con la ricetta intera — ed è il bordo `INSIDE` +
   `strokesIncludedInLayout` a restituire i **2px** che mancavano da sm.
4. **La descrizione è larga quanto una colonna di una riga ANNIDATA.**
   `col-sm-8 col-sm-push-2` dentro la pillola → `390 · 356 · 478,22 · 589,33`. A **sm è più
   stretta che a md**, quindi il testo va su tre righe invece di due: è l'unica ragione per
   cui la pagina a sm è più alta di quella a md, e nessuna aritmetica sul breakpoint poteva
   trovarlo. Portata da `component/main-pills/outcome/description-width`.

> **Un blocco che a sm è più alto che a md non è un errore di misura: è una colonna che si
> stringe.** La cascata Bootstrap fa partire `col-sm-8` a 768 e la riga cresce con la banda,
> quindi la larghezza del testo ha un **minimo proprio a sm**. Il numero di righe è una
> funzione non monotona della banda.

### ~~L'illustrazione: buco di library~~ — la diagnosi era sbagliata, e l'ha detto l'inchiostro (04/09)

Quel che c'era scritto qui — *«l'illustrazione della library ha rapporto **1,4375** (230×160):
stesso soggetto, **ritaglio più largo**; non si deforma un'illustrazione remota per farla
combaciare, la lacuna sta nella descrizione»* — chiudeva la voce senza correggere niente, e
poggiava su un confronto fra due quantità diverse.

**Misurato.** Il PNG del kit non ha bordi trasparenti: il bbox alpha di
`form-esito-confirm@2x.png` è `0,0..322,282` a ogni soglia, quindi l'inchiostro **riempie la
scatola** e vale 161×141. L'illustrazione di library ha canvas **202,69×141** e inchiostro
**142,1×125,25** — cioè margine trasparente, non un ritaglio. I due rapporti d'**inchiostro**
sono `142,1/125,25 = 1,1345` e `161/141 = 1,1418`: differiscono dello **0,64 %**, non del 26 %.
Ed è la stessa illustrazione: ritagliato l'inchiostro Figma e riportato a 161×141, il diff
medio col PNG del kit è **4,06** per pixel (per confronto, due asset diversi davano 37÷172 nei
giri precedenti).

Quindi l'illustrazione era resa **11,5 % più piccola del kit**, su tutte e quattro le bande.

**Corretto** con un frame `img` che dichiara la scatola dell'elemento del kit (161×141), con
dentro l'istanza riscalata di `141/125,25 = 1,12575` e posata in assoluto perché il suo
inchiostro cada al centro. `img-wrap` resta **181** di altezza — le quattro bande restano
802 · 824 · 989 · 1001, il kit alla cifra — e passa da 202,69 a **161** di larghezza.

Verifica sul render, a 414: il disco verde della spunta sta a `y 152..191` **in entrambi** e
largo 97 nel kit contro 95 in Figma, centro `203,0` contro `202,0`.

> **La scatola di un asset e il suo inchiostro sono due cose diverse — e qui lo scambio stava
> nella DIAGNOSI, non nel modello.** Chi ha scritto la voce ha confrontato il *canvas*
> dell'illustrazione remota (1,4375) con l'*inchiostro* del PNG (1,1418), ne ha ricavato «due
> ritagli diversi» e da lì «non si può fare senza deformare». I due rapporti da confrontare
> erano quelli dell'inchiostro, e distano lo 0,64 %: la correzione **non deforma niente**,
> scala uniformemente e dichiara la scatola con un frame.

> **Residuo dichiarato, ed è una scelta fra due assi.** Con un fattore uniforme i due rapporti
> non possono combaciare entrambi: sul fattore d'**altezza** (1,12575) l'inchiostro esce
> `159,97 × 141` — altezza esatta, larghezza a −1,03; su quello di **larghezza** (1,133)
> uscirebbe `161 × 141,91`, cioè 0,91 fuori dalla scatola che il flusso usa. Vince l'altezza,
> perché è l'asse che impagina.

⚠ E il frame `img` è **esattamente** la firma dell'involucro monofiglio puro che un censimento
di semplificazione proporrebbe di sciogliere (nessun fill, nessuno stroke, nessun padding, un
figlio solo). La ragione sta nel nome del nodo e nella descrizione del set: *scioglierlo
rimette l'inchiostro all'11,5 % in meno.*

### La tela della variante xs: 336 dove il kit dà 390

La variante `breakpoint=xs` era `FIXED 336` con dentro il TEXT `Description` **FIXED 390** —
che è il valore giusto — quindi il testo veniva **ritagliato** (`absoluteRenderBounds` 336).
Sulle istanze, che sono `FILL`, la resa era già `390 · 356 · 478,22 · 589,33`, cioè il kit al
centesimo: il difetto viveva **solo sulla tela del set**. Portata a 390 (la larghezza che il
kit dà alla `.main-pills` a 414: 414 − 12 − 12), il `Description` rende 375,34 di inchiostro e
**nessuna istanza si muove**.

> **La tela di una variante è la cella d'autorazione, non un contratto — ma una cella più
> stretta del proprio contenuto mente a chi apre il set.** Il numero 336 non ha nessuna ancora
> nel kit; 390 sì. Chiudere la voce dicendo «tanto le istanze rendono bene» avrebbe lasciato
> il set illeggibile per la ragione opposta a quella scritta nel backlog.

### Due difetti trovati dal passo 5, e nessuno dei due era dove guardavo

- **Il breadcrumb era largo 220 invece di 940.** La sua colonna era `HUG` con dentro un
  unico figlio `FILL`: il cappio che non ricalcola mai, già pagato sull'hero di `banner` e
  sulla catena FILL. Portata a `FILL`, altezze invariate.
- **L'ultima voce del breadcrumb era `current=false`.** Nel kit l'ultimo `li` è sempre
  `class="active" aria-current="page"`, e `core.css:8916` gli mette **`→`** al posto di
  `/`. Il componente Figma **era già giusto** (`current=true, first=false` porta la freccia
  e toglie la sottolineatura): sbagliato era il contenuto della pagina. Censite tutte e 62
  le briciole di pane delle 200 pagine: **4 sbagliate**, su `form-01` e `form-privacy`,
  corrette anche quelle (altezze invariate).

> **Prima di aggiungere un asse a un componente, guarda se l'asse che serve c'è già.**
> Stavo per aggiungere un booleano `last` a `.atom/breadcrumbs-item`: nel kit «ultimo» e
> «corrente» sono **lo stesso `li`**, e l'asse `current` esisteva, con la freccia dentro.
