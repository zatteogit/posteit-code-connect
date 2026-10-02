# Riferimenti al CSS e al JS del kit tolti dalle tavole Figma (01/10)

Su indicazione dell’utente («togli pure, per ora, i riferimenti al css del kit dal figma, ma segnati tutto») i testi
della page WIP del branch `ML60V51le35kRiRZKb0O2u` sono stati riscritti senza file, righe e selettori del kit.
Qui sotto il testo **originale** di ogni nodo, per id, com’era prima della riscrittura. Per rimetterli basta questo file.

## `24607:92` · TEXT · Come sarebbe con l’impostazione «dimensione caratteri» del b

```
Come sarebbe con l’impostazione «dimensione caratteri» del browser, se il kit non fissasse html, body a 16 px (core.css:133). Oggi quell’impostazione non ha nessun effetto sul kit.
```

## `24493:6043` · TEXT · titolo

```
.input-otp_boxed
```

## `24601:385` · TEXT · Un comando sul valore: mostrare la passw

```
Al click, o al tocco, il bordo diventa blu da 2 px: è la variante active. Da tastiera, con Tab, in più compare l’anello arancio da 3 px che segue il raggio: è Focus Ring acceso sulla stessa variante. Nel kit l’anello c’è solo da tastiera (:focus-visible), mai al click: nei mockup di schermate si usa active senza anello, le specifiche di accessibilità mostrano l’anello.
```

## `24601:567` · TEXT · Un comando sul valore: mostrare la passw

```
Un codice da verificare con un comando accanto: has-action accende l’azione testuale in coda (il link del kit, istanza action), «Applica» mentre si scrive, «Rimuovi» quando il codice c’è. Applicato è l’esito valid, sbagliato l’esito error, scaduto warning. Disabilitato: azione grigia. Non è nel kit HTML: da proporre come .btn-link dentro .input-group.
```

## `24521:50` · TEXT · Tutto ciò che i campi boxed cambiano ris

```
Tutto ciò che i campi boxed cambiano rispetto al kit HTML di oggi, non solo i campi: addon, OTP, layout del modulo, motion e accessibilità. Ogni voce dice com’è il kit, che cosa si propone e perché, con la misura che lo decide. Il kit non è stato modificato: le regole proposte stanno in un foglio di studio (scratchpad/campi-boxati/boxed.css), con un approfondimento per chi adeguerà il kit.
```

## `24521:81` · TEXT · riga sotto: border-bottom 1px #909194, a

```
riga sotto: border-bottom 1px #909194, alto 40, fondo bianco (core.css:5087-5095)
```

## `24521:105` · TEXT · .form-group-abs { margin-top: 1.75rem } 

```
.form-group-abs { margin-top: 1.75rem } (28, core.css:4816): lì sale l’etichetta
```

## `24521:113` · TEXT · .form-group { padding-bottom: 1.5rem }

```
.form-group { padding-bottom: 1.5rem }
```

## `24521:143` · TEXT · dentro la riga, left 8, 16/24 (core.css:

```
dentro la riga, left 8, 16/24 (core.css:4829, 4848)
```

## `24521:159` · TEXT · CSS puro, label:has(+ .form-control:not(

```
CSS puro, label:has(+ .form-control:not(:placeholder-shown)) (core.css:4896-4910)
```

## `24521:167` · TEXT · una riga, puntini (white-space: nowrap; 

```
una riga, puntini (white-space: nowrap; text-overflow: ellipsis, core.css:4851)
```

## `24521:183` · TEXT · solo con .stable o valore

```
solo con .stable o valore
```

## `24521:185` · TEXT · a riposo l’etichetta ci finiva sopra. Il

```
a riposo l’etichetta ci finiva sopra. Il kit stesso mette .stable sui campi importo della vetrina
```

## `24521:191` · TEXT · #DF7400 (core.css:5040)

```
#DF7400 (core.css:5040)
```

## `24521:209` · TEXT · è la .form-control del kit

```
è la .form-control del kit
```

