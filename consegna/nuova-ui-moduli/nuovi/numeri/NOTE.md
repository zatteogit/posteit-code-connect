# Quantità e scelte brevi — note (02/10)

> **Integrato nel modulo (02/10).** Frammento, CSS e JS di questa cartella sono stati fusi in `includes-da/object/pills-light-genericform-boxed.html`, `assets-da/core/css/form-boxed.css`, `tema-scuro-proposta.css` e `assets-da/core/js/form-boxed.js`: questa cartella resta come consegna e **non va più caricata**. Decisioni prese dopo, che valgono sul modulo e non qui: comandi nel box tutti `#1A1C1E` (in scuro bianchi); chip scelta di una scelta singola senza hover, multipla con la sottolineatura; validazione propria segnalata con `data-validazione-propria` (la validazione generica non cancella più questi errori); codice in campo unico senza `maxlength`; fascia del periodo con il filo a ≥ 3:1. Le prove con i lettori di schermo veri restano da fare.

Tre controlli nuovi per il modulo boxed: **stepper numerico**, **cursore con campo collegato**, **controllo segmentato**.
In prova, da validare dal gruppo di design. File: `frammento.html` (la sezione da incollare), `stile.css`, `script.js`,
`prova.mjs` (190 controlli, tutti OK a 1024 e 414, chiaro e scuro; axe pulito sulla sezione; nessun errore JS).

Pagina di prova: `scratchpad/campi-boxati/modulo/__numeri.html` (la ricostruisce `prova.mjs` a ogni corsa), scatti in
`modulo/__numeri-scatti/`.

```
NODE_PATH=$(npm root -g) node consegna/nuova-ui-moduli/nuovi/numeri/prova.mjs
```

---

## 1. Stepper numerico «− 0 +»

### Che cosa è
Un campo boxed alto 66, con l’etichetta alzata in cima, il valore al centro e i comandi − e + ai due lati, sulla riga
del valore. Il box è largo 200 (il campo corto del modulo); esito e nota sotto prendono tutta la colonna, così non
vanno a capo ogni tre parole.

Esempi nel frammento: «Quantità di buste» 0–10 (normale, al minimo), «Quantità di cartoline» 12 su 10 (errore),
«Pacchi da ritirare» (valido), «Copie della ricevuta» (disabilitato).

### Pattern scelto: spinbutton di W3C APG, non «campo + due bottoni»
Ho seguito l’esempio **Quantity Spin Button** di APG
(https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/examples/quantity-spinbutton/):

- `input type="text"` con `role="spinbutton"`, `inputmode="numeric"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`;
- tastiera del pattern (https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/): **freccia su/giù** ±1, **PagSu/PagGiù**
  ± un quinto dell’intervallo (2 su 0–10; si cambia con `data-passo-grande`), **Inizio/Fine** al minimo e al massimo;
  il campo resta scrivibile;
- i bottoni − e + sono veri `<button>` con il loro nome («Diminuisci quantità», «Aumenta quantità») e `aria-controls`,
  ma **fuori dalla sequenza del Tab** (`tabindex="-1"`): le frecce fanno la stessa cosa, e così chi usa la tastiera
  passa da un campo all’altro con un Tab invece di tre;
- al minimo il − si spegne, al massimo il + (`aria-disabled="true"`, non `disabled`: il bottone resta raggiungibile dal
  lettore di schermo e, se aveva il focus, non lo perde);
- il valore cambiato con − e + si annuncia in un `<output>` (ruolo status, «polite»), che si svuota dopo 2 secondi come
  nell’esempio APG; cambiato con le frecce lo annuncia già il lettore di schermo, perché cambia `aria-valuenow`.

**Perché non l’alternativa «campo di testo + due bottoni nel Tab»** (che la tavola casistiche del branch descrive): con
lo spinbutton il campo dice da sé che è un numero fra un minimo e un massimo e quanto vale, e la tastiera funziona come
in un controllo nativo. L’alternativa è più semplice da capire per chi non conosce le frecce, ma triplica i Tab e lascia
al lettore di schermo solo un campo di testo senza limiti. Se il gruppo di design preferisce i bottoni nel Tab basta
togliere `tabindex="-1"`: il resto non cambia.

**Perché `type="text"` e non `type="number"`**: GOV.UK lo sconsiglia (la rotellina del mouse cambia il valore senza che
ce ne si accorga, i valori non validi non arrivano al server, alcuni lettori di schermo lo leggono male) —
https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/ e
https://design-system.service.gov.uk/components/text-input/#numbers. `inputmode="numeric"` apre comunque la tastiera
numerica sul telefono. È la stessa regola che il modulo applica già agli importi.

