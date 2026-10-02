# Zenit · Libreria · Esperienza App — che cosa vale la pena portare nei moduli boxed (02/10)

File letto in **sola lettura**: «Zenit · Libreria · Esperienza App», fileKey `vR4xbby27RhF5ODl8iq4Pg`.
Nessuna scrittura, nessun commento. Link ai nodi nella forma
`https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=<id con il trattino>`.

## Perimetro: che cosa è (e che cosa non è) questo file

- **Il nodo indicato, `3106:15967`, è la page «🟢 Home»**: rilasci della homepage dell'app (carousel, card «Mondo
  Poste», widget, Pwallet). **Nessun elemento di modulo**: il censimento dei nomi sulla page (~190 kb di metadati)
  non contiene campi, tendine o controlli. È stato il punto di partenza, non la fonte.
- Il file è una libreria di **moduli e template d'esperienza** (Filtri, Appuntamenti, Autorizzazioni e accessi, Esiti,
  Coachmark, Assistenza, Mappa, Profilo, PWallet, Bacheca, Menu, e 17 page di «Mappature» di card). I **controlli
  atomici** (`input-text`, `input-otp`, `chips`, `checkbox`, `toggle/*`, `search/page-search`,
  `card/selection/payments`, `card/address/selectable`, `tag/status`) sono **istanze remote** di un'altra libreria
  (`remote: true`): qui se ne leggono le property e le varianti, ma il main non si può fotografare (il server rifiuta
  lo screenshot di un nodo remoto). Le misure dei controlli vengono quindi dalle **istanze** sulle page di questo file.
- Page lette (outline + screenshot): Filtri (`1546:3681`), Autorizzazioni e accessi (`1886:1431`), Appuntamenti
  (`5459:2566`, One Booking e Call me back), Card - Selezione (`6209:7824`), Card - Indirizzi (`6846:3390`),
  Componenti nascosti (`1589:6598`), Pagina Operazioni (`2112:2274`), Mappa (`2564:2525`), Profilo (`2822:12932`),
  Intro · Moduli (`985:59`). Censimento delle istanze «di modulo» su dieci page (tabella in fondo).

**Legenda**: **[F]** fatto letto nel file (property, misura, colore, testo); **[I]** interpretazione mia;
contrasti calcolati con la formula WCAG sui valori letti.

## Sintesi

**Stato al 02/10 notte** (scelta dell’utente: 1–4 più la gerarchia del pannello): **1, 2, 3, 4 integrati** nel modulo
(«Pagamento», «Ricerca e indirizzo», «Prove da decidere · filtri…»; misure, markup e specifica per Figma nel README,
«Pattern dalla libreria app Zenit»; verifiche in `verifica-js.mjs`, 321 OK). **5 applicato come regola** nel pannello B
(tessere, poi chip, poi importo) **senza** il piede «Cancella tutti / Applica»: i filtri del modulo si applicano subito.
**6** resta un riferimento per la decisione A/B/C della «i». **7–11** non portati (le segnalazioni a Zenit non sono
state fatte: il file si legge e basta). **12–14** non fatti. In Figma nessuno dei quattro è ancora disegnato.

