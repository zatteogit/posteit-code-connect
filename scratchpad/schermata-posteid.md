# Schermata `posteid`

## 23/08 — base corretta e fase 0 Figma

La schermata resta la prima aperta della classifica per grappolo, ma il vecchio
Σ **2348** era calcolato su una pagina kit diversa dall'originale: il renderer
SSI scrive il documento assemblato nella root del kit e il link relativo
`css/posteid.css` veniva quindi richiesto come `/css/posteid.css` (**404**).
`tools/ssi_inline.py` ora inserisce un `<base>` che conserva la directory URL
della pagina sorgente. La scansione delle 50 pagine trova un solo asset di
pagina relativo: proprio questo foglio di stile.

### Misura fresca

Protocollo: `scatta_pagine.mjs --solo-misure --rifai --fermo`, viewport
414 · 768 · 1024 · 1334.

| banda | kit corretto | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 1811,4531 | 1139 | −672,4531 |
| sm | 1484,8594 | 879 | −605,8594 |
| md | 1125,8594 | 781 | −344,8594 |
| lg | 1121,8594 | 801 | −320,8594 |

Nuovo totale: **Σ 1944,0313**. La priorità non cambia.

La corsa completa sulle 50 pagine e quattro bande ha prodotto **200 render,
zero errori e zero mosse ulteriori** nel TSV: la sola variazione della base è
quindi `posteid`.

Il CSS ripristinato rende `.spid-logo` assoluto a desktop e nascosto fino a
991 px. L'header chiuso dell'accordion passa così dai 195 px della cattura
sbagliata a **102 · 102 · 86 · 86**. Le tre parti di `main` misurano:

| blocco | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| fascia PosteID | 64,27 | 64,27 | 64,27 | 64,27 |
| abstract | 154 | 158 | 168 | 188 |
| `#content-main` | 1276,19 | 1021,59 | 652,59 | 628,59 |

## Commento aperto

Il commento Figma pertinente è «**da rivedere tutta**», ancorato alla
`col-xs-6 py-2`. È coerente con il cancello visivo: non è una rifinitura locale.
I quattro frame contengono solo `layout/page-shell`; il corpo usa due
`Card/simple/default` segnaposto, omette i due messaggi di stato e omette del
tutto l'header «Le tue credenziali SPID».

Frame su `Pagine di esempio`:

| banda | node id | dimensione corrente |
|---|---|---:|
| xs | `12704:165016` | 414 × 1139 |
| sm | `12704:164990` | 768 × 879 |
| md | `12704:164964` | 1024 × 781 |
| lg | `12634:53089` | 1334 × 801 |

## Fase 0 — riuso prima dell'estensione

Censimento read-only delle librerie sottoscritte:

- `Launcher`, variante PosteID, copre il logo 172 × 48;
- `box-message/default/small` copre i quattro stati, ma il testo non è una
  property: gap minimo, esporre `Message` come TEXT senza cambiare i default;
- `.building-blocks/summary/field` espone `label` e `value`;
- `Card/service` ha lo slot `Campi` ed è il pannello vivo più vicino per i dati;
- `Accordion/Default` con presentation `pills` e
  `.building-blocks/accordion/item` copre la riga credenziali;
- `main-pills` è il wrapper responsive vivo più vicino al pattern.

`Card/simple/default` è adatto a titolo/testo/CTA, non alle coppie
label-valore. `Box summary/Default` ha campi precomposti e senza slot, quindi
non va forzato. Non è emersa una famiglia completa `panel-pills-posteid`.

Piano poi eseguito: estensione retrocompatibile TEXT di
`box-message/default/small`, composizione dei due pannelli con componenti vivi
e contenitore auto-layout responsive, poi accordion pills chiuso.

## 23/08 — implementazione completata

### Componenti e proprietà

- `box-message/default/small` (`2230:23164`) espone ora la property TEXT
  `Message#15551:0`; i default delle varianti e il render preesistente sono
  rimasti invariati;
- nuovo set `Card/posteid-data` (`15560:5337`), matrice
  `kind=organization|operator × breakpoint=xs|sm|md|lg`, costruito con
  `box-message/default/small`, `.building-blocks/summary/field`,
  `button/text/default` e l'icona remota `001b-arrow-forward-m`;
- nuovo set `Accordion/posteid-credentials` (`15564:5371`), asse
  `breakpoint=xs|sm|md|lg`, con `.atom/tag`, icona remota e logo SPID remoto;
- il titolo della card operatore usa `heading/medium` (24/36 bold), come
  l'`h2` del kit; quello organizzazione resta `heading/small` (20/30 semibold),
  perché nel markup è un `h2.h3`.

Le otto card misurano, nell'ordine organizzazione/operatore:

| banda | larghezze | altezze |
|---|---:|---:|
| xs | 390 / 390 | 584,6 / 433,6 |
| sm | 720 / 720 | 368,6 / 374,6 |
| md | 538,3281 / 377,6563 | 392,6 / 398,6 |
| lg | 655 / 461 | 368,6 / 374,6 |

L'accordion misura **390×102 · 720×102 · 940×86 · 1140×86**. Tutte le
varianti sono prive di placeholder e riusano componenti o asset remoti della
library.

### Header PosteID: override d'istanza, non nuova variante

Il componente condiviso `header` (`2889:15493`) ha tre interruttori BOOLEAN
retrocompatibili, tutti `true` di default:

- `show-menu#15577:0`;
- `show-search#15577:6`;
- `show-assistance#15579:0`.

Le proprietà governano i contenuti, non i frame laterali. Sulle sole quattro
istanze PosteID valgono `false`; i frame `left` e `right` restano visibili,
con `SPACE_BETWEEN`, e bilanciano quindi il marchio Posteitaliane. Le variabili
BOOLEAN della collection `Responsive` restano il secondo livello del sistema:
collapsed/extended del menu, ricerca, azioni e label assistenza continuano a
dipendere dai modi `xs/sm/md/lg`. Le property d'istanza sono soltanto il master
switch specifico della pagina.

La fascia azzurra usa inoltre il logo remoto esatto
`PosteID abilitato a SPID` a 172×48 e l'icona remota
`dettaglio/080a-person-m`.

### Esito del gate

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 1811,4531 | 1811,2 | −0,2531 |
| sm | 1484,8594 | 1484,2 | −0,6594 |
| md | 1125,8594 | 1125,6 | −0,2594 |
| lg | 1121,8594 | 1121,6 | −0,2594 |

Totale **Σ|Δ| = 1,4313**. Il dump completo trova **200/200 frame**, zero
schermate monche e zero sbordamenti. Il confronto a blocchi 8×8, dopo il
centraggio del marchio e lo stile corretto del titolo operatore, è
**8,88 / 7,27 / 7,07 / 6,58 %**. I residui principali sono rasterizzazione e
hinting di testo/logo; struttura, contenuti, asset e geometria responsive sono
allineati.

Il thread «**da rivedere tutta**» è quindi coperto dal lavoro, ma resta aperto
nel file: il connettore Figma disponibile non espone le API commenti e non è
presente un token REST per risolverlo in modo verificabile.