## `24521:215` · TEXT · 12/18 corsivo, spaziatura 0,6, 2 sotto i

```
12/18 corsivo, spaziatura 0,6, 2 sotto il campo (core.css:4839, .form-group .note)
```

## `24521:237` · TEXT · border-bottom 2px #0047BB + anello outli

```
border-bottom 2px #0047BB + anello outline 3px #E47701 sull’input, solo da tastiera (core.css:1437)
```

## `24521:254` · TEXT · sta sul box (.input-group:has(:focus-vis

```
sta sul box (.input-group:has(:focus-visible))
```

## `24521:277` · TEXT · border-bottom 2px dashed #C6C6C9, testo 

```
border-bottom 2px dashed #C6C6C9, testo #909194 (core.css:5269-5277)
```

## `24521:285` · TEXT · aggiunge .focus-siblings agli addon e l’

```
aggiunge .focus-siblings agli addon e l’addon prende un bordo blu 2 px (core.css:4950)
```

## `24521:315` · TEXT · etichetta spostata in JS (utilita.js:738

```
etichetta spostata in JS (utilita.js:738 labelrePosition, left = addon + 12)
```

## `24521:316` · TEXT · in CSS con :has(): etichetta a 57 (1 + 1

```
in CSS con :has(): etichetta a 57 (1 + 16 + 24 + 16)
```

## `24521:355` · TEXT · secondo input separato da un bordo bianc

```
secondo input separato da un bordo bianco da 16 usato come spaziatore, virgola in ::before; l’intero allineato a sinistra («€ 21 ………… ,00»)
```

## `24521:379` · TEXT · font-size: 16px in px (core.css:5156)

```
font-size: 16px in px (core.css:5156)
```

## `24521:409` · TEXT · freccia 20 a destra (core.css:5103)

```
freccia 20 a destra (core.css:5103)
```

## `24521:417` · TEXT · raggio 8, bordo sotto, altezza da rows (

```
raggio 8, bordo sotto, altezza da rows (core.css:5538)
```

## `24521:424` · TEXT · caricamento file (.input-upload)

```
caricamento file (.input-upload)
```

## `24521:425` · TEXT · campo di sola lettura con la riga sotto,

```
campo di sola lettura con la riga sotto, etichetta con fondo bianco, area di click in ::after
```

## `24521:432` · TEXT · sola lettura (.label-like + .form-contro

```
sola lettura (.label-like + .form-control-static)
```

## `24521:449` · TEXT · .form-check del kit

```
.form-check del kit
```

## `24521:471` · TEXT · larghe 2rem, riga sotto, stacco 8 (4 a x

```
larghe 2rem, riga sotto, stacco 8 (4 a xs), raggio 0 (core.css:5700, 6710)
```

## `24521:495` · TEXT · .form-otp .form-group 24 px più stretto 

```
.form-otp .form-group 24 px più stretto della colonna
```

## `24521:549` · TEXT · .form-inline .form-check { margin-top: 8

```
.form-inline .form-check { margin-top: 8 }; toggle-group di libreria: 0 sopra, 24 sotto, stacco 4
```

## `24521:558` · TEXT · 8 sopra (il row.mt-2 del kit)

```
8 sopra (il row.mt-2 del kit)
```

## `24521:604` · TEXT · separatore hr.separator

```
separatore hr.separator
```

## `24521:605` · TEXT · 8 px #F0F0F3, 20 di margine sopra (core.

```
8 px #F0F0F3, 20 di margine sopra (core.css:4798)
```

## `24521:636` · TEXT · transition: 0.2s ease-out su tutto (core

```
transition: 0.2s ease-out su tutto (core.css:4865); l’etichetta sale di translateY(-116%) sopra il campo
```

## `24521:652` · TEXT · .form-group .form-control:focus { box-sh

```
.form-group .form-control:focus { box-shadow: none !important } (core.css:4945)
```

## `24521:668` · TEXT · il kit ferma solo lo slider (core.css:65

```
il kit ferma solo lo slider (core.css:6514); l’etichetta si anima anche con prefers-reduced-motion: reduce
```