| # | pattern Zenit | nodo | tipo | web? | raccomandazione | P | costo |
|---|---|---|---|---|---|---|---|
| 1 | scelta **non disponibile con il motivo** (Bloccato · Sospesa · Da abilitare) | `card/selection/payments` — `6250:4993` | (a) non l'abbiamo | sì | **adattare** a tendina custom e scelte in box | **P1** | S–M |
| 2 | **indirizzi salvati** da scegliere + «Aggiungi indirizzo», badge Preferito/Consigliato | `card/address/selectable` — `6846:5089` | (a)/(b) | sì | **adattare** dentro il pattern dell'indirizzo | **P1** | M |
| 3 | **intervallo di importo** «Minimo / Massimo» accanto al periodo | Range block — `1546:3684` | (a) | sì | **portare** | P2 | S |
| 4 | **tessere a icona** come filtro di primo livello (Card block «Mondo poste») | `1596:1459` | (a) (censimento voce 21) | sì | **adattare** come checkbox/radio a tessera | P2 | M |
| 5 | **gerarchia dei blocchi** di un pannello filtri + piede «Cancella tutti / Applica» | `1596:1459`, `1614:5118` | (b) documentazione | sì | **adattare** la regola, non le parole | P2 | S |
| 6 | **aiuto vicino al comando**: «?» fuori dalla barra; «Come funziona?» sotto l'interruttore | `2565:976`, `2713:11956` | (b) | sì | **usare come prova** nella decisione A/B/C | P2 | — |
| 7 | **icona «i» nel campo che diventa l'icona d'errore** | `input-text` (istanza `5312:15271`) | (c) incoerente | no | **non portare**; segnalare a Zenit | P2 | — |
| 8 | barra di ricerca a pillola, bordo `#CACCCE` | `search/page-search` (`3190:21112`) | (c) | no | **non portare**; segnalare (1,61:1) | P2 | — |
| 9 | card di selezione senza bordo (`#F2F8FF` su bianco) | `card/selection/payments` | (c) | no | **non portare**; segnalare (1,07:1) | P3 | — |
| 10 | chip alte 32 a pillola, 14 semibold | `chips` (`4640:919`) | (c) | in parte | **non portare**; restiamo 48 / raggio 8 | P3 | — |
| 11 | OTP a trattini, errore che **sostituisce** la nota, CTA sotto | `input-otp` (`1931:1674`) | (b)? | sì | **non portare**: il nostro fa di più | — | — |
| 12 | reindirizzamento con **attesa a tempo** («attendi XX:XX secondi») | `2713:11956` | (a) | con cautela | **adattare** solo dopo un'azione, con «Vai ora» | P3 | S |
| 13 | **«1 di 2» + barra** nell'intestazione dei passi | `1886:1434` | (a) fuori perimetro | sì | **adattare** in forma testuale, se serve ai funnel | P3 | S |
| 14 | checkbox **prodotto** (illustrazione + nome su 2 righe) | `checkbox` variant=product | (a) | sì | **adattare** come scelta in box con immagine | P3 | S |

Coerenze trovate (non serve fare niente, ma è utile saperlo): **[F]** testo d'errore `#BA1B1B` identico al nostro;
raggio 16 della card di selezione identico al nostro box; `#F2F8FF` come fondo della card di selezione = il nostro hover
di chip e bottoni secondari; spunta nel pomello dell'interruttore acceso (`toggle/default` status=selected, `5467:9070`)
come la nostra.

---

## Schede

### 1. Scelta non disponibile con il motivo — **adattare, P1**

- **Nodo**: set remoto `card/selection/payments` (`7171:25353`), mappatura in «Card - Selezione»
  [`6250:4993`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=6250-4993). Screenshot guardato.
- **Che cosa fa [F]**: `status = empty | default | selected | blocked | read-only`, `variant = poste | external`,
  `show-edit`. La mappatura mostra 8 prodotti × 4 stati: il saldo («Saldo disponibile: 35.662,98 €») oppure un badge
  blu con «!» e il motivo — **Da abilitare**, **Bloccato**, **Sospesa**. `blocked` ha fondo `#F2F2F3` e nessuna icona
  di comando; `selected` ha bordo 1 `#0047BB` e l'icona «successo»; `read-only` porta l'etichetta «Paga con» sopra il
  prodotto; `empty` dice «Scegli il metodo di pagamento» con la matita.
- **Web**: sì. È esattamente la voce che il nostro censimento dà per mancante (CENSIMENTO §5, «tendina custom: voce non
  disponibile, spenta ma visibile, con il motivo»; «scelte in box: disabilitato»).
- **Confronto**: noi abbiamo il disabilitato del campo, non la **singola opzione** disabilitata con il perché.
- **Raccomandazione [I]**: nella tendina custom e nelle scelte in box, opzione `aria-disabled="true"` (resta leggibile
  e raggiungibile in elenco, non selezionabile), motivo come testo visibile (un tag, non solo il grigio) legato con
  `aria-describedby`, così il lettore di schermo sente «Postepay Evolution ****1234, non disponibile: bloccata».
  Il grigio non basta da solo (WCAG 1.4.1): il badge testuale di Zenit è la parte giusta da prendere. Non prendere il
  fondo pieno senza bordo (scheda 9).
- **Costo**: S in HTML/CSS (uno stato + un tag), M se si aggiunge in Figma a `option_boxed` e `toggle-boxed-group`.

### 2. Indirizzi salvati + «Aggiungi indirizzo» — **adattare, P1**

- **Nodo**: «Card - Indirizzi» [`6846:5089`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=6846-5089),
  set remoto `card/address/selectable` (`7316:12558`). Screenshot guardato.
