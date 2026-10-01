# Nuova UI degli elementi di modulo — pacchetto per il kit HTML

**In prova, da validare dal gruppo di design.** Il kit non è stato modificato: questi file si copiano nel kit
allo stesso percorso, e da lì il modulo è pronto.

| file | che cosa | dove va nel kit |
|---|---|---|
| `assets-da/core/css/form-boxed.css` | il foglio della nuova UI, da caricare **dopo** `core.min.css` | `assets-da/core/css/` |
| `assets-da/core/js/form-boxed.js` | **facoltativo**: mostra/nascondi password, due decimali all’uscita dal campo importo | `assets-da/core/js/` |
| `includes-da/object/pills-light-genericform-boxed.html` | il modulo completo, tutti gli elementi | `includes-da/object/` |
| `pages/posteit-area/form-generic/form-boxed.shtml` | la pagina d’esempio, stesso guscio di `form-01.shtml` | `pages/posteit-area/form-generic/` |
| `verifica.mjs`, `verifica.json`, `scatti/` | la verifica fatta nel kit (non va copiata) | — |

## Come si innesta

1. Copiare i tre file `assets-da/…` e `includes-da/…` e la pagina.
2. Nelle pagine che usano la nuova UI, dopo l’include di `head-tag.html`:
   `<link type="text/css" rel="stylesheet" href="/assets-da/core/css/form-boxed.css">`.
   Lo script, se serve, in coda dopo `footer-tag.html`.
3. Sul `<form>` la classe `form-ui-boxed`; su ogni `.form-group.form-group-abs` la classe `form-group-boxed`.

Il foglio non cambia niente fuori dai suoi modificatori: le pagine che non li usano restano identiche. Va bene col
JavaScript del kit così com’è (`utilita.js`: `focusFormMouse`, `labelrePosition`, `focusLabelTransition`).

## Che cosa c’è nel modulo

| sezione | elementi |
|---|---|
| in cima | riepilogo degli errori, ogni voce porta al campo |
| Dati personali | campo compilato e vuoto · errore col messaggio sotto (`.help-block`, `aria-invalid`, `aria-describedby`) · sola lettura · data che si conosce in tre campi (`bday-*`) · tendina · radio in riga |
| Contatti | stato valido · prefisso a tendina in un **box suo** + numero · prefisso fisso (+39) con stato di attenzione |
| Pagamento | importo con **«,00» fisso** · importo con i centesimi in **un campo solo** · euro e centesimi in **due box** (con errore di gruppo) · suffisso fisso (%) · prefisso fisso (IT) · azione nel campo («Applica») · scelte in box |
| Ritiro | data con un limite (`type="date"` con `min`/`max`) · selettore a chip · area di testo |
| Documenti e accesso | caricamento file · password con «Mostra» · codice a 6 caselle (`one-time-code`) · campo disabilitato |
| Consensi e preferenze | messaggio grande con la × · checkbox · interruttore nella colonna delle checkbox |
| in fondo | bottoni del kit; quello d’invio non è mai disabilitato |

## Markup nuovo rispetto al kit

Tutto il resto è il markup che il kit usa oggi.

- **Un valore in più box** (prefisso e numero, euro e centesimi, giorno/mese/anno): un `<fieldset class="form-fieldset-boxed">`
  con la `<legend>` sopra e una `.form-boxed-row` di `.form-group-boxed`. Larghezze: `.form-group-w-prefix` (140),
  `.form-group-w-2` (due cifre), `.form-group-w-4` (quattro cifre, centesimi), `.form-group-w-euro`. I separatori
  («,» ed «€») sono `.form-boxed-sep` con `aria-hidden`.
- **Numeri e importi**: `.form-group-numeric` (cifre a destra) **con** `.form-group-short` (200 px). Mai cifre a destra
  in un campo largo. `type="text"` con `inputmode`, non `type="number"`.
- **Centesimi fissi**: `<span class="input-group-decimals-fixed">,00</span>€` nell’addon in coda, e la nota «Solo euro interi».
- **Azione nel campo**: `<button type="button" class="btn-addon-text">` nell’addon in coda.
- **Interruttore**: `.container-toggles.toggles-boxed`; la descrizione è `.toggles-description` dentro la `label`.
- **Gruppi di scelte**: `<fieldset class="form-choices">` con la legenda visibile.

## Decisioni applicate (sono i «consiglio» della documentazione: da confermare)

| | applicato | alternativa |
|---|---|---|
| raggio | 16 su tutti i controlli del modulo, scelte in box comprese; messaggi e pannelli restano 8 | tutto a 8 |
| disabilitato | fondo pieno `#E8E8EB`, senza bordo, testi `#909194` | tratteggio del kit; sola lettura quando il valore serve |
| interruttore | pomello 18 come casella e radio, binario 28 × 14, spunta della checkbox, testo a 36, riga 28 | misure del kit (36 × 16, pomello 20) |
| scelte in box non selezionate | bordo `#909194` come i campi | contorno del pannello, come oggi |
| € | sempre dopo la cifra | — |
| freccia della tendina | sulla riga del valore | al centro del box |
| attenzione | etichetta grigia, lo stato lo portano bordo e icona (l’arancio su testo fa 3,16:1) | etichetta arancio come oggi |
| anello di fuoco | solo da tastiera, sul box intero quando ci sono addon | — |

## Verifica fatta (01/10)

Nel kit vero (file temporanei `__*`, nessun file del kit toccato), `verifica.mjs`:

- **5 larghezze** (360, 414, 768, 1024, 1440), 24 campi: nessun box diverso da 66 (area di testo esclusa), nessun
  contenuto che esce dal box, nessuna etichetta sopra il valore o sopra un prefisso. Scatti in `scatti/`.
- **Anello di fuoco**: al clic nessun anello su 4 campi (nudo, con prefisso, importo, numero); con Tab l’anello c’è.
- **axe-core 4** (WCAG 2.0/2.1/2.2 A e AA) sul modulo: **0 violazioni**.
- **Script facoltativo**: «21» → «21,00»; «Mostra» cambia tipo del campo e `aria-pressed`.
- **Interruttore e checkbox**: il testo parte alla stessa x a tutte le larghezze.

⚠ A 360 e 414 la pagina scorre di 6 px in orizzontale: lo fa **anche `form-01.shtml` del kit così com’è** (una `.row`
della struttura di pagina), quindi non viene dal modulo. Da segnalare al kit.

## Che cosa NON c’è (e perché)

- **Calendario con date evidenziate o disabilitate**: chiede JavaScript nuovo e test con i lettori di schermo (pattern
  W3C APG «Date Picker Dialog», che il W3C stesso non dà per pronto alla produzione). Nel modulo: `type="date"` per un
  limite, chip per poche date.
- **Autocompletamento**: nel kit c’è solo un esempio commentato (accessible-autocomplete); va attivato prima di stilarlo.
- **Contatore di caratteri, verifica in corso, «cancella»**: JavaScript nuovo con messaggi di stato (WCAG 4.1.3).
- **Validazione**: il modulo mostra gli stati; la logica (validare all’invio, spostare il fuoco sul riepilogo) è dell’applicazione.
