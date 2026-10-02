# Censimento dei controlli di modulo — che cosa c’è e che cosa manca per un set completo (02/10)

**Domanda dell’utente** (02/10): lo stepper numerico non è mai stato valutato; «vedrei i kit di riferimento e farei un
controllo su quanto manca per avere un set completo di tutti i controlli per il web moderno».

**Risposta in breve.** Su **60 controlli e pattern** censiti la nuova UI «boxed» ne copre **38 per intero** e **3 in
parte**; ne mancano **19**. Fra i 22 da chiudere (mancanti più parziali), **4 sono P1** (servono già oggi nelle pagine
Poste del kit), **11 P2** e **7 P3**. Lo stepper numerico è uno dei P2, e una cosa va detta subito: **nel kit HTML non
esiste un controllo «− 0 +»**, né nella libreria Figma né nel file dell’app dei consulenti (v. §3). Il kit usa il campo
numerico del browser (`input type="number"`, con le freccette di sistema), che la nuova UI ha già sostituito con un campo
di testo a tastiera numerica.

Documento di sola analisi: nessun file del pacchetto né del kit è stato modificato.

> **Aggiornamento del 02/10 notte.** Dopo il censimento i controlli mancanti sono stati costruiti (prima in `nuovi/`,
> poi integrati nel modulo) e sono arrivati tre pattern dalla libreria app Zenit (`ZENIT-PATTERN.md`). La tabella del §4
> è aggiornata a oggi: **63 righe** (le 60 di prima più scelta non disponibile, indirizzi salvati, importo «Da» / «A»),
> nuova UI **sì 52**, **parziale 1** (13, l’aiuto: decisione aperta), **no 10**. Da chiudere: **P1 nessuno**, **P2 4**
> (3, 12, 13, 52), **P3 7**. Restano invariati il metodo (§1), la fotografia del KIT HTML attuale (§2) e la ricerca dello
> stepper (§3); i difetti del kit del §2 sono ora in `CENSIMENTO.md` alla radice del repo (§55, §59, §60).

---

## 1. Metodo e perimetro

| fonte | che cosa ho letto | come | data |
|---|---|---|---|
| **Kit HTML** `kit_posteit_current/` | 54 pagine `.shtml` sotto `pages/` (con gli include risolti in modo ricorsivo, commenti HTML esclusi) e 147 file `.html`; il foglio `assets-da/core/css/core.css` (classi che contengono parole di controllo: 147 trovate, ognuna contata nel CSS, nel markup e negli script) | script Python di sola lettura; nessun file temporaneo nel kit | 02/10 |
| **Libreria Figma** «UI Library - Poste.it» `h5vaYJomRGgEPKXR1LsfYu` | 23 set delle page INPUT e affini (Text input, Toggle, Select, Slider, Upload, Button group, Box, Summary, Tag, Popover): nomi, varianti, property | Plugin API, sola lettura, per id (gli id da `scratchpad/cc/nomi-set.txt`, fotografia del 30/09) | 02/10, letto dal vivo |
| **Branch di lavoro** `ML60V51le35kRiRZKb0O2u`, page WIP | i 13 set `*_boxed` della nuova UI e le righe della tavola «casistiche» | Plugin API, sola lettura | 02/10 |
| **App dei consulenti** «UI - POLO - Nuovo Conto» `SIfKRy1bIsBDh6EUelAXR9` | 7 page; conteggio delle istanze per componente su «Progettazione» (16 775 istanze) e «Campi Input & Chips» (612); property dei 22 componenti di input; ricerca di nodi «stepper/quantità/contatore/slider/…» su «Esplorazioni» | Plugin API e ricerca nella libreria dell’app («Zenit · Libreria · Componenti App»), sola lettura | 02/10 |
| **Nuova UI boxed** | `includes-da/object/pills-light-genericform-boxed.html` (1 826 righe), `README.md`, `PIANO-02-10.md`, `scratchpad/campi-boxati/INVENTARIO.md`, gli attributi di `form-boxed.js` | lettura | 02/10 |
| **Riferimenti del web** | indici dei componenti di GOV.UK (37), USWDS (47), Carbon (41), Atlassian (forme e input: 14), WAI-ARIA APG (30 pattern), Material 3 (pagine dei singoli componenti; l’indice non si legge senza JavaScript, verificato il titolo di ogni pagina citata), più le pagine di dettaglio citate in fondo | ogni URL controllato: tutti rispondono 200 tranne GitHub, che dal proxy risponde 403 ma è già citato nel README | 02/10 |

**Come si legge «priorità»**
- **P1** — serve già nei moduli Poste: il controllo (o il bisogno) compare in pagine vere del kit, non solo nella vetrina
  `ui-elements-form.shtml`. Le pagine sono nominate nella colonna «Kit HTML».
- **P2** — comune nei sistemi moderni (almeno due dei riferimenti) e plausibile nei servizi Poste.
- **P3** — di nicchia, o assente da quasi tutti i riferimenti.

**Come si legge «nuova UI»**: **sì** = c’è nel modulo di prova, con la sezione · **parziale** = c’è una parte · **no**.
Le sezioni sono quelle del modulo: *in cima* (riepilogo), *Dati personali*, *Contatti*, *Ricerca e indirizzo*,
*Pagamento*, *Ritiro*, *Quantità e scelte brevi*, *Profilo*, *Movimenti da scaricare*, *Date: periodo e scadenza*,
*Documenti e accesso*, *Più scelte e codice*, *Consensi e preferenze*, *Prove da decidere*, *Stati dei campi*, *Campi
su fondi diversi*.

