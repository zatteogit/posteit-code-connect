# Nuova UI degli elementi di modulo — piano dopo le richieste del 02/10

Stato al 02/10 sera. Tutte le richieste di oggi, con che cosa è fatto (HTML, Figma), che cosa manca e in che ordine
chiuderlo. Le decisioni aperte sono in fondo: vanno prese prima dei passi che le toccano.

## 1. Richieste di oggi: stato

| # | richiesta | HTML | Figma | manca |
|---|---|---|---|---|
| 1 | non «kit oggi»: dire che cosa si vede | ✓ | ✓ tavole e scatti | `scratchpad/campi-boxati/INVENTARIO.md` (23) e `pagina.html` (15) |
| 2 | calendario a sinistra, non cliccabile | ✓ | ✓ (era già in testa) | — |
| 3 | WIP in ordine, informazioni aggregate | — | ✓ sei sezioni, casi nuovi in «casistiche» | guida e anatomia non aggiornate (passo C) |
| 4 | interruttore leggibile e allineato | ✓ 28 × 18, testo a 36 | ✓ set aggiornati | tavola «prova · pomello» ferma alle proposte A/B/C |
| 5 | focus ring vecchio nell'HTML | ✓ proposta attiva di default | ✓ token di proposta, distacco 2 | — |
| 6 | «focus ring», non «anello di fuoco» | ✓ | ✓ | INVENTARIO, pagina.html (come #1) |
| 7 | stress a tutte le larghezze | ✓ finestra 320–1440 e campo 120–560 | ✗ | scatti dello stress sulla larghezza del campo nella tavola «stress» |
| 8 | fondo dei campi | ✓ `#F7F7F9` | ✓ token `…/surface/field` | — |
| 9 | campo valido: due hint | ✓ | ✓ set e istanze | — |
| 10 | password sull'artefatto | script pronto (`proteggi.py`) | — | pubblicare (passo A) |
| 11 | box allineati accanto ai gruppi | ✓ sonda verde | ✗ | controllare le schermate Figma con gruppi affiancati |
| 12 | autocomplete sulla ricerca + nota | ✓ | ✓ C8 | — |
| 13 | mostra password con l'icona | ✓ | ✓ C11 | — |
| 14 | scelte in box: checkbox, evidenziate e no | ✓ | ✓ C13 | asse `control=radio|checkbox` sul set; tag che esce col titolo lungo |
| 15 | orario | ✓ | ✓ C10 | — |
| 16 | M17 + M22 uniti e in HTML | ✓ | ✓ | — |
| 17 | messaggi medi e piccoli con la × | ✓ | ✓ C14 (piccolo come composizione) | property `has-closing-btn` sul piccolo |
| 18 | tendina custom con bandiere, campi misti | ✓ | ✓ C9, C15 | bandiere che la libreria non ha (segnalate) |
| 19 | icone nel campo: scenari e consiglio | ✓ link d'aiuto sotto l'IBAN | ✓ C12 | regola nella guida (passo C) |
| 20 | tendina con icona e dati ricchi | ✓ | ✓ C15 | — |
| 21 | maiuscolo automatico e feedback durante la compilazione | ✗ | ✗ | passo B |

## 2. Che cosa manca davvero, per strato

**HTML**
- Maiuscolo automatico (IBAN, codice fiscale, codice sconto): JS che converte mentre si scrive senza spostare il cursore,
  più `autocapitalize="characters"` per le tastiere del telefono. Solo CSS non basta: il valore inviato resterebbe minuscolo.
- Feedback mentre si scrive:
  - IBAN: la nota conta i caratteri; a IBAN completo il controllo delle cifre (mod 97) dice subito se torna; prima di
    completarlo, nessun errore;
  - password: i requisiti si spuntano uno alla volta (testo e icona, non solo colore).
- ⚠ Gli **axe** delle verifiche non sono girati da giorni: `axe-core` non è installato e lo script salta il controllo
  senza dirlo. Va installato e rieseguito su tutti i pezzi nuovi.

**Figma: componenti**
- La lista dei suggerimenti oggi è un frame disegnato a mano in ogni caso: va fatta componente (building block) con la
  voce in quattro forme: testo, bandiera, icona, dati ricchi.
- Tendina custom: un componente `select_boxed` con icona o bandiera in testa, invece del campo di testo con la freccia.
- `toggle-boxed-group`: asse `control=radio|checkbox` e titolo che va a capo col tag.
- `box-message-default-small`: `has-closing-btn`.
- `text-field_boxed`: maiuscolo e feedback progressivo da rappresentare (nota che conta, requisiti della password).

**Figma: tavole**
- Guida: regole nuove (icone nel campo, due hint del valido, campi misti, tendina custom, risposta che si chiude).
- Anatomia: `validation-text`.
- Interazione: scatto delle aree di tocco (interruttore cambiato).
- Prova pomello: la decisione (28 × 18) e le alternative scartate.
- Schermate: il modulo di prova Figma non ha i pezzi nuovi.
- Stress: gli scatti dello stress sulla larghezza del campo.

**Documenti**
- README: tabella «Dimensioni e spaziature» (interruttori), «Verifica fatta».
- INVENTARIO e pagina.html: «kit oggi» e «anello».
- Code Connect: template di `text-field_boxed` con `validation-text`; i due gate (`check_template_names`,
  `check_template_enums`) dopo le property nuove.

## 3. Ordine proposto

| passo | che cosa | perché in quest'ordine |
|---|---|---|
| A | pubblicare l'artefatto con la password | è pronto e l'hai chiesto; oggi è aperto a chiunque abbia il link |
| B | HTML: maiuscolo + feedback progressivo; axe installato e rieseguito | chiude l'HTML prima di disegnarlo |
| C | Figma componenti: lista suggerimenti, tendina custom, box a checkbox, messaggio piccolo, testo che conta | le tavole poi usano i componenti invece dei frame a mano |
| D | Figma tavole: guida, anatomia, interazione, pomello, schermate, stress | dipendono da C |
| E | documenti e Code Connect, gate | dipendono da C e D |
| F | ripubblicare l'artefatto (protetto), commit, diario | chiusura |

## 4. Decisioni aperte (servono a te o al gruppo)

1. **Password dell'artefatto**: va bene una password generata da me e scritta solo in chat, o ne vuoi una tua?
   Chi la conosce vede la pagina; i file CSS e JS restano pubblici (non contengono il modulo).
2. **Feedback mentre si scrive**: lo limitiamo a contatori, requisiti e controlli su un valore completo (IBAN a 27
   caratteri), senza mai un errore prima che la persona abbia finito? È la linea di GOV.UK e la consiglio.
3. **Maiuscolo**: solo sui codici (IBAN, codice fiscale, codici sconto, targhe) o anche altrove? Consiglio solo sui codici.
4. Già aperte da prima, per il gruppo di design: focus ring blu, hover, raggio 16, fondo dei campi, interruttore 28 × 18,
   piccolo con la ×.
