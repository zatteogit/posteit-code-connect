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

Piano di mutazione proposto, ancora **non eseguito**: estensione
retrocompatibile TEXT di `box-message/default/small`, composizione dei due
pannelli con componenti vivi e contenitore auto-layout responsive nello slot
`Campi`, poi accordion pills chiuso. Nessuna nuova famiglia se la composizione
supera il cancello visivo e geometrico.