**Limiti dichiarati**
- La ricerca nel file dell’app è per **nome** di nodo e di componente: un controllo disegnato a mano con un nome generico
  («Frame 123») non lo trova. La libreria dell’app («Zenit») non l’ho elencata per intero: ho visto solo i componenti che
  il file usa, più tre ricerche mirate.
- Nella libreria Figma ho letto i set delle page di input, non tutte le 272 voci.
- Nel kit «vetrina» vuol dire che il controllo sta solo in `ui-elements-form.shtml` (e negli include che quella pagina
  carica): esiste come componente ma nessuna pagina di servizio lo usa.

---

## 2. Che cosa c’è nel kit HTML (le fonti della colonna «Kit HTML»)

**Tipi di `input` resi** (commenti esclusi): `text` 70 · `radio` 61 · `checkbox` 42 · `number` 9 · `password` 5 ·
`file` 4 · `email` 4 · `tel` 3 · `range` 3. Più `select` 9, `textarea` 4, `datalist` 3, `output` 3, `fieldset` 59.
**Nessun** `date`, `time`, `search`, `color`, `month`. Nessun campo del kit ha `autocomplete` né `inputmode`.
Ruoli ARIA di controllo: solo `radiogroup` (4 pagine) e `tablist` (glossario). Nessun `slider`, `spinbutton`, `switch`,
`combobox`, `listbox`.

**Famiglie di classi di controllo in `core.css`, con l’uso nelle pagine**

| famiglia | classe | dove si usa | stati presenti |
|---|---|---|---|
| campo di testo con etichetta mobile | `.form-group-abs`, `.form-control`, `.control-label`, `.stable`, `.note` | 21 pagine (form-01, form-02, vol-01, login, cerca…, landing, premium, bacheca) | riposo, focus, errore (`.has-error`, 3 pagine), valido e attenzione (`.has-success`, `.has-warning`: solo vetrina), disabilitato (tratteggio) |
| addon nel campo | `.input-group-addon`, `-prefix`, `-decimals`, `-disabled`, `.btn-addon` | vetrina; calendario come addon in bacheca, myposte (index) | disabilitato |
| tendina | `.select-wrapper` + `select.form-control` | conti, carte, brand, scheda-default, vetrina | riposo, disabilitato |
| area di testo | `textarea.form-control` | solo vetrina (4) | riposo, disabilitato |
| checkbox e radio | `.form-check`, `.form-inline` | checkbox 13 pagine, radio 5 (form-privacy, cerca-mappa, carte, conti) | scelto, disabilitato, disabilitato scelto |
| scelte in box | `.box-rack` › `.form-check.form-boxed` | vetrina («modalità di pagamento») | scelto |
| tessere a icona | `.square-control` | vetrina (10) | scelta singola e multipla |
| chip | `.container-switch` › `.switch` › `.lever`, `.switch-right` | cerca-mappa, cerca-mappa-risultati, carte, conti, vetrina | scelta unica (radio), multipla (checkbox), con icona, a destra |
| interruttore | `.container-toggles` › `.toggles` | solo vetrina (3) | acceso, spento, disabilitato |
| cursore | `.container-range-slider` › `.form-range` (`input type=range` + `output` + `datalist`) | solo vetrina (3) | passi, disabilitato |
| codice usa e getta | `.form-otp` | solo vetrina (8 caselle) | — |
| caricamento file | `.input-upload`, `.dragging-upload` | solo vetrina | — |
| requisiti della password | `.box-rack.box-small` con `role="alert"` | solo vetrina | soddisfatto, non soddisfatto |
| barra di ricerca | `.form-searchbar` | **13 pagine** (cerca×7, home, bacheca, conti, carte, documentale, glossario) | — |
| filtri a bottoni | `fieldset role="radiogroup"` con `.btn-filter-search` | cerca-mappa, cerca-mappa-risultati, conti, carte | — |
| sola lettura | `.label-like` + `.form-control-static` | **17 pagine** | — |
| controllo segmentato | `.radio-segmented-control-wrapper`, `.ctrl-btn-*`, `.segments-*` | **nessuna**: CSS senza markup (già noto: `ctrl-btn-*` è un gestore JS senza bersaglio) | — |
| autocomplete | `pills-light-autocomplete-example.html` (accessible-autocomplete di GOV.UK) | **nessuna**: l’include è dentro un commento in `ui-elements-form.shtml:116-119` | — |

**Bisogni che il kit ha già nelle pagine, senza un controllo dedicato**: un intervallo di date «Dal / Al» fatto con due
campi di testo e l’icona del calendario che non apre niente (bacheca, conti, carte); importi minimo e massimo con
`type="number"` (conti, carte); un messaggio d’errore generico in cima ai moduli, non collegato ai campi (form-01, vol-01).

**Difetti del kit trovati di passaggio** (da portare in `CENSIMENTO.md`, non corretti qui):
1. **cursore**: in due dei tre esempi l’`input` punta a `list="marcator0"` / `"marcator1"` ma il `datalist` si chiama
   `marcatori0` / `marcatori1`: i segni del cursore non sono collegati (`pills-light-genericform-otherelements.html:723-726`, `:739-742`);
2. **filtri di ricerca**: `role="radiogroup"` su un `fieldset` che contiene il bottone «Filtri» e nove radio con un `name`
   diverso ciascuna: ogni radio è un gruppo da sola, una volta scelta non si toglie, e il lettore di schermo annuncia una
   scelta singola che non c’è (`cerca-mappa.shtml:109`; corretto il 02/10 notte: la prima stesura diceva «solo bottoni»);
