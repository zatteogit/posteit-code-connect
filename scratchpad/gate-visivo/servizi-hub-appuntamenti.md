# Sezioni: Servizi online · Hub content · Gestione appuntamenti

Confronto kit (sinistra, verità) ⇄ Figma (destra) su 54 riquadri: servizi-online-pagamenti
(13), servizi-online-spedizioni (14), hub-indice (8), hub-scheda (13), appuntamenti-home (6).

## Testata e piede

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| media | tutte, tutte le pagine | footer, riga social | 5 icone corrette: Facebook, X, **LinkedIn** ("in"), YouTube, Instagram | LinkedIn sostituito da un glifo generico/sbagliato (non il logo "in"); resto corretto |
| media | tutte, tutte le pagine | footer, blocco "Crescere sostenibili" | bollino tondo tricolore + testo "Per un 2030 a zero emissioni" | assente, sostituito da un placeholder ⊗ dichiarato |
| bassa | tutte, tutte le pagine | header, voce utente anonimo | etichetta "Area personale" (minuscolo) | "Area Personale" (maiuscolo) — testo diverso |

Nota: lo stato "utente loggato" dell'header (campanella con badge, avatar) è trattato
sotto Gestione appuntamenti, perché lì il kit lo usa davvero e altrove no.

## Servizi online — Pagamenti (serv-online-pagamenti)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | xs/sm/md/lg | hero immagine | illustrazione (persona al laptop con icone di spunta) | foto stock di una donna col telefono — stessa foto riusata anche su "spedizioni" |
| alta | xs/sm/md/lg | CTA sotto il hero | "Accedi" | "Acquista online" — testo non pertinente (è un pagamento, non un acquisto) |
| media | xs/sm/md/lg | icona card "Scegli cosa pagare" | icona documento su cerchio azzurro | icona telefono su cerchio viola, identica su tutte le card |
| media | xs/sm/md/lg | banner promozionale | immagine "RC Auto" | immagine placeholder generica "YELLOW CAMPAIGN" |
| media | xs/sm/md/lg | CTA/link del banner promo | "Scopri l'offerta" | "+ Lorem" / "→ Link href" — segnaposto di default non sostituiti |
| bassa (da verificare) | xs | card "Scegli cosa pagare", testo | va a capo su 2 righe | va a capo su molte più righe (colonna più stretta) |

## Servizi online — Spedizioni (serv-online-spedizioni)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | solo sm | blocco fra paragrafo intro e sezione "Spedisci" | assente | compare un blocco extra: checklist a 4 punti + riquadro prezzo "7,00€/8,99€ Lorem ipsum dolet" + CTA "Acquista online" — non presente nel kit né in Figma alle altre bande |
| alta | xs/sm/md/lg | hero immagine | foto uomo col pollice in su e un pacco | stessa foto donna col telefono usata su "pagamenti" |
| media | xs/sm/md/lg | CTA card "Un pacco" | "Button label" / "Lorem ipsum" (segnaposto proprio del kit) | "+ Button" / "Button" — stringhe diverse da quelle del kit |
| media | xs/sm/md/lg | icona card "Un pacco" | icona documento su cerchio azzurro | icona telefono su cerchio viola (stesso pattern di "pagamenti") |
| media | xs/sm/md/lg | banner promozionale | "RC Auto" | "YELLOW CAMPAIGN" (stesso pattern di "pagamenti") |

## Hub content — Indice (hub-indice)

**CHIUSA il 25/08/2026.** Cancello visivo eseguito a scala 1 su xs/sm/md/lg;
altezze Figma **2611,2813 / 1907,25 / 1769,25 / 1811,25**, coincidenti col
render del kit.

- le prime tre card non mostrano più CTA, come `cards-reactive-01.html`;
- le ultime due rendono `Vieni in Poste →`, collegando il testo alla property
  `heading` e usando l'icona trailing;
- la fascia `Tutti / Consigliati`, prima composta da placeholder vuoti, usa ora
  due istanze reali `link/lever` negli stati active/enabled;
- immagini, ordine, testi, griglia responsive e spaziature coincidono. Resta
  ammesso il solo segnaposto asset del marchio di sostenibilità nel footer,
  sistemico nella library e già dichiarato dal cancello.

