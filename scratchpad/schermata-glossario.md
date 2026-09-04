# `glossario` — Σ 320,62 → 0,62 (26/08)

**2079 · 1715 · 1781,1875 · 1760** contro il kit 2078,84 · 1714,84 · 1781,03 · 1759,84:
**+0,16 identico alle quattro bande**, cioè un residuo di float con una causa sola.
Diff a blocchi 8×8 **13,87 / 8,92 / 8,81 / 8,44 %** (lg partiva da 11,93). Cancello delle
200 altezze `ok:true`, 200/200, zero monche, zero stantie, zero sbordamenti.

## La scomposizione, e come ha nominato la causa in due passi

Il delta di pagina era `+240,16 / +0,16 / +0,16 / +80,16` — **due bande esatte e due no**,
che è già metà diagnosi: un difetto che c'è a tutte le bande e si vede a due sole è quasi
sempre un clamp o un'equalizzazione che lo assorbe.

| | kit | Figma (prima) |
|---|---|---|
| `#content-abstract` | 252 · 214 · 254,19 · 281 | **identico alle quattro bande** |
| `#content-main` | 1189,84 · 949,84 · 821,84 · 773,84 | 1430 · 950 · 822 · **854** |

Dentro `content-main`, la riga di ricerca (100 · 100 · 108 · 108) e la striscia dei tab
(90 · 98 · 98 · 98) combaciavano: **tutto il delta stava nelle quattro card** del pannello
attivo.

| | kit | Figma (prima) |
|---|---|---|
| card a xs | 248 · 176 · 224 · 200 | 308 · 236 · 284 · 260 |

**+60 esatti su tutte e quattro.** Il conto chiude alla cifra: 4 × 60 = 240, il delta di xs.

## La property che non pilotava niente

Il 60 è un **`button-group/default` che il kit non ha**: le card di `glossario` sono titolo
+ paragrafo, senza CTA. E la property c'era ed era pure impostata giusta —
`has CTA#12604:0 = false` sulle 16 istanze della pagina — solo che **nessun nodo la
referenziava**: `componentPropertyReferences` sul `button-group/default` delle quattro
varianti di `simple/default` era `{}`.

Censimento prima di scrivere, camminando i 200 frame di pagina: **72 istanze vive su quattro
consumatori** — `assistenza-home` 20, `profilo` 20, `cerca-mappa-risultati` 16 (tutte
`cta=true`) e `glossario` 16 (**tutte `cta=false`**). E il kit concorda voce per voce:
`glossario` non ha CTA, gli altri tre sì. Quindi cablare la property era mirato **per
costruzione**, e la verifica lo conferma — le altre tre pagine non si sono mosse di un pixel
e le altezze totali sono scese di **esattamente 320**, cioè il Σ di `glossario`.

Dopo il cablaggio le card escono, senza toccarle, ai valori del kit:

| banda | kit | Figma |
|---|---|---|
| xs | 248 · 176 · 224 · 200 | **identico** |
| sm | 312 × 4 | **identico** |
| md | 240 × 4 | **identico** |
| lg | 216 × 4 | **identico** |

— comprese le naturali diverse a xs, dove `doEqualize` è spenta. *Il modello era già
giusto: a essere sbagliata era una sola referenza mancante.*

## Il `.row-space` del pannello attivo, e la riga congelata che se lo mangiava

Chiuse le altezze restava un difetto che nessun totale poteva vedere: **le card stavano 24px
troppo in alto** (a lg y 595 contro i 618,84 del kit), e il totale tornava lo stesso.

La causa è nel markup: il `<div class="row row-space row-fix row-group …">` del
`.tab-pane.active` porta il `margin-top` di `.row-space` (16 a xs·sm, 24 da md), che
**esce da `.tab-content`** (nessun padding, nessun bordo) e cade fra la striscia dei tab e
le card. In Figma non c'era.

Spostato: `paddingTop` sulla riga delle card, e in cambio la colonna perde il suo
`paddingBottom` (nel kit il `mb-3` di `.tab-content` cade **fuori** dal box della
`col-structure`). Somma invariata, posizioni corrette a tutte e quattro le bande:

| banda | y card kit | y card Figma |
|---|---|---|
| xs | 553,84 | **554** |
| sm | 535,84 | **536** |
| md | 592,03 | **592,19** |
| lg | 618,84 | **619** |

> ⚠ **A sm e md la riga delle card era `counterAxisSizingMode: FIXED`**, quindi il padding
> aggiunto non l'ha allungata: l'ha **schiacciata dentro**, e il totale è calato di 16 e 24.
> Con tutte e quattro le card in `FILL` verticale, portarla a `HUG` le avrebbe fatte
> collassare (in una riga `WRAP` se ogni figlio è `FILL` niente definisce l'altezza della
> linea). Il modello fedele è quello che il kit **scrive davvero**: `doEqualize` mette un
> `min-height` pari al massimo del gruppo su ogni pannello. Card in `HUG` + `minHeight`
> (312 · 240 · 216) e riga in `HUG`: totali di nuovo esatti, card ai valori del kit, e la
> scatola non è più congelata.

## Residui dichiarati

- **+0,16 alle quattro bande**: float.
- **La striscia dei tab mostra 21 lettere invece di 22.** Le voci sono `HUG` e Figma
  arrotonda in su la scatola di ogni TEXT (53 · 53 · 54 contro 52,83 · 52,42 · 53,64 del
  kit): su 22 voci l'arrotondamento accumula ~7px e la `V` non entra più nel ritaglio. È il
  pavimento già dichiarato per la paginazione — si chiuderebbe solo con 26 larghezze fisse
  frazionarie per banda, cioè 104 scritture per una lettera al bordo del taglio.
- **Il marchio del footer** è il grigio dichiarato (logo deprecato, censura voluta).
- La sottolineatura del breadcrumb è a **y 167 su entrambi i lati**; il testo è 1px più
  basso in Figma. Rasterizzazione.
