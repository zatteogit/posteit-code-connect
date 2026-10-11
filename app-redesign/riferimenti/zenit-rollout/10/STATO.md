# Set 10 — stato dei tre aggiornamenti (08/10, quota Figma MCP esaurita)

Le scritture sono **tutte applicate** con una sola chiamata use_figma, che ha risposto senza errori.
Manca solo la verifica visiva dopo la scrittura e il riordino della SECTION 2883:37.

## Fatto
1. **Appuntamento in Ufficio Postale** (Home 2884:8388 · Duo chiuso 2884:8717 · Duo aperto (pannello destro) 2884:9022): la card «Il tuo Ufficio Postale preferito» ora è
   «Prenotazione · MB601 · 08 Ott 2026, 15:30 (semibold) · VIA RENZO DE FELICE SNC 2 · Vai al dettaglio».
   Data e indirizzo sono cloni della descrizione della card «Abilita», inseriti nel Text Container sotto il codice.
   Solo testo: nessuna illustrazione, la card della versione non ha uno spazio per l'immagine. Card rinominata
   «Card · Prenotazione MB601 (appuntamento in Ufficio Postale)».
2. **Promo online** in «Potrebbe interessarti» (Home e Duo): 2 card: Hai un Conto o una Evolution? · Spedisci da casa in un attimo. Titolo e descrizione nel Text Container,
   descrizione resa visibile dove era nascosta. Immagini e CTA a freccia della versione invariate.
3. **Icona Pwallet**: tutte le 14 istanze (tab bar e barre laterali Duo) portate da 22 a 24 px e ricentrate;
   tratto CENTER di 0,4 px sul vettore, stesso colore del fill. Resta outline s, istanza remota.

## Resta da fare (alla ripresa della quota)
- Screenshot di verifica di Home e Duo: card attività più alta (+2 righe), promo con testi lunghi
  dentro card di altezza fissa, peso dell'icona.
- Controllare che la Home (altezza fissa, tab bar assoluta in fondo) non vada sotto la tab bar dopo la crescita
  della card attività. Se serve, allungare la Home e rieseguire il riordino della SECTION (righe a distanza ≥120,
  nessuna sovrapposizione).
- Nelle Duo l'aumento d'altezza sta sotto la piega o è ritagliato dalla scocca: da verificare a vista.

## Verifica del coordinatore via REST (08/10 sera)
- Home 10 `2884:8388`: pulita — appuntamento, Abilita, promo online (2 card) e tab bar senza sovrapposizioni.
- Bacheca 10 `2885:50980`: rinascondere la promo Pay&Win (regola «Bacheca: nessuna promo»).

## Giro 08/10 sera (agente a0710) — FATTO (allineato al canone 07)
- Nomi/dati: Antonella → Francesca Romana (prelogin, Home, Duo), 284.867,22 → 256.786,78; Conti 112.912,55;
  Carte 1.874,23; Risparmio 43.000,00; Patrimonio pagina con valori/percentuali del 07 e archi della ciambella copiati
  dal 07; Carte 1.874,23.
- 5 promo online (Home 2884:8388 e Duo); card 360→379 (Duo 342→360) perché il testo dell'Evolution toccava la foto.
- Bacheca 2885:50980: layout rivisto come 07 (barra flottante 3390:9850), promo nascosta, «Eseguito» doppio tolto,
  minHeight rimossi. Pallini. Strisce fondale nella Home. SECTION 2883:37 riga Duo spostata +27, altezza 4076.