## Hub content — Scheda (hub-scheda)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | xs/sm/md/lg | blocco "Consiglio 1" (giallo, con illustrazione e frecce) | presente | **assente del tutto** — confermato il sospetto "content-hero-double-01" mancante a ogni banda |
| alta | xs/sm/md/lg | dopo "Video - Basic" | nessun blocco | compaiono due blocchi extra "Condizioni generali di servizio" con bottoni "Scarica"/"Scarica di nuovo", non presenti nel kit |
| media | md/lg | breadcrumb | "Home privati → Hub Content" | "Home privati / Livello → Foglia" — etichette segnaposto non sostituite |
| media | xs/sm/md/lg | sotto "Video - Basic" | link "📄 Trascrizione del video" | assente |
| media | xs/sm/md/lg | contenitori di "Alessandra Rossi", "Titolo Articolo", "Video - Youtube", "Video - Basic" | riquadri bianchi con bordo/radius visibili | stesso contenuto senza bordo/contenitore visibile, testo continuo |

## Gestione appuntamenti — Home (appuntamenti-home)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | xs/sm/md/lg | header, stato utente | loggato: campanella con badge rosso + avatar iniziale "P" + nome "Pierferdinando" (da sm) | sempre anonimo: icona account generica, "Area personale/Area Personale" |
| media | xs/sm/md/lg | card "Hai bisogno di assistenza?" | 3 card distinte: "Lorem →" (icona telefono viola), "Chatta →" (icona chat verde), "Scrivi →" (icona matita arancione) | tutte e 3 mostrano l'etichetta segnaposto identica "Card simple icon" con la stessa icona telefono viola |
| bassa | xs/sm/md/lg | icona nella card "Nell'ufficio postale selezionato"/"ROMA EUR" | icona orologio 🕐 | icona calendario |
| bassa | xs/sm/md/lg | avatar consulente | cerchio giallo | cerchio viola |

## Corretti

- Ordine e presenza dei blocchi principali (titolo, sottotitolo, sezioni) corretti su
  tutte e cinque le pagine, a tutte le bande, salvo le eccezioni sopra elencate.
- Card "Un pacco"/"Elementum": struttura (titolo + testo) e disposizione a griglia
  responsive (1/2/3 colonne per xs/sm/md-lg) coerenti col kit.
- Sezione "Scopri di più" (accordion Tempi/Prezzi/Formati/Rimborsi/Giacenze/
  Monitoraggio/Documenti): struttura e testo corretti su entrambe le pagine
  servizi-online, a tutte le bande.
- Footer: struttura a colonne (L'azienda / Area personale / Assistenza-Accessibilità /
  Altri siti / Canali da md) e contenuto dei link corretti su tutte le pagine e bande.
- Sezione "Hai bisogno di assistenza?" (appuntamenti-home): struttura a card e
  layout responsive coerenti col kit.
- "Video - Basic": stessa disposizione (titolo + player) su hub-scheda a tutte le
  bande, a parte il link trascrizione mancante (vedi sopra).
- Breadcrumb corretto ("Home privati → Paga Online" / "Home privati → Spedisci
  Online") su servizi-online a md/lg.

## Da verificare misurando

- Blocco "Video - Youtube" (hub-scheda): nel kit appare vuoto/bianco (nessun player
  disegnato) a tutte le bande, mentre in Figma mostra un placeholder nero con
  pulsante play. Potrebbe essere un difetto reale del kit oppure un artefatto della
  cattura (embed YouTube non caricato per assenza di rete): va confermato leggendo
  il DOM con rete attiva prima di considerarlo un divario da correggere.
- Card "Scegli cosa pagare" a xs (pagamenti): il maggior wrapping del testo in
  Figma rispetto al kit (6 righe contro 2) va misurato — potrebbe dipendere da un
  padding/larghezza di colonna diversi, non necessariamente dall'icona più grande.
- Colore dell'avatar del consulente in appuntamenti-home (giallo nel kit, viola in
  Figma): confermare se esiste un token dedicato o se è un valore libero da correggere.
