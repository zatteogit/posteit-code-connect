# Schermata `a01` — aperta il 12/08, da Σ238 a Σ126

Prima delle **11 concept**, quindi ogni correzione qui si paga una volta e vale undici.
Scomposta blocco per blocco contro il DOM del kit alle quattro bande.

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| `#content-abstract` (`hero/intro`) | 744 | 480 | 530,19 | 557 |
| `#content-main` + margine | 844 | 708 | 676 | 704 |
| `.content` finale | 98 | 114 | 114 | 114 |
| **`main`** | **1686** | **1302** | **1320,19** | **1375** |

Il delta di partenza (−54 / −62 / −42 / −80) si divideva in **abstract** (−4 / −28 / −16 /
−16) e **content-main** (−18 / −18 / −26 / −66).

## Chiuso: il padding dell'abstract-advantage non era di nessuno

Dentro l'abstract, `abstract-heading` era **esatto a tutte e quattro le bande** (106 · 106 ·
132 · 160, col `margin-top: 24` dell'`h1` da md già modellato come padding). Tutto il difetto
stava in **`.abstract-advantage`**, e la prima causa è che **il suo padding superiore non
c'era**.

Il padding di quel blocco **non è del componente** — era già scritto in `CLAUDE.md` e la
misura lo conferma: è una **utility per pagina**. Censito sul markup delle 11 concept:

| utility | valore | pagine |
|---|---|---|
| `pt-3` | 16 costante (`core.css:2268`) | a01 a02 a03 a06 b01 b02 b03 — **7** |
| `pt-2 pt-sm-3` | 8 a xs, 16 da sm (`:2264`, `:3182`) | a05 b04 — **2** |
| nessuna | 0 | a04 b05 — **2** |

In Figma erano **44 frame su 44 a padding 0**. Creati
`component/main/utility/padding-top-3` e `component/main/utility/padding-top-2-sm-3` e
legati sui **36** che ne hanno bisogno. `a01` scende da **Σ238 a Σ126**, e il blocco
`abstract-advantage` va **esatto a md e lg** (276/276).

## Aperto, misurato: `advantage-detail-spec` sbaglia a tutte le bande e si vede solo a due

Il residuo dell'abstract è ±12 e sta nella riga prezzo + bottone. Il kit dà
**`.advantage-detail-spec` alto 102, invariante alle quattro larghezze**:

```
.advantage-detail-spec  py-1 → padding 4/0/4/0   (+ padding-left 24 da md, ps-md-4)
  .clearfix  94
    p.price-info     24  (14/24)   margin-bottom 4
    p.price-detail   34  (16/24)   margin-bottom 8      ← price-value + supvalue + currency
    p.price-subinfo  24  (14/24)   margin-bottom 8 (collassa)
```

Figma rende **122** a md e lg, **90** a sm, **114** a xs — dalla stessa main
(`.building-blocks/advantage-detail-spec/contenitore`, `type=value, color=default`,
**631:4644**) con quattro insiemi di override diversi:

| | padding istanza | padding content | paragrafi |
|---|---|---|---|
| md · lg | 8/0/8/0 | 4/0/4/0 | info 20 · detail 34 · **discount-info 24** · subinfo 20 |
| sm | 0 | **16**/0/0/0 | info 20 · detail 34 · subinfo 20 |
| xs | 0 | **16**/0/0/0 | info 20 · detail 34 · **discount-info 24** · subinfo 20, **senza `border`** |

Tre difetti distinti: `price-info` e `price-subinfo` rendono **20** dove il kit dà **24**;
i margini fra i paragrafi (4 e 8) non sono modellati; e **`discount-info` non esiste nel
markup** di a01 — le `<p>` sono `price-info`, `price-detail`, `price-subinfo`.

