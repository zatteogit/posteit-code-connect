# Fotografia live delle schermate chiuse — 25/08/2026

## Perimetro

- Figma: page `Pagine di esempio`, file `h5vaYJomRGgEPKXR1LsfYu`.
- Solo schermate giudicate chiuse sui numeri: **46 pagine × 4 bande = 184 frame**.
- Il kit non è stato rifotografato: è il riferimento invariato e non è stato toccato.

## Esito della fotografia

- I 184 PNG live sono in `scratchpad/fotografia-chiuse-2026-08-25/figma/`.
- Nomi: `<pagina>-xs.png`, `<pagina>-sm.png`, `<pagina>-md.png`, `<pagina>-lg.png`.
- Completezza verificata: **184 attesi, 184 presenti, 0 mancanti, 0 extra**.
- Integrità verificata: **184 PNG leggibili, 0 corrotti**.
- Dimensioni verificate contro i metadati restituiti dall'export Figma: **184/184 coincidenti**.
- Peso complessivo: **94.268.343 byte**.

La fotografia geometrica atomica dell'intera page è stata rilevata il
`2026-08-25T12:11:03.785Z`: **50 tavole, 200 frame, 0 overflow**. Il confronto con
`scratchpad/ciclo-schermate/figma-altezze.json` non ha trovato differenze: il dump
locale delle altezze era già allineato alla resa live.

## Esito della rivalidazione

Il 25/08 la fotografia è stata anche riletta integralmente contro il kit invariato,
alle quattro bande. Il vecchio stato delle 46 chiuse storiche è stato quindi sostituito
da un giudizio corrente:

- **17** riaperte dal cancello numerico;
- **29** arrivate al cancello visivo;
- tra queste, **7** restano chiuse e **22** vengono riaperte;
- stato complessivo delle 50 schermate: **7 `✅`**, **43 `⬜`**, **0 `✅⚠`**.

Le sette chiuse verificate sono `approfondimento`, `banner`, `form-02`,
`form-esito-01`, `hub-indice`, `cerca-mappa` e `login`.

La fonte locale è `tools/gate/tavola_stato.py`; la tavola Figma
`STATO — ciclo per schermata` è stata rigenerata con 52 righe per colonna,
`Delta` in `WIDTH_AND_HEIGHT` e margini della sezione pari a 80 px. La verifica
separata ha contato 7 chiuse, 43 aperte e nessuna riga in attesa di gate.

Il dettaglio motivato e gli artefatti del confronto sono in
`scratchpad/validazione-chiuse-2026-08-25.md`.
