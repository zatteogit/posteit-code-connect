# Date: periodo e scadenza — note (02/10, in prova)

> **Integrato nel modulo (02/10).** Frammento, CSS e JS di questa cartella sono stati fusi in `includes-da/object/pills-light-genericform-boxed.html`, `assets-da/core/css/form-boxed.css`, `tema-scuro-proposta.css` e `assets-da/core/js/form-boxed.js`: questa cartella resta come consegna e **non va più caricata**. Decisioni prese dopo, che valgono sul modulo e non qui: comandi nel box tutti `#1A1C1E` (in scuro bianchi); chip scelta di una scelta singola senza hover, multipla con la sottolineatura; validazione propria segnalata con `data-validazione-propria` (la validazione generica non cancella più questi errori); codice in campo unico senza `maxlength`; fascia del periodo con il filo a ≥ 3:1. Le prove con i lettori di schermo veri restano da fare.

Due controlli nuovi per il modulo, in una sezione sola («Date: periodo e scadenza»):

1. **Intervallo di date con un calendario e due tocchi** — «Dal» e «Al» scrivibili in cifre, un calendario solo per
   tutti e due.
2. **Mese e anno** — la scadenza della carta, in due box.

| file | che cosa |
|---|---|
| `frammento.html` | la sezione da incollare nel modulo: quattro intervalli (vuoto e richiesto, compilato, errore, disabilitato) e quattro scadenze (vuota e richiesta, compilata, mese che non esiste, carta scaduta) |
| `stile.css` | solo le regole nuove (fascia del periodo, riga di stato, messaggi); in coda il tema scuro in `@scope` |
| `script.js` | IIFE, nessuna globale, avvio da `data-*`, idempotente (un fieldset già avviato porta `data-*-pronto`). Va caricato **dopo** `form-boxed.js` |
| `prova.mjs` | monta da sola `scratchpad/campi-boxati/modulo/__date.html` (+ `__date.css`, `__date.js`) e la prova: 105 controlli, tutti OK |

Prova: `NODE_PATH=$(npm root -g) node consegna/nuova-ui-moduli/nuovi/date/prova.mjs` col server della pagina di prova acceso.

## 1. Intervallo di date

### Come funziona
- I due campi restano **il modo principale**: si scrive in cifre e le barre le mette il campo (riuso di
  `data-data-testo` di `form-boxed.js`, lo stesso dei Dal/Al di «Altro periodo»).
- Toccando uno dei due box, o con **Freccia giù** dal campo, si apre **un** calendario sotto la riga. È quello del
  modulo — stesse classi (`.calendario`, `.calendario-giorno`, `.is-chiusa`, `.is-oggi`), stessa forma, stessa tastiera —
  con in più la riga di stato e la fascia.
- **Primo tocco = inizio, secondo tocco = fine** (decisione dell’utente). Al primo tocco «Dal» si riempie e «Al» si
  svuota; al secondo «Al» si riempie, il calendario si chiude e il focus va su «Al». Se il secondo tocco viene **prima**
  del primo, diventa il nuovo inizio e si aspetta ancora la fine. Inizio e fine nello stesso giorno valgono (un giorno).
- **Anteprima**: dopo il primo tocco la fascia segue il puntatore (hover) o il focus da tastiera fino al giorno
  candidato, che ha solo il contorno blu; il nome del giorno dice «periodo di N giorni».
- **Riga di stato** in testa alla griglia, visibile e letta (`role=status`): «Scegli il giorno di inizio» →
  «Inizio 3 ottobre, scegli la fine». Alla scelta, l’annuncio «Periodo scelto: dal … al …».
- **Annulla**, **Esc** e il **clic fuori** chiudono e rimettono i valori che c’erano all’apertura; Annulla ed Esc
  rimettono il focus sul campo da cui si era aperto. Il clic fuori vale come «Annulla», come per un dialogo modale.
- **Limiti** dal fieldset: `data-intervallo="oggi-12m/oggi"` (si accettano anche date `AAAA-MM-GG` e `oggi+30g`), così la
  pagina di prova non invecchia. Fuori dai limiti i giorni sono **barrati, `aria-disabled` e non si scelgono**; si possono
  barrare anche giorni della settimana e date (`data-esclusi-giorni`, `data-escluse`, come il calendario del modulo).
  La tastiera non va oltre i limiti, e «Mese precedente/successivo» si spengono al limite.
