# `.content-multiwrap-pattern`: il ritaglio e' la POSIZIONE, non il fill (12/09, RESIDUI §84-b)

`set-dopo.png` — raster del set dopo la correzione, a scala 1 (1366×264 per quattro varianti
1334×28 impilate). E' la sola prova che regge per questo difetto: e' di sola posizione dentro un
frame che ritaglia, quindi nessuna altezza lo vede.

## Il modello

COMPONENT 1334×28 con `clipsContent: true`; dentro, un RECTANGLE alla misura NATURALE
dell'immagine — **3300×100** — con `scaleMode: FILL` e trasformazione identita'. A decidere che
cosa si vede e' `x`/`y` del rettangolo.

| variante | x | y | mostra | kit (`_base-element.scss:700-708`) |
|---|---:|---:|---|---|
| `bordo=top` | −983 | **0** | righe 0-27 | `background-position: center top` + `top: −28px` |
| `bordo=bottom` | −983 | **−72** | righe 72-99 | `background-position: center bottom` + `bottom: −28px` |

`−983 = (1334 − 3300) / 2`, cioe' il `center` orizzontale.

## La misura che prova che i due ritagli sono DIVERSI

Decodificando `bg-pattern-content-01-cyan.png` e `-02-cyan.png` (3300×100, RGBA8, non interlacciate)
e confrontando riga per riga le prime 28 con le ultime 28: **28 righe su 28 differiscono**, su
tutt'e due i pattern. L'asse `bordo` quindi DEVE produrre due immagini diverse, e le produce.

## Il difetto trovato

`pattern=01, bordo=top` stava a **y 3** invece di 0 — tre righe di scarto, con la sorella
`pattern=02, bordo=top` gia' a 0. Corretto.

## ⚠ Perche' §82-d lo dava per morto

Il diff che lo aveva dichiarato morto girava fino alle foglie e confrontava tipo, nome, scatola,
layout, fill, stroke, testo, `boundVariables` e `componentPropertyReferences` — **ma non `x`/`y`**,
che e' l'unico campo che porta la differenza. Un campo dimenticato in una firma non lascia un buco:
lascia un'uguaglianza.
