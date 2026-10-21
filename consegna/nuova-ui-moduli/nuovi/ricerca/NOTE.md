# Ricerca e indirizzo — note (02/10)

> **Integrato nel modulo (02/10).** Frammento, CSS e JS di questa cartella sono stati fusi in `includes-da/object/pills-light-genericform-boxed.html`, `assets-da/core/css/form-boxed.css`, `tema-scuro-proposta.css` e `assets-da/core/js/form-boxed.js`: questa cartella resta come consegna e **non va più caricata**. Decisioni prese dopo, che valgono sul modulo e non qui: comandi nel box tutti `#1A1C1E` (in scuro bianchi); chip scelta di una scelta singola senza hover, multipla con la sottolineatura; validazione propria segnalata con `data-validazione-propria` (la validazione generica non cancella più questi errori); codice in campo unico senza `maxlength`; fascia del periodo con il filo a ≥ 3:1. Le prove con i lettori di schermo veri restano da fare.

Tre controlli nella sezione «Ricerca e indirizzo» del modulo: la barra di ricerca della pagina nel box dei campi,
l'indirizzo cercato e poi scritto nei campi, i filtri a chip. In prova, da validare dal gruppo di design.

| file | che cosa |
|---|---|
| `frammento.html` | la sezione da incollare nel modulo, con gli stati: vuoto, compilato, errore (CAP), elenco dei suggerimenti, filtri applicati, nessun risultato |
| `stile.css` | solo le regole nuove; in coda il tema scuro in `@scope (.tema-scuro) to (.tema-chiaro)` |
| `script.js` | IIFE, nessuna globale, si accende da `data-ricerca-pagina`, `fieldset[data-indirizzo]`, `[data-filtri]`; idempotente |
| `prova.mjs` | 146 prove a 1024 e 414 (73 per larghezza): **146 OK, 0 NO**, axe 0 violazioni in chiaro e in scuro, nessun errore JS |

Riusa da `form-boxed.js` l'autocomplete (`data-autocomplete`: elenco, frecce, Invio, Esc, voci ricche titolo +
dettaglio, riga «Cerco…» con `data-autocomplete-attesa`, numero di risultati annunciato), la × `[data-cancella]`,
`data-maiuscolo` e la validazione all'invio (`required`, `pattern`, `data-errore-*`, riepilogo degli errori). Da
`form-boxed.css`: box, etichetta che sale, lente in testa, comando testuale in coda (`.btn-addon-text`), chip
`.container-switch.switch-boxed`, `form-group-short`, legende di `fieldset.form-choices`. Da caricare **dopo**
`form-boxed.js` e `tema-scuro-proposta.css`.

## 1. Barra di ricerca della pagina

**Nel kit** (`.form-searchbar`, `core.css:5118`, 13 pagine: cerca, cerca-risultati, home, glossario, conti, carte,
bacheca, assistenza…): pillola alta 60, raggio 30, fondo bianco, etichetta solo per il lettore di schermo e il
`placeholder` come unica scritta visibile, bottone tondo blu sovrapposto a destra con la lente; il nome del bottone è
un `title` («Avvia la ricerca») e dentro l'SVG c'è `<title>Lorem ipsum</title>`, quindi il lettore di schermo può
leggere «Lorem ipsum».

**Qui:** un campo boxed come gli altri (66, raggio 16, fondo `#F7F7F9`, bordo `#909194`, focus a 2 px), etichetta
visibile nel box («Cerca in Poste Italiane») che sale a 14/20 quando si scrive. In testa la lente, che **indica** e
non si clicca. In coda la × (solo con del testo, svuota e rimette il focus nel campo) e **«Cerca» testuale**.

Perché «Cerca» e non un'icona:
- la lente sta già in testa e dice «ricerca»; una seconda lente in coda, cliccabile, rompe la regola del modulo
  «a sinistra indica, a destra si clicca» con lo stesso disegno nei due ruoli;
- è il comando testuale del box già in uso («Applica», «Elenco»): stesso colore d'interazione, sottolineatura
  all'hover, area alta quanto il box;
- il nome accessibile è il testo visibile (WCAG 2.5.3 *Label in Name*), funziona coi comandi vocali («clic Cerca») e
  non dipende da `title` né dal `<title>` dell'SVG;
- in Carbon e Material 3 la barra non ha un bottone: si cerca con Invio. Qui il bottone resta, perché sul telefono
  il tasto Invio della tastiera non tutti lo riconoscono come «cerca» (`enterkeyhint="search"` aiuta, non basta).