### Comandi nel box: la grammatica, non i bottoni pieni del riferimento
Lo scatto mostrato dall’utente ha due bottoni tondi blu pieni. Qui sono **comandi a icona** come gli altri del modulo
(×, occhio, «i»): icona 24 `#0047BB`, area 56 × 64 (tutta l’altezza del box, ≥ 48), disco di 40 al 10% all’hover
(16% premuto), focus ring attorno al disco. Due bottoni pieni dentro ogni campo numerico farebbero concorrenza al
bottone primario del modulo, e con tre stepper in pagina il blu pieno diventerebbe la cosa più forte della schermata.
Toccando − o + il focus resta dov’era (il bottone non lo prende al `mousedown`): su telefono non si riapre la tastiera.

### Stati
| stato | come |
|---|---|
| normale | box del campo, valore centrato in cifre tabulari (9 → 10 non fa saltare le cifre) |
| hover | bordo del box `#5D5E61`; sul comando il disco al 10% |
| focus | bordo 2 `#0047BB` e focus ring da tastiera sul box intero (come i campi con addon) |
| errore | esito rosso sotto il box + nota grigia, icona nell’etichetta, `aria-invalid`, esito in `aria-describedby` |
| valido | conferma verde sopra la nota, icona nell’etichetta |
| disabilitato | fondo pieno `#E8E8EB`, niente bordo, valore e comandi `#909194` |
| al limite | il comando che non può più agire è grigio e non ha l’hover |

I messaggi dicono che cosa fare (GOV.UK): «Al massimo 10 pezzi», «Almeno 1 pezzo», «Scrivi solo cifre, per esempio 1»;
si scrivono nel markup con `data-errore-max`, `-min`, `-cifre`, `-passo`. L’errore compare **all’uscita dal campo** e
sparisce **appena il valore torna giusto**, mentre si scrive o con − e +. Un valore fuori intervallo non viene corretto
in silenzio: resta quello che la persona ha scritto, con l’errore; le frecce e i comandi lo riportano nell’intervallo.
Con un valore non valido il campo non ha `aria-valuenow` ma `aria-valuetext` col testo scritto.

