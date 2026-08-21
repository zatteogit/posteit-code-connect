# Misure kit — `carte`, blocchi 2 · 3 · 4

Pagina: `kit_posteit_current/pages/posteit-area/private/myposte/bpol/carte.shtml`.
Protocollo: `tools/gate/sonda_dom.mjs` (eager, niente scroll, carosello fermato su slide 0),
larghezze **414 · 768 · 1024 · 1334**. Dump grezzi in `scratchpad/gate/carte-blocco2.json`,
`carte-blocco3-liv1.json`, `carte-blocco3-liv2.json`, `carte-blocco3-left.json`,
`carte-blocco3-panel.json` / `-panel2.json` / `-panel3.json`, `carte-boxrack.json`,
`carte-blocco4.json`, `carte-blocco4-keybtn.json`.

**Ogni totale qui sotto è stato ricostruito per somma dai pezzi misurati e torna, alla
cifra, con l'altezza data nel compito** (0/43.27/43.27/43.27 per il blocco 2;
836.02/752.83/540/434 per il blocco 3; 276/268/276/282 per il blocco 4) — è il cancello di
coerenza interno di questa nota.

---

## Blocco 4 — «Operazioni veloci» — misurato una volta sola

⚠ **Verifica di identità fra `carte` e `conti` eseguita per prima**, perché condiziona
tutto il resto: `diff` whitespace-insensitive fra il blocco (righe 446–548 di `carte.shtml`
e 335–437 di `conti.shtml`) è **vuoto** — byte-identico a meno di indentazione:

```
diff <(tr -s ' \t\n' ' ' < /tmp/opveloci_conti.html) <(tr -s ' \t\n' ' ' < /tmp/opveloci_carte.html)
→ nessuna differenza (exit 0)
```

Le misure che seguono valgono quindi per **entrambe** le pagine.

### Scomposizione (dal `.content` alla riga di bottoni)

| nodo | classi | h 414 | h 768 | h 1024 | h 1334 | m (t/r/b/l) | p (t/r/b/l) |
|---|---|---|---|---|---|---|---|
| `.content` (blocco) | `content` | 276 | 268 | 276 | 282 | 0/0/**16·24·32·32**/0 | 0 |
| → riga titolo (`.row`) | — | 44 | 44 | 44 | **50** | 0 | 0 |
| `h2.content-heading.text-left.mt-0` | | 36 | 36 | 36 | **42** | 0/0/8/0 | 0 |
| → riga slider (`.row.row-space...`) | `row row-space equalize-group equalize-group-2 equalize-forced` | 172 | 172 | 172 | 172 | **16·16·24·24**/−12/0/−12 | 0 |
| → → `.slick-scroll` | | 164 | 164 | 164 | 164 | 0 | 0 |
| → → → `.slick-track`/`.slick-slide` | | 160 | 160 | 160 | 160 | 0 | 0 |
| → riga bottone (`.row`) | — | 36 | 36 | 36 | 36 | 0 | 0 |
| `.btn-container.btn-container-center.clearfix` | | 36 | 36 | 36 | 36 | 0/0/**8·0·0·0**/0 | 0 |

**Verifica aritmetica (torna a tutte e quattro le bande):**

```
414 : 44 + 16 + 172 + 0 + 36 + 8 = 276  ✓
768 : 44 + 16 + 172 + 0 + 36 + 0 = 268  ✓
1024: 44 + 24 + 172 + 0 + 36 + 0 = 276  ✓
1334: 50 + 24 + 172 + 0 + 36 + 0 = 282  ✓
```

### Perché la riga-titolo vale 44 (36+8) e non un numero minore

`h2.content-heading` sta dentro `<div class="row"><div class="col-sm-12">…</div></div>`.
Il **clearfix di Bootstrap** (`.row::before/::after{content:"";display:table;clear:both}`)
fa sì che l'ultimo figlio in-flow del `.row` non sia l'`h2` ma lo pseudo-elemento
`display:table` — quindi il `margin-bottom:8px` dell'h2 **non scappa** fuori dal `.row`
(niente collasso col fratello successivo): resta intrappolato dentro la riga, che misura
**36+8=44**. Il gap fra questa riga e la successiva è perciò **tutto e solo** il
`margin-top` di `.row-space` (16 xs/sm, 24 md/lg — vedi sotto), non 8+16.

