# Più scelte e codice — note (02/10)

> **Integrato nel modulo (02/10).** Frammento, CSS e JS di questa cartella sono stati fusi in `includes-da/object/pills-light-genericform-boxed.html`, `assets-da/core/css/form-boxed.css`, `tema-scuro-proposta.css` e `assets-da/core/js/form-boxed.js`: questa cartella resta come consegna e **non va più caricata**. Decisioni prese dopo, che valgono sul modulo e non qui: comandi nel box tutti `#1A1C1E` (in scuro bianchi); chip scelta di una scelta singola senza hover, multipla con la sottolineatura; validazione propria segnalata con `data-validazione-propria` (la validazione generica non cancella più questi errori); codice in campo unico senza `maxlength`; fascia del periodo con il filo a ≥ 3:1. Le prove con i lettori di schermo veri restano da fare.

Tre pezzi in una sezione del modulo: la **selezione multipla da elenco** con le scelte come chip, il **reinvio del
codice via SMS** con l'attesa e la scadenza, e la **prova del codice in un campo unico** accanto alle caselle. In
prova, da validare dal gruppo di design.

| file | che cosa |
|---|---|
| `frammento.html` | la sezione «Più scelte e codice», da incollare in testa al modulo |
| `stile.css` | le regole nuove, in coda il tema scuro in `@scope (.tema-scuro) to (.tema-chiaro)` |
| `script.js` | IIFE, nessuna variabile globale, tutto da attributi `data-*`, idempotente; si carica **dopo** `form-boxed.js` |
| `prova.mjs` | Playwright: 76 prove, 0 NO (tastiera, ARIA, chip, conto alla rovescia con l'orologio accelerato, senza JavaScript, scuro, axe, contrasti, misure, errori JS) |

Pagina di prova: `scratchpad/campi-boxati/modulo/__selezione.html` (la costruisce `prova.mjs`), scatti a 414 e 1024 in
chiaro e in scuro, e senza JavaScript, in `scratchpad/campi-boxati/modulo/__selezione-scatti/`.

## 1. Selezione multipla da elenco, le scelte come chip

Serve quando le opzioni sono troppe per le chip (CENSIMENTO-CONTROLLI, voce 32): qui i 16 servizi di Poste, «Servizi
che ti interessano», al massimo 5.

### Come funziona

- **Si parte dalle chip a checkbox del modulo** (`.container-switch.switch-boxed`, lo stesso markup di «Che cosa ti
  interessa?» in Profilo) dentro un `fieldset` con la legenda. Senza JavaScript si sceglie lì e il modulo si invia.
  Con `script.js` il gruppo diventa un campo boxed con l'elenco; le checkbox restano nel DOM, nascoste, e sono loro a
  partire con il modulo (lo stato vero è `checked`). È la stessa idea di GOV.UK con `accessible-autocomplete`, che
  migliora un `<select>`: qui il punto di partenza giusto per più scelte non è un `<select multiple>` (inusabile al
  tocco e con la tastiera) ma le checkbox.
- **Si scrive e l'elenco si filtra** (prima le voci che cominciano col testo, poi quelle che lo contengono; il pezzo
  trovato è in grassetto), oppure si apre l'elenco intero: tocco sul campo, «Elenco» in coda, Freccia giù.
- **Scegliere non chiude l'elenco**: con più scelte si va avanti a scegliere. Il testo scritto si svuota e l'elenco
  torna intero, con la voce appena scelta ancora attiva.
- **Le voci già scelte sono segnate nell'elenco** con la casella spuntata (la checkbox del kit: 18, raggio 4, bordo
  `#0047BB`, piena con la spunta bianca), e scegliendole di nuovo si tolgono.
- **Le scelte diventano chip sotto il box**, nell'ordine in cui si fanno, ognuna con la × «Togli <voce>». Sopra le
  chip il contatore: «3 scelti su 5», «5 scelti, il massimo».