3. **password e «Localizzami»**: il comando nel campo è un `<a href="#">`, non un bottone (`pills-light-genericform.html:336`, `:382`).

---

## 3. Lo stepper numerico: dove l’ho cercato

| dove | esito |
|---|---|
| kit HTML (markup, `core.css`, script) | **non c’è**. Le quantità sono `input type="number"` con le frecce del browser (`pills-light-genericform.html:239-276`, importi in conti e carte). Le uniche icone «+» e «−» del kit aprono e chiudono pannelli (tile, accordion) |
| libreria Figma | **non c’è**. `stepper` (2354:8649) è l’indicatore dei passi di un percorso, non un campo |
| app dei consulenti | **non c’è**. `stepper` e `stepper/default` (208 istanze) sono indicatori di passi («2 di 2»); «PROPOSAL_ Counter» in «Esplorazioni» è un contatore di avanzamento («0 / 3 azioni»). Le ricerche «quantity selector plus minus» e «counter input» nella libreria dell’app non danno risultati |
| branch, tavola «casistiche» | **solo come regola scritta**, riga «Quantità piccola · 1–10» (24653:85): *«Campo corto con − e + ai lati, ognuno nel suo box; per numeri grandi un campo semplice. I due bottoni hanno un’etichetta («Togli uno», «Aggiungi uno») e il valore si annuncia; il campo resta scrivibile»*. Non è disegnato né costruito |

⚠ La descrizione dell’utente («− 0 +», stati errore/valido/focus/disabilitato) coincide con l’*Input numerico* di
Bootstrap Italia e con il *Number input* di Carbon: se lo stepper visto sta in un altro kit, serve il link per
confrontarlo.

**Pattern consigliato** (fonti in fondo): campo di testo con `inputmode="numeric"` (GOV.UK sconsiglia `type="number"`:
la rotellina del mouse cambia il valore e i valori non validi non danno errore) con due bottoni veri ai lati, ognuno col
suo nome; tastiera come lo *spinbutton* di W3C APG (freccia su/giù, Home/Fine per minimo e massimo, il campo resta
scrivibile; `aria-valuemin`, `-max`, `-now`), con l’esempio «Quantity Spin Button» come modello; stati di Carbon
(riposo, hover, focus, errore, attenzione, disabilitato, sola lettura), bottone «−» spento al minimo e «+» al massimo
senza perdere il focus, valore annunciato con una regione `aria-live`. Carbon lo limita a **piccoli aggiustamenti**: per
intervalli ampi campo semplice o cursore. Nella nuova UI: box da 66, bottoni con area di 48 × 48 dentro il box o in box
propri (da decidere, come già scritto nella tavola).

---

## 4. Tabella di sintesi

Colonne: **Kit HTML** (dove) · **Figma** (libreria principale; *WIP* = set `_boxed` del branch) · **App** (consulenti) ·
**Nuova UI** (sezione del modulo di prova) · **Riferimenti** (G = GOV.UK, U = USWDS, M = Material 3, C = Carbon,
A = Atlassian, W = W3C APG) · **P** = priorità · **Nota**.

### 4.1 Campi di testo e loro varianti

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 1 | campo di testo | sì, 21 pagine | `text-field` (16 varianti); WIP `text-field_boxed` (19) | `input-text` | **sì** · Dati personali, Stati dei campi | G U M C A | P1 | — |
| 2 | campi a formato noto (email, codice fiscale, IBAN) | `type=email` 4 pagine; nessun controllo di formato | `text-field` | `input-text` | **sì** · CF in Dati personali, IBAN in Pagamento (maiuscolo mentre si scrive, conteggio, controllo mod 97), email negli Stati | G (email addresses, names) U (validation) | P1 | — |
| 3 | maschera di inserimento (spazi automatici in IBAN, carta, telefono) | no | no | no | **no** | U (input mask) | P2 | la nuova UI lascia spazi e trattini liberi, che è anche la regola di GOV.UK: valutare solo la **visualizzazione** a gruppi, non la maschera che blocca |
| 4 | telefono con prefisso internazionale | `tel` + `select` prefisso, vetrina | `text-field` has-prefix; WIP `select_boxed` con bandiera | `phone-number` | **sì** · Contatti (prefisso a tendina in un box suo; +39 fisso) | G (telephone numbers) | P1 | — |
| 5 | password con mostra/nascondi | login, vetrina | `text-field` con icona in coda | icona nascondi-elemento | **sì** · Documenti e accesso | G (password input) | P1 | nel kit il comando è un link, non un bottone (§2) |
| 6 | requisiti della password | vetrina (`role=alert` su ogni riga) | `password-requirement`; WIP `requirement_boxed` | `progress/password` (misuratore «Insufficiente», esplorazione) | **sì** · Documenti e accesso, spunte progressive | G (passwords) | P1 | `role=alert` su ogni riga del kit annuncia sei avvisi a ogni tasto: la nuova UI va verificata col lettore di schermo |
| 7 | area di testo con contatore | vetrina, senza contatore | `text-area`; WIP `text-area_boxed` | `input-text` show-counter | **sì** · Ritiro (note per l’ufficio) | G U (character count) | P2 | — |
| 8 | prefisso e suffisso fissi (IT, %, €) | addon, vetrina | `text-field` has-prefix/has-suffix | `input/amount` | **sì** · Pagamento | U (input prefix/suffix) G | P1 | — |
| 9 | importo in euro | `number` + centesimi in un secondo campo; conti, carte | `text-field` has-cents-field | `input/amount/default` | **sì** · Pagamento (tre forme) | G (text input) | P1 | — |
| 10 | campo con azione testuale («Applica / Rimuovi») | no | `text-field` has-button; WIP has-action | `input-discount` | **sì** · Pagamento (codice sconto) | — | P2 | lo stato «applicato» col fondo azzurro dell’app resta da decidere (INVENTARIO M14) |
| 11 | comando «svuota» (×) | no | icona in coda | icona chiudi | **sì** · Dati personali (Comune), Ritiro | M (text fields) | P2 | — |
| 12 | «Localizzami» (posizione) | vetrina (`geoloc`) | icona in coda | — | **no** | — | P2 | serve per la ricerca degli uffici; il permesso di posizione va chiesto al tocco, mai al caricamento |
| 13 | aiuto contestuale («i», spiegazione che si apre) | popover nella vetrina | `popover` | `tooltip`, `info-button` | **parziale** · Prove da decidere (A «i» nel box e B fuori col popover del kit, C link sotto la nota), aiuto sotto l’IBAN | G (details) W (disclosure, tooltip) | P2 | costruito in tre forme; manca la decisione del gruppo (consiglio C, M9) |
| 14 | sola lettura | `.form-control-static`, 17 pagine | `summary-field` | `text-block/readonly` | **sì** · Dati personali | C (read-only states) | P1 | — |
| 15 | disabilitato | sì, tratteggio | `state=disabled` | `card/selection` blocked | **sì** · Documenti e accesso, Stati | C (disabled states) | P1 | consiglio della nuova UI: prima la sola lettura |