### Perché `h2` vale 42 solo a lg

`.content-heading` è **28/42/0,19px** sotto `.display-pop` a lg (core.css:14393,
`/* Pop generic */`, `.panel-cards-* h2, .main-pills h2` — la stessa famiglia già
modellata in Figma con `component/section/heading` / `heading/medium`, atto del 15/08).
A xs/sm/md è la base **24/36** (core.css:295-305, `h2, .h2, .title-medium`). Nessun token
nuovo da creare qui: è la rampa già esistente, applicata a questo nodo.

### `.row-space` — rampa **16 · 16 · 24 · 24**, non 16/24/32/32

Due regole in banda chiusa, entrambe più specifiche della base:

- base (nessuna media query) `.row-space{margin-top:24px}` — core.css:7791;
- `@media(max-width:767px){.row-space{margin-top:16px}}` — core.css:12709 (**xs**);
- `@media(768px..991px){.row-space{margin-top:16px}}` — core.css:13600 (**sm**, stesso
  valore di xs — a differenza della rampa `.content{margin-bottom}` che a sm vale 24).

Quindi per `.row-space` (usata qui sulla riga dello slick-scroll) la rampa è **16·16·24·24**
— md e lg ricadono sulla base non sovrascritta. Verificato dal DOM: `marginTop` misurato è
16 a 414/768 e 24 a 1024/1334.

### `.content{margin-bottom}` — rampa **16·24·32·32** (nota, non nuova)

Base `.content{margin-bottom:32px}` (core.css:7993) + xs 16 (core.css:12712,
`@media max-width:767`) + sm 24 (core.css:13602, `@media 768..991`). Già modellata nel
progetto (`component/main/section/margin-bottom`, 25 consumatori) — qui si applica al
blocco intero.

### `.slick-scroll` → `.slick-track` — il 4px di vendor

`.slick-scroll`/`.slick-track`/`.slick-slide` misurano **164/160/160** a tutte le
bande — costanti perché guidati dall'**equalizzazione forzata** (v. sotto), non dal
breakpoint. Il 4px fra 164 e 160 è il **margine di vendor** già documentato nel progetto:
`.slick-slider .slick-list{margin-bottom:4px}` (`accessible-slick-theme.css:129`), che vale
per ogni carosello del kit, non solo per questo.

### Ogni card del carosello è forzata alla stessa altezza — a TUTTE le bande

`.keybtn` (il singolo bottone-icona) porta `min-height: 144px` **scritto dal JS** a tutte e
quattro le larghezze (verificato: `minHeight` nel computed style vale `144px` a
414/768/1024/1334, senza eccezioni). Questo è **`equalize-forced`**, non l'equalizzazione
normale del kit (`utilita.js:315`, che si spegne a xs — v. CLAUDE.md, «L'equalizzazione
delle altezze del kit è JavaScript»): la classe `equalize-forced` sulla riga
(`row row-space equalize-group equalize-group-2 equalize-forced`) tiene l'equalizzazione
**accesa anche a xs**, ed è per questo che `.slick-scroll` non rifluisce affatto.