- **Backspace nel campo vuoto toglie l'ultima scelta** (con del testo, cancella il testo). Si annuncia «Tolto: …».
- **Il massimo**: arrivati a 5 le voci libere si spengono (`aria-disabled`, restano raggiungibili con le frecce) e
  provare a sceglierne una mette il campo in **attenzione** con il messaggio «Ne hai già scelti 5, il massimo: per
  aggiungere Prestiti personali, togline uno». Togliendo una scelta l'attenzione si chiude da sola.
- **Errore** («Scegli almeno un servizio», scritto dal server): si chiude appena si sceglie.
- **Disabilitato**: box pieno come gli altri campi disabilitati; le scelte restano leggibili come chip grigie, senza ×.

### Dove stanno le chip: sotto il box, fuori

| fonte | dove mette le scelte |
|---|---|
| GOV.UK | non ha una selezione multipla da elenco: per più scelte usa le **checkbox**, e `accessible-autocomplete` è a scelta singola. È il nostro ripiego senza JavaScript |
| Material 3, *input chips* | **dentro** il campo, accanto al testo che si scrive (i destinatari di Gmail) |
| Carbon, *multiselect* | **dentro** il campo solo un'etichetta col numero («3 ×», toglie tutto); le scelte si vedono come caselle spuntate nell'elenco |
| Sarah Higley, *Select your poison* (prove con i lettori di schermo) | mostra quanto i combobox a scelta multipla siano fragili con i lettori di schermo: da qui le scelte come lista a sé, ognuna col suo bottone, e gli annunci espliciti |

Scelta: **fuori, sotto la nota**, con il contatore alla Carbon sopra le chip. Perché:

1. il box è alto 66 con l'etichetta che sale e la riga del valore: le chip dentro lo farebbero crescere di 56 a ogni
   riga e romperebbero l'allineamento di etichetta e valore; a 414 resterebbe poco spazio per scrivere;
2. ogni × ha un'area di tocco di 48: dentro un box non ci stanno due righe di chip senza sovrapposizioni;
3. dentro un combobox le chip sono elementi focalizzabili in mezzo al campo di testo, e per il lettore di schermo il
   campo smette di essere «un campo»; fuori sono una lista con il suo nome («Servizi che ti interessano: scelti»);
4. è la chip che il modulo ha già: la **risposta chiusa** (`.risposta-chiusa` con la `.risposta-annulla`), piena di
   blu, alta 48, raggio 8, 16 semibold, con la ×. Stesso pezzo, anche nel tema scuro.

Allineamenti: il contatore sta sull'asse del testo (17, come la nota), le chip sull'asse dei box (0, come il campo).
16 fra la nota e il contatore: le chip sono il valore del campo, non un altro aiuto.

**Il costo**: a elenco aperto le chip stanno sotto l'elenco. Non si perde niente, perché nell'elenco le scelte sono
spuntate e si tolgono anche da lì; l'elenco si chiude con Esc, Tab o un tocco fuori.

### Accessibilità

- **W3C APG Combobox** con un **listbox `aria-multiselectable="true"`**: `role=combobox`, `aria-autocomplete="list"`,
  `aria-expanded`, `aria-controls`, `aria-activedescendant` sulla voce attiva. Il focus resta sempre nel campo.