### 4.2 Scelte

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 16 | checkbox singola (consenso) | 13 pagine | `toggle-single-checkbox-radio` | `checkbox-item` | **sì** · Consensi | G U M C A W | P1 | — |
| 17 | gruppo di checkbox | form-privacy, vetrina | `toggle-group` | `checkbox` | **sì** · Consensi (errore di gruppo) | G U | P1 | — |
| 18 | checkbox «in parte» (seleziona tutti) | no | no | no | **no** | W (checkbox mixed) M C | P3 | solo se nasce un elenco con «seleziona tutti» (consensi multipli) |
| 19 | radio | 5 pagine | `toggle-single-checkbox-radio` | non c’è (scelta in un pannello) | **sì** · Dati personali (in riga), Movimenti | G U M C A W | P1 | — |
| 20 | scelte in box (radio e checkbox) | `.box-rack`, vetrina (pagamento) | `toggle-boxed-group` | `checkbox` variante prodotto, `card/selection/payments` | **sì** · Pagamento | C (tile) | P2 | in Figma manca l’asse radio/checkbox (PIANO, richiesta 14) |
| 21 | tessere a icona (`square-control`) | vetrina | `square-control` | — | **sì** · Prove da decidere, filtri B (primo livello «Prodotto», `.box-tessera`) | C (tile) | P2 | riallineate come scelte in box a checkbox (Zenit, guida Filtri); fuori dai filtri non servono |
| 22 | chip a scelta unica | cerca-mappa, carte, conti | `button-group-chip-single`; WIP `_boxed` | `chips`, `draft_chips` | **sì** · Ritiro (fascia oraria), Profilo | M (chips) | P1 | — |
| 23 | chip a scelta multipla | cerca-mappa-risultati, vetrina | `button-group-chip-multiple`; WIP `_boxed` | `chips` | **sì** · Profilo (interessi) | M (filter chips) | P1 | — |
| 24 | domanda che si chiude sulla risposta | no | WIP `has-close` | flusso QAV | **sì** · Profilo | — | P3 | proposta nostra; nessun riferimento la descrive: va provata con le persone |
| 25 | interruttore | vetrina | `toggle-single-switch`; WIP `_boxed` | `toggle/default`, `toggle/text` | **sì** · Consensi e preferenze (salva subito) | W (switch) M C A | P2 | — |
| 26 | controllo segmentato (2–4 viste o opzioni brevi su una riga) | CSS presente, **nessun markup** | no | `[BETA]segmented-control` (45 istanze) | **sì** · Quantità e scelte brevi (Privato / Azienda) | M (segmented buttons) C (content switcher) W (radio group) | P2 | gruppo di radio, non bottoni; da decidere col gruppo (M37) |
| 27 | filtri a bottoni in testa ai risultati | cerca-mappa, cerca-mappa-risultati, conti, carte | no | filtri + ricerca | **sì** · Ricerca e indirizzo (filtri a chip, A) e Prove da decidere (pannello «Filtri (n)», B) | C (content switcher) M (filter chips) | **P1** | i filtri **sono** chip, con la semantica giusta; nel kit resta il difetto del §2 |

