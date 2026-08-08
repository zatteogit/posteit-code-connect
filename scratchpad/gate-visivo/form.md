# Form (form-01, form-02, form-esito-01, form-privacy, vol-01)

Riquadri esaminati: 35 (tutti quelli elencati in `form.lista`).

## Testata e piede

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA | xs (tutte le pagine) | ordine/larghezza bottoni primario+outline | pieni larghezza, impilati: primario in cima, outline sotto, link "Salva e continua dopo" in fondo | ordine invertito e non a piena larghezza: outline in cima (pillola stretta), poi link, poi primario in fondo (pillola stretta) |
| ASSET | tutte le bande, tutte le pagine | icona nel banner "Messaggio breve" | "X" rossa in cerchio pieno | "!" (punto esclamativo) in cerchio |
| ASSET | tutte le bande, footer | icone social (1ª e 3ª) | 1ª = Facebook "f", 3ª = LinkedIn "in" | 1ª e 3ª sono glifi diversi/non corrispondenti (non Facebook né LinkedIn); anche la 4ª a tratti non è il triangolo play di YouTube |
| ASSET | tutte le bande, footer | badge "Crescere sostenibili" | logo + testo presenti in basso a sinistra | assente, sostituito da un'icona isolata ⊗ fuori da ogni componente (segnaposto/asset mancante) |
| STRUTTURA | sm e xs | bottone flottante "torna su" | presente (cerchio blu con freccia) | assente in ogni riquadro figma |
| ASSET | tutte le bande, dove c'è "Errore - Cognome" (form-01, vol-01) | campo con errore | solo sottolineatura rossa + etichetta errore | icona extra a forma di mirino/crosshair a destra del campo, assente nel kit |

## Difetti che valgono su più pagine

- Icona banner errore, icone footer, badge sostenibilità, bottone "torna su", icona mirino sul campo errore, ordine bottoni a xs: vedi tabella sopra (Testata e piede).
- **Overflow di testo a sm/xs (form-02, form-privacy)**: paragrafi ed etichette che nel kit vanno regolarmente a capo dentro il contenitore, in figma non vanno a capo ed escono tagliati dal bordo destro del frame.

## form-01

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STILE | xs | campi "Nome/Cognome/Codice fiscale/Email" | resi come box con bordo pieno tutt'intorno | restano a sola sottolineatura, come nei breakpoint più larghi |

## form-02

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA | sm | paragrafo introduttivo "Compila il modulo..." | va a capo dentro il container | non va a capo, esce tagliato dal bordo destro del frame |

## form-esito-01

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA | lg, md, sm | blocco "Account creato con successo" | dentro una card bianca bordata | contenuto reso direttamente sullo sfondo, senza card |
| STILE | xs | sfondo della sezione risultato | giallo pieno (si fonde con la navbar) | resta bianco/celeste come le altre bande |

## form-privacy

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA | sm, xs | etichetta collassabile "Condizioni Generali del Servizio Bacheca..." | va a capo su più righe dentro il box | non va a capo, esce tagliata dal bordo destro |
| STILE | xs | gruppo radio "Accetto / Non accetto" | raggruppato vicino a sinistra | distribuito su tutta la larghezza (space-between), "Non accetto" spinto al bordo destro |

## vol-01

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| CONTENUTO | tutte | breadcrumb | inizia direttamente con "Home privati" | compare una "/" isolata prima di "Home privati", senza testo precedente |
| STRUTTURA | tutte | icona espandi/collassa di "Dati personali" (sezione aperta) | "−" (meno) | "+" (più) — stato icona invertito rispetto a sezione aperta |
| CONTENUTO | sm, xs | prezzo "Prezzo al mese" | 250,99€ (coerente con lg/md) | 29,99€ — valore diverso e incoerente rispetto a lg/md |
| STRUTTURA | xs | etichetta "Prezzo al mese" | in colonna sopra il prezzo, nessuna sovrapposizione | si sovrappone al testo "L'offerta è attivabile fino al 22/09/2028" |
| STRUTTURA | xs | blocco campi dell'accordion "Dati personali" | contenuto entro i margini del viewport | sborda oltre il margine destro del frame (più largo del viewport); il bottone "Avanti" risulta spinto fuori vista |

## Corretti

- form-01 (lg/md/sm): struttura dei campi "Dati anagrafici"/"Lorem ipsum dolor sit 2", testi segnaposto, icone documento (Foto SIM, Carta identità, furgone), bottoni "Indietro/Salva/Conferma" a lg/md/sm.
- form-02 (lg/md): intestazione "Scrivici", card "Lorem ipsum"/"Dati anagrafici", bottone "Prosegui".
- form-esito-01 (lg/md/sm): titolo, illustrazione, testo descrittivo, bottone "Torna alla home" (a parte l'assenza della card e lo sfondo xs, sopra).
- form-privacy (lg/md/sm): struttura checkbox/radio, testi legali, raggruppamento "Trattamento dei dati personali" (a parte overflow testo e layout radio a xs, sopra).
- vol-01 (lg/md): struttura scheda offerta, accordion, campi form (a parte breadcrumb/icona/prezzo, sopra).

## Da verificare misurando

- Se il bordo pieno sui campi testo a xs (form-01/form-02) sia uno stile intenzionale del kit a quella banda, da riprodurre in figma, o un artefatto della cattura.
- Nome esatto dei componenti icona usati nel footer per le posizioni 1, 3 e 4, per capire quale sostituzione sia avvenuta.
- Se l'overlap "Prezzo al mese"/sottotitolo e lo sconfinamento del blocco campi a xs su vol-01 abbiano la stessa causa (contenitore prezzo non responsive) o due cause distinte.