- In un elenco a scelta multipla `aria-selected` vuol dire **scelta**, non «voce attiva»: la voce attiva ha una classe
  sua (`.is-attiva`, fondo `#F2F8FF` e filetto blu, come l'autocomplete). Nell'autocomplete del modulo invece
  `aria-selected` segna la voce attiva: qui la regola è rovesciata di proposito, e lo stile lo segue.
- **Annunci in una regione `polite`**: «Aggiunto: Carta Postepay. 2 scelti su 5», «Tolto: …», il numero di risultati
  mentre si scrive (dopo mezzo secondo, come l'autocomplete del modulo), il messaggio del massimo.
- Il campo è descritto da esito, nota e contatore: entrando nel campo si sente «Servizi che ti interessano, 3 scelti su
  5, Scrivi o apri l'elenco…».
- **Togliere con la ×**: il focus passa alla × che ha preso il posto (la successiva), o alla precedente, o torna nel
  campo; da tastiera il focus ring c'è, dal mouse no (`.focus-mouse`, come `form-boxed.js`).
- «Elenco» non è una fermata di Tab (come il campo misto del modulo): da tastiera l'elenco si apre con Freccia giù.

Contrasti misurati in `prova.mjs` (WCAG: testo ≥ 4,5, bordi e controlli ≥ 3):

| | chiaro | scuro |
|---|---:|---:|
| testo della chip sul fondo della chip | 8,02 | 12,10 |
| contatore | 17,09 | 15,15 |
| casella dell'elenco (bordo) sul fondo dell'elenco | 8,02 | 8,98 |
| voce attiva sul suo fondo | — | 10,56 |
| chip disabilitata (testo sul fondo) | 5,30 | 6,20 |

Le voci spente al massimo (`#909194`, 3,15) sono controlli inattivi: WCAG 1.4.3 non le chiede a 4,5.

## 2. Codice via SMS: reinvio e scadenza

Sotto le caselle (`.form-otp-boxed`, le stesse del modulo) e sotto la nota, sull'asse del testo:

```
Non hai ricevuto il codice?
Puoi chiederne un altro tra 0:30        ← scende ogni secondo, cifre a larghezza fissa
```
finita l'attesa diventa
```
Non hai ricevuto il codice?
Invialo di nuovo                        ← bottone, si legge come un link (blu, sottolineato, 16/24 semibold)
```

- **È un bottone, non un link**: manda un SMS, cioè fa un'azione. Senza JavaScript è un `submit` con
  `name="azione" value="reinvia-codice"` e `formnovalidate`: il servizio rimanda il codice e la pagina torna. Con lo
  script diventa `type="button"`.
- **Il conto alla rovescia non parla**: non è una regione live (parlerebbe ogni secondo, CENSIMENTO voce 50). Chi lo
  raggiunge con il lettore di schermo legge il valore di quel momento; si annuncia **una volta sola** la fine:
  «Ora puoi chiedere un nuovo codice». Il tempo si legge da `Date.now()`: una scheda in secondo piano rallenta i timer,
  non la scadenza.
- **Durante l'invio** il bottone resta dov'è e dice «Invio in corso…» con l'anello d'attesa del modulo
  (`aria-disabled`): il focus non si perde. Poi: caselle svuotate, focus sulla prima (il passo dopo è scrivere il
  codice nuovo), «Ti abbiamo mandato un nuovo codice.», l'attesa riparte, annuncio «Nuovo codice inviato. Puoi
  chiederne un altro tra 30 secondi».
- Il nome del bottone è la parola visibile («Invialo di nuovo», WCAG 2.5.3) e la domanda lo descrive
  (`aria-describedby`): fuori contesto, in un elenco di comandi, si sente «Invialo di nuovo, Non hai ricevuto il
  codice?».
- **Codice scaduto**: stato di **attenzione** del gruppo (bordi arancio, icona nella legenda, esito «Il codice è
  scaduto: chiedine uno nuovo» in `#A85700`, la nota resta), la domanda sparisce e il bottone è subito attivo:
  «Invia un nuovo codice». Si annuncia una volta. È attenzione e non errore: la persona non ha sbagliato niente.
  Chiedere un codice nuovo toglie lo stato.
- **Tempo** (WCAG 2.2.1): la scadenza è un limite di sicurezza che non si può allungare, ma la nota lo dice prima
  («Il codice vale 5 minuti») e scaduto non si perde niente: basta chiederne un altro.

Attributi: `data-otp-attesa="30"` (secondi; 0 = subito), `data-otp-scadenza="300"` (facoltativo),
`data-otp-stato="scaduto"` (stato scritto dal server). Lo stesso blocco funziona con le caselle e con il campo unico.

Contrasti: «Invialo di nuovo» 8,02 (chiaro) e 10,73 (scuro, `#EEDC00`); domanda e attesa 6,48 e 5,43; il conto 17,09
e 15,15. Area di tocco del bottone 48 di altezza (pseudo-elemento), il disegno non si sposta.

Fonti: GOV.UK, *Confirm a phone number* (il link «Not received a text message?» sotto il campo; nessun conto alla
rovescia); web.dev, *SMS OTP form best practices*.

## 3. Prova da decidere: il codice in un campo unico

Decisione dell'utente: **le caselle restano**, accanto c'è la prova. Il campo unico è un campo boxed come gli altri
(etichetta nel box che sale), largo quanto la fila delle sei caselle (308), `inputmode="numeric"`,
`autocomplete="one-time-code"`, `maxlength="6"`, cifre a larghezza fissa e **spaziatura 0,5 em**, così le sei cifre si
contano a occhio. Lo script tiene solo le cifre e, incollando «482 913» o «482-913», scrive «482913».

| | caselle (A) | campo unico (B) |
|---|---|---|
| **chi lo raccomanda** | app Poste (`input-otp`), molti servizi bancari | **GOV.UK** (*Confirm a phone number*: un campo solo); web.dev (un `input` con `one-time-code` e `inputmode=numeric`) |
| **riempimento dall'SMS** (iOS e Android propongono il codice) | arriva nella prima casella, sei cifre: lo distribuisce `form-boxed.js`. Senza JavaScript la prima casella ha `maxlength=1` e tiene **una cifra** | funziona da solo, anche senza JavaScript |
| **incollare** | lo distribuisce lo script (provato: «482 913» → 6 caselle) | funziona da solo; con lo script anche con spazi e trattini. Senza script `maxlength=6` taglia «482 913» a «482 91» |
| **lettore di schermo** | sei campi: «Cifra 1 di 6, modifica testo»… sei volte; dopo ogni cifra il focus salta da solo (un cambio di contesto che va annunciato bene); correggere la terza cifra vuol dire trovarla | **un campo**, un'etichetta, il valore si legge intero; si corregge come qualunque testo |
| **errori** | sei `aria-invalid`; il riepilogo degli errori porta alla prima casella | un `aria-invalid`, un link del riepilogo, una descrizione |
| **correggere** | Canc torna indietro, le frecce si muovono fra le caselle: comportamento scritto a mano | quello del sistema: selezionare, cancellare, frecce |
| **lunghezza visibile** | sì, sei caselle dicono «6 cifre» e mostrano a che punto sei | la dice la nota; la spaziatura aiuta a contare, ma il campo vuoto non la mostra |
| **schermi stretti e zoom** | sei caselle da 48 + 5 × 4 = 308 fissi: a 320 con zoom il gruppo non si stringe oltre il minimo | un box come gli altri, si stringe |
| **coerenza** | con l'app Poste e con l'OTP del modulo | con tutti gli altri campi del modulo |

**Consiglio**: il campo unico. Il vantaggio che lo decide è che funziona **senza JavaScript** in tutti e tre i casi
critici (riempimento dall'SMS, incollare, lettore di schermo), mentre le caselle li reggono solo con lo script. Il
costo è la lunghezza non visibile a campo vuoto, che la nota e la spaziatura compensano. Se si tengono le caselle:
`maxlength` della prima casella a 6 (il riempimento dall'SMS senza script), e la prova con VoiceOver e TalkBack.

⚠ Da decidere anche: togliere `maxlength="6"` dal campo unico e controllare la lunghezza all'invio, così anche senza
script si possono incollare spazi e trattini (che il servizio toglie). Qui c'è perché lo chiedeva la consegna, e lo
script ripara l'incolla.

## Differenze dal KIT HTML attuale

| | nel kit | qui |
|---|---|---|
| selezione multipla da elenco | non c'è; l'autocomplete del kit (`accessible-autocomplete` di GOV.UK) è **commentato** e a scelta singola | nuovo: combobox con elenco a scelta multipla e chip |
| chip a scelta multipla | `.container-switch` › `.switch` (cerca-mappa-risultati, vetrina) | lo stesso markup, come ripiego senza JavaScript e come portatore dei valori |
| chip con la × | non c'è nel kit; nel modulo c'è la risposta chiusa (`.risposta-chiusa`) | riusata così com'è |
| codice usa e getta | `.form-otp` a 8 caselle, solo vetrina | caselle del modulo (6) + reinvio, attesa, scaduto; campo unico in prova |
| reinvio del codice, scadenza | non ci sono | nuovi |

Classi nuove: `.scelta-multipla`, `.form-group-scelta`, `.scelta-elenco`, `.scelta-segno`, `.scelta-scelte`,
`.scelta-conta`, `.scelta-chip`; `.otp-reinvio` e figli; `.form-group-otp-unico`; per la sezione `.selezione-sezione`,
`.selezione-intro`, `.selezione-titolo`.

## Cosa resta aperto

- **Validazione all'invio** della selezione multipla: `form-boxed.js` non conosce il campo (le checkbox nascoste non
  hanno `required`). Va aggiunta lì una regola per `[data-scelta-multipla]` con un minimo, e la voce del riepilogo
  deve portare al combobox. Qui l'errore è quello scritto dal server, e si chiude scegliendo.
- **Prove con i lettori di schermo veri** (NVDA, VoiceOver iOS e macOS, TalkBack): il listbox a scelta multipla
  dentro un combobox è supportato peggio di quello a scelta singola, ed è il motivo degli annunci espliciti
  «Aggiunto / Tolto».
- **Molte scelte**: ogni × è una fermata di Tab. Oltre le 5-6 scelte converrebbe una sola fermata con le frecce fra le
  chip (roving tabindex); con un massimo di 5 non serve.
- **Reinvii ripetuti**: attesa che cresce (30 s, poi 60 s…) e un massimo di codici («Hai chiesto troppi codici:
  riprova tra 15 minuti»). Da decidere col servizio; l'attributo `data-otp-attesa` si può riscrivere dal server.
- In produzione il reinvio è una chiamata al servizio: qui è un'attesa di 800 ms (`data-otp-invio-ms`). Va gestito
  anche l'invio fallito («Non siamo riusciti a mandare il codice: riprova»), come l'interruttore che salva.
- **Figma**: non c'è un componente per nessuno dei tre pezzi (campo + elenco a spunte + chip con la ×; il blocco del
  reinvio; l'OTP a campo unico).
- Il bordo arancio dello stato di attenzione (`#DF7400`) è quello del modulo: sui box regge il 3:1, il testo
  dell'esito è il `#A85700` (5,13:1).

## Fonti

- W3C, ARIA Authoring Practices, *Combobox Pattern* — https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- W3C, ARIA Authoring Practices, *Listbox Pattern* (scelta multipla, `aria-multiselectable`) — https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
- W3C (2024), *WCAG 2.2*: 1.4.3, 1.4.11, 2.2.1, 2.5.3, 2.5.8, 4.1.3 — https://www.w3.org/TR/WCAG22/
- GOV.UK Design System, *Checkboxes* — https://design-system.service.gov.uk/components/checkboxes/
- GOV.UK Design System, *Confirm a phone number* — https://design-system.service.gov.uk/patterns/confirm-a-phone-number/
- Government Digital Service, *accessible-autocomplete* — https://github.com/alphagov/accessible-autocomplete
- Material Design 3, *Chips* (input chips) — https://m3.material.io/components/chips/guidelines
- Carbon Design System, *Dropdown* (multiselect) — https://carbondesignsystem.com/components/dropdown/usage/
- Sarah Higley (2019), *Select your poison* — https://www.24a11y.com/2019/select-your-poison/
- web.dev, *SMS OTP form best practices* — https://web.dev/articles/sms-otp-form