- Scrivendo nel campo col calendario aperto, il calendario segue la data scritta.

### Tastiera (W3C APG «Date Picker Dialog», come il calendario del modulo)
Frecce: giorno e settimana · Home/Fine: lunedì e domenica · PagSu/PagGiù: mese · Maiusc+PagSu/PagGiù: anno ·
Invio o Spazio: sceglie · Esc: annulla · Tab: resta nel dialogo (frecce del mese, giorno attivo, Annulla).

### ARIA
`role=dialog` `aria-modal=true`, nome = legenda + mese («Periodo dell’estratto conto Settembre 2026»); griglia
`role=grid` con `aria-multiselectable=true`; `aria-selected=true` su inizio e fine; nomi dei giorni completi («venerdì 4
settembre 2026, inizio del periodo», «…, nel periodo», «…, fine del periodo, 8 giorni», «…, non disponibile»);
`aria-current=date` su oggi; il suggerimento «Freccia giù apre il calendario» è nella nota, solo per i lettori di schermo,
come nel campo «Data dell’appuntamento».

### Errori (sotto la riga, un messaggio per campo, nell’ordine dei campi; come «Altro periodo»)
| caso | messaggio | su |
|---|---|---|
| data che non esiste (31/02) | Scrivi una data che esiste, come 01/07/2026 | il campo |
| data scritta a metà | Scrivi la data per intero: gg/mm/aaaa | il campo |
| dopo il massimo | La data non può essere dopo oggi (`data-errore-max`) | il campo |
| prima del minimo | Puoi andare indietro al massimo di 12 mesi (`data-errore-min`) | il campo |
| giorno non disponibile | Il 2 novembre 2026 non è disponibile: scegli un altro giorno | il campo |
| Al prima di Dal | La data di fine viene prima di quella di inizio | «Al» |
| vuoto, all’invio | Inserisci la data di inizio / di fine (`data-errore-richiesto`) | il campo |

Si controlla all’uscita dal campo cambiato e all’invio; mentre si corregge l’errore sparisce subito, ma non ne nascono
di nuovi a metà scrittura. All’invio gli errori entrano nel **riepilogo** in cima al modulo (contato insieme agli altri,
nell’ordine della pagina; la voce porta al campo). L’etichetta del campo sbagliato prende l’icona d’errore.

## 2. Mese e anno: due box (decisione)

**Due box «Mese» e «Anno»**, non un campo unico MM/AA. Perché:
- **GOV.UK Pay** — il servizio di pagamento del governo britannico, cioè il riferimento GOV.UK per le carte — chiede la
  scadenza in due campi «Month» e «Year» con la nota «For example, 10/28», `inputmode=numeric`, mese `maxlength=2`,
  anno da 2 a 4 cifre, `autocomplete="cc-exp-month"` / `"cc-exp-year"` (`pay-frontend`, `app/views/charge.njk`).
- È la grammatica del modulo: la data di nascita è già in tre box (GOV.UK *Date input*), e la regola delle date
  dell’INVENTARIO (P3) dice «mese/anno: due box, mai `type="month"`» (il supporto e l’aspetto di `type=month` cambiano da un
  browser all’altro: MDN).
- L’errore si mette **sul pezzo sbagliato** (GOV.UK *Date input*: si evidenzia solo il campo da correggere): mese 13 colora solo
  il mese; la carta scaduta, che riguarda la data intera, colora tutti e due.
- `cc-exp-month` / `cc-exp-year` si compilano in modo affidabile; con un campo unico `cc-exp` il browser deve indovinare il
  formato («08/28», «08/2028», «0828»).
- Material 3 non ha un componente per mese e anno: il suo *date picker* sceglie giorni; non c’è un criterio Material che
  pesi contro GOV.UK qui.

Il campo unico MM/AA ha un vantaggio vero (si copia com’è stampato sulla carta, un solo tocco): resta l’alternativa da
provare con le persone se il gruppo di design lo chiede.

