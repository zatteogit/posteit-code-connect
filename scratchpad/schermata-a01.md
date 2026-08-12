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

⚠ Da verificare prima di correggere la main: `a06` ha un markup **diverso** (`price-info`,
`price-value`, `price-supvalue`, `price-currency`, `price-subinfo` — senza il wrapper
`price-detail`), e `a03`, `a05`, `b03`, `b04` hanno lo spec **senza nessuna `<p>`**. La
famiglia va misurata su tutte e sei prima di scegliere gli assi.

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
