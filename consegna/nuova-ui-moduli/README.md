# Nuova UI degli elementi di modulo — pacchetto per il kit HTML

**In prova, da validare dal gruppo di design.** Il kit non è stato modificato: questi file si copiano nel kit
allo stesso percorso, e da lì il modulo è pronto.

| file | che cosa | dove va nel kit |
|---|---|---|
| `assets-da/core/css/form-boxed.css` | il foglio della nuova UI, da caricare **dopo** `core.min.css` | `assets-da/core/css/` |
| `assets-da/core/js/form-boxed.js` | i comportamenti che il kit non ha (v. sotto); senza, il modulo resta compilabile e si invia | `assets-da/core/js/` |
| `includes-da/object/pills-light-genericform-boxed.html` | il modulo completo, tutti gli elementi | `includes-da/object/` |
| `pages/posteit-area/form-generic/form-boxed.shtml` | la pagina d’esempio, stesso guscio di `form-01.shtml` | `pages/posteit-area/form-generic/` |
| `verifica.mjs`, `verifica-js.mjs`, `*.json`, `scatti/` | le verifiche fatte nel kit (non vanno copiate) | — |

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
| icone e testi a destra (×, calendario, cartella, «Applica», «Mostra») | stanno col testo su cui agiscono: sulla riga del valore quando c’è un valore (come la freccia della tendina), al centro col campo vuoto; si spostano insieme all’etichetta | al centro del box |
| icona di stato nell’etichetta | 20 × 14,4, la misura del kit | 20 nel kit; nella prima versione boxed era scesa a 14 |
| hint ed errori sotto il campo | a 17 dal bordo, allineati a etichetta e valore (Material: `supporting-text-leading-space` = `leading-space` = 16) | a filo del bordo |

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

## JavaScript nuovo (form-boxed.js)

Nessuna dipendenza (niente jQuery), nessuna build, convive con `utilita.js`. Ogni comportamento si accende con un
attributo; senza lo script il modulo funziona lo stesso (il calendario lascia il campo scrivibile, l’autocomplete resta un
campo di testo, la validazione la fa il server).

| attributo | che cosa fa | riferimento |
|---|---|---|
| `form[data-valida]` + `[data-riepilogo-errori]` | all’invio controlla i campi, mette stato e messaggio sotto il box, riempie il riepilogo in cima e ci porta il fuoco; i link del riepilogo portano **al campo**; dopo il primo invio un errore sparisce appena si corregge | GOV.UK «Error summary», «Validation»; WCAG 3.3.1, 3.3.3 |
| regole dagli attributi del campo | `required`, `data-lunghezza`, `pattern`, `type="email"`, `data-gruppo-richiesto` sul fieldset; messaggi in `data-errore-richiesto` / `-lunghezza` / `-formato` | — |
| `textarea[data-contatore]` | «Hai ancora N caratteri», annunciato con 1 s di ritardo; oltre il limite diventa errore | GOV.UK «Character count»; WCAG 4.1.3 |
| `input[data-autocomplete]` | combobox con elenco: frecce, Invio, Esc (due volte svuota), numero di risultati annunciato; voci da un `<script type="application/json">` | W3C APG «Combobox» |
| `[data-cancella]` | la × che svuota il campo, visibile solo quando c’è un valore | — |
| `input[data-calendario]` + `[data-apri-calendario]` | calendario in un dialogo; il campo resta scrivibile (gg/mm/aaaa). Giorni chiusi (`data-esclusi-giorni`, `data-escluse`), date consigliate (`data-consigliate`), limiti in `data-calendario="min/max"`. Frecce, Home/Fine, PagSu/PagGiù (Maiusc = anno), Invio/Spazio, Esc; il Tab resta nel dialogo | W3C APG «Date Picker Dialog» |
| `.input-group[data-otp]` | una cifra per casella, il fuoco avanza, Canc torna indietro, incollare (o l’SMS del telefono) riempie tutto | web.dev «SMS OTP form best practices» |
| `[data-codice-sconto]` | «Applica» → «Verifica…» → «Rimuovi» col campo in sola lettura, o l’errore; esito annunciato | WCAG 4.1.3 |
| `.box-messages-dismiss` | chiude il messaggio e porta il fuoco al titolo della sezione | WCAG 2.4.3 |
| `[data-mostra-password]`, `input[data-decimali]` | mostra/nascondi password con `aria-pressed`; «21» → «21,00» | — |

