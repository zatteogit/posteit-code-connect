# Schermata `cerca-mappa-risultati` — apertura (16/08)

Prima aperta della fascia col form dopo `cerca-risultati`. **Σ 940**, delta
**−97 / +355 / +347 / −141** (kit 1948,02 · 1470,02 · 1650,02 · 1670,02).

## La pagina è un blocco solo, e la testa combacia già

Il kit ha **un unico** `main > .content` (`display-pop`), quindi tutto il delta di pagina è
dentro. Dentro, due righe:

| | kit xs · sm · md · lg | Figma | Δ |
|---|---|---|---|
| **riga 1** — `row.mt-4.mt-sm-6.mb-1.mb-sm-3` (titolo + searchbar) | 186 · 214 · 216 · 236 | 186 · 214 · 216 · 236 | **0 · 0 · 0 · 0** |
| **riga 2** — `row.row-space` (filtri + risultati) | 1069,02 · 649,02 · 665,02 · 665,02 | 988 · 1020 · 1036 · 548 | **−81 · +371 · +371 · −117** |

> **Il blocco è uno e le righe sono due: la scomposizione costa una sonda e dimezza il
> problema.** La riga della ricerca è già esatta a tutte e quattro le bande — 236 a lg
> compreso, dove il titolo è `h2.h1.content-heading` (48/56) e non tocca la rampa cross.
> Tutto il lavoro sta nella seconda riga.

## La firma della seconda riga

Figma rende **1020 a sm e 1036 a md**, cioè quasi lo stesso valore di xs (988), mentre il kit
scende a **649/665**. E a lg Figma è **548** contro 665.

L'ipotesi da verificare per prima — non ancora provata — è che le card dei risultati
(`col-sm-6 col-md-6`, `panel panel-cards`) **non rifluiscano a due colonne da sm** in Figma e
restino impilate come a xs; a lg invece manca qualcosa, perché 548 è più corto del kit.

⚠ Da capire prima di toccare: il kit dà `col-md-10 col-md-push-1 col-structure p-0`, e la
colonna misura **41,02 a sm** contro **665,02 a md e lg**, con la riga a 649/665 in entrambi i
casi. Cioè a sm la colonna **non contiene** l'altezza della riga e da md sì: c'è una regola su
`.col-structure` (o un float che esce) che cambia chi porta l'altezza. Va letta
(`CSS.getMatchedStylesForNode`) prima di modellare, perché decide se in Figma la struttura è
una colonna o due.

## Fatti del kit già misurati, da non ri-derivare

- `.row.row-space` ha `margin-top` **16 · 16 · 24 · 24** — è l'utility di 53 file, già
  modellata da `component/main/row-space/margin-top`.
- La riga 1 porta `mt-4 mt-sm-6 mb-1 mb-sm-3`; in Figma è resa col `paddingBottom` del frame
  riga (4 a xs, 16 da sm) e il `paddingBottom: 40` del blocco.
- Il titolo è `h2.h1.content-heading text-center mb-lg-3`: **28 · 28 · 36 · 48** — la rampa
  `.h1`, non quella cross, ed è per questo che la riga 1 è già a delta 0.
