# `scheda-default` — aperta il 21/08

La pagina più grande del file (16.254 a xs, 19 blocchi) e mai aperta prima. Come `brand`,
**tutti i blocchi sono già a delta zero**:

| | xs | sm | md | lg |
|---|---|---|---|---|
| Σ\|Δ\| dei 19 blocchi | 0,05 | 0 | 0 | 0,01 |

Diff a blocchi 8×8 a xs: **12,11 %** — più basso di `brand` (20 %) non perché sia più fedele,
ma perché è meno densa di testo per pixel. *La percentuale non è confrontabile fra pagine di
densità diversa: dice dove guardare, non dà un voto.*

## Il blocco prezzo: il totale giusto con le righe nel posto sbagliato

Ordinando le 289 regioni di diff per gravità, la prima è il blocco prezzo dell'advantage.

| voce | kit (rel. allo spec) | Figma prima | dopo |
|---|---|---|---|
| `price-info` | 4 | 4 | 4 |
| `price-detail` | 32 | 32 | 32 |
| `discount` | **70** (xs) · **74** (lg) | 78 · 82 | **70 · 74** |
| `price-subinfo` | **98** · **102** | 106 · 110 | **98 · 102** |
| altezza dello spec | 134 · 138 | 134 · 138 | 134 · 138 |

> **Il totale era esatto e due righe su quattro erano nel posto sbagliato.** Figma aveva 8 di
> troppo fra `price-detail` e lo sconto (un `paddingBottom: 8` che nel kit non si vede: il
> `margin-bottom` di `.price-detail` è coperto dal `margin` dell'`inline-block`, e l'unico
> spazio reso è quello dell'inline-block — `my-1` = 4 a xs, `mt-sm-2` = 8 da sm) e 8 di meno in
> coda (manca il `margin-bottom: 8` di `.price-subinfo`). I due si annullavano, quindi
> **nessuna misura di altezza poteva vederlo**: la scatola è 134 in entrambi i casi.

La correzione è un **trasferimento** — 8 da `price-detail` a `price-subinfo` — quindi
**invariante per costruzione**: l'altezza di ognuna delle 8 varianti è identica prima e dopo, e
le 200 bande di pagina non si muovono di un millesimo. È la forma sicura per toccare un
componente condiviso da undici schermate chiuse (a01–a06, b01–b05, scheda-default).

> Il nono valore del set (`type=level`) non ha né `price-detail` né `price-subinfo`: la guardia
> lo salta invece di inventargli una firma.

## Chiuso anche

La freccia del `<select>` di «Come attivarla», che qui **mancava del tutto** (v.
`scratchpad/schermata-brand.md`).

## Da guardare ancora

Le altre regioni in cima alla classifica sono spostamenti sub-pixel (l'illustrazione del
wizard, ~4px in orizzontale) e antialiasing di testo: vanno misurate prima di chiamarle difetti.
