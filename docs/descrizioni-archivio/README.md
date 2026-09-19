# Archivio delle descrizioni tecniche dei componenti Figma

Dal 19/09 la descrizione di un componente in Figma è scritta **per chi lo sceglie**: appare
nell'elenco dei componenti quando si compone una pagina, quindi dice che cos'è il pezzo, quando si
sceglie quello e non un altro, e che cosa si può cambiare. Niente classi CSS, numeri di riga, date,
misure o cronologia delle decisioni.

Quello che c'era prima — ancore nel kit, misure dal DOM, verbali delle decisioni — non è perduto:

1. sta qui, per intero, un file per page, con il nome del set e il suo node-id;
2. dove esiste un template Code Connect, la parte che serve a chi scrive codice sta lì
   (`code-connect/**/*.figma.ts`, nei commenti in testa e accanto al markup emesso);
3. la cronaca delle decisioni sta in `DIARIO.md`, e le voci aperte in `RESIDUI.md`.

⚠ Questo è un **archivio**: fotografa il testo al momento della sostituzione e non viene aggiornato.
Per sapere che cosa è vero adesso si guarda il componente, non questo file.
