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
