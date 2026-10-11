# Android set 04 — stato (08/10 notte) — COMPLETATO
Metodo: ogni schermata Android = clone del gemello iOS (riferimento finito) messo al posto del frame Android, poi
androidizzato. Script: `../w456/js/lib_all.js` (transplant, transplantFold, buildBacheca, reorder). Render prima in
`before/`, dopo in `../w456/t/`. Frame vecchi cancellati: `cancellati.json`.
- Status bar iOS → status bar Android della versione (Pixel 8 50 dp / Pixel Fold esterno e interno); Home indicator →
  barra gesti Android; tab bar → Bottom Bar Android della versione con icona Pwallet remota Zenit (generali/navigazione/
  pwallet, outline s, key 128a4c…), glifo Material Tab 3 a opacità 0 (come iOS).
- Vetro: GLASS → BACKGROUND_BLUR (20/10/6 per misura), riflesso a gradiente della versione sui «Fill + Shadow», fili
  LINEAR_BURN spenti, filo di luce bianco INSIDE (14% scure / 60% chiare) dove mancava. Luce «Neural Expressive» nel Fondale.
- Bacheca M3 Expressive: top app bar (arrow_back · Bacheca · «Seleziona» text button), pulsante segmentato
  Messaggi ✓ / Documenti e contratti, lista card iOS invariata con banner Pay&Dream dopo il 4°, floating toolbar 64 dp
  (Filtra «tune» + campo «Cerca in posta in arrivo»).
- Foldable: chiuso (rail sotto la status bar), aperto (+20 contenuto, rail 52), portrait (+24 header e contenuto),
  laptop (fascia data a 50). SECTION riordinata come iOS (riga Duo +116, altezza 4021); etichette aggiornate.
- Verifica REST: testi visibili identici al gemello iOS su 10/10 schermate (salvo 9:41 e i due simboli SF dell'header
  iOS della Bacheca); 0 livelli nascosti; 0 sovrapposizioni/sbordi nella SECTION; nomi automatici ai primi 4 livelli:
  erano solo i 4 «Vector» della status bar Android per frame, rinominati «Glifo» (120 nodi) → 0.