## `24529:57` · TEXT · I set *_boxed e i set a filetto della li

```
I set *_boxed e i set a filetto della libreria (text-field, select, text-area, text-field-otp, .input-otp) convivono e si scambiano con lo scambio d’istanza. Figma conserva i valori per nome di property e di variante, quindi il contratto è questo: stessi nomi, stessi valori. Provato con istanze usa-e-getta nei due versi su tutte e quattro le coppie: passano etichetta, valore, testo suggerito, testo di supporto, state, feedback, content, centesimi, icona in coda (anche scelta a mano, e resta remota), Focus Ring.
```

## `24529:78` · TEXT · none (etichetta nella riga) · placeholde

```
none (etichetta nella riga) · placeholder (.stable + segnaposto) · value
```

## `24529:86` · TEXT · label.stable + placeholder vero

```
label.stable + placeholder vero
```

## `24529:126` · TEXT · .input-otp: status default·active·disabl

```
.input-otp: status default·active·disabled, feedback none·error·warning·valid; text-field-otp: status + feedback
```

## `24521:687` · TEXT · Fatto del kit, non del boxed: html, body

```
Fatto del kit, non del boxed: html, body { font-size: 16px } (core.css:133) blocca l’impostazione «dimensione caratteri» del browser su tutto il kit, perché il rem non cresce. Oggi 1.4.4 si regge solo sullo zoom pagina: va segnalato al kit a prescindere dai campi boxed.
```

## `24611:581` · TEXT · Stesso markup del kit, un modificatore (.form-group-boxed): 

```
Stesso markup del kit, un modificatore (.form-group-boxed): nessun JS nuovo.
```

## `24611:623` · TEXT · Messaggio d’errore rosso con .help-block (M5).

```
Messaggio d’errore rosso con .help-block (M5).
```

## `24569:88` · TEXT · box 66 · raggio 16 · padding 8 / 16 · etichetta 14/20 · stac

```
box 66 · raggio 16 · padding 8 / 16 · etichetta 14/20 · stacco 4 · valore 16/24 · nota 14/20 a 8, allineata al bordo · il componente comprende anche i 24 sotto il campo (padding-bottom della .form-group, A5)
```

## `24624:56` · TEXT · differenza

```
Margine sotto: sul web il componente comprende anche i 24 sotto il campo (il padding-bottom della .form-group del kit).
```

## `24632:82` · TEXT · fonti

```
Fonti: Kit: .control-label ha lo stesso peso a riposo e alzata (nessuna fonte esterna: è una scelta di coerenza).
```

## `24569:213` · TEXT · bordo #909194, 1 px: è il bordo della .form-control del kit

```
bordo #909194, 1 px: è il bordo della .form-control del kit
```

## `24624:110` · TEXT · differenza

```
Web: #909194, 3,15:1, ed è già il bordo della .form-control del kit.
```

## `24569:289` · TEXT · da click: bordo #0047BB da 2 px visivi (1 + ombra interna), 

```
da click: bordo #0047BB da 2 px visivi (1 + ombra interna), etichetta neutra, nessun anello · da tastiera: lo stesso più l’anello #E47701 da 3 px che segue il raggio (:focus-visible del kit)
```

## `24624:168` · TEXT · differenza

```
Web: da click il bordo passa a 2 px visivi (1 più un’ombra interna, così il box non si muove) e l’etichetta resta neutra; da tastiera in più l’anello arancio #E47701 da 3 px che segue il raggio (:focus-visible del kit, core.css:1437).
```

## `24624:195` · TEXT · differenza

```
Nota: nell’app rossa, sul web grigia. Nel kit il rosso va su .help-block e .control-label, non sulla .note (core.css:5026).
```

## `24602:380` · TEXT · Icona di stato nell’etichetta, come nel kit: si legge insiem

```
Icona di stato nell’etichetta, come nel kit: si legge insieme al nome del campo e la coda resta libera. Sulla nota ha ragione l’app: in errore la nota è il messaggio che dice che cosa correggere, e deve essere rossa. Nel kit si fa con .help-block (già rosso): consiglio di usare quello al posto della .note in errore.
```