### 4.3 Elenchi e ricerca

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 28 | tendina di sistema | 5 pagine | `select`; WIP `select_boxed` | `select` | **sì** · Dati personali, Stati | G U C A | P1 | — |
| 29 | tendina custom (bandiera, icona, carta, dati ricchi) | no | WIP `select_boxed`, `listbox_boxed`, `option_boxed` | `card/selection/payments`, `sheet` a scelta unica | **sì** · Pagamento, Stati | W (select-only combobox) | P2 | — |
| 30 | autocomplete (scegli da un elenco lungo) | solo esempio, **commentato** | WIP `listbox_boxed` (la lista è ancora un frame in molte tavole) | `autocomplete` (1 istanza) | **sì** · Dati personali (Comune), Ritiro (Ufficio) | W (combobox) U (combo box) C A | P1 | — |
| 31 | campo misto (scrivi o scegli) | no | no | `dropdown-list` | **sì** · Documenti e accesso (Motivo), Stati | W (combobox) | P2 | — |
| 32 | selezione multipla da elenco, con le scelte come chip («tag») | no | no | no | **sì** · Più scelte e codice | C (dropdown, multiselect) A (select multi) M (input chips) | P2 | combobox con `aria-multiselectable`; senza script restano le chip a checkbox |
| 33 | barra di ricerca della pagina | `.form-searchbar`, **13 pagine** | `text-field-search` | `search/page-search` | **sì** · Ricerca e indirizzo (barra in box con suggerimenti) e Prove da decidere (quattro varianti A–D) | U M C (search) | **P1** | consiglio: C dove la ricerca è il compito della pagina, A nei moduli; la decisione è del gruppo |
| 34 | elenco sempre aperto da cui scegliere (listbox) | no | no | no | **no** | W (listbox) | P3 | — |

### 4.4 Numeri

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 35 | campo numerico (quantità, CAP, peso) | `type=number`, conti, carte | `text-field` | `input-text` | **sì** · Ritiro (peso + unità), Pagamento | G (text input) | P1 | `type=text` + `inputmode`, frecce del browser tolte (INVENTARIO D8) |
| 36 | **stepper numerico (− n +)** | **no** (§3) | **no** | **no** | **sì** · Quantità e scelte brevi (spinbutton W3C, − e + fuori dal Tab, campo scrivibile) | C (number input) W (spinbutton, esempio quantità) | P2 | v. §3 e `nuovi/numeri/NOTE.md` |
| 37 | cursore (slider) | vetrina, con bolla e segni | `slider` (7 varianti) | no | **sì** · Quantità e scelte brevi (importo della rata, campo collegato) | W (slider) M U C A | P2 | il campo accanto dà il valore preciso; nel kit resta il difetto dei segni (§2) |
| 38 | cursore a intervallo (due maniglie) | no | no | no | **no** | W (slider multi-thumb) C | P3 | al suo posto l’importo «Da» / «A» (riga 63), come raccomanda Baymard |
| 39 | valutazione (stelle) | no | no | no | **no** | nessuno dei sei | P3 | per i questionari di soddisfazione meglio radio con etichette |

### 4.5 Date e ore

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 40 | data che si conosce (tre campi) | no (testo + icona) | no | solo in lettura (`text-block/readonly` date) | **sì** · Dati personali (data di nascita) | G (date input, dates) U (memorable date) | P1 | — |
| 41 | data con un limite (calendario di sistema) | no | no | — | **sì** · Ritiro, Stati | G (dates) | P2 | — |
| 42 | calendario con giorni non disponibili | icona del calendario che non apre niente (bacheca, myposte) | no | icona calendario (2) | **sì** · Ritiro (appuntamento) | W (date picker dialog) U M C A | P1 | appuntamenti in ufficio (kit `appuntamenti-home`); da provare coi lettori di schermo (README) |
| 43 | intervallo di date | **«Dal / Al»** in bacheca, conti, carte | no | — | **sì** · Date: periodo e scadenza (un calendario, due tocchi), Movimenti (chip + «Altro periodo» in cifre), Prove da decidere (calendario con conferma, B) | U (date range picker) C M | **P1** | «Al» non prima di «Dal», errore sul campo che sbaglia; consiglio B (con conferma) per il periodo |
| 44 | ora | no | no | icona orologio | **sì** · Ritiro (elenco degli orari ogni 15 minuti) | U (time picker) M A | P2 | — |
| 45 | mese e anno (scadenza di una carta) | no | no | — | **sì** · Date: periodo e scadenza | G (payment card details) | P2 | due box, mai `type=month` (INVENTARIO P3) |

### 4.6 File, codici, dati composti

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 46 | caricamento di un file | `.input-upload`, vetrina | `list-file`, `list-file-item` | «Upload kit contrattuale» | **sì** · Documenti e accesso (cestino, file tolto annunciato) | G (file upload) U (file input) C | P2 | — |
| 47 | caricamento di più file con trascinamento | `.dragging-upload`, vetrina | `file-upload` (riposo, in caricamento, hover) | — | **sì** · Documenti e accesso (barra, esito per file, limite) | G U C | P2 | — |
| 48 | foto del documento dalla fotocamera | no | no | — | **no** | HTML (`capture`) | P3 | sul telefono `accept="image/*"` apre già la fotocamera; un controllo dedicato serve solo con la guida all’inquadratura |
| 49 | codice usa e getta | `.form-otp` 8 caselle, vetrina | `text-field-otp`; WIP `_boxed` (slot `Digits`) | `input-otp` (4/5/6), `validation-code` | **sì** · Documenti e accesso, Stati | G (confirm a phone number) web.dev | P1 | ⚠ GOV.UK raccomanda **un campo solo** con `autocomplete="one-time-code"`: le caselle vanno provate col lettore di schermo e con l’incolla |
| 50 | «invia di nuovo il codice» con attesa | no | no | — | **sì** · Più scelte e codice («Invialo di nuovo», attesa, codice scaduto, tentativi) | G (confirm a phone number: «Not received a text message?») | P2 | senza script il bottone invia il modulo e il servizio rimanda il codice |
| 51 | indirizzo (ricerca + campi separati) | no | no | `Indirizzo` (in lettura) | **sì** · Ricerca e indirizzo (ricerca + via, CAP, comune, provincia; «Inseriscilo a mano») | G (addresses) | **P1** | — |
| 52 | dati della carta di pagamento | no | no | — | **no** | G (payment card details) | P2 | solo se il pagamento non passa da una pagina esterna |