> **Un difetto può essere presente a tutte le bande e visibile a due.** A md e lg lo spec sta
> in una riga accanto alla lista dei vantaggi, alta 176: finché lo spec resta sotto quel
> valore, i suoi 20 pixel di troppo non toccano nessuna altezza di pagina. A xs e sm la riga
> è **sua**, e allora si vedono. Cercare il difetto solo dove il numero si muove lo avrebbe
> fatto attribuire al breakpoint.

### Misurato: `.advantage-detail-spec` è UNA classe con TRE forme e DUE contesti

Nel kit la classe compare in tre forme, e le tre famiglie Figma esistono già
(`.building-blocks/advantage-detail-spec/{contenitore,riga,boxed}`):

| forma | utility | contenuto | pagine |
|---|---|---|---|
| **prezzo** | `py-1 ps-md-4 border-md-left` | `price-info` · `price-detail` (value+supvalue+currency) · `price-subinfo` | a01 b01 a06 |
| **riga** | `px-1 py-2 border-xs-bottom border-sm-bottom` | due `abstract-advantage-list-item` in space-between | a03 b03 |
| **boxed** | `advantage-detail-spec-boxed mb-3 mb-sm-2` | due `<p>` (`fs-small` regular / `fs-medium` bold) | a05 b04 |

La forma **prezzo** però ha **due contesti**, e la descrizione del set Figma dichiara solo il
secondo — la **card detailed** (`cards-detailed-recommended-01.html:26`, resa su `gamma`):

