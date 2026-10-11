# Set 07 — stato dei tre aggiornamenti (08/10, quota Figma MCP esaurita)

Le scritture sono **tutte applicate** con una sola chiamata use_figma, che ha risposto senza errori.
Manca solo la verifica visiva dopo la scrittura e il riordino della SECTION 2883:35.

## Fatto
1. **Appuntamento in Ufficio Postale** (Home 2884:6270 · Duo chiuso 2884:6540 · Duo aperto 2884:6782): la card «Il tuo Ufficio Postale preferito» ora è
   «Prenotazione · MB601 · 08 Ott 2026, 15:30 (semibold) · VIA RENZO DE FELICE SNC 2 · Vai al dettaglio».
   Data e indirizzo sono cloni della descrizione della card «Abilita», inseriti nel Text Container sotto il codice.
   Solo testo: nessuna illustrazione, la card della versione non ha uno spazio per l'immagine. Card rinominata
   «Card · Prenotazione MB601 (appuntamento in Ufficio Postale)».
2. **Promo online** in «Potrebbe interessarti» (Home e Duo): 3 card: Hai un Conto o una Evolution? · Spedisci da casa in un attimo · Postepay Pay&Win. Titolo e descrizione nel Text Container,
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
- Home 07 `2884:6270`: card promo «Hai un Conto o una Evolution?» — il testo (6 righe) **finisce sopra la foto**
  («funzionalità esclusive» sovrapposto). Da correggere: allargare/allungare la card o spingere giù l'immagine; il testo
  non si accorcia. Controllare lo stesso nelle Duo 07. Il resto della Home è pulito, tab bar in fondo non coperta.
- Bacheca 07 `2885:22806`: rinascondere la promo Pay&Win (regola «Bacheca: nessuna promo»).

## Giro 08/10 sera (agente a0710) — FATTO
- Promo Home/Duo: 5 promo online in ordine (Evolution · Spedisci · Pay&Win · Poste Vita · PEC; le ultime due cloni);
  card allungate (Home 290→364, Duo 276→346) con banda foto in basso a misura costante: testo e freccia non toccano
  più la foto. La card Pay&Win (foto a tutta card) tiene le proporzioni (crop orizzontale ristretto).
- Bacheca 2885:22806: layout rivisto (tab segmentati sotto il titolo, «Seleziona» accanto ai controlli, barra
  flottante 3387:9789 con Filtra tondo + capsula «Cerca in posta in arrivo»; fila chip e campo in alto nascosti),
  promo Pay&Win nascosta, «• Eseguito» tolto dalla meta, minHeight 85 rimossi (spazi vuoti), altezza 827.
- Pallini al posto degli asterischi (prelogin e Carte: «•••• 1234»).
- Fondale Glass: due strisce «fondale · estensione…» (60 px) dentro il frame Home 2884:6274 che ritaglia.
- SECTION 2883:35: nessuna sovrapposizione (gap righe 130).
- Nota: la Bacheca Premium ha 6 messaggi (canone 07), non la lista lunga del 04.
- (decisioni coordinatore) Bacheca Premium allineata a CANONE.md: stessi 17 messaggi del 04 (Conferma Postagiro
  nascosta, 12 messaggi aggiunti). Pallini ≥28 px ridotti al 70%.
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
- Bacheca 2885:22806: card sotto ogni messaggio (r16, pad 12, fill #0B1324 72%, stroke bianco 16%), banner Pay&Dream compatto dopo il 4° messaggio, header uguale nella famiglia. Home: promo = Pay&Dream + «Fai un gesto d’amore» + 5 online, «La perfetta soluzione assicurativa» tolta; Abilita nascosta; «••••,•• €».
- Fili spenti 151, fili di luce 151 (14%). SECTION 2883:35 alta 4021.
- (coordinatore, privacy carte Zenit) Detail della pagina Carte: `.postepay-<tipo>` già su `variant=data-hidden`. Overview nella pila: istanza annidata `.amount-dark/.amount-light` portata a opacità 0 (nasconderla con visible=false faceva collassare la riga e spostava il logo Mastercard), sopra il testo «••••,•• €» (24/17, colore originale) e «Saldo disponibile»; carta + testi in un frame `Carta · Postepay` / `Carta · Postepay Evolution`. Nessun detach.