144 è la scatola (padding-box, margine escluso) del bottone col testo **più lungo su due
righe** fra i dieci («Preventivo luce e gas»): `.keybtn` porta `margin:4px 0;
padding:4px 0 0 0` (core.css:12473-12480) e `.keybtn .keybtn-wrap` porta
`padding: 92px 8px 8px 8px` (icona di sfondo 80×80 centrata, core.css:12493-12503) — quindi
per un'etichetta su 2 righe (14/20 × 2 = 40): `padding-top(4) + [padding-top-wrap(92) +
40 + padding-bottom-wrap(8)] = 4+140 = 144`. Misurato: `.keybtn-wrap` rende **140** per le
etichette su due righe, **120** per quelle su una riga (92+20+8) — il `min-height:144` sul
`.keybtn` uniforma tutte al massimo.

### I dieci bottoni — testi verbatim e icone (sfondo, non sprite)

Ogni voce è `<p><a class="keybtn keybtn-large" href="#" title="…"><span class="keybtn-wrap"
style="background-image:url('…')">Testo</span></a></p>`. Le icone sono **immagini di
sfondo** (`assets-da/core/img/ico/ico-generic-*@2x.png`), non `sprite.svg` — solo 4 file
distinti, riusati:

| # | testo (verbatim, `<br>` dove il kit lo mette) | icona |
|---|---|---|
| 1 | «Preventivo<br>luce e gas» | `ico-generic-sim` |
| 2 | «Invio pacchi» | `ico-generic-risparmio` |
| 3 | «Bollo auto» | `ico-generic-document` |
| 4 | «Bonifico SEPA» | `ico-generic-ppay` |
| 5 | «Bollette e pagamenti» | `ico-generic-risparmio` |
| 6 | «Ricariche telefoniche» | `ico-generic-document` |
| 7 | «Ricarica Postepay» | `ico-generic-ppay` |
| 8 | «F24» | `ico-generic-risparmio` |
| 9 | «Lorem ipsum» | `ico-generic-document` |
| 10 | «Dolor amet mea» | `ico-generic-sim` |

Solo la prima («Preventivo luce e gas») va su due righe nel testo sorgente — è lei a
dettare il `min-height:144`.

### Bottone finale «Vedi tutti»

`<a class="btn btn-xs btn-secondary m-0">Vedi tutti</a>` dentro
`.btn-container.btn-container-center.clearfix` (`text-align:center`,
`.btn-container-center .btn{margin-right/left:4px}`, core.css:9899-9905). Altezza
**36 costante a tutte le bande**: qui il bottone porta **esplicitamente** `.btn-xs`, non il
default responsive del button-group (`component/button/group/responsive-size`, che varia
36→52 da md) — è un bottone a taglia fissa, non un consumatore di quel token. Il suo
`margin-bottom` (8) è **solo a xs** (`.btn-container{margin-bottom:8px}`, core.css:12744,
dentro `@media max-width:767`) — a sm/md/lg è 0.

---

## Blocco 2 — `#content-filter` — barra pillole conto/carta

**A 414 non esiste**: `class="content hidden-xs"`, e `.hidden-xs{display:none!important}`
è dichiarata **solo** dentro `@media (max-width:767px)`
(`assets-da/vendor/bootstrap/css/bootstrap.css:6672`) — quindi da 768 in su la classe non
ha nessun effetto e il blocco **esiste sempre**, con la stessa identica struttura.

### Scomposizione

```
#content-filter (content hidden-xs)
 └ .content-wrap
    └ .container            p 0/12/0/12
       └ .row                m 0/-12/0/-12
          └ .col-sm-12       p 0/12/0/12
             └ .scroll-content-x        (overflow-x:auto, no clip verticale)
                └ ul.list-inline-basic.mt-n1.pt-1.mx-n1.px-1   display:flex, nowrap
                   └ 4× li > a.link-lever
```

| nodo | h 768 | h 1024 | h 1334 | note |
|---|---|---|---|---|
| `#content-filter` | **43.27** | **43.27** | **43.27** | costante da sm in su |
| `.scroll-content-x` (e `ul`) | 47.27 | 47.27 | 47.27 | **più alto** del padre — v. sotto |
| `li.active` (pillola 1) | 31.27 | 31.27 | 31.27 | — |
| `a.link-lever` | 31.27 | 31.27 | 31.27 | fontSize 14, lineHeight 29.008, padding 0.125/20 |

### Perché il blocco (43.27) è più basso del suo `ul` (47.27) — margine negativo che scappa

`ul.list-inline-basic` porta **`mt-n1`** (`margin-top:-4px!important`, core.css:2018-2020,
vince su `.list-inline-basic{margin-top:8px}`) e **`pt-1`** (`padding-top:4px!important`,
core.css:2260, vince sugli 8px base). Nessun antenato fra l'`ul` e `#content-filter`
(`.scroll-content-x`, `.col-sm-12`, `.row`, `.container`, `.content-wrap`) ha
padding/bordo **verticale** — solo orizzontale — quindi il margine negativo **collassa
attraverso tutta la catena** e "esce" sopra il bordo del blocco:

```
altezza visibile blocco = altezza propria dell'ul (47.27) + margine-top negativo (-4) = 43.27
```

Verificato dalle coordinate: a 768 l'`ul` ha `y=215`, `#content-filter` ha `y=219` — l'`ul`
rende **4px sopra** il punto in cui il blocco «inizia».

