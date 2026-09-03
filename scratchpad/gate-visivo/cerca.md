# Sezione Cerca

Confronto kit ⇄ Figma sulle pagine `cerca`, `cerca-mappa`, `cerca-mappa-risultati`,
`cerca-risultati`, `cerca-risultati-luoghi`, `cerca-spedizioni` (bande xs/sm/md/lg).
62 riquadri esaminati, tutti quelli elencati in `cerca.lista`.

## Header e footer

Header (menu, ricerca, area personale, TG Poste, breadcrumb ambiti) e footer
(colonne di link, accordion mobile, social) coincidono su tutte le bande e su
tutte le pagine — nessun difetto proprio dei due componenti.

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ASSET | xs/sm/md/lg, tutte le pagine | footer, badge "Crescere sostenibili" | logo + claim "Per un 2030 a zero emissioni" in basso a sinistra, sopra il copyright | badge assente su ogni pagina/banda esaminata |

## Difetti che valgono su più pagine

| gravità | banda/e | blocco | kit | figma | pagine |
|---|---|---|---|---|---|
| CONTENUTO | xs/sm/md/lg | bottoni azione sulle card risultato | etichette reali ("Dettaglio", "Spedisci online", "Scopri di più") | etichetta letterale generica "Button" su entrambi i bottoni ("+ Button" / "→ Button") | cerca-mappa-risultati, cerca-risultati |
| STRUTTURA | xs/sm/md/lg | bottoni azione sulle card mappa-risultati | pillola outline "Dettaglio" + bottone rotondo solo-icona "+" | pillola piena "+ Button" + link testuale "→ Button" (forma diversa, non solo etichetta) | cerca-mappa-risultati |
| CONTENUTO grave | xs/sm/md/lg | link/card con icona | etichetta reale ("Elementum", "Lorem", "Scrivi", "Vieni in Poste") | nome del componente lasciato in chiaro: "Card simple icon" | cerca-risultati (blocco Elementum), cerca-spedizioni (Hai bisogno di assistenza?) |
| STRUTTURA | xs/sm/md/lg | blocco "Aiutaci a migliorare" | variante "Partecipa al sondaggio" (illustrazione persona seduta, CTA "Partecipa") | variante sbagliata "Risparmia tempo!" (illustrazione con orologio, CTA "Accedi") | cerca-risultati, cerca-spedizioni |
| CONTENUTO | xs/sm/md/lg | card "Risultati"/"Risultati Correlati" | badge "3% di cashback", elenco puntato con voci reali, prezzo "A partire da 9,00€ (iva inclusa)" | badge/elenco/prezzo lasciati lorem ipsum ("Lorem ipsum dolet sicut amet sint simplicitur", "Advantage 7,00€ / 8,99€ / Lorem ipsum dolet") | cerca-mappa-risultati (solo badge cashback), cerca-risultati |
| ASSET | xs/sm/md/lg | foto card "Risultati"/"Risultati Correlati" | foto coerente col contenuto (coppia col laptop) | stessa foto generica (donna con ombrello blu) ripetuta identica su ogni card, anche dove il kit non ha immagine | cerca-risultati |

## cerca (pagina base)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ASSET | xs/sm/md/lg | immagine banner "Poste Guidare Sicuri" | foto campagna reale (persone + lettere gialle "RC AUTO") | placeholder generico "YELLOW CAMPAIGN" (etichetta gialla) |
| STRUTTURA | xs/sm/md/lg | indicatore carosello sotto il banner | due pallini (bianco/blu attivo) | assente |

Per il resto (titolo "Cosa stai cercando?", campo ricerca, blocco "Link utili")
la resa coincide su tutte le bande.

## cerca-mappa

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| — | xs/sm/md/lg | embed mappa | mappa reale (tile OSM/Google) | segnaposto dichiarato "SEGNAPOSTO — embed cartografico" | 

Scelta dichiarata (non è un difetto, vedi istruzioni): lo spazio occupato è
coerente fra kit e Figma a tutte le bande. Filtri (pillole), campo ricerca,
legenda pin sotto la mappa: corretti.

## cerca-mappa-risultati

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| CONTENUTO | xs/sm/md/lg | badge "3% di cashback" sulle card 1 e 3 | presente | assente su tutte le card |
| CONTENUTO/STRUTTURA | xs/sm/md/lg | bottoni card (vedi tabella comune) | "Dettaglio" + icona "+" | "+ Button" / "→ Button" |

Il resto (titolo card "T-shirt Pro N", categoria/distanza, indirizzo, pillole
filtro con stato attivo) coincide.