- Non fatto: la card «Hai ancora molto da scoprire» manca nel pannello sinistro del Duo aperto (nel 07 c'è): il
  pannello finisce a «Mostra altro» a ridosso della piega, non c'è spazio.
- (decisioni coordinatore) Bacheca Premium allineata a CANONE.md: stessi 17 messaggi del 04 (Conferma Postagiro
  nascosta, 12 messaggi aggiunti). Pallini ≥28 px ridotti al 70%.
- Duo aperto, pannello sinistro: card «Hai ancora molto da scoprire · Tutto il mondo Poste» riaccesa (2884:9093), spazi
  verticali stretti (gap 8–10, padding tessere 8), contenuto da y 136, «Mostra altro» finisce a 654/669.
- (commenti utente, secondo giro) Bacheca a righe piatte come WIP 1394:2667/2063 (niente card/vetro, filetto 1 px in
  basso, padding 16, gap 16; scura su 07/10, chiara su 08/09). Prelogin: nelle pile «A portata di mano» e «Documenti
  personali» solo la card davanti resta vetro, quelle dietro superficie piena 94% + filo di luce in alto, senza blur.
  Header Home e «Personalizza» controllati: ok. Duo aperto: «Nascondi saldo» del pannello sinistro aveva fill a
  opacità 0 (anche sul 07 e sul 08): reso visibile.

## Giro 08/10 notte (agente sera0710) — FATTO
- Carte: istanze dei componenti ufficiali Zenit Asset App importati per key — nelle pile del Pwallet Postepay standard (6f16d99b…) dietro ed Evolution (255f6830…) davanti; nella pagina Carte i detail attivi (Evolution 5cb85a0c…, Postepay 99d14b12…). Carte vecchie cancellate. Limite: i componenti non hanno testi modificabili (scritte vettoriali), quindi la Evolution di overview mostra «500,00 €» e «****1234» e il detail «9876/5876»: la privacy «••••,•• €» non si può applicare dentro la carta. Tolta la riga saldo duplicata sotto la pila.
- Ticket 3D (asset 3490:46, immagine chiara/scura per versione) in tutte le card Prenotazione: prelogin, Home, Duo chiuso, Duo aperto.
- Pagina Carte: niente «•••• 1234» ripetuto.
- Passata strutturale (STRUTTURA.md) su telefono e Duo (chiuso, aperto, portrait): livelli nascosti cancellati (elenco in cancellati.json), radice auto-layout VERTICAL con Fondale ABS bloccato + Contenuto + overlay ABS, nomi italiani dei moduli; render REST prima/dopo: differenze 0–0,9% (antialias). Non ristrutturati: Duo laptop e Demo (fuori perimetro schermate).
- Ricetta vetro (RICETTA_VETRO.md): fili LINEAR_BURN a blur 0 spenti (visible=false) e filo di luce INSIDE 1 px sul Fill + Shadow; card messaggi della Bacheca con GLASS Apple (0,7/30/0,2/0,2/0,25/0°/frost 6). Il frost 16 delle card esistenti è lasciato com’è, come sui set 04–06.
- SECTION riordinata: titolo riga Duo a +120 dal telefono più alto, etichette allineate, guide piega a +475, nessuna sovrapposizione, altezza = fondo + 80.
- Bacheca 2885:50980 a card come 07, banner Pay&Dream dopo il 4°. Home: promo come 07, «La perfetta soluzione assicurativa» tolta; «distanza?»: gap fra i moduli della Home portato a 40 (consulente → Le tue attività ora come gli altri stacchi), Home 2221.
- «check sfondi» prelogin 10: le card del Pwallet (cashback 3369:9617, Operazioni a sportello 3364:29101, Prenotazione 3364:29112, Inquadra QR 3364:29140, Postepass 3364:29222) da bianche piene a vetro della Home 10 (Fill + Shadow 20% + Glass Effect clonati da 2884:8579/8580), testi bianchi e link #DBE8FF; la card dietro della pila senza GLASS (pila: solo la davanti è vetro).
- Filo tricolore 2886:61434 riportato a chiudere la copertina gialla (y 333), era finito a metà pagina dietro ai documenti.
- Duo aperto 2884:9022: icona Libretti presente. Carte 10 «fix taglio»: griglia Operazioni 2×2 (la 4ª tessera era tagliata).
- Fili spenti 120, fili di luce 120 (14%). SECTION 2883:37 alta 3995.
- (coordinatore, privacy carte Zenit) Detail della pagina Carte: `.postepay-<tipo>` già su `variant=data-hidden`. Overview nella pila: istanza annidata `.amount-dark/.amount-light` portata a opacità 0 (nasconderla con visible=false faceva collassare la riga e spostava il logo Mastercard), sopra il testo «••••,•• €» (24/17, colore originale) e «Saldo disponibile»; carta + testi in un frame `Carta · Postepay` / `Carta · Postepay Evolution`. Nessun detach.