### Composizione dei 47.27 dell'`ul`

`ul` è `display:flex` (`scroll-content-x > ul`, core.css:632-637: `overflow-x:auto;
overflow-y:hidden; flex-wrap:nowrap; display:flex`), riga singola, quindi la sua altezza =
`padding-top(4) + max(altezza pillola + margini verticali dei figli) + padding-bottom(8)`:
`4 + (31.27+0+4) + 8 = 47.27` ✓. Il `padding-bottom` **non** è sovrascritto (resta l'8px
base di `.list-inline-basic`, core.css:10781-10786) mentre il `padding-top` **sì**
(`pt-1` → 4, non 8).

**Sintesi per Figma**: l'altezza netta del blocco (43.27) equivale a
`0 (padding-top, annullato dal margine negativo) + 31.27 (pillola) + 4 (margin-bottom
della `li`) + 8 (padding-bottom dell'`ul`)`.

### Pillole — gap, larghezze, testi, colori (misurati, non calcolati)

Gap orizzontale fra pillole adiacenti = **8px costante** (li marginRight 4 + li
marginLeft 4, `.list-inline-basic li{margin-left/right:0.25rem}` core.css:10788-10793,
azzerati su `:first-child`/`:last-child` — core.css:10795,10799). Il contenuto **eccede**
la larghezza del contenitore (somma pillole+gap ≈ 959px contro ~720px di spazio a 768) →
scorrimento orizzontale, solo la prima pillola è in vista al caricamento.

| # | testo verbatim | stato | w (@768) |
|---|---|---|---|
| 1 | «Carta di debito Postepay **** 7890» | `active` | 282.09 |
| 2 | «Postepay Corporate **** 7890» | — | 250.27 |
| 3 | «Postepay **** 7890» | — | 178.06 |
| 4 | «Postepay Digital **** 7890» | — | 224.75 |

Ancora `.link-lever` (core.css:5913-5951): base bg `#fff`, bordo/testo `#0047bb`, 1px,
padding `0.125px 1.25rem` (≈0/20), font 14/600, line-height 29.008px, radius 30px;
`:hover`/`.active` → bg/bordo `#4270e4`, testo bianco; `.active` (regola più specifica,
dopo) → bg/bordo **`#0047bb`**, testo resta bianco. Quindi la pillola attiva è
**bg #0047bb, bordo #0047bb, testo bianco**; le altre **bg bianco, bordo/testo #0047bb**.

### Margine del blocco

`m-b`: **16 · 16 · 24 · 24** a 414(nascosto)/768/1024/1334 — la stessa rampa già nota di
`.content{margin-bottom}` (v. sopra, blocco 4): base 32 (core.css:7993), xs 16
(:12712), sm 24 (:13602). A 414 il valore è comunque presente nel computed style
(`margin-bottom:16px`) anche se il nodo è `display:none` — non rende, ma la regola CSS resta
valorizzata.

**Classi Bootstrap**: `.col-sm-12` unica (nessun riflusso di colonna: il blocco è sempre a
larghezza piena). Il solo riflusso è binario (esiste/non esiste) via `.hidden-xs`.

---

## Blocco 3 — `#content-main`

### Livello 1 — la riga "Box Carte - informativo"

```
#content-main (content) → .content-wrap → .container(p 0/12/0/12) → .row(m 0/-12/0/-12)
  → .col-sm-12.col-structure(p 0/12/0/12) → #main → .row(m 0/-12/0/-12)
    → .col-sm-12(p 0/12/0/12)  ← "Box Carte - informativo"
      → .row(m 0/-12/0/-12)    ← LA RIGA CHE RIFLUISCE (sotto)
```

