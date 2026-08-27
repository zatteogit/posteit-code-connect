# Censimento architetturale — apertura della fase (27/08)

Primo giro della fase aperta da `PIANO-ARCHITETTURA.md`. Domanda misurata: **quali assi
variante sono davvero assi, e quali sono valori travestiti da struttura.**

Strumento: `tools/gate/censimento_assi.js` (read-only, una chiamata per page).
Perimetro: le 10 page di libreria — **195 component set**.

| page | set | | page | set |
|---|---:|---|---|---:|
| Section | 42 | | Input | 20 |
| Card | 36 | | Feedback | 14 |
| Containment | 28 | | Data display | 11 |
| Navigation | 23 | | Layout | 5 |
| Action | 12 | | Overlay | 4 |

## 0. Il difetto della prima corsa, e perché conta

La prima firma includeva il **nome della radice** della variante — che porta gli assi
(`Size=default, Type=primary, …`). Ogni variante risultava unica **per costruzione**:
`uh == v` su tutti e 48 i set delle prime due page, cioè il censimento rispondeva
«nessun collasso è possibile» su qualunque file gli avessi dato.

> *Un censimento che accusa — o assolve — tutta la popolazione sta descrivendo il suo
> predicato, non il file.* È la stessa trappola del 27/08 sugli stati vuoti, in forma
> speculare: là scartavo la radice e perdevo le differenze, qui la tenevo intera e le
> inventavo. Si tiene la radice e le si sostituisce **il nome**.

## 1. Il risultato che decide dove NON lavorare

**Gli assi `breakpoint` sono quasi tutti giustificati.** Su ~45 assi di breakpoint
censiti, **tre soli** sono strutturalmente invarianti a tutte le combinazioni, cioè
riproducibili con variabili per modo:

| set | asse | invarianza | varianti |
|---|---|---|---:|
| `Card/wizard/default` | `breakpoint` (2) *e* `variant` (2) | 2/2 e 2/2, `uh=1` | 4 |
| `.atoms/carousel-b-item` | `breakpoint` (3) | 5/5 | 15 |
| `abstract/search` | `breakpoint` (4) | 1/1, `uh=1` | 4 |

Parzialmente invarianti, da guardare voce per voce: `main-pills` (3/5), `Modal` (2/4),
`Box-message/frame` (1/2), `.building-blocks/abstract-advantage` (1/5).

Tutti gli altri — `hero/intro` 0/3, `banner-campagna` 0/2, `Footer` 0/2, le venti
`abstract/*` 0/1, `box-message/default/medium` 0/7 — **cambiano davvero struttura**.

> Il Ciclo Assi responsive del 06/08 aveva fatto il suo lavoro: la direttiva «non creare
> una variant per breakpoint» è **già rispettata**, e il residuo è tre set più quattro
> parziali. *Il numero che sposta la stima non è 45 ma 3.*

## 2. Assi a valore unico — 8 assi su 7 set

`.atom/button-group/chip/single` `Checked` · `advantage-detail-spec/boxed` `type` ·
`Media/default` `family` · `abstract/myposte-bacheca` `option` · `list/content`
`breakpoint` · `box-message/default/large` `breakpoint` · `table/row-cap` `columns`
**e** `state`.

⚠ **E i template Code Connect li documentano già, con la ragione.** Si dividono in due
classi opposte, e il censimento da solo non le distingue:

- **deliberati** — `Media/default` («non è una property inutile, è il posto dove andranno
  le altre»), `list/content` («sotto sm non rende»), `box-message/default/large` («non è
  una svista»);
- **segnalati come difetto dal template stesso** — `chip/single` `Checked` («non ha senso
  sui radio»), `myposte-bacheca` `option` (DIVERGENZE §3), `table/row-cap` `columns`+`state`
  («due property che non possono essere…»).

> *Prima di cancellare un asse a valore unico, leggi il suo template: metà di questi sono
> decisioni scritte.* È la regola del grigio deliberato del piede, applicata agli assi.

## 3. Matrici non confrontabili — 3 assi su 2 set

`chip/multiple` `Selected` (2 valori), `square-control` `ratio` e `selection` (2 valori
ciascuno): **nessun gruppo con due membri confrontabili**, cioè gli assi non sono
ortogonali fra loro o la matrice ha buchi. Da leggere, non da riempire.

## 4. Set a struttura unica — 23 set, 86 varianti