### 4.7 Struttura e validazione

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 53 | gruppo con titolo (`fieldset` + `legend`) | 20 pagine (spesso con la legenda nascosta) | `toggle-group`, `form-fieldset` | — | **sì** · ovunque, legenda visibile | G (fieldset) | P1 | — |
| 54 | etichetta, nota, «(facoltativo)» | sì, senza segno dei facoltativi | `text-field` | `show-helper-text` | **sì** | G (question pages) | P1 | — |
| 55 | errore sotto il campo | icona nell’etichetta; `.help-block` nel CSS ma non nel markup | `feedback=error` | `status=error` | **sì** · Dati personali, Stati | G (error message) U (validation) | P1 | — |
| 56 | riepilogo degli errori | messaggio generico in cima (form-01, vol-01), senza link ai campi | `box-message-*` | `alert` | **sì** · in cima | G (error summary) | P1 | — |
| 57 | esiti valido e attenzione | vetrina | `feedback=valid/warning` | no | **sì** · Contatti, Stati | U (validation) C | P1 | — |
| 58 | attesa nel campo (anello, skeleton) | no | no | `progress/spinner` | **sì** · Consensi (salvataggio), Ritiro (ricerca uffici), Pagamento (conti) | C (inline loading) A (spinner, skeleton) | P2 | — |
| 59 | modifica in linea (un valore letto che diventa campo) | no | no | — | **no** | A (inline edit) | P3 | nei riepiloghi Poste basta il link «Modifica» che torna alla domanda (G, check answers) |
| 60 | firma, scelta del colore, captcha | no | no | no | **no** | nessuno dei sei come componente | P3 | fuori perimetro finché un servizio non li chiede |

### 4.8 Pattern dalla libreria app Zenit (aggiunti il 02/10 notte)

| # | controllo | Kit HTML | Figma | App | Nuova UI | Riferimenti | P | Nota |
|---|---|---|---|---|---|---|---|---|
| 61 | scelta non disponibile, col motivo (voce di tendina, scelta in box) | radio `disabled` grigia senza motivo (vetrina); nessuna voce spenta nelle tendine | no | `card/selection/payments` `status=blocked` | **sì** · Pagamento (conto da addebitare, «Come vuoi ricevere la carta») | W (APG, opzioni spente raggiungibili) | P1 | `aria-disabled` e non `disabled`, motivo in un `.tag` collegato con `aria-describedby` |
| 62 | indirizzi salvati con «Un altro indirizzo» | no | no | `card/address/selectable` | **sì** · Ricerca e indirizzo («Dove consegniamo il pacco») | G (radios, conditional reveal) | P1 | badge «Preferito» e «Consigliato» nell’etichetta |
| 63 | importo minimo e massimo («Da» / «A») | «Importo minimo» e «massimo» in conti e carte, `type="number"`, nessuna regola fra i due | no | Range block | **sì** · Ricerca e indirizzo (filtri), Prove da decidere (filtri B) | Baymard (slider interfaces) | P2 | «A» non sotto «Da», errore sul solo «A» |

**Conti al 02/10 notte**: 63 righe · nuova UI **sì 52**, **parziale 1** (13), **no 10**.
Da chiudere (no + parziale) per priorità: **P1 nessuno** · **P2 4** (3, 12, 13, 52) · **P3 7** (18, 34, 38, 39, 48, 59, 60).
*Al censimento del 02/10 (60 righe) erano: sì 38, parziale 3 (13, 33, 43), no 19; P1 4 (27, 33, 43, 51), P2 11, P3 7.*

---

## 5. Controlli già fatti: stati e varianti che mancano rispetto ai riferimenti