## `24638:58` · TEXT · in comune

```
Nell’app il disabilitato non è disegnato: la domanda è solo web. Il kit oggi lo fa col tratteggio (fieldset[disabled] .form-control, 2 px #C6C6C9).
```

## `24638:62` · TEXT · differenza

```
Tratteggio (A), contro: nel kit vuol dire anche l’area di trascinamento del caricamento file (.dragging-upload-bordered) e la ricevuta (.box-receipt); un box chiuso tratteggiato può leggersi come «spazio da riempire».
```

## `24624:284` · TEXT · differenza

```
Colore: nell’app blu #0047BB, sul web #1A1C1E (007a-expand-more-m.svg, core.css:5103). È la stessa domanda della «i».
```

## `24632:356` · TEXT · fonti

```
Fonti: WCAG 2.2, 1.4.10 Reflow (AA): niente scorrimento orizzontale a 320 px · web.dev, Kitamura (2020), «SMS OTP form best practices»: un input, autocomplete="one-time-code", inputmode="numeric".
```

## `24624:438` · TEXT · differenza

```
Ancora nel kit: non c’è, è un caso nuovo, da riportare al kit come .btn-link dentro .input-group.
```

## `24597:43` · TEXT · Le 16 varianti di text-field_boxed con has-action accesa: st

```
Le 16 varianti di text-field_boxed con has-action accesa: stato (default · active · disabled) × esito (none · error · warning · valid) × contenuto (vuoto · testo suggerito · valore). Nel disabilitato l’azione prende il grigio del kit per i bottoni disabilitati (#909194, core.css:10364). Sotto, gli stati dell’azione stessa, che sono quelli del link: riposo, hover, premuto, anello di fuoco da tastiera.
```

## `24597:892` · TEXT · azione · hover: #4270E4. Nel kit è anche sottolineata (core.

```
azione · hover: #4270E4. Nel kit è anche sottolineata (core.css:10332); il link della library non lo fa (RESIDUI)
```

## `24602:906` · TEXT · margini laterali 12 (contenitore del kit a xs) · fra i campi

```
margini laterali 12 (contenitore del kit a xs) · fra i campi 24 (padding-bottom della .form-group, già dentro il componente) · nota 8 sotto il box
```

## `24624:493` · TEXT · differenza

```
Stacco fra i campi: nell’app 16 (e 20 in un altro blocco della stessa schermata), sul web 24, il ritmo di tutta la .form-group, radio e checkbox compresi.
```

## `24632:495` · TEXT · fonti

```
Fonti: Kit: padding-bottom della .form-group, uguale per tutti i controlli (nessuna fonte esterna).
```

## `24611:351` · TEXT · button-group-chip_boxed: chip del kit (.switch) alla misura 

```
button-group-chip_boxed: chip del kit (.switch) alla misura dell’app · unica = blu piena · multipla = blu piena con la spunta · per le opzioni lunghe le scelte in box del kit (toggle-boxed-group, .form-check.form-boxed)
```

## `24624:633` · TEXT · differenza

```
Scelta: nell’app bordo e testo blu con la ×; sul web blu piena, come le chip .switch del kit.
```

## `24624:635` · TEXT · differenza

```
Opzioni lunghe: nell’app vanno a capo dentro la chip; sul web una chip non va mai a capo, e la domanda passa alle scelte in box del kit (toggle-boxed-group, .form-check.form-boxed).
```

## `24624:636` · TEXT · differenza

```
Input: sul web sotto ogni chip c’è un input vero, radio o checkbox: il kit ha già il selettore (.switch, alto 35, a pillola, 14/29).
```

## `24611:409` · TEXT · casella 18 col bordo blu #0047BB, testo 16/24 a 36 dal bordo

```
casella 18 col bordo blu #0047BB, testo 16/24 a 36 dal bordo, riga alta 28 più 8 sopra (.form-check); l’etichetta è tutta cliccabile
```