`#content-main` stesso = questa unica riga (nessun `margin-bottom` proprio aggiuntivo:
il totale del blocco **è** l'altezza della riga).

### La riga a tre colonne, e il suo riflusso — soglia a **992** (md), non a 768

| colonna | classi Bootstrap | visibile da | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|---|
| **A** — card SVG | `col-xs-12 col-sm-8 col-md-6 col-lg-5 hidden-xs` | sm | — (none) | h=326.83 w=496 | h=302.83 w=482 | h=302.83 w=485 |
| **B** — slider carosello | `slick-h-scroll hidden-sm hidden-md hidden-lg` | solo xs | h=336.02 w=414 | — (none) | — (none) | — (none) |
| **C** — colonna destra (riepilogo+metodi) | `col-xs-12 col-sm-12 col-md-6 col-lg-7` | sempre | h=500 w=414 | h=426 w=744 | h=540 w=482 | h=434 w=679 |
| **riga (totale)** | | | **836.02** | **752.83** | **540** | **434** |

```
414 : 336.02(B) + 500(C)              = 836.02  ✓  (stacked, B+C: A nascosta)
768 : 326.83(A) + 426(C)              = 752.83  ✓  (stacked: 8+12=20 col > 12, va a capo)
1024: max(302.83(A), 540(C))          = 540     ✓  (affiancate: 6+6=12)
1334: max(302.83(A), 434(C))          = 434     ✓  (affiancate: 5+7=12)
```

**Il riflusso è CONTIGUO ma la soglia è 992, non 768** come nella maggior parte del kit:
a **xs e sm** le colonne restano impilate (a sm perché `col-sm-8` + `col-sm-12` chiedono
20/12 di riga — la seconda colonna non ci sta e va a capo, non perché lo schermo sia
stretto), ad **md e lg** sono affiancate (`col-md-6`+`col-md-6`, `col-lg-5`+`col-lg-7`).
Per Figma: **due varianti, non quattro** — ma il taglio è `xs-sm | md-lg`, e va scritto
esplicitamente nel nome/descrizione perché è diverso dal taglio più comune del file.

A xs, la colonna **A è sostituita dalla B** (stessa carta, veste diversa): il markup non
mostra mai A e B insieme.

### Colonna A — la carta (SVG inline, riusato anche nello slider)

`.payment-card.mb-5.mb-md-2` contiene l'SVG inline (viewBox `0 0 461 292`, titolo
interno `carte/debit`) — **lo stesso identico SVG** usato (avvolto in `<a>`) dentro
l'include `includes-da/object/cards-payment-00.html` per lo slider xs (confrontato:
stesso `viewBox`, stessa struttura `<defs>`/`<g id=".carte/debit">`). Non è quindi un
secondo asset: è lo stesso componente carta mostrato in due contenitori diversi.

`margin-bottom`: **32** a xs/sm (`.mb-5`=2rem) e **8** da md (`.mb-md-2`=0.5rem) — nota:
a 414 la card non rende (colonna A `hidden-xs`), il valore CSS resta comunque impostato.
Altezza propria **294.83** a 768/1024/1334 (proporzionale, l'SVG è responsive, w varia
472/458/461).

### Colonna B — slider "Le tue carte" (solo xs)

```
.slick-h-scroll → .content-wrap → .container → .row → .col-structure
  → .row (44)         ← titolo, clearfix-trapped (v. sotto)
     └ h2#carousel-card-payment.content-heading.mt-0  (36, mb 8)
  → [gap 16, row-space]
  → .row.row-space.slick-h-scroll-items-cards-payment...  (268.02, mb 8 → esce)
```

`336.02 = 44(titolo) + 16(gap) + 268.02(items) + 8(margine finale, escappato) `.

Stessa dinamica del blocco 4: l'h2 sta dentro un `.row` (clearfix) → il suo `mb:8` resta
**intrappolato** nella riga-titolo (36+8=44), il gap alla riga successiva è **solo** il
`margin-top:16` di `.row-space` (xs).