Dettagli:
- Box larghi come `.form-group-w-4` (112): in `.form-group-w-2` (88) l’etichetta con l’icona d’errore veniva troncata
  («M…»). È l’unica differenza dalla data di nascita.
- Solo cifre (le lettere non entrano); il mese a una cifra prende lo zero all’uscita («1» → «01», come sulla carta).
  L’anno accetta 2 o 4 cifre (come GOV.UK Pay: l’autocompilazione a volte mette 4 cifre).
- **Niente salto automatico** dal mese all’anno: GOV.UK lo sconsiglia («Never automatically tab users between the
  fields of the date input»). Il codice a 6 caselle del modulo invece avanza: lì è un codice, non una data.

| caso | messaggio | su |
|---|---|---|
| vuoti, all’invio | Inserisci la data di scadenza della carta | tutti e due |
| mese 0 o oltre 12 | Il mese deve essere un numero da 1 a 12 | mese |
| manca il mese / l’anno | La scadenza deve indicare il mese / l’anno | il box vuoto |
| anno a 1 o 3 cifre | Scrivi l’anno con 2 cifre, come sulla carta | anno |
| prima del mese in corso | La carta è scaduta a settembre 2026: usa un’altra carta | tutti e due |
| oltre 20 anni | Controlla l’anno: è troppo lontano per una carta | anno |

La carta vale fino all’ultimo giorno del mese stampato: ottobre 2026 oggi è valida. Messaggi scritti come dice GOV.UK
(che cosa fare, non che cosa è andato storto), con un errore mostrato quando la persona ha scritto tutti i suoi campi
o all’invio: chi ha scritto solo il mese non viene rimproverato prima di arrivare all’anno.

## Differenze dal kit HTML

- **Nel kit** l’intervallo c’è solo in bacheca (`bacheca.shtml:119-150`): due campi «Dal» e «Al» con un’icona del
  calendario in coda dentro un `<a href="#" title="Apri il calendario">` che **non apre niente**, e la nota «gg/mm/aaaa».
  Mese e anno non c’è.
- **Nella nuova UI** l’icona del calendario sta in testa e indica (`aria-hidden`, non si clicca: regola delle icone del
  modulo); si apre toccando il box. Il calendario è quello del modulo, con la fascia del periodo.
- Rispetto ad «Altro periodo» (Movimenti), che resta senza calendario («chi sceglie un periodo suo sa già le date»):
  questo controllo è il caso **«periodo con disponibilità»** della regola P3 (giorni barrati, limiti), dove il calendario
  serve. I due convivono: la scelta fra i due è del servizio.
- Hover dei giorni: `#F5F5F7` come le voci di lista (grammatica del brief); dentro la fascia il grigio sparirebbe, lì il
  contorno blu. Il calendario del modulo usava ancora `#F2F8FF` per l’hover: allineato a `#F5F5F7` nell’integrazione (02/10).

## Stati nel frammento
Intervallo: vuoto (richiesto, interattivo) · compilato · errore dal server (Al prima di Dal: lo script lo rilegge dai
valori) · disabilitato (fondo pieno, il tocco non apre). Scadenza: vuota (richiesta) · compilata · mese 13 · carta
scaduta (09/26: il markup è scritto a ottobre 2026; lo script ricalcola il messaggio dai valori, quindi resta coerente).
Gli intervalli d’esempio hanno date fisse (luglio–settembre 2026) e limiti relativi a oggi: fra un anno «compilato»
andrà oltre i 12 mesi e mostrerà l’errore.

## Contrasti (misurati da `prova.mjs` sui colori calcolati, 414 e 1024)
| coppia | chiaro | scuro |
|---|---:|---:|
| riga di stato / calendario | 6,48 | 7,44 |
| giorno nella fascia / fascia | 15,99 | 10,56 |
| giorno d’inizio e di fine (pieno) | 8,02 | 12,10 |
| contorno dell’anteprima / fascia | 7,50 | 7,48 |
| contorno dell’anteprima / calendario | 8,02 | 8,98 |
| messaggio d’errore / pagina | 6,33 | 7,78 |

axe-core pulito sulla sezione, calendario aperto con l’anteprima, in chiaro e in scuro a 414 e 1024 (con un controllo
positivo: un’etichetta tolta viene trovata). Nessun errore JS.