Comportamento: Invio cerca il testo scritto; scegliere un suggerimento cerca subito (il suggerimento è già una
domanda completa); «Cerca» a campo vuoto non va avanti e lo dice sotto la barra. Nel modulo la barra è un
`<div role="search">` e «Cerca» è `type="button"` (un `<form>` non può stare dentro un altro), e l'esito («3 risultati
per «pacco»») si scrive in un `role="status"` sotto la barra. **Nella pagina vera** il contenitore è
`<form role="search" action="/pages/posteit-area/cerca/cerca-risultati.shtml">` con «Cerca» `type="submit"`: lo
script lo riconosce e invia il form. Il kit su conti usa già l'elemento `<search>`, che fa lo stesso landmark ma
manca nei browser più vecchi di fine 2023; `role="search"` vale ovunque. Il nome del landmark («Poste Italiane»,
«Glossario») serve quando in pagina ce n'è più d'uno.

**Versione compatta per l'header: no.** Verificato: in `includes-da/header/navbar-content-default.html`,
`-iniziative.html`, `-landing.html` la ricerca nell'header è solo un'icona (`025a-search-m`) che porta a
`cerca.shtml`; nessun campo. Nel drilldown la lente sta su un bottone di una card. Non c'è un caso da coprire.

Stati: vuoto, compilato (× visibile), suggerimenti aperti, esito. Disabilitato non c'è: una ricerca di pagina non ha
un motivo per esserlo (il kit lo prevede con il tratteggio, `core.css:5135`, e non lo usa).

## 2. Indirizzo: ricerca + campi

Pattern **GOV.UK «Addresses»**: si cerca l'indirizzo, la scelta compila i campi separati che compaiono sotto e
restano modificabili; chi non lo trova lo scrive a mano. Il kit non ha un indirizzo: il modulo ha solo «Comune di
residenza» con l'autocomplete e «Provincia di residenza» a tendina.

- **Ricerca**: «Cerca l'indirizzo», lente in testa, × in coda, nota «Scrivi la via, il numero civico o il CAP e
  scegli l'indirizzo». Voci ricche: titolo «Via Garibaldi 12», dettaglio «02100 Rieti RI». La riga «Cerco
  l'indirizzo…» con l'anello simula il servizio (600 ms). Lo stesso titolo può stare in due comuni (Rieti e Fara in
  Sabina): la voce scelta arriva intera dall'evento `autocomplete:scelta`, quindi non c'è ambiguità.
- **La scelta** compila Via e numero civico, CAP, Comune, Provincia, li mostra, toglie gli errori che avevano e
  annuncia «Indirizzo inserito nei campi qui sotto: … Controllalo prima di continuare». Il focus **resta nella
  ricerca**: chi ha scelto la voce sbagliata ne sceglie un'altra senza tornare indietro; chi vuole correggere scende
  con Tab.