## `24624:834` · TEXT · differenza

```
Riga: nell’app alta 48, stacco 16 fra icona e testo; sul web 28 più 8 sopra (.form-check), testo a 36 dal bordo. Tutte e due passano WCAG 2.5.8 (24 × 24); la riga da 48 è più comoda col pollice.
```

## `24611:477` · TEXT · binario 36×16 e pomello 20 del kit (.toggle), etichetta a si

```
binario 36×16 e pomello 20 del kit (.toggle), etichetta a sinistra o a destra (toggle-position), anello di fuoco da tastiera
```

## `24571:209` · TEXT · Da decidere col gruppo di design: M5 nota rossa in errore (c

```
Da decidere col gruppo di design: M5 nota rossa in errore (consiglio .help-block) · M9 colore della «i» · M10 colore della freccia · M11 filetto del prefisso a tendina · M12 importo (consiglio il campo unico dell’app, ma va cambiato il kit) · M14 stato «applicato» del codice sconto · M16 stacco fra i campi (consiglio 24) · M17 selettore (misura dell’app, regole del kit) · M22 quando la domanda si chiude sulla risposta.
```

## `24643:4865` · TEXT · Difetto trovato con questi fotogrammi e già corretto nel fog

```
Difetto trovato con questi fotogrammi e già corretto nel foglio: sui box con addon (prefisso, €) l’anello arancio compariva anche al clic, perché per un campo di testo il browser rende vero :focus-visible pure col mouse. Il kit lo spegne con la classe .focus-mouse del suo JS (utilita.js:690): ora la regola del box la rispetta (boxed.css).
```

## `24463:88` · COMPONENT_SET · text-field_boxed

```
Il campo di testo boxed: un box chiuso con l’etichetta dentro. A riposo l’etichetta sta al centro; col fuoco o con un valore sale in alto, più piccola, e il valore scorre sotto.

Si sceglie al posto di text-field nei moduli che adottano i campi boxed. Le due forme non si mescolano nello stesso modulo, ma hanno gli stessi nomi di property e di varianti: si passa da una all’altra con lo scambio d’istanza senza perdere etichetta, valore, testo di supporto, stato, esito, centesimi, icona in coda e Focus Ring.

Varianti — state: default, active (fuoco), disabled. feedback: none, error, warning, valid. content: none (vuoto, etichetta a riposo), placeholder (etichetta alzata e testo suggerito) o value.

Si può cambiare: etichetta, valore, testo suggerito (placeholder), testo di supporto; icona in testa (has-prefix-icon, Prefix Icon Type); prefisso testuale (has-prefix, es. +39), anche a tendina (has-prefix-select); centesimi (has-cents-field, cents); unità in coda (has-suffix, es. €); icona o bottone in coda (has-trailing-icon e Icon Type). Come sull’app: in testa l’icona che dice che cosa si scrive (il calendario di una data), in coda solo l’icona informativa «i» o un comando sul valore (occhio della password, cartella del caricamento file). Con un prefisso, la tendina del prefisso, i centesimi o un’unità in coda l’etichetta resta sempre alzata: a campo vuoto si usa content=placeholder col testo suggerito vuoto, mai none (che spegne la riga del valore). Focus Ring accende l’anello del fuoco da tastiera sulle varianti active.

L’etichetta sta in una riga: al massimo 30 caratteri. Una domanda più lunga va fuori, come titolo o testo sopra il campo.

In prova: da validare dal gruppo di design, non ancora nel kit HTML.

has-action accende un’azione testuale in coda (link del kit, istanza annidata «action»: si scrive «Applica» o «Rimuovi»), per i codici da verificare come il codice sconto: applicato si mostra con feedback valid, sbagliato con feedback error. Nel set a filetto non c’è: nello scambio non passa.

Kit: .form-group.form-group-abs.form-group-boxed (proposta)
```

## `24502:180066` · COMPONENT_SET · text-area_boxed

