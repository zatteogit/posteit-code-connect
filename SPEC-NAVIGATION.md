# Specifica di rendering — Drilldown Menu & Offcanvas (kit Poste.it)

> Estratta il 30/07 da markup + core.css (righe citate) + SCSS sorgente + Bootstrap vendor + utilita.js.
> Serve alla costruzione dei componenti Figma (ciclo di copertura, COPERTURA.md § 3.10).
> Root font-size 16px. Font body: "Inter" (core.css:139).

## Token colore rilevanti (_variables.scss)
| Token | Hex | Riga |
|---|---|---|
| $color_primary_33 | #0047bb | 23 |
| $color_primary_50 (hover) | #4270e4 | 24 |
| $color_primary_97 | #f2f8ff | 27 |
| $color_neutral_10 | #1a1c1e | 11 |
| $color_neutral_40 | #5d5e61 | 13 |
| $color_neutral_80 | #c6c6c9 | 15 |
| $color_neutral_90 | #e2e2e6 | 16 |
| divider drilldown (hardcoded) | #DBE8F8 | _base-element.scss:4874,4915 |

## 1. Drilldown menu

Struttura: `#content-menu > .content-wrap > .container > nav#drilldown-menu.drilldown-menu > .drilldown-menu-content`, 3 layer come colonne Bootstrap.

**Backdrop**: `#overlay` fixed z-1040 #1a1c1e op.0.5 (12121-12132); `#content-menu` fixed rgba(0,0,0,0.5) z-2 (12135-12143).

**Larghezze layer**: xs/sm solo layer-03 visibile (100vw / col-sm-8=496px); md 3×321,3px; lg 3×388px (container Bootstrap 744/964/1164, gutter 24).

**.drilldown-layer-wrap** (12169-12174): margin 0 -12px, height calc(100vh-108px) (mobile -96px), flex column, overflow-y auto; visibile → bg #fff (12356-12358).
Divisori: layer-01::before = riempimento bianco 800px a sinistra (12145-12154); layer-02 border-left 1px #DBE8F8 (12156); layer-03 border-left 2px #fff (12160).

**.drilldown-section-wrap** (12177-12187): flex column, gap 24, margin-top 24 (0 se contiene dashboard/pinned).
**.drilldown-section-dashboard** (12189-12198): bg #f2f8ff, padding-top 24; su layer-03: flex-grow 1, bg #DBE8F8. Mobile: layer-01/02 dashboard trasparente (12826-12829).
**.drilldown-section-separator** (12200-12223): testo centrato 14/20 su bg #fff z-2 padding 0 12, linea 1px #ccc larga calc(100%-48px) a top 12/left 24.

**.drilldown-section-obj** (12233-12267): padding 0 24 16 24 (mobile 16 laterale); h3 22/700 mt 8; h4 18/700 mt 8; ul margin 16 -24 0 -24 (h4+ul: mt 8).

**Voci lista** (12273-12342):
- li: lh 24, my 2, color #0047bb, flex; first mt 0, last mb 0
- link/button: fw 600, w 100%, padding 8 48 8 24
- icona default: chevron 008a-navigate-next-m-primary33 24px, right 20.24 center
- li:hover: bg #f2f8ff; testo hover: #4270e4 + underline; icona si sposta a right 24
- .menu-item-active: freccia 001b-arrow-forward-m-primary33 + underline
- min-height dashboard flex: 216px (md, 14066), 176px (lg, 14291)

**Contenuto dei 3 layer** (markup drilldown-menu.html): L1 = dashboard «Area personale» (#f2f8ff, btn-xs primary «Vai a MyPoste», 2 link icona) + lista «Il mondo Poste» (12 voci) + card promo. L2 (`panel-conti`) = back mobile + dashboard «Conti e invio denaro» (btn-xs secondary) + separatore «Scopri l'offerta» + 3 gruppi h4+ul. L3 (`panel-conti-op`, bg #DBE8F8, flex-grow) = lista semplice di 9 link (senza chevron: sono <a>).

**JS**: apertura via `offcanvasToggle()` generico (utilita.js:566-605) dal bottone `.offcanvas-toggle[aria-controls=drilldown-menu]`; nessuna regola CSS lega `#drilldown-menu` a `.side-offcanvas-close` → mostra/nascondi di `#content-menu` probabilmente gestita da script applicativo esterno al kit. **Da chiedere al team prima di replicare l'interazione**; la resa statica usa i valori sopra.

## 2. Offcanvas — base comune `.side-offcanvas`

| Proprietà | Desktop | Mobile (<768) | Righe |
|---|---|---|---|
| width | **548px** | calc(100vw - 24px) | 11999 / 12833 |
| position/z | fixed top 0, z-1041 | idem | 12000-12002 |
| bg | #fff | idem | 12004 |
| padding | 84 24 24 48 | 60 0 24 24 | 12005 / 12832 |
| transizione | 0.4s ease-out; chiuso: translate ±548px (mobile ±100vw), visibility hidden | | 12006-12034, 12843-12848 |
| .side-offcanvas-content | overflow-y auto, h 100%, pr 24, margini fix outline ±24 | | 12036-12048 |
| .side-offcanvas-obj | mb 32 (mobile 24) | | 12050-12052 / 12840 |
| h2 | title-large 28/42/0.19/700, mb 32 (mobile 24) | | 12091-12094, 295-299 |
| chiudi `.close-side-offcanvas` | absolute top 36 right 22 (mobile 20/20), icona 009a-close-m 24px | | 12096-12119 |
| .offcanvas-panel (sotto-livelli) | translateX(488px) nascosto → translateX(0) mostrato, transition 0.5s | | 12442-12466 |

### Le 4 varianti
| File | id | Lato | Extra |
|---|---|---|---|
| left-side-offcanvas-sites | #siti-navigazione | sinistra | `.menu-navigazione`: liste con bullet «•» attivo (bg #f2f8ff radius 8), voci 8 0 8 28, marker zone 28px left 2 (12361-12440); 2 livelli data-menu-lv; back-side-panel top 30 |
| right-side-offcanvas | #assistenza-side | destra | solo base; contenuto: accordion (border-bottom #c6c6c9, toggle 4 24 4 0 lh 20, +/− #0047bb 30-40px), list-arrow-large, 3 card wizard |
| right-side-offcanvas-bacheca | #bacheca-side | destra | chiudi in icon-round-white 32; righe `.panel-tile` (heading 16 24, border #E2E2E6), icona doc 48, allegato box-rack bg-cyan, list-file list-black |
| right-side-offcanvas-profilo | #menu-profilo | destra | **header fisso** `.side-offcanvas-content-fixed`: bg #f2f8ff, margin -84 -24 24 -48, padding 84 24 0 48, ::after pattern 28px (bg-pattern-content-01-white.png), bg immagine profilo 210px right bottom 12 (12054-12089); body = calc(100% - 220px); box-summary box-rack box-cyan con list-icon |

## 3. Riferimento componenti condivisi
icon 24; icon-round 32 (white #fff, yellow #fff47e); icon-48; btn-xs 2 20 14/30; btn primary/secondary/default; title-large 28/42.

## 4. Provenienza valori non-core.css
Container 744/964/1164 e gutter 24: bootstrap.css 1584-1629. Utility hidden-xs/sm: bootstrap.css 6672+. Token colore: _variables.scss. Comportamento: utilita.js 420-605.