| controllo | che cosa manca | perché conta | fonte |
|---|---|---|---|
| autocomplete | ~~**selezione multipla**~~ (fatta: riga 32); ancora da fare: **gruppi di voci** con un titolo (es. «Uffici vicini» / «Altri»); stato «**servizio non raggiungibile**» con «Riprova» (oggi c’è l’attesa, non l’errore) | gli elenchi lunghi di Poste (uffici, comuni, paesi) li chiedono | W combobox; C dropdown; A select |
| tendina custom | ~~voce **non disponibile**~~ — fatta il 02/10 notte (riga 61) | conto o carta bloccati: l’app ha `status=blocked` sulla card di pagamento | app `card/selection/payments` |
| tendina di sistema | in Figma manca lo stato **sola lettura** | coerenza con il campo di testo | C read-only |
| data e calendario | ~~intervallo~~, ~~mese/anno~~ e ~~data scritta male annunciata~~ (fatti il 02/10 notte, righe 43 e 45; «Dal» / «Al» danno errore sul campo che sbaglia); resta: giorni non disponibili sul campo di sistema (oggi solo `min`/`max`) | Movimenti: «Altro periodo» è scritto a mano | U date range picker; G dates |
| ora | ~~ora libera~~ — fatta: il campo si scrive in 24 ore coi due punti automatici, il pannello degli orari resta per la scelta | appuntamenti fuori griglia | U time picker |
| chip | stato **disabilitato** e **errore di gruppo** in Figma: `button-group-chip-single` ha solo `enabled|hover` | una fascia oraria esaurita deve restare visibile e spenta | M chips |
| scelte in box | **disabilitato** e **errore** in Figma (`toggle-boxed-group` ha solo `selected` e `type`); asse radio/checkbox | metodo di pagamento non disponibile | C tile |
| checkbox | stato **in parte** (seleziona tutti); errore sul **singolo** consenso obbligatorio in Figma (c’è su `toggle-single-checkbox-radio`, non su `toggle-group`) | consensi | W checkbox |
| interruttore | in Figma `toggle-single-switch_boxed` non ha gli stati **in salvataggio** ed **errore di salvataggio**, che l’HTML ha | il comportamento ottimista va disegnato | — |
| OTP | ~~campo unico~~ (prova da decidere), ~~invia di nuovo~~, ~~codice scaduto~~, ~~tentativi rimasti~~: fatti il 02/10 notte in «Più scelte e codice»; resta la prova col lettore di schermo | è il pattern raccomandato da GOV.UK e serve a chi incolla o usa la sintesi vocale | G confirm a phone number; web.dev |
| password | «**Blocco maiuscole attivo**» come nota mentre si scrive; conferma della password **uguale** annunciata appena coincide | errori frequenti al login | — (proposta, nessuno dei riferimenti la rende componente) |
| caricamento file | **anteprima** dell’immagine scelta; caricamento **interrotto** con «Riprova»; file troppo grande **prima** del caricamento | documenti d’identità fotografati | C file uploader; G file upload |
| campo di testo | stato **compilato dal browser** (riempimento automatico) da verificare sul fondo `#F7F7F9` | Chrome dipinge il campo di giallo-azzurro sopra il nostro fondo | — (da misurare) |
| area di testo | crescita automatica con il testo (oggi si allarga a mano, in verticale) | testi lunghi su telefono | M text fields |
| importo | messaggi per **minimo e massimo** già scritti nella nota (es. «da 1 a 999 €») e annunciati | ricariche e bollettini hanno limiti | G text input |
| riepilogo degli errori | variante per **errori del servizio** (il dato è giusto ma il servizio lo rifiuta), distinta dagli errori di compilazione | oggi si usa lo stesso messaggio | G error summary |
| tutti i controlli | il **focus ring** di Figma è ancora arancione (property `Focus Ring`): la proposta blu va portata in libreria se passa | coerenza HTML/Figma | README, «Focus ring: proposta» |

---

## 6. Da fare, in ordine di priorità

Stato al 02/10 notte: ✓ fatto · ○ da fare.

**P1 — servono ai moduli Poste di oggi** (tutti fatti)
1. ✓ **Intervallo di date** (43): un calendario a due tocchi, più la variante con conferma in prova; «Al» non prima di «Dal».
2. ✓ **Indirizzo** (51): ricerca dell’indirizzo e campi separati, a mano sempre possibile; più gli indirizzi salvati (62).
3. ✓ **Filtri di ricerca come chip** (27): A in pagina, B nel pannello «Filtri (n)»; la semantica sbagliata resta nel kit (§2).
4. ✓ **Barra di ricerca della pagina** (33): in box, con quattro varianti in prova; la scelta è del gruppo.

**P2 — comuni nei sistemi moderni e plausibili nei servizi Poste**
5. ✓ **Stepper numerico** (36).
6. ✓ **Cursore con campo collegato** (37).
7. ✓ **Controllo segmentato** (26), come gruppo di radio.
8. ✓ **Selezione multipla da elenco** (32).
9. ✓ **«Invia di nuovo il codice»**, codice scaduto (50), variante OTP a campo unico in prova.
10. ✓ **Mese e anno** (45).
11. ○ **Aiuto contestuale** (13): chiudere la decisione A/B/C.
12. ✓ **Tessere a icona** (21), nel pannello dei filtri.
13. ○ «Localizzami» (12), maschera di visualizzazione dei codici (3), dati della carta (52).
14. ○ Stati mancanti del §5 in Figma: chip e scelte in box disabilitati ed errore, interruttore in salvataggio ed errore.

**P3 — di nicchia**
15. ○ Checkbox «in parte» (18), elenco sempre aperto (34), cursore a due maniglie (38), valutazione (39), fotocamera (48),
    modifica in linea (59), firma/colore/captcha (60): solo se un servizio li chiede.

**Al kit** (non nel pacchetto): i tre difetti del §2 sono in `CENSIMENTO.md` (radice del repo, §55, §59, §60).

---

## Fonti (verificate il 02/10/2026)