- **Che cosa fa [F]**: quattro famiglie — «modificabili», «in rubrica» (icona di tipo: indirizzo, Ufficio Postale,
  Casella Postale, Punto Poste), «selezionabili» (badge **Preferito** blu con stella e **Consigliato** giallo, titolo,
  indirizzo, informazione aggiuntiva «Modifica la data di consegna… mer 23 set 2026»; selezionato = bordo blu + spunta;
  una variante con il bottone «Seleziona») e «visualizzazione» (sola lettura). La card «Aggiungi un indirizzo… /
  Aggiungi indirizzo →» chiude l'elenco.
- **Web**: sì: domicilio, spedizioni e consegna sono gli stessi servizi anche sul sito, da loggati.
- **Confronto**: la nostra «ricerca dell'indirizzo» parte sempre dal campo vuoto **[I: da quanto descritto nel brief e
  in `nuovi/ricerca/NOTE.md`]**; non c'è il caso «hai già degli indirizzi, scegline uno». `.box-recommended` copre
  l'evidenza, ma non distingue *preferito* (scelta dell'utente) da *consigliato* (scelta del servizio).
- **Raccomandazione [I]**: nel pattern dell'indirizzo, se l'utente ha indirizzi salvati: scelte in box a radio con
  gli indirizzi + ultima opzione «Un altro indirizzo», che apre la ricerca e i campi separati (rivelazione progressiva,
  sotto il gruppo). Badge come **testo** («Preferito», «Consigliato») dentro l'etichetta dell'opzione. Scartare la
  variante con il bottone «Seleziona» dentro la card: sul web due bersagli nella stessa opzione (box e bottone) sono
  ambigui; da noi risponde tutto il box.
- **Costo**: M (markup e regola; i pezzi ci sono già).

### 3. Intervallo di importo «Minimo / Massimo» — **portare, P2**

- **Nodo**: «Filtri: moduli», Range block [`1546:3684`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=1546-3684);
  guida [`1596:1459`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=1596-1459). Screenshot guardati.
- **Che cosa fa [F]**: il Range block raccoglie «tutti gli elementi che servono a filtrare per un intervallo che può
  essere di tempo o di importo»: Periodo (chip «Ultimo mese», «Ultimi 3 mesi», «Ultimi 12 mesi» + «Dal» e «Al» con il
  calendario) e **Importo** (due campi affiancati «Minimo» e «Massimo»).
- **Confronto**: il periodo noi l'abbiamo già meglio (chip radio + calendario a due tocchi, controllo «Al» ≥ «Dal»).
  L'importo da/a **non c'è**: il censimento lo cita solo come ripiego del cursore a due maniglie (voce 38).
- **Raccomandazione**: `fieldset` «Importo» con due box importo affiancati (da 414 in su; impilati sotto la larghezza
  minima del gruppo), «Da» e «A» come etichette, stessa regola dell'intervallo di date (A ≥ Da, errore sul campo «A»,
  messaggio «L'importo massimo deve essere almeno 50 €»). È la versione accessibile del cursore a due maniglie.