Stati di Carbon «Number input» come riferimento (https://carbondesignsystem.com/components/number-input/usage/): ci sono
tutti tranne **attenzione** e **sola lettura**, che il modulo ha già per gli altri campi (`.has-warning`, `.label-like`).
Carbon lo limita ai piccoli aggiustamenti: per intervalli ampi campo semplice o cursore. Qui vale lo stesso.

### Invio del modulo
`form-boxed.js` valida all’invio solo i campi con regole che conosce (`required`, `pattern`…). Lo script scrive su ogni
stepper un `pattern` con i valori ammessi (`0|1|…|10`) e tiene `data-errore-formato` uguale al messaggio giusto: così
all’invio il riepilogo degli errori ha la voce dello stepper col testo giusto, e il ricontrollo di `form-boxed.js`
all’uscita dal campo dice la stessa cosa. Quando l’errore lo toglie lo stepper (con − e + o le frecce), lo script toglie
anche la voce dal riepilogo. **Proposta per chi integra**: una regola «intervallo» in `controlla()` di `form-boxed.js`
(letta da `aria-valuemin/max` o da `min/max`) toglierebbe il trucco del `pattern`.

---

## 2. Cursore con campo collegato

### Che cosa è
Una legenda («Importo della rata»), il cursore con minimo e massimo sotto le estremità della pista, e accanto un campo
boxed corto col suffisso € fisso. Il cursore serve alla stima veloce, il campo al valore preciso; si muovono insieme.
Da sm il campo sta a destra della pista (come lo Slider di Carbon, https://carbondesignsystem.com/components/slider/usage/)
col centro della pista allineato al centro del box; a xs il campo va sotto.

### Accessibilità
- Il cursore è l’**input range nativo** (ruolo slider implicito), ridisegnato: pista 4, pomello 24, area di tocco alta 48
  (l’input intero) e larga quanto la pista. La tastiera di APG Slider (https://www.w3.org/WAI/ARIA/apg/patterns/slider/)
  è quella nativa per frecce, Inizio e Fine; PagSu e PagGiù li gestisce lo script (± 50 €, `data-passo-grande`), perché
  Chrome non li rende in modo uniforme.
- Nome dalla legenda (`aria-labelledby`), valore letto come «150 euro» (`aria-valuetext`), aggiornato a ogni passo.
- Il campo ha la sua etichetta («Importo»); il gruppo è un `fieldset` con la legenda, quindi il lettore di schermo legge
  «Importo della rata, Importo, 150».
- Focus ring da tastiera sul **pomello** (3 px con 2 di distacco, la forma della proposta di focus ring), non sul
  rettangolo dell’input. Hover: disco di 48 al 10% attorno al pomello; premuto al 16%.

### Sincronia e errori
Cursore → campo sempre. Campo → cursore solo con un valore ammesso: uno sbagliato lascia il cursore dov’era e lo dice
all’uscita dal campo («Al massimo 500 €», «Almeno 50 €», «Scegli un valore a passi di 10 €», «Scrivi solo cifre…»).
Il campo accetta anche «150 €» e «150,00». Il `pattern` per l’invio è lo stesso trucco dello stepper.

### Differenze dal KIT HTML
Il kit ha il cursore solo in vetrina (`.container-range-slider` › `.form-range`, con la bolla del valore sopra il
pomello e `utilita.js` → `rangeBar()`). Non l’ho riusato:
- `rangeBar()` gira su **ogni** `.form-range` della pagina, e calcola la parte piena della pista usando il **valore** come
  percentuale (`range.value + '%'`): giusto solo con minimo 0 e massimo 100. Con 50–500 la pista si riempirebbe oltre la
  fine. Il cursore nuovo ha la sua classe (`.cursore-boxed .cursore-range`) e la parte piena la calcola lo script;
- la bolla sopra il pomello ripete il valore che il campo collegato già mostra, e copre la legenda;
- ~~nel kit il focus del pomello è commentato (`core.css:6377-6384`)~~ — **corretto il 02/10 notte**: quel blocco è un doppione morto, il focus vero c'è a `core.css:1458-1464` (anello `#E47701` da 4 px attorno al pomello, verificato da tastiera su `ui-elements-form`); resta il contrasto dell'arancione sotto 3:1 sul fondo pagina (`CENSIMENTO.md` §50);
- segnalato già nel censimento: due esempi su tre puntano a un `datalist` che non esiste (`marcator0` contro `marcatori0`).

Restano del kit pomello 24 blu `#0047BB` e pista sottile.

---

## 3. Controllo segmentato

### Che cosa è
Una barra unica divisa in segmenti larghi uguali; quello scelto è pieno. Alto 48, raggio 8 agli estremi, testo 16
semibold: le misure delle chip del modulo. Esempio: «Intestatario della spedizione» **Privato | Azienda**, che cambia il
campo accanto (codice fiscale ↔ partita IVA). Da usare per **2 o 3 opzioni brevi**; con etichette lunghe o più opzioni,
le chip o le scelte in box.

### Gruppo di radio, non tab
Semantica di **APG Radio Group** (https://www.w3.org/WAI/ARIA/apg/patterns/radio/), con radio nativi: Tab entra sul
segmento scelto, le frecce cambiano scelta, Tab esce. Non è una tablist perché la scelta è un **dato del modulo** che si
invia («tipo di cliente») e decide quali campi compilare: non cambia la vista della pagina. APG riserva le tab ai
pannelli di contenuto (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). Se un giorno lo stesso aspetto servisse a
cambiare vista (l’app ha anche una variante `segmented-control/view`), lì andrebbe una tablist.

Il markup è quello delle **chip del kit** (`.container-switch.switch-boxed` › `label.switch` › radio + `.lever`) con un
modificatore, `.switch-segmentato`: colori, focus ring, hover e tema scuro arrivano già dalle chip. Il campo che non
serve è **nascosto e disabilitato** (non si compila, non si invia, `form-boxed.js` non lo valida). Senza JavaScript si
vedono tutti e due i campi.

### Dall’app
Nel file dell’app (`SIfKRy1bIsBDh6EUelAXR9`, page «Progettazione») `[BETA]segmented-control/default` ha 15 istanze, tutte
«Il conto | Gli altri servizi»: 366 × **40**, a pillola (raggio **40**), contorno 1 `#0047BB`, segmenti senza separatore,
quello scelto pieno `#0047BB` col testo bianco, 16/24 semibold. Ho tenuto i colori e il testo; ho cambiato l’altezza
(48: l’area di tocco del modulo) e il raggio (8, come le chip, perché nel modulo il tondo pieno è del bottone).
Material 3 fa lo stesso controllo alto 40 (https://m3.material.io/components/segmented-buttons/overview); Apple lo chiama
segmented control (https://developer.apple.com/design/human-interface-guidelines/segmented-controls).

### Stati
| stato | come |
|---|---|
| non scelto | fondo del pannello, contorno e testo `#0047BB` |
| scelto | pieno `#0047BB`, testo bianco |
| hover non scelto | `#F2F8FF` (la famiglia dei bottoni e delle chip) |
| hover scelto | `#1456C0`, come il bottone primario (bianco 6,73:1) |
| focus | il focus ring della proposta sul segmento, sopra i vicini |

### Differenze dal KIT HTML
Il kit ha il CSS di un segmentato (`.radio-segmented-control-wrapper`, `.ctrl-btn-*`: pillola `#EEF0FF` raggio 20,
scelto `#0047BB`) ma **nessun markup** che lo usi, e `ctrl-btn-*` è un gestore JS senza bersaglio (già nel censimento).
Non l’ho ripreso: è una pillola come quella dell’app, e la regola del focus (`radio:focus + label`) seleziona un elemento
`<radio>` che non esiste.

---

## Tema scuro
Dentro `@scope (.tema-scuro) to (.tema-chiaro)` in coda a `stile.css`, con la palette dell’app:
- stepper: comandi `#EEDC00` (8,98:1 sul box), disco giallo al 10%, comando spento `#6F7175`;
- cursore: parte piena e pomello `#EEDC00`, pista vuota `#989B9F` (5,43:1 sulla superficie), minimo/massimo e nota
  `#989B9F`, focus ring giallo con distacco del colore della superficie;
- segmentato: i colori delle chip scure di `tema-scuro-proposta.css` (contorno e testo gialli, scelto pieno giallo col
  testo `#1A1C1E`); l’hover dello scelto passa al giallo `#DAC900`.

## Contrasti misurati (anche in `prova.mjs`)
| | chiaro | scuro |
|---|---|---|
| comando − / + sul box | `#0047BB` su `#F7F7F9` 7,49:1 | `#EEDC00` su `#313335` 8,98:1 |
| minimo / massimo, nota | `#5D5E61` su bianco 6,48:1 | `#989B9F` su `#252628` 5,43:1 |
| pista vuota | `#909194` su bianco 3,15:1 (≥ 3) | `#989B9F` 5,43:1 |
| segmento non scelto | `#0047BB` su bianco 8,0:1 | `#EEDC00` su `#252628` 10,73:1 |
| segmento scelto | bianco su `#0047BB` 8,0:1 | `#1A1C1E` su `#EEDC00` 12,1:1 |

## Da segnalare a chi integra
1. **Icone dei comandi nel box in scuro**: `tema-scuro-proposta.css` le fa bianche (`:scope .form-group-boxed .icon svg`),
   mentre il BRIEF dice che l’interazione in scuro è `#EEDC00`. Sullo stepper le ho fatte gialle (riga dichiarata in
   `stile.css`); ×, occhio e calendario restano bianchi. Va deciso una volta per tutte.
2. **Hover della chip scelta**: nel modulo resta quello del kit (`#4270E4`, schiarito), non `#1456C0` del primario. Sul
   segmentato ho messo `#1456C0`; le chip andrebbero allineate.
3. **Regola «intervallo» in `form-boxed.js`** (v. sopra): toglierebbe il `pattern` scritto dallo script.
4. Per integrare in `form-boxed.js`: le funzioni d’errore dello script sono una copia di `mettiErrore`/`togliErrore`;
   con l’integrazione si usano quelle.

## Cosa resta aperto
- **Prova con i lettori di schermo veri** (VoiceOver su iOS legge lo spinbutton come «regolabile» e si cambia scorrendo
  su e giù; TalkBack e NVDA da verificare). La prova automatica copre ARIA e tastiera, non la lettura.
- Tenere premuto − o + per ripetere: non c’è (APG non lo chiede; utile solo per intervalli più ampi, dove però serve il
  cursore o un campo semplice).
- Decimali nello stepper: non previsti (passo intero; `data-passo` per passi diversi da 1).
- Cursore: solo Chromium provato; le regole per Firefox (`::-moz-range-*`) ci sono ma non sono state viste. Nessun esempio
  di cursore disabilitato nel frammento (lo stile c’è). Niente segni sulla pista (il `datalist` del kit).
- Segmentato a tre opzioni con testi lunghi a 360 px: le etichette si troncano coi puntini; il limite va scritto nella
  documentazione (2–3 opzioni di una parola).
- Una scelta è sempre preselezionata, per natura del controllo: GOV.UK sconsiglia di preselezionare i radio quando la
  scelta è importante. Va usato dove esiste un valore più probabile (qui «Privato»).