| | concept (`a01`) | card detailed (`gamma`) |
|---|---|---|
| `price-info` | 14/**24**, ls 0 | **`fs-small`** → 14/**20**, ls 0,3 |
| `price-detail` | 34 (value 40/34 bold ls −0,6; supvalue e currency 24/26 semibold) | 34, identico |
| `price-subinfo` | 14/**24**, ls **0,6** | 14/**24**, ls **0,6** |
| margini fra i paragrafi | 4 e 8 | 4 e 8 |
| `previous-offer` (il `<del>`) | **solo a06** | **sempre** |
| padding | `py-1` 4/4 (+24 a sinistra da md) | 16/0/0/0 a xs·sm, 4/0/4/32 + margine 8/8 da md |
| **totale** | **102** (a06: 134 xs / 138 lg) | **138** a xs·sm, **130** da md |

Figma rende **114** (main), e il conto della differenza è esatto: mancano i **4** dopo
`price-info`, gli **8** dopo `price-detail`, i **4+4** attorno al `previous-offer`, e i **4**
di `price-subinfo` reso 20 invece di 24 → 138 − 114 = 24.

**Quindi il lavoro si divide in due, e solo il primo pezzo è sicuro:**

1. **Difetti condivisi dai due contesti** — si correggono sulla main, una volta:
   - `price-subinfo` a **14/24 con ls 0,6** (oggi `body/small/regular`, 14/20/0,3): serve uno
     stile nuovo, `component/pricing/subinfo`, accanto a `component/pricing/discount` che c'è già;
   - i **margini 4 e 8** fra i paragrafi e il **4/4** attorno al `previous-offer`, oggi tutti
     a gap 0.
   Fatto questo, la forma card-detailed esce **138** — il kit al pixel su `gamma` a xs·sm.
2. **Ciò che dipende dal contesto** — non va sulla main: il `price-info` (24 nel concept, 20
   nella card, perché lì il markup aggiunge `fs-small`), i padding, e la presenza del
   `previous-offer`. Servono override d'istanza o un asse `contesto`: **la scelta va fatta
   dopo aver contato quanti consumatori ha ciascun contesto**, non prima.

> **La descrizione di un componente dichiara l'ancora che qualcuno ha misurato, non tutte
> quelle che ha.** Questa diceva «card detailed», ed era vera; la stessa classe regge anche
> la colonna prezzo delle concept, con utility diverse e una typography diversa in un punto.
> È la stessa trappola del `box-rack` di `form-privacy` — **due contesti, una main, e la
> correzione giusta per l'uno sbagliata per l'altro** — riconosciuta stavolta *prima* di
> scrivere, perché la misura è stata fatta su entrambe le pagine nello stesso giro.

⚠ Restano da misurare `a03`, `a05`, `b03`, `b04` (forme *riga* e *boxed*): non sono state
guardate, e usano famiglie diverse.

## Poi: `content-main`, −18 / −18 / −26 / −66

Non ancora scomposto. È il secondo blocco della pagina e il delta cresce con la larghezza,
quindi la causa è probabilmente una griglia che non riflusce come il kit.

## ⚠ Nota di misura

Rileggendo le 11 concept dopo il giro, **`a04` e `b05` si sono mosse di +32 a xs e +16 a sm
senza essere state toccate** (sono le due pagine senza utility `pt-*`, e il loro
`abstract-advantage` ha ancora padding 0 e nessun legame). L'ipotesi è geometria stantia
liberata dalla scrittura sulle 36 istanze sorelle, che condividono `hero/intro` e
`.building-blocks/abstract-advantage`; non è verificata. I numeri in `figma-altezze.json`
sono quelli **riletti adesso**.

---

## ✅ Chiuso: `advantage-detail-spec`, e con lui l'abstract di `a01`

Il lavoro interrotto dal timeout è stato **ripreso rileggendo, non ri-eseguendo** — e la
scrittura andata in timeout **era passata**. Completato subito dopo.

**L'abstract di `a01` è ora esatto alle quattro bande: 744 · 480 · 530,19 · 557**, cioè i
numeri del kit al pixel. Il residuo della schermata è tutto in `content-main`.

### Sul main (set `631:4648`, 8 varianti prezzo; `type=level` non toccata)

I difetti che il kit conferma in **entrambi** i contesti: `paddingBottom` **4** su
`price-info`, **8** su `price-detail`, **4/4** attorno a `discount-info`, e `price-subinfo`
sul nuovo stile **`component/pricing/subinfo`** (14/24, ls 0,6 — prima `body/small/regular`,
14/20/0,3).

### Sulle istanze, per contesto

| contesto | ricetta | pagine | resa |
|---|---|---|---|
| **concept** | padding `4/0/4/0` + 24 a sinistra da md; `price-info` su **`component/pricing/info`** (14/24, ls 0); niente `discount-info` | a01 b01 menu scheda-default | **102** ×4 |
| **concept + promo** | idem, ma col `previous-offer` (`my-1 mt-sm-2`: 4/4 a xs, 8/4 da sm) | a06 | **134 · 138 · 138 · 138** |
| **card detailed** | padding `16/0/0/0` a xs·sm, `4/0/4/32` + margine 8/8 da md | gamma cerca-risultati brand(md·lg) | **138 · 138 · 146 · 146** |

Tutti e tre combaciano col kit. `menu` e `scheda-default` avevano la ricetta **della card**
dove il markup dice `py-1 ps-md-4`, cioè concept: corrette.

### Σ è salito, e va detto perché

Sulle nove pagine toccate: **33.082 → 33.668**. `cerca-risultati` −26 e `a06` −4 migliorano;
`a01`, `b01`, `menu` restano; `gamma` **+456**, `brand` +112, `scheda-default` +24,
`serv-online-spedizioni` +24 peggiorano.

> **Il totale di pagina non è il giudice del blocco.** Su `gamma` lo spec è passato *al
> valore del kit* — 138 a xs, misurato su entrambi i lati — e la pagina si è allontanata,
> perché era già **+958**: rendere più alto un blocco corretto allontana una pagina che
> sbaglia per eccesso. Σ è una somma di moduli e **non distingue «più sbagliato» da «più
> alto»**. La prova che la direzione è giusta non sta in Σ ma in `a01`, dove lo stesso
> intervento ha portato l'abstract **esattamente** sul kit.

### 📐 Due cose viste e non chiuse

- **`brand` a xs e sm**: lo spec rende **186** e **634** dove la ricetta card dà 138. A md e
  lg è esatto. Il 634 è un prezzo da 40px che va a capo in una colonna troppo stretta: la
  causa è la griglia di `brand`, non lo spec. `brand` è a Σ13.9k.
- **`serv-online-spedizioni`**: c'è **un'istanza di spec a sm** e nel kit quella pagina non
  ha nessun `.advantage-detail-spec`. Le altre tre bande non ce l'hanno — ed è
  l'incoerenza fra bande, non il confronto col kit, il segnale più forte.

⚠ Restano da misurare le forme **riga** (a03, b03) e **boxed** (a05, b04, gamma): usano
famiglie diverse e non sono state guardate.

## `content-main`: il titolo, chiuso — e il resto, misurato

`#content-main` è `content-multiwrap`: due `.content-wrap`, più i margini del multiwrap
(`first-margin-top` 28 e `last-margin-bottom` 32, entrambi già token).

| | xs | sm | md | lg |
|---|---|---|---|---|
| wrap 1 (titolo) | 60 | 60 | 60 | 66 |
| wrap 2 (offerta) | 706 | — | — | 544 |
| **`#content-main`** | **828** | 684 | 644 | 672 |

### Chiuso: il titolo era `display-pop` a tutte le bande

`.content-heading` dentro `#content-main` rende **24/36 bold ls 0,16** a xs·sm·md e
**28/42 ls 0,19** a lg — è di nuovo `.display-pop` dentro `@media (min-width: 1200px)`
(`core.css:14403`), **la stessa regola già pagata su `cerca`**. In Figma era
`heading/large` (28/42) a **tutte e quattro** le bande, senza il `margin-bottom: 8`, e
centrato anche a xs dove il kit allinea a sinistra.

Corretti tutti e tre: `heading/medium` a xs·sm·md e `heading/large` a lg (i due stili
esistevano già coi valori esatti del kit), `paddingBottom` legato a
**`component/main/heading/margin-bottom`**, allineamento **LEFT a xs**.

Esito verificato: wrap 1 esce **60 · 60 · 60 · 66**, il kit al pixel, e
**`#content-main` a xs va a 828**, cioè esatto.

> **Quando una regola si ripresenta, il suo costo non è la seconda diagnosi ma la prima
> ricerca.** `display-pop` a lg è la terza volta in questo ciclo: `cerca`, il main di
> `main-pills`, e ora il titolo di `content-main`. Vale la pena cercarla *per prima* su
> qualunque testo 24/36 che in Figma esce 28/42.

### Resta: il wrap 2 (l'offerta)

Kit **706** a xs e **544** a lg, Figma **690** e **486** → −16 e −58. È il blocco delle
card dell'offerta, non ancora scomposto. Il delta cresce con la larghezza, come tutto
`content-main`.

## Poi: il wrap 2 di `content-main`

Il residuo della schermata dopo il titolo. Il delta cresce con la larghezza — la causa è
probabilmente una griglia che non riflusce come il kit.

---

## Come si presentava l'interruzione (storico)

## ⚠ Stato al momento dell'interruzione (12/08 sera) — LEGGERE PRIMA DI TOCCARE FIGMA

Il lavoro sullo spec è **iniziato e non finito**, e le ultime tre chiamate a `use_figma`
sono andate in **timeout** — la prima delle tre **era una scrittura**. Per la regola già
pagata (*una chiamata che va in timeout può essere andata a buon fine*), **il primo passo
della prossima sessione è rileggere, non ri-eseguire.**

### Che cosa è stato applicato e verificato

Sul **main** `.building-blocks/advantage-detail-spec/contenitore` (set **631:4648**), sulle
**8 varianti prezzo** (`type=level` lasciata stare, la sua ancora non è misurata):

| nodo | cosa | perché |
|---|---|---|
| `price-info` | `paddingBottom` 4 | `margin-bottom` 4, misurato in **entrambi** i contesti |
| `price-detail` | `paddingBottom` 8 | `margin-bottom` 8, in entrambi |
| `discount-info` | padding 4/4 | `my-1` del `previous-offer`, in entrambi |
| `price-subinfo` | nuovo stile **`component/pricing/subinfo`** (14/24, ls 0,6) | il kit lo dà così in entrambi; prima era `body/small/regular` (14/20/0,3) |

**Verificato**: `type=value` esce **138**, cioè il kit della card detailed a xs·sm. Le
istanze della card (gamma, cerca-risultati, scheda-default, brand) rendono **138** a xs·sm e
**146** a md·lg, che è la stessa occupazione del kit (box **130** più i margini 8+8).

Poi, sulle **12 istanze del contesto concept** (a01, a06, b01 × 4 bande): padding istanza 0,
`content` a **4/0/4/0** con **24 a sinistra da md** (`ps-md-4`), `price-info` sul nuovo stile
**`component/pricing/info`** (14/24, ls 0 — la resa **senza** `fs-small`), `discount-info`
acceso solo su a06.

Esito letto **prima** dei timeout: **b01 = 102 a tutte e quattro le bande, il kit al pixel**;
`a01` 102 a xs·sm·lg e **126 a md** (non spiegato); `a06` 102 a sm·xs (sbagliato: il kit dà
**134** a xs e **138** a lg, perché il `previous-offer` c'è sempre), 134 a lg, 158 a md.

### Che cosa non si sa

L'ultima scrittura riaccendeva `discount-info` su a06 a tutte le bande e svegliava a01 e a06.
**Non è noto se sia passata.** Va riletta con `figma.skipInvisibleInstanceChildren = false` —
ma quella lettura, sulla page intera, è proprio ciò che andava in timeout: conviene
**risolvere i frame per id** invece di camminare la page.

### ⚠ `figma-altezze.json` è sporco su nove pagine

Le righe di `cerca-risultati`, `gamma`, `menu`, `brand`, `a01`, `a06`, `b01`,
`scheda-default`, `serv-online-spedizioni` sono state scritte **a lavoro in corso** e non
descrivono né lo stato di prima né uno stato finito. **Vanno rifatte** prima di usare
`classifica.py` su quelle nove. Le altre 41 sono buone.

### Il numero che è peggiorato, e perché va guardato in faccia

Misurato prima dell'interruzione, sulle nove pagine toccate: **Σ 33.082 → 33.476**. Tre sono
migliorate (`scheda-default` −48, `cerca-risultati` −2, `a01` −4), tre ferme, e tre
**peggiorate**: `gamma` +312, `brand` +112, `serv-online-spedizioni` +24.

> **Una correzione locale giusta può far salire il totale della pagina.** Su `gamma` lo spec
> è passato *al valore del kit* e la pagina si è allontanata, perché `gamma` era già **+958**
> — troppo alta per altre ragioni — e rendere più alto un blocco corretto allontana una
> pagina che sbaglia per eccesso. Σ è una somma di moduli: **non distingue «più sbagliato» da
> «più alto»**. Il verdetto va preso sul blocco misurato, non sul totale.

Detto questo, **una correzione a metà è una regressione**: finché il contesto concept non è
chiuso (a01 md, a06 a tutte le bande) e le nove altezze non sono rimisurate, questo pezzo non
è consegnabile come «fatto».

### Il seguito, nell'ordine

1. Rileggere lo stato dei 12 spec del concept risolvendoli **per id**.
2. Chiudere `a01 md` (126 dove il kit dà 102) e `a06` (il `previous-offer` a tutte le bande).
3. Rimisurare le nove pagine e rifare `figma-altezze.json`.
4. Solo allora: `content-main` di `a01`, ancora intatto (−18 / −18 / −26 / −66).
