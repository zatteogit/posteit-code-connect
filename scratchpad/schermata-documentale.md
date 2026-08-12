# Schermata `documentale` — passi 1-3 (in corso)

Settima schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`,
`approfondimento`, `form-esito-01`. Σ|Δ| = 147,6 all'apertura.

## Passo 1-2 — testata, piede e primo blocco erano già esatti

Il kit ha **tre** blocchi `main > .content`. Testata (96·108·108·108), piede
(541·443·597·597) e `content-abstract` (238·214·253·281) **combaciano al pixel** su tutte e
quattro le bande — l'abstract lo deve alla correzione del `container` fatta al turno di
`approfondimento`.

| blocco | kit xs/sm/md/lg | Figma (prima) | Δ |
|---|---|---|---|
| `content-abstract` | 238 · 214 · 253 · 281 | uguale | **0** |
| `content (ricerca)` | 92 · 100 · 116 · 116 | 76 · 84 · 92 · 92 | **−16 · −16 · −24 · −24** |
| gap fra blocco 2 e 3 | 16 · 24 · 32 · 32 | **assente** | **−16 · −24 · −32 · −32** |
| `content (fogli informativi)` | 887,63 · 710,03 · 718,03 · 678,03 | 919,6 · 727,6 · 703,6 · 679,6 | **+31,97 · +17,57 · −14,43 · +1,57** |

I tre difetti si sommano esattamente ai `−0,4 / −22,4 / −70,4 / −54,4` di pagina — e a xs
si **annullavano quasi del tutto** (−16 −16 +31,97 = −0,03), che è il caso peggiore: una
schermata a Σ0,4 su una banda con tre difetti da decine di pixel ciascuno.

## Passo 3 — due chiusi, e non c'era niente da progettare

**Il blocco ricerca non aveva il `margin-top` di `.row-space`.** Nel kit il blocco vale
`row-space margin-top + pillola 60 + margin-bottom della pillola`, cioè
`16+60+16 · 16+60+24 · 24+60+32 · 24+60+32`. Il `margin-bottom` era già modellato come
`paddingBottom` del blocco; mancava il `margin-top`. Legato a
**`component/main/row-space/margin-top`** (16·16·24·24) — lo stesso token, sullo stesso tipo
di nodo, usato su `banner`.

**Il gap fra i due blocchi è il `margin-bottom` del secondo `.content`** (16·24·32·32), cioè
**`component/main/section/margin-bottom`**, che esisteva già con quei valori esatti. In
Figma è il `paddingTop` del blocco **successivo**: un nodo, un token, un ruolo — sommarlo al
`paddingBottom` del blocco precedente avrebbe messo due ruoli su un solo campo.

Esito: blocchi 1 e 2 a **delta 0 su quattro bande**.

## Aperto — il blocco 3, scomposto in tre pezzi

`content (fogli informativi)` = **tabs + titolo + pannelli**, e i tre sbagliano
indipendentemente:

| pezzo | kit xs/sm/md/lg | Figma | Δ |
|---|---|---|---|
| `row` dei tab | 89,84 · 97,84 · 97,84 · 97,84 | **87** a tutte le bande | −2,84 · −10,84 · −10,84 · −10,84 |
| `row` del titolo | 44 | **40** | −4 |
| `.panel-group` (accordion) | 713,78 · 528,19 · 536,19 · 496,19 | 752,6 · 560,6 · 536,6 · 512,6 | +38,82 · +32,41 · +0,41 · +16,41 |

Somma per banda: `+31,98 · +17,57 · −14,43 · +1,57` — cioè esattamente il residuo del
blocco. I due piccoli (tab e titolo) sono costanti e quindi facili; il terzo è l'accordion e
va misurato voce per voce.

> **La riga dei tab in Figma è 87 a tutte e quattro le bande, il kit la dà 89,84 a xs e
> 97,84 da sm.** Non è una variante che manca: è una famiglia che non risponde al
> breakpoint. Da verificare con `scatti.mjs` prima di correggere l'istanza.