```
La text area boxed: lo stesso box del campo di testo, alta almeno quattro righe, con l’etichetta sempre in cima.

Si sceglie per un testo libero su più righe (note, motivazioni) nei moduli boxed, al posto di text-area. Nel kit l’altezza la decidono le righe del campo; in Figma il box parte da quattro righe e cresce col testo.

Varianti — state: default, active (fuoco), disabled. feedback: none, error, warning, valid. content: none (vuota), placeholder (testo suggerito) o value. Lo stato di fuoco si chiama active come negli altri campi boxed; la text-area a linea lo chiama focused, e quel valore nello scambio non passa.

Si può cambiare: etichetta, testo, testo suggerito (placeholder), testo di supporto; Focus Ring sulla variante active.

In prova: da validare dal gruppo di design, non ancora nel kit HTML.

Kit: .form-group-boxed textarea.form-control (proposta)
```

## `24464:65` · COMPONENT_SET · select_boxed

```
La tendina boxed: lo stesso box del campo di testo, con la freccia a destra e l’etichetta sempre alzata sopra la scelta.

Si sceglie al posto di select nei moduli boxed: stessi nomi di property e di varianti, quindi si scambia senza perdere i valori. Non ha show-label, perché nel box l’etichetta serve sempre.

Varianti — state: default, active (fuoco), disabled. feedback: none, error, warning, valid (in attenzione l’etichetta resta grigia: lo stato lo dicono bordo e icona).

Si può cambiare: etichetta, scelta (o «Seleziona»), testo di supporto. Focus Ring accende l’anello del fuoco da tastiera sulla variante active.

In prova: da validare dal gruppo di design, non ancora nel kit HTML.

Kit: .form-group-boxed .select-wrapper select.form-control (proposta)
```

## `24473:178351` · COMPONENT_SET · text-field-otp_boxed

```
Il codice usa e getta in versione boxed: l’etichetta sopra, le caselle in fila nello slot Digits, la nota sotto.

Si sceglie al posto di text-field-otp nei moduli boxed, solo per un codice (SMS, OTP). Non serve per altri dati corti come la provincia: quelli sono campi di testo o tendine.

Varianti — feedback: none, warning, error, valid. Lo stato (fuoco, disabilitato) sta sulle caselle, non sul campo: nello scambio da text-field-otp lo status non passa.

Lo slot Digits contiene le caselle (.input-otp_boxed): sei di default, se ne aggiungono o tolgono quante cifre ha il codice. Regola: ogni casella ha lo stesso feedback del campo. Le caselle sono tutte uguali, larghe al massimo 48 px, con 4 px fra l’una e l’altra; si dividono la colonna solo se non c’è spazio.

Si può cambiare: etichetta, testo di supporto (has-supporting-text).

In prova: da validare dal gruppo di design, non ancora nel kit HTML.

Kit: .form-otp.form-otp-boxed (proposta)
```

## `24464:72` · COMPONENT_SET · .input-otp_boxed

```
La singola casella del codice usa e getta boxed. Non si compone da sola: va nello slot Digits di text-field-otp_boxed.

Le caselle sono tutte uguali, raggio 16. Varianti — status: default, active o disabled. feedback: none, warning, error, valid. content: placeholder (il trattino) o value (la cifra, property digit).

In prova: da validare dal gruppo di design, non ancora nel kit HTML.

Kit: .form-otp-boxed .input-group-otp input.form-control (proposta)
```

## `24608:39` · COMPONENT_SET · button-group-chip-single_boxed

```
La chip boxed a scelta unica: bianca col bordo blu, blu piena quando è scelta. Alta 48 come area di tocco, raggio 8, testo 16/24.

Varianti — Selected: se è quella scelta · State: a riposo o col mouse sopra · shape: «round» per le opzioni corte, come i numeri.

Contenuto: Label, Has icon e Icon Type; Focus Ring accende l’anello da tastiera.

Kit: .switch con input radio › span.lever (proposta: modificatore boxed)

has-close: la × della RISPOSTA. Si accende solo su Selected=true, quando la domanda a scelta unica si chiude sulla risposta data (le altre opzioni spariscono). Toccandola si annulla la risposta e tornano tutte le opzioni. Non si usa nella scelta multipla né nella scelta binaria (Sì/No), che restano sempre aperte.
```