## Integrazione: due cose da sapere

1. **`form-boxed.js` cancella gli errori dei controlli che non conosce.** Dopo il primo invio (e da subito, perché il
   modulo arriva con errori del server) all’uscita da un campo segnato chiama il suo `valuta()`, che per un campo senza
   le sue regole risponde «corretto» e toglie messaggio, `aria-invalid` e la voce dal riepilogo. Capita anche ai Dal/Al di
   «Altro periodo» (`iniziaPeriodo`): basta un invio e poi un Tab. Qui l’ho aggirato senza toccare il file condiviso:
   i campi usano `aria-required` (non `required`, così il validatore del modulo li salta all’invio), lo script rimette i
   segni subito dopo (stesso evento, nessun lampo; il messaggio rimesso non rifà la dissolvenza) e le voci del riepilogo
   puntano al **fieldset** con `data-date-campo` (il clic porta comunque al campo). **Correzione consigliata** in
   `form-boxed.js`: in `valuta()` / nel `focusout` saltare i campi dentro `[data-intervallo], [data-scadenza],
   [data-periodo]` (o un attributo generico come `data-valida-proprio`); allora le voci possono puntare al campo.
2. Lo script legge le risorse (icona d’errore, sprite) accanto a `form-boxed.js`, come fa quel file.

## Aperto
- **Prova coi lettori di schermo** (VoiceOver iOS e macOS, NVDA, TalkBack): non fatta. Il W3C avverte che il suo
  esempio di date picker non è pronto per la produzione; gli annunci (riga di stato, nomi dei giorni con «periodo di
  N giorni») vanno sentiti, non solo letti nel DOM.
- **La fascia ha poco contrasto col fondo** (chiaro `#F2F8FF` su bianco 1,06:1; scuro `#3D3F42` su `#313335` 1,13:1),
  come l’hover di cui riusa il colore. L’informazione sta anche negli estremi pieni (≥ 8:1) e nei nomi dei giorni, quindi
  WCAG 1.4.11 regge; ma chi vede poco il periodo lo legge dagli estremi. Da decidere se scurire la fascia.
- **Aprire da «Al»** oggi riparte dall’inizio (il primo tocco è sempre l’inizio, come deciso). Un’alternativa comune nei siti di
  prenotazione: aprendo da «Al» con un inizio già valido, il primo tocco fissa la fine. Da provare.
- **Giorni non disponibili dentro il periodo**: ammessi (la fascia passa sotto, il giorno resta barrato), perché per un
  estratto conto contano solo gli estremi. Per una prenotazione andrebbero bloccati i periodi che li attraversano.
- **Un mese solo** anche su desktop: da valutare se affiancarne due su schermi larghi.
- **Figma**: da fare (calendario con fascia, estremi, anteprima; mese e anno).
- La correzione di `form-boxed.js` del punto 1 dell’integrazione.

## Fonti
- W3C WAI-ARIA APG, *Date Picker Dialog Example* — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/
- W3C WAI-ARIA APG, *Grid Pattern* (selezione multipla, `aria-multiselectable`) — https://www.w3.org/WAI/ARIA/apg/patterns/grid/
- GOV.UK Design System, *Date input* (box separati, niente salto automatico, messaggi d’errore) —
  https://design-system.service.gov.uk/components/date-input/
- GOV.UK Design System, *Payment card details* («in the order in which they appear on a card») —
  https://design-system.service.gov.uk/patterns/payment-card-details/
- GOV.UK Pay, `pay-frontend`, `app/views/charge.njk` (scadenza in due campi, `cc-exp-month` / `cc-exp-year`) —
  https://github.com/alphagov/pay-frontend/blob/master/app/views/charge.njk
- Material Design 3, *Date pickers* (selettore di periodo: inizio, fine e fascia) — https://m3.material.io/components/date-pickers/overview
- WHATWG HTML, *Autofill* (`cc-exp`, `cc-exp-month`, `cc-exp-year`) —
  https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill
- MDN, `<input type="month">` (supporto) — https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/month
- Regola P3 delle date: `scratchpad/campi-boxati/INVENTARIO.md`; censimento: `consegna/nuova-ui-moduli/CENSIMENTO-CONTROLLI.md` (voci 43 e 45)
