# Android 07 Nazionale (SECTION 3303:41543 ↔ iOS 2883:37) — 08/10 notte, FATTO
Metodo: clone del frame iOS gemello nella SECTION Android al posto del vecchio frame, poi cromia Android
(status bar Pixel 8 / Pixel Fold e fori camera, tab bar Android con simboli Material Rounded, barra gesti), GLASS → BACKGROUND_BLUR
(10 sui controlli ≤56 px, 20 sulle card), luce «Neural Expressive» spostata nel Fondale, raggi del frame Android. Vecchi frame cancellati
(elenco completo in cancellati.json). Script: android/js/*.js. Render dopo: android/07/png/after/.
Nuovi id: Prelogin 3582:2626 · Home 3582:2929 · Operazioni 3583:30 · Bacheca 3585:30 · Patrimonio 3583:340 · Carte 3583:563 ·
Foldable chiuso 3585:35355 · aperto 3585:35750 · portrait 3585:36232 · laptop 3303:43899 (invariato, solo rinominato).
- Testi identici al gemello iOS (verifica REST), salvo glifi icona Material (account_balance_wallet della tab bar Android, check/more_vert/close in Bacheca).
- Bacheca M3 Expressive: segmented button (Messaggi selezionato con check), header con text button «Seleziona» + icon button
  more_vert/close tonali, floating toolbar 64 px (Filtra tonale 48 + campo «Cerca in posta in arrivo»).
- Riga tricolore (commento utente): tolta in Bacheca; in Carte spostata a metà fra carta e Operazioni (y 541); in Patrimonio 16 px
  sotto «Totale» e +14 px prima del grafico (frame 1324 → 1338).
- Foldable: tolti status/lente iOS dalla rail, rail sotto la status bar (59 chiuso / 50 aperto); portrait: header +24 (status bar 42),
  contenuto ricalibrato per rispettare la piega a 475.
- SECTION riordinata: titolo riga Duo a +120 dal Prelogin (2448), altezza 3995, nessuna sovrapposizione.
- Ritocco: Pwallet della tab bar Android = istanza remota Zenit `generali/navigazione/pwallet` outline s (key 128a4c…),
  24×24 centrata sul glifo precedente (portato a opacità 0, come su iOS), vettore e tratto 0,4 CENTER col colore delle icone sorelle.