## `24608:80` · COMPONENT_SET · button-group-chip-multiple_boxed

```
La chip boxed a scelta multipla: come quella a scelta unica, più la spunta quando è scelta.

Varianti — Selected e State come la sorella · Checked: da che parte sta la spunta, «left» o «right».

Contenuto: Label, Has icon e Icon Type; la spunta prende il posto dell’icona. Focus Ring accende l’anello da tastiera.

Kit: .switch con input checkbox › span.lever (proposta: modificatore boxed)
```

## `24608:181923` · COMPONENT_SET · button-group-chip_boxed

```
Il selettore boxed: un gruppo di chip per rispondere a una domanda scegliendo fra opzioni brevi, a una riga. In prova, da validare dal gruppo di design.

Varianti — Selection: «single» è a scelta unica (radio), «multiple» a scelta multipla (checkbox): la multipla mostra la spunta sulle scelte, così si capisce che se ne possono prendere più d’una.

Slot Items: le chip si aggiungono, tolgono e riordinano; la fila va a capo, con 8 fra le chip e fra le righe. Se anche una sola opzione non sta in una riga, tutta la domanda si fa con le scelte in box (toggle-boxed-group), non con le chip.

Kit: .container-switch con input radio o checkbox (proposta: modificatore boxed)
```

## 02/10 sera — tolto dalle casistiche (decisione: in tavola solo ciò che serve al gruppo di design; l'HTML va nell'artefatto)

Blocchi «FATTIBILITÀ» tolti dai casi (testo integrale dove era «HTML pronto»):
- C8 ricerca: form-boxed.js, `data-autocomplete` su `input type=search`; stesso codice del comune.
- C9 campi misti: `data-autocomplete-tutte` e `data-autocomplete-filtro="no"` sull'input, `[data-apri-elenco]` sul bottone (tabindex -1, nome «Mostra tutti i paesi»); con filtro `aria-autocomplete="list"`, senza `"none"`.
- C10 orario: `input type=time` nel box, come la data di sistema; min, max, step.
- C11 password con l'icona: `data-mostra-password` su un bottone con l'icona; il JS cambia l'occhio e `aria-pressed`.
- C12 icone nel campo: icone di tipo in testa con `aria-hidden`; link «Dove trovo l'IBAN?» = bottone con `aria-expanded` che apre la spiegazione sotto il campo.
- C13 scelte in box: `.box-rack.box-recommended` per l'evidenza; checkbox con gli stessi stati dei radio (form-boxed.css).
- C14 messaggi: `.box-messages-medium` con `.box-messages-dismiss`, stesso JS del grande; il piccolo senza ×.
- C15 tendina custom: `[data-tendina]` con le voci in JSON e un input nascosto che porta il valore; `role=combobox`.
- C16 feedback mentre si scrive: `data-maiuscolo`, `data-iban="IT"` (conteggio e mod 97), `data-requisiti` con la lista `.requisiti`.
- C5 autocomplete: il kit ha già l'accessible-autocomplete di GOV.UK, commentato in ui-elements-form; parte da una select vera (miglioramento progressivo).
- Colonne FATTIBILITÀ delle tabelle C3b (date) e C6 (casistiche), fra cui: calendario nostro = JavaScript dedicato, l'esempio W3C non è pronto per la produzione; cancella valore = un bottone e una riga di JS; contatore = JS, riferimento GOV.UK; `type="number"` da togliere (rotella).
- Riformulate in linguaggio da progettista: `type="date"/"time"/"search"/"month"/"number"/"range"`, `inputmode`, token `autocomplete` (`bday-*`, `cc-exp-*`, `email`, `tel`, `postal-code`), `spellcheck="false"`, `fieldset`/`legend`, `aria-hidden`, `aria-pressed`, `role=combobox`; nei confronti «JS focusInputGroup», «left inline del JS», «stesso markup».