**GOV.UK Design System** (Government Digital Service)
- Componenti — https://design-system.service.gov.uk/components/
- Text input (contro `type="number"`, `inputmode`, prefissi e suffissi) — https://design-system.service.gov.uk/components/text-input/
- Date input — https://design-system.service.gov.uk/components/date-input/ · Dates — https://design-system.service.gov.uk/patterns/dates/
- Password input — https://design-system.service.gov.uk/components/password-input/ · Passwords — https://design-system.service.gov.uk/patterns/passwords/
- Character count — https://design-system.service.gov.uk/components/character-count/
- Error summary — https://design-system.service.gov.uk/components/error-summary/ · Validation — https://design-system.service.gov.uk/patterns/validation/
- File upload — https://design-system.service.gov.uk/components/file-upload/
- Radios, Checkboxes, Select, Fieldset, Details — https://design-system.service.gov.uk/components/radios/ · https://design-system.service.gov.uk/components/checkboxes/ · https://design-system.service.gov.uk/components/select/ · https://design-system.service.gov.uk/components/fieldset/ · https://design-system.service.gov.uk/components/details/
- Addresses — https://design-system.service.gov.uk/patterns/addresses/ · Telephone numbers — https://design-system.service.gov.uk/patterns/phone-numbers/ · Email addresses — https://design-system.service.gov.uk/patterns/email-addresses/ · Names — https://design-system.service.gov.uk/patterns/names/
- Payment card details — https://design-system.service.gov.uk/patterns/payment-card-details/ · Bank details — https://design-system.service.gov.uk/patterns/bank-details/
- Confirm a phone number (codice in un campo solo, `one-time-code`, reinvio) — https://design-system.service.gov.uk/patterns/confirm-a-phone-number/
- Question pages — https://design-system.service.gov.uk/patterns/question-pages/ · Check answers — https://design-system.service.gov.uk/patterns/check-answers/

**U.S. Web Design System (USWDS)**
- Componenti — https://designsystem.digital.gov/components/overview/
- Combo box — https://designsystem.digital.gov/components/combo-box/ · Date picker — https://designsystem.digital.gov/components/date-picker/ · Date range picker — https://designsystem.digital.gov/components/date-range-picker/ · Time picker — https://designsystem.digital.gov/components/time-picker/ · Memorable date — https://designsystem.digital.gov/components/memorable-date/
- Range slider — https://designsystem.digital.gov/components/range-slider/ · Input mask — https://designsystem.digital.gov/components/input-mask/ · Input prefix/suffix — https://designsystem.digital.gov/components/input-prefix-suffix/
- File input — https://designsystem.digital.gov/components/file-input/ · Search — https://designsystem.digital.gov/components/search/ · Validation — https://designsystem.digital.gov/components/validation/ · Character count — https://designsystem.digital.gov/components/character-count/

**Material Design 3** (Google)
- Componenti — https://m3.material.io/components
- Text fields — https://m3.material.io/components/text-fields/overview · Chips — https://m3.material.io/components/chips/overview · Segmented buttons — https://m3.material.io/components/segmented-buttons/overview · Sliders — https://m3.material.io/components/sliders/overview · Switch — https://m3.material.io/components/switch/overview · Date pickers — https://m3.material.io/components/date-pickers/overview · Time pickers — https://m3.material.io/components/time-pickers/overview · Search — https://m3.material.io/components/search/overview · Checkbox — https://m3.material.io/components/checkbox/overview · Radio button — https://m3.material.io/components/radio-button/overview
- Implementazione web: material-web, `docs/components` — https://github.com/material-components/material-web

**IBM Carbon**
- Componenti — https://carbondesignsystem.com/components/overview/components/
- **Number input** (stepper, sette stati, quando usarlo) — https://carbondesignsystem.com/components/number-input/usage/
- Dropdown (anche multiselezione) — https://carbondesignsystem.com/components/dropdown/usage/ · Content switcher — https://carbondesignsystem.com/components/content-switcher/usage/ · Tile — https://carbondesignsystem.com/components/tile/usage/ · Slider — https://carbondesignsystem.com/components/slider/usage/ · Date picker — https://carbondesignsystem.com/components/date-picker/usage/ · File uploader — https://carbondesignsystem.com/components/file-uploader/usage/ · Toggle — https://carbondesignsystem.com/components/toggle/usage/ · Search — https://carbondesignsystem.com/components/search/usage/
- Read-only states — https://carbondesignsystem.com/patterns/read-only-states-pattern/ · Disabled states — https://carbondesignsystem.com/patterns/disabled-states/

**Atlassian Design System**
- Componenti — https://atlassian.design/components
- Date time picker — https://atlassian.design/components/datetime-picker · Calendar — https://atlassian.design/components/calendar · Range — https://atlassian.design/components/range · Select — https://atlassian.design/components/select · Inline edit — https://atlassian.design/components/inline-edit · Text field — https://atlassian.design/components/textfield · Toggle — https://atlassian.design/components/toggle

**W3C, WAI-ARIA Authoring Practices Guide (APG)**
- Pattern — https://www.w3.org/WAI/ARIA/apg/patterns/
- **Spinbutton** — https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/ · esempio «Quantity Spin Button» — https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/examples/quantity-spinbutton/
- Combobox — https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ · Select-only combobox — https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/ · Listbox — https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
- Slider — https://www.w3.org/WAI/ARIA/apg/patterns/slider/ · Slider multi-thumb — https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/
- Switch — https://www.w3.org/WAI/ARIA/apg/patterns/switch/ · Radio group — https://www.w3.org/WAI/ARIA/apg/patterns/radio/ · Checkbox — https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/
- Date picker dialog — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/ · Disclosure — https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ · Tooltip — https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/

**Altri**
- Bootstrap Italia (Designers Italia), *Input numerico* — https://italia.github.io/bootstrap-italia/docs/form/input-numerico/
- W3C, *WCAG 2.2* — https://www.w3.org/TR/WCAG22/ · *Understanding 2.5.8 Target Size (Minimum)* — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- WHATWG, *HTML — the input element* (`capture`, `type`) — https://html.spec.whatwg.org/multipage/input.html
- web.dev, *SMS OTP form best practices* — https://web.dev/articles/sms-otp-form
- Government Digital Service, *accessible-autocomplete* (base dell’esempio commentato del kit) — https://github.com/alphagov/accessible-autocomplete