Nessuna variante differisce per struttura: `link/lever`, `wizard/default`,
`picture/default`, `advantage-detail-spec/boxed`, `.atom/media/trendy/background`,
`tile/field`, `.atom/carousel-dot`, `abstract/search`, `.atom/top-menu-action`,
`.atom/menu-navigazione/item`, `.atom/top-menu-item`, `.atom/user`, `.atom/input/OTP`
(10 varianti!), `square-control`, `.atom/slider-item/track`, `.atom/tag` (7),
`.atom/steps/item` (6), `popover`, `scrim`, `.atom/table/figcaption`,
`table/responsive-viewport`, `table/row-cap`, `.atom/skip-link`.

> **Non è una lista di collassi.** La maggioranza sono assi di **stato** (hover, active,
> selected) o di **tono**, cioè valori scelti *per istanza*: e una variabile Figma non si
> sceglie per istanza, la sceglie il modo del contenitore. Per quelli la variant resta
> l'unico portatore possibile. È una misura di **coerenza** — e come tale dice che quei
> 23 set sono modellati bene.

## 5. Due domande enumerate come esiti — `Card/bg/default`

L'asse `breakpoint` ha **sei** valori: `xs · sm · md · md-col-8 · lg · lg-col-8`. Non è un
asse di breakpoint: sono **due domande indipendenti** (banda × larghezza di colonna)
enumerate come esiti. La forma canonica è `breakpoint` (4) × un secondo asse o booleano.
12 varianti oggi, 8 dopo la fattorizzazione.

## 6. Naming — `default` è insieme famiglia e valore

**23 famiglie** portano `default` nel nome (`button/default`, `simple/default`,
`bg/default`, `picture/default`, `call/default`, `wizard/default`, `Accordion/default`,
`Box-summary/default`, `Offcanvas/Default`, `Media/default`, `List/Default`,
`Table/Default`, `abstract/default-12col`, …) — e `default` è **anche un valore** di
almeno sette assi vivi (`Size`, `Margin`, `Icon Position`, `mode`, `state`, `tone`,
`scala`). È la collisione che la direttiva nomina al §9: `Card/default` con `mode=default`
non dice niente a nessuno.

Nota di forma: `List/Default`, `Table/Default`, `Offcanvas/Default`, `Social bar/Default`
usano la **maiuscola** dove tutto il resto del file usa la minuscola.

## 7. Descrizioni — 13 set senza ancora

`d` sotto i 200 caratteri, cioè troppo corta per contenere classe + `core.css:riga`:
`.atom/animation-objgroup/01` e `/02` (**0**), `PosteID/logo-spid` (50),
`PosteID/user-link` (84), `.atom/input/state` (115), `accordion/rich-body` (146),
`summary/field` (153), `drilldown/separator` (156), `popover` (158),
`Accordion/posteid-credentials` (164), `trendy/single` (166), `hero/content-double` (181),
`.atom/input/OTP` (181). Sotto i 300: altri sei.

> *La descrizione con l'ancora è il prerequisito di ogni censimento, non igiene.* Finché
> mancano, la rampa di quei 13 set **non è falsificabile** contro il kit.

## 8. Il registro delle divergenze esiste già — ed è stale

`DIVERGENZE-FIGMA.md`, 1054 righe, si dichiara ricavato da **266 template**; oggi ne
esistono **303**, e **144** portano un blocco `DIVERGENZE FIGMA/CODICE` con **612** voci
numerate. `MEDIAZIONE-FIGMA.md` rilegge la Parte A distinguendo chi dei due sbaglia.

> Metà del backlog architetturale di questa fase **è già scritto**, disperso in 144 file, e
> il documento che lo raccoglie ha un mese e mezzo. *Una lista con dentro un numero va
> ri-censita prima di eseguirla* — e questa lo dichiara da sé, in cima.

## Che cosa NON è ancora misurato

- **coerenza dei NOMI dei layer fra varianti sorelle** (la prova del nove del multi-edit):
  serve una seconda firma, solo tipi+profondità, da confrontare con quella completa;
- **variabili e stili**: 1274 variabili in 9 collection, 109 stili di testo — inutilizzati,
  duplicati per valore+ruolo, salti di tier;
- **ricorrenze nelle 200 bande delle pagine esempio** (le ricette candidate a slot);
- **grafo di dipendenza fra componenti** (tier, fan-in, annidamento verso l'alto).