- **«Inseriscilo a mano»**: un link sotto la nota (il posto dell'aiuto sotto il campo), a 16/24 perché è l'altra
  strada per rispondere e non una spiegazione; area 48. È un `<button>` con `aria-expanded`/`aria-controls`
  (W3C APG Disclosure): apre i campi vuoti e porta il focus su «Via e numero civico». Con i campi aperti sparisce.
- **Campi**: `autocomplete` del browser `address-line1`, `postal-code`, `address-level2`, `address-level1` (con
  `shipping`/`billing` davanti negli esempi di spedizione e fatturazione, come chiede la specifica HTML). CAP e
  Provincia corti (`form-group-short`, 200) anche a xs; da sm tre colonne CAP 4 · Comune 5 · Provincia 3.
- **Validazione** (all'invio, poi all'uscita dal campo, come il resto del modulo): CAP `pattern="[0-9]{5}"` →
  «Il CAP deve avere 5 cifre», nota «5 cifre, per esempio 02100»; Provincia: la sigla fra le 107 italiane (il
  `pattern` lo mette lo script, l'elenco è lungo per il markup) → «Scrivi la sigla della provincia, per esempio RI».
  Il browser può compilare la provincia col nome intero: «Rieti» o «rieti» diventano «RI» all'uscita dal campo
  (niente `maxlength="2"`, che taglierebbe «Rieti» in «Ri»). Gli spazi nel CAP si tolgono.
- **Finché i campi sono chiusi** sono `disabled` (non si inviano, la validazione li salta) e la ricerca è
  `required`: inviando senza indirizzo, l'errore va sulla ricerca e indica le due strade («Cerca l'indirizzo e
  sceglilo dall'elenco, oppure inseriscilo a mano»), con la voce nel riepilogo. Aprendo i campi l'errore e la voce
  del riepilogo si tolgono.
- **Senza JavaScript** si vedono solo i quattro campi (la ricerca e il link nascono `hidden`): il modulo resta
  compilabile.
- Stati nel frammento: vuoto (residenza), compilato (spedizione: i campi sono già aperti, la ricerca serve a cambiarlo),
  errore come risposta del server (fatturazione: CAP di 4 cifre, esito sopra la nota). Dati fittizi su vie e CAP
  veri di Rieti, Viterbo, Roma, Terni; nessun nome di persona.

## 3. Filtri a chip

**Nel kit**: su `conti` e `carte` i filtri stanno in un pannello che si apre (`#collapseFilter`), con la ricerca a
pillola, il periodo a chip radio, tendina e importi, e i bottoni «Applica e cerca» / «Cancella filtri»: si applicano
all'invio, non si vede quali sono attivi a pannello chiuso. Su `cerca-mappa` le chip dei luoghi sono **radio con un
`name` diverso ciascuna** dentro un `fieldset role="radiogroup"`: si sceglie più di una, ma non si toglie più (un
radio non si spunta) e il lettore di schermo sente nove gruppi da un'opzione.

**Qui**:
- «Tipo di movimento»: **gruppo di checkbox** (`fieldset` + `legend`) nelle chip `.switch-boxed`, con la spunta
  della scelta multipla. Ho preferito le checkbox native ad `aria-pressed` su bottoni: si inviano col modulo senza
  script, hanno già nome, stato e gruppo, e la chip del kit è già una checkbox.
- «Periodo»: radio (una scelta), «Ultimi 3 mesi» di partenza.
- I risultati si aggiornano subito. Il conteggio è visibile sopra l'elenco («6 movimenti», «Nessun movimento con
  questi filtri») e si annuncia in un `role="status"` con mezzo secondo di ritardo (WCAG 4.1.3), così chi fa più
  scelte di fila non sente ogni passaggio.
- **Filtri applicati**: titolo con il numero («Filtri applicati: 2»), una chip per filtro con la × e «Azzera filtri».
  La chip è un bottone intero (una fermata di Tab) con nome «Togli il filtro Bonifici», che contiene il testo
  visibile (WCAG 2.5.3). È **neutra** (bordo `#909194`, testo scuro, × in coda) per non confondersi con le chip dei
  filtri sopra, che sono blu; hover `#F2F8FF` come le chip. Il periodo compare fra gli applicati solo se diverso da
  quello di partenza; toglierlo torna a «Ultimi 3 mesi».
- **Focus**: tolta una chip, il focus va alla chip che ne prende il posto (o alla precedente); se non ne restano, al
  primo filtro. Dopo «Azzera filtri», che sparisce, al primo filtro. Annuncio: «Filtro Bonifici tolto. 5 movimenti»,
  «Filtri azzerati. 13 movimenti».
- Se i filtri si applicano sul server (come oggi su conti), si tengono le chip e i filtri applicati e si aggiunge
  «Applica»; il conteggio si annuncia quando arriva la risposta. Col pannello del kit chiuso, il numero dei filtri
  attivi va nel bottone che lo apre («Filtri di ricerca (2)»).
- Nel modulo i nomi sono `filtri-tipo` e `filtri-periodo`: `periodo` è già usato dalla sezione «Movimenti da
  scaricare» e due gruppi di radio con lo stesso nome nello stesso form si tolgono la scelta a vicenda.

## Accessibilità — riepilogo

- Combobox W3C APG (dell'autocomplete del modulo) su ricerca e indirizzo; landmark `search` col nome; disclosure per
  «Inseriscilo a mano»; gruppi di checkbox e radio con legenda; `role="status"` per esiti e conteggi.
- Tastiera provata: frecce e Invio nei suggerimenti, Tab campo → × → «Cerca», Invio su «Inseriscilo a mano», Spazio
  sulle chip, Invio sulle chip applicate, focus ring su tutti i comandi nuovi. Invio nella barra e nella ricerca
  dell'indirizzo non invia il modulo intero.
- Aree di tocco: × e «Cerca» alte quanto il box (64), × larga 48; «Inseriscilo a mano», chip applicate e «Azzera
  filtri» alti 48.
- Contrasti misurati. Chiaro: «Cerca» `#0047BB` sul box 7,49:1; link 8,02:1; note `#5D5E61` 6,48:1; entrate `#006D36`
  6,48:1; bordo della chip applicata `#909194` 3,15:1. Scuro: giallo `#EEDC00` sulla superficie 10,73:1 e sul box
  8,98:1; testi secondari `#989B9F` 5,43:1; bordo della chip applicata `#989B9F` 5,43:1; entrate `#7DD9A0` 8,87:1;
  testo bianco sull'hover `#3D3F42` 10,56:1.
- axe-core 4 (WCAG 2.0/2.1/2.2 A e AA) sulla sezione, con l'elenco dei suggerimenti aperto: 0 violazioni in chiaro e
  in scuro, a 1024 e 414.

## Differenze dal kit HTML, in breve

| | kit | qui |
|---|---|---|
| barra di ricerca | pillola 60, raggio 30, bianca, bottone tondo blu con lente, etichetta nascosta + placeholder | box 66, raggio 16, lente in testa, × e «Cerca» testuale in coda, etichetta visibile nel box |
| nome del bottone di ricerca | `title` + `<title>Lorem ipsum</title>` | il testo «Cerca» |
| indirizzo | non c'è | ricerca + quattro campi, GOV.UK |
| chip a scelta multipla | radio con `name` diversi (cerca-mappa) | checkbox in un `fieldset` |
| filtri attivi | non si vedono a pannello chiuso | chip applicate rimovibili, numero, «Azzera filtri» |
| applicazione dei filtri | all'invio («Applica e cerca») | subito, con il conteggio annunciato |

## Aggancio all'autocomplete del modulo

La scelta di un suggerimento arriva dall'evento `autocomplete:scelta` di `form-boxed.js` (sul campo, dopo il `change`
e dopo la chiusura dell'elenco), con `detail.voce` così come sta nei dati e `detail.indice`. Per l'indirizzo la voce
porta già `via`, `cap`, `comune`, `provincia`: lo script li legge da lì, senza guardare il markup dell'elenco. La
Provincia del modulo è passata ad `address-level1` (02/10).

## Che cosa resta aperto

- Invio nella barra con un testo scritto e nessuna voce attiva avvia la ricerca ma lascia aperto l'elenco dei
  suggerimenti (si chiude con Esc, Tab o uscendo dal campo): l'autocomplete non espone un modo per chiuderlo.

- Ricerca dell'indirizzo su un servizio vero (normalizzazione, ricerca su più parole come «garibaldi rieti»: qui il
  filtro dell'autocomplete cerca una sola sequenza) e controllo di coerenza fra CAP, comune e provincia.
- Indirizzi esteri (Paese, CAP non italiano): fuori da questa prova.
- La chip applicata da 48 è alta; se il gruppo di design la vuole più leggera (Material: 32), va tenuta l'area di 48.
- Prove con i lettori di schermo veri (NVDA, VoiceOver, TalkBack), in particolare l'annuncio dopo la scelta
  dell'indirizzo e i conteggi dei filtri.

## Fonti

- GOV.UK Design System, *Addresses* — https://design-system.service.gov.uk/patterns/addresses/
- W3C WAI-ARIA APG, *Combobox* — https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ ; *Disclosure* —
  https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ ; *Landmark regions* (search) —
  https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/
- WHATWG HTML, *Autofill* (`address-line1`, `postal-code`, `address-level1/2`, `shipping`/`billing`) —
  https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill ; elemento `<search>` —
  https://html.spec.whatwg.org/multipage/grouping-content.html#the-search-element
- Ministry of Justice Design System, *Filter a list* (filtri selezionati come tag rimovibili, «Clear filters») —
  https://design-patterns.service.justice.gov.uk/patterns/filter-a-list/
- Material Design 3, *Chips* (filter chip, input chip) — https://m3.material.io/components/chips/guidelines ;
  *Search* — https://m3.material.io/components/search/guidelines
- Carbon Design System, *Search* — https://carbondesignsystem.com/components/search/usage/
- W3C, *WCAG 2.2* — SC 2.5.3 Label in Name, 4.1.3 Status Messages, 2.5.8 Target Size, 1.4.3, 1.4.11 —
  https://www.w3.org/TR/WCAG22/