⚠ La verifica del codice sconto qui è contro `data-codici-validi` (demo): in produzione è una chiamata al servizio.
⚠ Il calendario di W3C APG è dichiarato dal W3C «non pronto per la produzione» così com’è: questo segue il pattern ed è
verificato con axe e da tastiera, ma **va provato con i lettori di schermo** (NVDA, VoiceOver iOS e macOS, TalkBack)
prima di andare in linea.

**Verifica (`verifica-js.mjs`, a 1024 e 414): 38 prove su 38**, fra cui invio con 5 errori e fuoco sul riepilogo, link
→ campo, correzione che toglie l’errore, autocomplete da tastiera, calendario (fuoco, frecce, PagGiù, giorno chiuso non
sceglibile, Invio, Esc, Tab intrappolato), OTP, codice sconto valido e sbagliato, contatore, chiusura del messaggio;
**axe 0 violazioni** con riepilogo, elenco e calendario aperti; nessun errore JavaScript.

**Prova d’uso come una persona (01/10 sera, dopo il rilievo «apertura calendario, apertura file, anello su OTP…»)**:
clic veri del mouse e tocchi su mobile, Tab su tutto il modulo, nella pagina di prova pubblicata. Corretto:

| problema | causa | correzione |
|---|---|---|
| la data di sistema non si apriva col mouse | il kit nasconde il pulsante del selettore (`core.css:5098`) e il campo resta senza icona | icona del kit come sfondo del campo (solo Chrome/Edge, che hanno quel pulsante) e clic su tutto il campo che apre il selettore (`showPicker()`); il pulsante resta nascosto: in Chrome è una fermata di Tab su cui l’anello non si disegna |
| la data di sistema raggiunta col Tab a volte senza anello | Chrome mette il fuoco nel sottocampo e non sempre accende `:focus-visible` | anello su `:focus:not(.focus-mouse)`, che con la logica del kit vuol dire «da tastiera» |
| il caricamento file non si apriva cliccando a destra (icona compresa) | l’area cliccabile del kit è l’`::after` dell’etichetta, larga etichetta + 64 | etichetta larga quanto il box e `::after` che lo copre tutto; da tastiera l’anello va sul box |
| anello arancione sulle caselle OTP mentre si scrive | lo script sposta il fuoco dopo un tasto, e per il browser è fuoco «da tastiera» | il fuoco spostato dallo script porta `.focus-mouse` |
| scelta in box: rispondeva solo la riga dell’etichetta (rilievo dell’utente) | il box visibile è l’`::before` di `.box-wrap`, sopra il contenuto: il tocco sul testo secondario, a destra o nei margini andava a vuoto | l’input, già invisibile nel kit, si stende su tutto il `.box-rack` (solo CSS): risponde ogni punto del box, bordi compresi |
| errori già mostrati che non sparivano correggendo | la rivalidazione all’uscita dal campo partiva solo dopo un invio fatto in pagina | un modulo che arriva con errori segnati (risposta del server) conta come già inviato |

Esito: 18 campi cliccati senza anello, 43 fermate di Tab tutte con l’anello, file che si apre in tre punti del box,
calendario, OTP, scelte, interruttori; un flusso intero (correzione degli errori, autocomplete col tocco, calendario,
invio) arriva alla conferma su desktop e su mobile. Script in `scratchpad/campi-boxati/audit-modulo.mjs`.

## Che cosa NON c’è (e perché)

- **Validazione lato server**: lo script aiuta, ma il controllo vero resta del servizio.
- **Prove con i lettori di schermo veri**: axe e le prove da tastiera non le sostituiscono.
- **Elenco dei comuni completo**: qui ci sono 30 voci di esempio; in produzione l’elenco ISTAT o un servizio.