- **Costo**: S (riusa importo e validazione dell'intervallo).

### 4. Tessere a icona come filtro di primo livello — **adattare, P2**

- **Nodo**: guida Filtri `1596:1459` («Cards block»: «Mondo poste», tessere 2 per riga con icona e nome — Uffici
  Postali, Punto Poste e PuntoLis selezionata con spunta, ATM Postamat, Punto Poste Locker, Cassette Postali, Spazio
  Filatelia); nella page dei moduli `1546:3684` la card «000€». Screenshot guardati.
- **Che cosa fa [F]**: «aggregato di card corrispondenti a filtri di primo livello… categorie principali, con una
  notevole importanza»; selezionata = bordo blu, testo blu, spunta in alto a destra.
- **Confronto**: è la nostra voce **21** del censimento (tessere a icona, `square-control`), oggi «no».
- **Raccomandazione [I]**: tessera = checkbox (o radio) nativa con etichetta + icona **di tipo** a sinistra o sopra
  (`aria-hidden`), bordo `#909194` come le scelte in box, selezionata col segno di spunta oltre al colore. Area intera
  cliccabile, 48 minimo. Chiude la voce 21 senza un controllo nuovo: è una scelta in box in griglia.
- **Costo**: M (griglia responsiva, stati, Figma).

### 5. Gerarchia del pannello filtri e piede d'azione — **adattare la regola, P2**

- **Nodi**: guida `1596:1459` (sezione «Gerarchia»), «Filtri: applicazione in pagina»
  [`1614:5118`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=1614-5118). Screenshot guardati.
- **Che cosa fa [F]**: ordine fisso — **Card block** sempre per primo, **Chips block** per i filtri di primo livello,
  **Checkbox/Range block** per i dettagli; sezioni separate da una banda grigia; piede fisso con «🗑 Cancella tutti» e
  «Applica →». La chip «Filtra» diventa, con filtri attivi, icona + «(0)» e una × (`chips-block` type=`on-scroll`).
- **Confronto**: noi abbiamo A (filtri in pagina, risultati subito) e B («Filtri (n)» che apre un pannello). Zenit è
  sempre «applica alla fine».
- **Raccomandazione [I]**: prendere **la gerarchia** come regola di composizione del pannello B, e il piede
  «Azzera filtri / Applica» **solo** quando i filtri si applicano sul server (già previsto in `nuovi/ricerca/NOTE.md`).
  Non prendere: il **cestino** (dice «elimina dati», non «torna ai filtri di partenza»: teniamo «Azzera filtri»), il
  conteggio **«(0)»** (un numero a zero è rumore: noi mostriamo il numero solo con filtri attivi) e la chip che si
  comprime allo scroll (comportamento dell'app nativa). Da segnalare a Zenit la divergenza di parole.
- **Costo**: S (documentazione + piede del pannello B).

### 6. Aiuto vicino al comando — **prova per la decisione A/B/C, P2**

- **Nodi**: template Mappa [`2565:976`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=2565-976) (barra
  «Cerca» con un «?» **fuori** dalla barra, sulla stessa riga) e «Componenti nascosti · Esiti»
  [`2713:11956`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=2713-11956) (`toggle/text` con titolo,
  descrizione, link «Come funziona?» con freccia che **apre il testo sotto**). Screenshot guardati.
- **[I]** Zenit usa due delle nostre tre prove: **B** sulla ricerca e **C** sull'interruttore. Non usa mai una «i»
  dentro un box *che resta visibile in errore* (scheda 7). È un argomento per B/C nella decisione aperta, non una
  decisione.

### 7. «i» nel campo che diventa l'icona d'errore — **non portare (incoerente), P2 da segnalare**

- **Nodo**: set remoto `input-text` (`7171:31664`), istanze in «Filtri: moduli» (`5312:15271`).
- **[F]**: campo a **sottolineatura** (bordo inferiore 1 `#000`, niente box), etichetta 16/24 dentro, nota 14/20
  `#62656A`; a destra `generali/base/info` blu `#0047BB`; con `status=error` la stessa posizione mostra
  `generali/base/errore`, bordo `#DF2020`, nota ed etichetta `#BA1B1B`. Proprietà `show-counter` (contatore).
- **Perché no [I]**: in errore l'aiuto **sparisce** proprio quando serve; l'icona a destra ha due ruoli (comando e
  stato), contro la nostra regola «a sinistra indica, a destra si clicca». Il campo a sottolineatura non è boxed.
  Il bordo `#DF2020` passa (4,81:1 sul bianco, 4,50:1 sul nostro `#F7F7F9`), ma noi usiamo `#BA1B1B` per bordo e testo:
  una tinta sola è più semplice. Da segnalare al team Zenit come incoerenza fra libreria app e nuova UI web.

### 8. Barra di ricerca a pillola — **non portare, segnalare**

- **Nodo**: `search/page-search` (`7171:37180`), istanze `3190:21112`, `4117:27365` (Pagina Operazioni
  [`2112:2277`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=2112-2277)). Screenshot guardato.
- **[F]**: 48 di altezza, raggio 999, fondo bianco, bordo 1 `#CACCCE`, lente in testa, placeholder «Cerca» / «Di cosa
  hai bisogno?» come unica scritta; varianti `search-only | search+button`, `show-camera`.
- **Perché no**: il bordo fa **1,61:1** sul bianco (calcolato): sotto il 3:1 di WCAG 1.4.11 per il contorno che
  identifica il campo. Il placeholder come unica etichetta è il difetto che la nostra barra A ha già tolto. La
  fotocamera è dell'app nativa. Coerente con la nostra raccomandazione (A nei moduli, C dove la ricerca è il compito).

### 9. Card di selezione senza bordo — **non portare, segnalare (P3)**

- **[F]** `card/selection/payments` status=default: fondo `#F2F8FF`, nessun bordo, su pagina bianca: **1,07:1**.
  La si riconosce come comando solo dalla matita. Da noi le scelte in box hanno il bordo `#909194` (3,10:1). Da
  segnalare; per il web resta il nostro.

### 10. Chip 32 a pillola — **non portare (P3)**

- **[F]** `chips` (`7171:48947`): 32 di altezza, padding 4/16, raggio 999, testo 14/20 Semi Bold, scelta `#0047BB` con
  testo bianco, icona a sinistra (filtri) o a destra (×). **[I]** 32 passa il minimo AA (24) ma non il nostro 48; il
  raggio e il corpo divergono dai nostri (raggio 8, 16 semibold). Incoerenza dichiarata, da discutere col gruppo:
  sul web teniamo 48.

### 11. OTP — **non portare**

- **Nodo**: `input-otp` (`7171:49470`), template «Autorizzazioni e accessi»
  [`1886:1434`](https://www.figma.com/design/vR4xbby27RhF5ODl8iq4Pg/?node-id=1886-1434) e guida `1886:1653`.
  Screenshot guardati.
- **[F]**: 4, 5 o 6 cifre; stati `empty | active | filled | error`; caselle a trattino 40 × 48 (48 × 48 compilate),
  nota centrata 16/24, in errore icona + messaggio rosso **al posto** della nota; sotto, `show-action` («→ Bottone»,
  per il reinvio). Il template è «Header (stepper 1 di 2, titolo, descrizione) + Code area».
- **Perché no [I]**: il nostro OTP ha già caselle boxed, campo unico con `one-time-code`, reinvio con attesa che non
  parla, esito **sopra** la nota (la nota non sparisce). Unica cosa da tenere a mente: Zenit prevede 4/5/6 cifre come
  property; il nostro dovrebbe poter fare lo stesso (verificare che la lunghezza sia un parametro e non un markup fisso).

### 12. Reindirizzamento con attesa a tempo — **adattare con cautela, P3**

- **Nodo**: `2713:11956` (Esiti in «Componenti nascosti»): «Ti stiamo reindirizzando su [nome merchant]», «attendi
  XX:XX secondi», anello di caricamento. Screenshot guardato.
- **[I]** Sul web un cambio di pagina a tempo tocca WCAG 2.2.1 (tempo regolabile) e 3.2.2: va bene solo **dopo**
  un'azione della persona, con un link «Vai ora» visibile e il conto che non si annuncia ogni secondo (la stessa regola
  del nostro reinvio OTP). Utile per l'uscita verso pagamenti esterni.

### 13. «1 di 2» nell'intestazione — **adattare se serve ai funnel, P3**

- **Nodo**: `1886:1434`: header con indietro, «…», «?», ×; sotto «**1** di 2» e una barra gialla di avanzamento.
- **[I]** Fuori dal perimetro dei controlli; se i moduli lunghi lo chiedono, la forma web è il testo «Passo 1 di 2»
  nell'intestazione della pagina (nel `<title>` anche), la barra solo come decorazione.

### 14. Checkbox «prodotto» — **adattare, P3**

- **[F]** `checkbox` (`7171:37128`): `variant = default | product | option + description`; *product* = illustrazione +
  nome su massimo 2 righe (guida Filtri, «Prodotti»). **[I]** Da noi è una scelta in box con un'immagine di tipo a
  sinistra: basta ammettere l'immagine (`aria-hidden`, il nome sta nel testo).

---

## Censimento delle istanze «di modulo» (dieci page, lette con `findAllWithCriteria`)

| page | componenti (istanze) |
|---|---|
| Filtri | `chips` 40 · `input-text` 4 · `checkbox` 1 · `chips-block` 1 (locale) · `checkbox-block` 1 (locale) |
| Appuntamenti | `toggle/default` 20 |
| Autorizzazioni e accessi | `input-otp` 1 |
| Card - Selezione | `card/selection/payments` 40 |
| Card - Indirizzi | `card/address/selectable` 3 |
| Profilo | `tag/status` 15 |
| Mappa | `chips` 6 (+ pin di mappa) |
| Pagina Operazioni · PWallet | `search/page-search` 2 · 1 |
| Componenti nascosti | `chips` 9 · `tag/status` 17 · `toggle/text` 3 · `progress/spinner` 3 · `search/page-search` 2 · `checkbox` 1 |

Limite dichiarato: `findAllWithCriteria` non attraversa gli SLOT e salta i figli invisibili d'istanza, quindi i numeri
sono un **minimo**; bastano a dire *quali* controlli il file usa, non quanti. Le page Bacheca, Menu, Esiti (template),
Coachmark, Assistenza e le altre Mappature (Spedizioni, Preventivo, Timeline…) le ho viste solo nell'indice delle page
e dei frame: non le ho censite né fotografate, quindi lì un pattern di modulo potrebbe esserci ancora.
