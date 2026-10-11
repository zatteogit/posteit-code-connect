# Commenti utente 08/10 17:32–18:57 — stato (punti 1–6 di CANONE.md, punto 7 escluso)
Lavoro, script e render in `rollout/c1857/` (before/ = JSON REST prima, rb/ = render prima, ra/ = render dopo).
1. Pile Pwallet (11 prelogin): card davanti con DROP_SHADOW y−4 b16 nero 14% (chiare) / 30% (scure) + INNER_SHADOW y1 r0
   bianco 65%/28% (filo di luce in alto) sul nodo che dipinge; card dietro con un riempimento nero 5%/10% aggiunto in cima.
   Coppie: Raccomandata→Prenotazione, Postepay→Evolution/Green, Patente→…→Codice fiscale. Nessun livello nuovo.
2. Pagina Carte (11): le istanze `detail/*` non hanno logo in nessuna variante (data-hidden/data-visible/cvv): scambiate
   (swapComponent, niente detach) con le overview Zenit (Evolution 255f68…, Postepay 6f16d9…, Green ec795c…) alla stessa
   larghezza: logo + «****1234»; saldo DENTRO la carta nascosto (opacità 0 sull’istanza .amount-*, correzione del coordinatore): restano logo, ****1234 e circuito; il saldo vero sta sotto la carta. Spariti «Mostra» e «CVV2/CVC2». Pwallet del prelogin invariato.
3. Bacheche glass (04–11): gap lista 12, altezza minima uguale (85; 86 in 04; 92 in Peanuts), contenuto centrato;
   05/06/07/10 card col vetro delle card Home (#0b1a3a 20% / 05 #999999 17%, filo bianco 14%). Peanuts: contenitore,
   schermata (1958→2238), fondale e barra flottante adeguati.
4. Ticket 3D: 46 istanze, tutte asset 3490:49 (crop come l'asset), 71×100 (proporzione dell'asset: 96×100 la deformerebbe),
   specchiato, a filo del margine destro della card e centrato sul blocco testo. 6 doppioni «ticket editoriale» cancellati
   (c1857/cancellati.json). Demo navigazione non toccate (punto 7).
5. Separatori: Patrimonio Giallo 4 filetti #ececee → nero 8%. Bacheche piatte 01/02/03: tolto il filetto sotto il banner
   e quello del messaggio sopra (bordi inferiori a 0).
6. Carte su fondo dello stesso colore: Postepay gialla su giallo (Carte 01, 04, 09 e Pwallet del prelogin 09): ombra y4 b16
   nero 12% sull'istanza + contorno interno 1 px nero 8% sul nodo `.postepay-fisica`.
Verifica: render REST dopo su 118 schermate, nessuna sovrapposizione/sbordo nelle SECTION.