`.content-heading` qui porta **`padding-right:116px`** — regola specifica per i titoli
dentro caroselli xs: `@media(max-width:767){.mosaic-content .content-heading,
.slick-h-scroll .content-heading{text-align:left; padding-right:116px}}`
(core.css:12874-12879). Riserva lo spazio ai controlli **prev/next** (36×36 ciascuno,
`.slick-prev`/`.slick-next`, distanziati di 8px, posizionati a destra del titolo, stessa
riga: prev x=310, next x=354 su banda 414). **Nessun dot** (`.slick-dots` assente): solo
le due frecce, coerente con `accessible-slick-theme.css` di default (non sovrascritto qui
come lo è per l'hero).

Testo verbatim titolo: **«Le tue carte»**. Il primo (e unico visibile, slide 0) elemento
del carosello è la stessa carta SVG di colonna A.

### Colonna C — riepilogo + 2 metodi di pagamento

```
.col-xs-12.col-sm-12.col-md-6.col-lg-7
  → .box-summary.box-rack.box-cyan.box-bg.bg-config-default.box-pattern.box-pattern-01.shadow   (mb 16)
      → .box-wrap.p-3.pb-4  [style: bg-image bg-conti@2x.png]     p: 16/16/24/16
         → .box-body
            → .row (titolo+bottone)                    44@414/768/1024 → h3 va a 2 righe a 414/1024
            → .row.row-space.row-fix  (Saldo/Intestatario)
  → .box-rack.flex.flex-row.box-cyan.mb-3.py-3.py-sm-4.gap-3   (card "Carta di debito ****0392")  (mb 16)
  → .box-rack.flex.flex-row.box-cyan.mb-3.py-3.py-sm-4.gap-3   (card "Carta di credito")           (mb 16, ultimo → scappa)
```

**Totale colonna C = somma dei tre pannelli + i loro `mb-3` (16 ciascuno, compreso
l'ultimo, che scappa verso il padre)**:

```
414 : 292 + 16 + 80 + 16 + 80 + 16 = 500  ✓
768 : 186 + 16 + 96 + 16 + 96 + 16 = 426  ✓
1024: 300 + 16 + 96 + 16 + 96 + 16 = 540  ✓
1334: 194 + 16 + 96 + 16 + 96 + 16 = 434  ✓
```

#### Pannello 1 — `.box-summary` (riepilogo)

| | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| altezza pannello | 292 | 186 | 300 | 194 |
| padding `.box-wrap` (t/r/b/l) | 16/16/24/16 | id. | id. | id. |
| riga titolo | 72 | 42 | 72 | 42 |
| gap (`.row-space.row-fix`, mt) | 16 | 16 | 24 | 24 |
| riga Saldo/Intestatario | 180 | 104 | 180 | 104 |

**Padding pannello — nota di cascata/specificità**: il CSS dichiara
`.box-summary.box-rack{padding:24px}` (core.css:5668, →16 a xs, core.css:6691) **ma il
pannello reso ha padding proprio 0** — perché lo stesso nodo ha anche classe `.box-bg`, e
`.box-rack.box-bg{padding:0}` (core.css:11158) ha **la stessa specificità** (0,2,0) e viene
**dopo** in ordine di sorgente → vince. Il padding visibile (16/16/24/16) arriva tutto
dalle utility **`.p-3.pb-4`** (`!important`) sul `.box-wrap` interno, non dalla regola
`.box-summary.box-rack`. **Per Figma: il portatore del padding è il box-wrap interno**, non
il pannello esterno.

**Riga titolo — riflusso NON banale, ma di secondo ordine**: 72 a 414/1024 (il testo
`<h2 class="h3 mt-1">Carta di debito Postepay **** 7890</h2>` va su 2 righe), 42 a
768/1334 (1 riga). Non dipende dalla propria classe Bootstrap (`col-xs-10 col-sm-8` /
`col-xs-2 col-sm-4`, nessun `col-md`/`col-lg`): dipende dalla **larghezza del pannello**,
che è piena a xs/sm (stacked, v. sopra) e dimezzata a md/lg (affiancata) — quindi il testo
ha meno spazio proprio dove il viewport è più largo. **Per Figma: non serve un valore per
banda sul TEXT — basta ancorare la colonna alla larghezza reale del pannello (che già
rispecchia il riflusso del livello superiore) e lasciare HUG sul testo**: il wrap segue da
sé.

**Riga Saldo/Intestatario — riflusso NON CONTIGUO**: colonne
`col-xs-12 col-sm-7 col-md-12 col-lg-6` (Saldo) e `…col-sm-5 col-md-12 col-lg-6`
(Intestatario). A **sm** (7+5=12) e **lg** (6+6=12) sono affiancate → riga = max(104,76)
= **104**. A **xs** e **md** (`col-md-12` forza piena larghezza) sono impilate → riga =
104+76 = **180**. Partizione **`{xs, md} impilate | {sm, lg} affiancate`** — la stessa
famiglia di "casi non contigui" già censita nel progetto, qui generata dalla combinazione
di classi Bootstrap (non da una banda chiusa CSS). **Serve un asse a 4 valori pieni**, non
riducibile a 2.

`.row-fix` — nota di specificità (spiega perché il `margin-bottom` è **-16 a tutte le
bande** e non -32/-24 come suggerirebbe letto isolato): la base è
`.row-fix{margin-bottom:-32px}` (core.css:7777), sovrascritta per banda
(`-16` xs core.css:12704, `-24` sm core.css:13597) — **ma qui vince**
`.box-rack .row-fix{margin-bottom:-16px}` (core.css:11194, specificità 0,2,0 **>** le
regole a media query sopra, che sono 0,1,0), **applicata a tutte le bande senza
eccezioni** perché non è dentro nessuna media query. Verificato dal DOM: -16 a
414/768/1024/1334.

Testi verbatim: **«Saldo disponibile»** (label) / **«24.800,00€»**
(`.form-control-static.fs-large.fw-bold`) / **«cosa significa?»** (link,
`.fs-small.text-underline`) — **«Intestato a»** (label) / **«Pierferdinando Rossi»**
(valore). Bottone header: icona **`016a-visibility-off-m`**, testo «Nascondi saldi»
(nascosto `.hidden-xs` → solo icona a 414).

#### Pannelli 2 e 3 — `.box-rack.flex.flex-row` (metodi di pagamento)

Identici in struttura, **altezza uguale**: 80@414, 96@768/1024/1334 (padding
`py-3`→16 a xs, `py-sm-4`→24 da sm; `px` sempre 16 via `p-3` di base non sovrascritto in
orizzontale). Icona a sinistra `.icon.icon-48` (48×48, core.css:7907) con `<img>` (non
sprite): `payments-bp.png` (pannello 2) / `payments-mastercard.png` (pannello 3). A
destra, link freccia `001b-arrow-forward-m` (`.btn.btn-xs.btn-default.btn-link`).

Testi: pannello 2 — **«Carta di debito»** + **«****0392»** (due righe, `span.fw-bold.block`
ciascuna) + link «Vai alla pagina di dettaglio del tuo patrimonio». Pannello 3 — **«Carta
di credito»** (una riga sola) + stesso link.

---

## Riepilogo per il modello Figma

- **Blocco 2**: un solo booleano "esiste/non esiste" (hidden sotto 768), nessun'altra
  variabile per banda — da 768 in su l'altezza è **costante** (43.27). Il portatore
  dell'altezza è: `pillola(31.27) + suo margin-bottom(4) + padding-bottom del wrap(8)`;
  il padding-top del wrap si annulla col margine negativo `mt-n1` e va modellato come 0.
- **Blocco 3**: la riga a 3 colonne riflette **a 992**, non 768 (`xs+sm` impilate,
  `md+lg` affiancate) — un'eccezione al taglio più comune del file, da scrivere nel nome
  del nodo. Dentro il pannello riepilogo, la coppia Saldo/Intestatario riflette con
  partizione **non contigua** `{xs,md} impilate | {sm,lg} affiancate` e chiede un asse a
  4 valori pieni. Il wrap del titolo del pannello non chiede un valore per banda: basta
  che la colonna erediti la larghezza reale (che già cambia col riflusso del livello
  sopra) e il testo in HUG fa il resto.
- **Blocco 4**: identico byte-per-byte fra `carte` e `conti` (verificato). Le card del
  carosello sono forzate alla stessa altezza **a tutte le bande** (`equalize-forced`,
  min-height 144 scritto dal JS) — quindi la riga non rifluisce mai; il solo valore per
  banda è la rampa di `.row-space` (16·16·24·24) e quella di `h2.content-heading`
  (24/36 base, 28/42 solo a lg via `display-pop`, già coperta dai token esistenti). Il
  bottone «Vedi tutti» è a taglia fissa (`.btn-xs` esplicito), non consuma il token
  responsive del button-group.
- **Tre casi di "margine intrappolato dal clearfix"** (titolo blocco 4, titolo colonna B
  del blocco 3): quando un heading sta da solo dentro un `.row` Bootstrap, il suo
  `margin-bottom` **non** collassa col fratello successivo — si somma per intero
  all'altezza del testo. Il gap verso l'elemento dopo è **solo** il margin-top di
  quest'ultimo (spesso `.row-space`), non la somma dei due.