## cerca-risultati

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| CONTENUTO | xs/sm/md/lg | card principale "Conto bancoposta Base" | elenco puntato reale, prezzo "9,00€ (iva inclusa)", bottoni "Spedisci online"/"Scopri di più" | lorem ipsum, prezzo "Advantage 7,00€/8,99€", "+ Button"/"→ Button" (vedi tabella comune) |
| ASSET | xs/sm/md/lg | foto card principale e correlate | foto coppia col laptop | foto donna con ombrello, ripetuta su ogni card (vedi tabella comune) |
| CONTENUTO grave | xs/sm/md/lg | blocco "Elementum" | titolo "Elementum" | titolo sostituito da "Card simple icon" (nome componente) |
| STRUTTURA | xs/sm/md/lg | "Aiutaci a migliorare" | variante sondaggio | variante login "Risparmia tempo!" (vedi tabella comune) |

Struttura "Risultati" → "Risultati Correlati" → "Mostra altri" → "Aiutaci a
migliorare" presente e nell'ordine giusto su entrambi i lati.

## cerca-risultati-luoghi

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA grave | xs/sm/md/lg | sezione "Lorem Ipsum" (risultati) | elenco luoghi: pin "PT", indirizzo "Viale America 3/a - Roma (RM)", "Ufficio Postale - 552m", bottone "Dettaglio" ×4 | componente completamente diverso: tabella di quotazione fondi ("BancoPosta MIX 3 - Classe A", Valore quota, Valore giorno precedente, Valore in patrimonio netto, Variazione) ×4 righe |

Difetto identico e riprodotto a tutte le quattro bande — non è un caso isolato,
è il componente sbagliato istanziato nello slot. La tabella "Abbiamo trovato 3
CAP per..." (Codice Postale/Località/Comune/Provincia) sotto, invece, è
corretta su tutte le bande.

## cerca-spedizioni

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ASSET | xs/sm/md/lg | illustrazione di stato spedizione (5 stati) | illustrazione dedicata per stato (corriere a footer, furgone, persona al calendario, telefono con spunta, persona con fumetto) | stessa icona segnaposto ⊗ generica per tutti e 5 gli stati |
| STILE/STRUTTURA | xs/sm/md/lg | barra di avanzamento stato | blu, riempimento proporzionale allo stato (poco per "Presa in carico", pieno per "Consegnata"/"Restituita al mittente") | gialla, riempimento uguale e parziale (~15-20%) su tutti gli stati, nessuna proporzionalità visibile |
| ASSET/CONTENUTO | xs/sm/md/lg | card "Hai bisogno di assistenza?" (3 card) | icona diversa per card (telefono viola, matita arancio, pin azzurro) e titolo reale ("Lorem", "Scrivi", "Vieni in Poste") | stessa icona (telefono viola) su tutte e tre, titolo "Card simple icon" su tutte (vedi tabella comune) |
| STRUTTURA | xs/sm/md/lg | "Aiutaci a migliorare" | variante sondaggio | variante login "Risparmia tempo!" (vedi tabella comune) |

Corretti: elenco spedizioni (numero, stato, data/ora ultimo aggiornamento,
"Dettagli spedizione"), form "Vuoi informazioni sullo stato di consegna?"
(telefono/e-mail/Richiedi), accordion "Informazioni sulle spedizioni", i tre
blocchi "Lorem ipsum" di link finali.

## Corretti

- Header e footer su tutte le pagine e bande (vedi sopra).
- `cerca`: titolo, campo ricerca, blocco "Link utili".
- `cerca-mappa`: filtri, campo ricerca, legenda pin, spazio occupato dal
  segnaposto mappa (scelta dichiarata, non difetto).
- `cerca-mappa-risultati`: titolo/categoria/indirizzo delle card, stato attivo
  del filtro pillola.
- `cerca-risultati`: sequenza dei blocchi (Risultati → Correlati → Mostra
  altri → Aiutaci a migliorare), titoli delle card correlate.
- `cerca-risultati-luoghi`: tabella "Abbiamo trovato N CAP per…" su tutte le
  bande.
- `cerca-spedizioni`: elenco spedizioni, form contatto, accordion informativo,
  blocchi di link finali.

## Da verificare misurando

- Indicatore a pallini del carosello hero in `cerca`: confermare che sia
  davvero assente in Figma e non solo tagliato dal ritaglio del riquadro.
- Colore/percentuale della barra di avanzamento in `cerca-spedizioni`: capire
  se in Figma il colore giallo e il riempimento fisso derivano da un token o
  da un valore letterale sbagliato, e se il kit lega la percentuale allo stato
  via classe o via stile inline (`core.css`/JS).
- Tabella "Risultati per CAP" a xs in `cerca-risultati-luoghi`: le intestazioni
  di colonna Figma vanno a capo in modo innaturale ("Cod/ice/Post/ale") —
  capire se è overflow di colonne a larghezza fissa non fluide come nel kit
  (non riportato come difetto qui perché non se ne è certi al netto della
  riduzione dello screenshot).
