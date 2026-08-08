# Sezioni: Pagina Brand · Gamma prodotto

Confronto kit (sinistra, verità) ⇄ Figma (destra, ricostruzione), 50 riquadri esaminati:
33 per `pagina-brand` (xs/sm/md/lg) e 17 per `gamma-prodotto` (xs/sm/md/lg).
Nota generale: le altezze totali dei due lati divergono molto (Brand: kit 5087–5617px
contro Figma 7992–11324px a seconda della banda), quindi oltre il primo riquadro i
contenuti non sono più alla stessa quota — i confronti sotto sono fatti "a blocco",
non "a pixel".

## Testata e piede

Corretti su tutte le pagine e bande esaminate. Header (Privati/Business/Premium/Chi
siamo, logo TG Poste, Assistenza, Area personale, menu hamburger, ricerca) e footer
(colonne L'azienda/Area personale/Canali/Accessibilità/Altri siti a md-lg, accordion
a xs-sm, riga copyright/Preferenze Cookie) combaciano in struttura, ordine e testo fra
kit e Figma a ogni banda. Nessun difetto di testata/piede da segnalare.

## Pagina Brand

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | xs, sm, md, lg | "Servizi in evidenza" | carosello compatto di icone circolari (Bollo auto, Bonifico SEPA, Bollette e pagamenti, Ricariche telefoniche, Ricarica Postepay, F24, …) | griglia di card grandi ripetute ("Card Bg config 01" × 4-6, con illustrazione, testo lungo e due bottoni ciascuna) — componente sbagliato al posto del carosello icone, gonfia molto l'altezza pagina |
| alta | xs, sm, md, lg | "Servizi online utili" | due forme diverse per banda: a xs 3 icone piccole "Paga / Spedisci / Vieni in Poste"; a sm+ 3 card compatte "Paga →" con breve testo | reso sempre come "Card simple icon" a 3 colonne con icona tonda e testo lungo — non coincide con nessuna delle due forme del kit |
| alta | sm | testo prezzo in "Card Detailed" (Catalogo prodotti) | testo "Advantage / 7,00€ / 8,99€ / Lorem ipsum dolet" leggibile in orizzontale | colonna troppo stretta: il testo va a capo carattere per carattere, rendendosi verticalmente (bug di layout, vedi riquadro sm-06) |
| media | xs, sm, md, lg | hero banner promozionale | immagine reale "Poste Guidare Sicuri" (persone e scritta 3D "RC AUTO") | immagine segnaposto generica "YELLOW CAMPAIGN" (cartellino nero/giallo) — asset non sostituito col contenuto reale |
| media | tutte | CTA del banner promozionale | "Scopri l'offerta" (bottone reale) | "+ Lorem" / "Link href" — etichette segnaposto non sostituite |
| media | tutte | card "Servizi in evidenza"/"Catalogo prodotti" | contenuti reali (nomi servizi, testi brevi, CTA con etichette vere) | segnaposto diffusi: "Card Bg config 01", "Card simple icon", "Card Detailed", "Button", "Lorem", "Link href" — presenti su praticamente ogni card del blocco |
| bassa/da verificare | tutte | foto delle card "Scopri la nostra offerta" | il kit usa asset fotografici distinti per blocco (donna con cuffie per "Nuovo conto BancoPosta"; madre e figlia per il blocco successivo) | tutte le card "Card Picture stretch" mostrano la stessa identica foto (madre/figlia che volano) ripetuta 4-8 volte — verosimilmente coerente col placeholder unico del componente, non un errore di asset separato |

### Corretti
- Header/hero testo (titolo, sottotitolo, breadcrumb dove presente) — layout coerente.
- Box "Aenean fermentum nisi" (testo + immagine uomo con smartphone) — struttura e contenuto allineati.
- Card "Nuovo conto BancoPosta" (foto + titolo + testo + link) — struttura corretta a tutte le bande.
- Sezione "Notizie" (data, titolo, estratto, "Leggi la notizia", paginazione a pallini, "Vai alla sezione notizie") — struttura e contenuto coerenti col kit (con numero di pallini diverso per banda, atteso).
- Sezione "Pill showcase - Vetrina" (tab pillole + testo + CTA + immagine) — corretta.
- Sezione "Catalogo prodotti" (card gialla Postepay + testo + CTA) — corretta.
- Footer/accordion — vedi sezione dedicata.

## Gamma prodotto (pagina "Pacchi")

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | xs, sm, md, lg | blocco "I vantaggi" | reso una sola volta (Convenienza e velocità / Anche online / Restituzione gratuita e Monitoraggio) | l'intero blocco testuale è duplicato: le stesse tre sotto-sezioni compaiono due volte di seguito, a tutte le bande |
| alta | xs, sm, md, lg | sezione "Link utili" (lista link a due colonne, prima del footer) | presente, con 10 link | assente in Figma a tutte le bande: dopo "I vantaggi" (duplicato) si passa direttamente al footer |
| media | xs, sm, md, lg | lista pacchetti in "Scegli il tuo pacco" | forme eterogenee: card semplice, card con widget "Bilanciati / Profilo di rischio e rendimento" (scala 1-7), card telco "Lorem promo" con box tariffe (Chiamate e SMS/Internet/Costo mensile), card "Conto bancoposta Base" senza prezzo scontato | tutti i pacchetti (5) sono resi con lo stesso layout uniforme "Card Detailed" (foto + prezzo Advantage/barrato), perdendo il widget di profilo di rischio e i box tariffari |
| bassa | tutte | CTA hero | "Spedisci online" | "Acquista online" — etichetta diversa |

### Corretti
- Hero (foto tonda, titolo "Pacchi", sottotitolo, breadcrumb "Home privati / Pacchi").
- Prima card pacchetto con badge "Consigliato da Poste" / "Lorem ipsum" e contenuto prezzo.
- Struttura generale prezzo/vantaggi (icone spunta, prezzo barrato, "iva inclusa").
- Footer.

## Da verificare misurando
- Confermare se le foto ripetute identiche nelle card "Card Picture stretch"/"Card Detailed" della pagina Brand sono per via di un asset segnaposto condiviso a monte (placeholder unico nel componente) o un errore di collegamento asset per singola istanza.
- Verificare se la duplicazione del blocco "I vantaggi" nella pagina Gamma prodotto sia dovuta a un doppio slot/doppia istanza del building block testuale (es. contenuto duplicato per errore in fase di composizione) piuttosto che a un componente con contenuto ripetuto per costruzione.
- Verificare l'ampiezza (in px) della colonna prezzo di "Card Detailed" a banda sm nella pagina Brand, per confermare la causa del testo verticale (riquadro sm-06).
