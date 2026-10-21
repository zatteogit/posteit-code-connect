# Nuova UI degli elementi di modulo — indicazioni per chi adegua il kit HTML

**Stato: in prova, da validare dal gruppo di design.** Questo documento non chiede di cambiare il kit
adesso: dice che cosa servirebbe per farlo, quando e se la proposta passa. Il kit non è stato
modificato. Tutto ciò che è proposto è stato provato con un foglio di studio caricato in coda a
`core.min.css` e misurato nel browser.

| che cosa | dove |
|---|---|
| foglio di studio (la proposta, commentata regola per regola) | `scratchpad/campi-boxati/boxed.css` |
| inventario completo delle differenze dal kit (167 voci al 02/10 notte, con il perché) | `scratchpad/campi-boxati/INVENTARIO.md` |
| verbale dei giri di prova | `scratchpad/campi-boxati/README.md` |
| componenti e documentazione Figma | branch `ML60V51le35kRiRZKb0O2u` della UI Library, page **WIP** |
| sonde e stress test | `scratchpad/campi-boxati/*.mjs`, `combinazioni.py`, `provino.py` |


## 0. Piano degli interventi

| gruppo | che cosa | voci |
|---|---|---|
| **1 · principale** | sostituire i campi a filetto con i boxed: testo, tendina, area di testo, codice usa e getta, caricamento file; addon dentro il box; stati sul box. Un modificatore, stesso markup, nessun JS nuovo | INVENTARIO A1–A6, B1–B3, C1–C7, D1–D9, E1–E3, F1–F5 |
| **2 · necessariamente correlati** | senza questi il boxed non regge o non passa l’accessibilità: bordo `#909194` (1.4.11), focus ring sul box con gli addon, altezza minima e spazi in `em` per il testo ingrandito, larghezza ed etichetta alzata con gli addon, etichetta spostata in CSS e non in JS, ritmo del modulo (allineamento con i controlli a etichetta esterna, gruppi di scelta, prima riga dopo un titolo, stacco 24), nota 14/20; etichetta in attenzione `#A85700` (decisa il 02/10); da decidere: sola lettura senza box | A2, C3, A7, B5, B6, D2, G1–G3, B10, B7, E4 |
| **3 · nice to have** | codice sconto con «Applica / Rimuovi»; selettore boxed (§9); importo in un campo unico come nell’app (cambia markup e JS); messaggio d’errore rosso con `.help-block`; riga delle scelte a 48; raggio dei messaggi come i campi; colore della «i» e della freccia | D12, §M dell’inventario |

Le voci del gruppo 3 si possono fare dopo, o non fare: nessuna è una condizione per il gruppo 1.

---

## 1. Il principio: un modificatore, stesso markup, niente JS nuovo

Il kit ha già l’etichetta flottante in CSS puro (`.form-group.form-group-abs`, `core.css:4896-4910`,
`label:has(+ .form-control:not(:placeholder-shown))`). Il campo boxed è un **modificatore** di quella
classe: cambia dove atterra l’etichetta (dentro il box invece che sopra) e la forma del controllo.

```html
<div class="form-group form-group-abs form-group-boxed">
  <label class="control-label" for="cf">Codice fiscale</label>
  <input type="text" class="form-control" id="cf" placeholder="">
  <small class="note">16 caratteri, lettere e numeri</small>
</div>
```

Per l’OTP il modificatore va sul contenitore che il kit ha già:

```html
<fieldset class="form-inline form-otp form-otp-boxed"> … markup del kit invariato … </fieldset>
```

Nessuna classe nuova sugli elementi interni. Il nome `boxed` c’è già nel kit (`.form-check.form-boxed`,
le radio in riquadro), quindi il vocabolario resta coerente.

### Casi coperti, tutti con il markup che il kit usa oggi

| caso | markup del kit | note |
|---|---|---|
| campo nudo | `label + .form-control` | |
| tendina | `.select-wrapper > label + select.form-control` | etichetta sempre alzata |
| text area | `label + textarea.form-control[rows]` | altezza dalle righe, etichetta in cima |
| icona in testa | `.input-group > .input-group-addon:first-child .icon` + input | etichetta a 57 px dal bordo |
| icona o bottone in coda | input + `.input-group-addon > a .icon` | password, calendario, localizzami |
| prefisso testuale | `.input-group-addon:first-child` con testo (+39, €) | etichetta sempre alzata |
| prefisso a tendina | `.input-group-addon.input-group-addon-prefix > select` | filetto alto 24 px sulla riga del valore |
| unità in coda | `.input-group-addon:last-child` con testo (€) | sulla riga del valore |
| centesimi | `.input-group-addon.input-group-addon-decimals > input` | etichetta sempre alzata |
| caricamento file | `.input-upload > label + .input-group + input[type=file]` | area di click su tutto il box |
| sola lettura | `.label-like + .form-control-static` | nessun box |
| addon disabilitati | `.input-group-addon-disabled` | il tratteggio è il bordo del box |
| OTP | `.form-otp .input-group-otp input.form-control` | caselle da 48 px al massimo |

Verifica: la vetrina del kit (`ui-elements-form.shtml`, 37 campi) con il modificatore applicato a tutti
i `.form-group-abs` e una matrice di **256 combinazioni** (addon in testa × addon in coda × stato ×
etichetta corta/lunga × vuoto/pieno) non hanno sovrapposizioni a 320, 414, 640 e 1440 px, con zoom
pagina vero al 200% e al 400%.

---

## 2. Il foglio: come portarlo nel kit

`boxed.css` è stato scritto a strati, giro dopo giro, e ogni strato dice quale difetto chiude. Nel kit
conviene un partial unico (`_form-boxed.scss`) in quest’ordine, dopo le regole di `.form-group-abs`:

1. **box** — `.form-group-boxed > .form-control`, `> .select-wrapper > .form-control`,
   `> .input-group`, `> .input-upload > .input-group`, `> textarea`;
2. **addon** — larghezza, prefisso testuale, prefisso a tendina, unità in coda, centesimi, disabilitati, `font-size: 1rem`;
3. **etichetta** — riposo, alzata, spostamento dopo l’icona, «sempre alzata» con contenuto sulla riga del
   valore, larghezze massime, colori di stato, icona di stato centrata;
4. **stati** — fuoco, errore, attenzione, successo, disabilitato;
5. **tipi** — text area, caricamento file, sola lettura;
6. **OTP**;
7. **layout del modulo** — allineamento di riga, ritmo dei gruppi di scelta;
8. **motion** — transizioni e `prefers-reduced-motion`.

### Le misure, in un posto solo

| quantità | valore | perché |
|---|---|---|
| altezza del box | 66 px (`4.125rem`) | 1 + 8 + 20 + 4 + 24 + 8 + 1 |
| padding del controllo | `2rem 1rem .5rem` | valore sulla seconda riga, 33 px dalla cima |
| raggio | 16 px (`1rem`) | `radius/large` della library |
| bordo · fondo | 1 px `#909194` · `#F5F5F7` | il bordo è quello della `.form-control` del kit: 3,15:1 sul bianco |
| etichetta a riposo | top 21 px, left 17 px, 16/24 `#5D5E61` | centrata nel box, allineata al valore |
| etichetta alzata | top 9 px, left 17 px, 14/20 | dentro il box |
| etichetta dopo l’icona | left 57 px | 1 + 16 + 24 + 16 |
| nota | 14/20 regolare, 8 px sotto il box | KIT HTML attuale: 12/18 corsivo |
| fuoco | bordo 1 px + `box-shadow: inset 0 0 0 1px` blu | 2 px visivi, il box non cambia misura |
| caselle OTP | 66 × fino a 48 px, stacco 4 px | tutte uguali, raggio 16 (commento di Marina; la versione tonda solo all’esterno è nelle decisioni aperte) |
| scostamento di riga | 28 px da sm | quando accanto c’è un controllo con l’etichetta fuori |

### Cinque trappole che il foglio aggira, e che vanno conservate

1. **`:has()` dentro `:has()` non è valido**: il browser scarta l’intera regola senza errori. Due regole
   del primo giro erano scritte così, e l’etichetta del «+39» restava dove la mette il JavaScript del kit
   (58 e 120 px). Il foglio ora usa la specificità: una regola per ogni addon in testa, ribattuta da quella
   dell’icona, che è più specifica.
2. **`.form-group .form-control:focus { box-shadow: none !important }`** (`core.css:4945`) spegne
   l’ombra interna che fa il secondo pixel del fuoco: nel boxed serve `!important` anche dall’altra parte.
   Senza, il fuoco sul campo nudo resta da 1 px.
3. **Bootstrap 3 dà `width: 1%` agli addon** (sono table-cell): in flex collassano a 16 px. Va
   `width: auto; flex: 0 0 auto`.
4. **La regola dell’etichetta boxed è più specifica di `.has-error .control-label`** (`core.css:5027`):
   senza le righe dei colori di stato, il colore di errore sparirebbe.
5. **`.row:has(.form-otp-boxed)` aggancia anche la riga che avvolge l’intero form**: lo scostamento di
   28 px va limitato alla catena diretta (`.row:has(> [class*="col-"] > .form-otp-boxed)`).

---

## 3. JavaScript del kit: che cosa fare

| funzione | che cosa fa oggi | nel boxed | indicazione |
|---|---|---|---|
| `labelrePosition` (`utilita.js:737`) | scrive `left: addon + 12px` inline sull’etichetta quando c’è un addon in testa | lo batte un `!important` del foglio | escludere i campi boxed: `$('.form-group.form-group-abs:not(.form-group-boxed) .input-group')`. Così l’`!important` non serve più e il CSS resta l’unica fonte |
| `focusInputGroup` | aggiunge `.focus-siblings` agli addon (bordo blu 2 px, `core.css:4950`) | inerte: gli addon boxed hanno `border: 0 !important` | nessuna modifica; volendo, escludere i boxed per pulizia |
| `checkFileNameUpload`, `focusInputUpload` | scrivono il nome del file e gestiscono il fuoco del caricamento | funzionano invariate | nessuna |

---

## 4. Stati e motion (misurati nel browser)

| | durata e curva | da dove |
|---|---|---|
| salita dell’etichetta (top 21 → 9, 16 → 14 px) | 200 ms `ease-out` | `transition: 0.2s ease-out` del kit sull’etichetta (`core.css:4865`), ereditata |
| bordo e ombra al fuoco e agli esiti | 150 ms `ease-in-out` | Bootstrap su `.form-control`; aggiunta uguale sul box con addon, che oggi cambia di colpo |
| colore dell’etichetta agli esiti | 200 ms | la stessa transizione dell’etichetta |
| `prefers-reduced-motion: reduce` | nessuna animazione | proposta: il KIT HTML attuale ferma solo lo slider (`core.css:6514`) |

Focus ring: è quello del kit, `outline: 3px solid #E47701`, solo da tastiera (`:focus-visible`). Nei
campi con addon deve stare sul **box** (`.input-group:has(.form-control:focus-visible:not(.focus-mouse))`), non sull’input
interno, che è solo un pezzo del box.

---

## 5. Accessibilità

| verifica | esito |
|---|---|
| contrasto valore / etichetta / nota / errore / successo sul fondo del box | 15,7 · 5,95 · 5,95 · 5,92 · 5,95 — passano 1.4.3 |
| contorno del box sul bianco (1.4.11) | 3,15:1 con `#909194` (la bozza aveva `#CACCCE`, 1,61:1: sostituito) |
| etichetta in attenzione `#DF7400` | 3,16:1 — **non passa 1.4.3**: proposta etichetta neutra, stato su bordo e icona |
| area di tocco OTP (2.5.8) | ≥ 36,88 × 66 px a 320 |
| reflow 1.4.10 e zoom 1.4.4 | nessuna sovrapposizione al 200% e al 400% (finestra 1280×800, scatti in `scatti/reale/`) |
| testo ingrandito al 200% (Chrome Android, caratteri ×2 e altezze ferme) | il boxed regge con `min-height` e spazi in `em` (A7); **il campo a filetto del kit di oggi si rompe** (etichetta sulla riga) |
| selettore boxed: contorno a riposo | bordo blu del kit, 8:1; il fondo azzurro senza bordo della bozza dell’app fa 1,05:1 e non passa 1.4.11 |
| fuoco visibile (2.4.7) | focus ring sul box; il valore non si sposta di un pixel al fuoco |

**Da segnalare al kit, a prescindere dai campi boxed**: `html, body { font-size: 16px }`
(`core.css:133`) blocca l’impostazione «dimensione caratteri» del browser su tutto il sito, perché il rem
non cresce. Oggi WCAG 1.4.4 si regge solo sullo zoom pagina. E gli addon hanno il corpo in px
(`core.css:5156`): col testo ingrandito «+39» e «€» resterebbero piccoli accanto al valore.

---

## 6. Corrispondenza Figma ⇄ kit

| Figma (page WIP) | kit |
|---|---|
| `text-field_boxed` | `.form-group.form-group-abs.form-group-boxed` + `.form-control` |
| · `has-prefix-icon` + `Prefix Icon Type` | `.input-group-addon:first-child .icon` |
| · `has-prefix` + `prefix` | `.input-group-addon:first-child` testuale |
| · `has-prefix-select` | `.input-group-addon-prefix > select` |
| · `has-cents-field` + `cents` | `.input-group-addon-decimals > input` (la virgola è fissa, come nel set a filetto) |
| · `has-suffix` + `suffix` | `.input-group-addon:last-child` testuale |
| · `has-trailing-icon` + `Icon Type` | `.input-group-addon:last-child > a .icon` |
| · `has-supporting-text` | `.note` |
| · `content=none` · `placeholder` · `value` | campo vuoto con l’etichetta dentro · `label.stable` + `placeholder` vero · valore |
| · `Focus Ring` | `.input-group:has(.form-control:focus-visible:not(.focus-mouse))` / `.form-control:focus-visible:not(.focus-mouse)` (focus ring 3 px, solo da tastiera) |
| · `feedback=error · warning · valid` | `.has-error` · `.has-warning` · `.has-success` |
| · `state=disabled` | `.disabled` + `[disabled]` |
| `select_boxed` | `.select-wrapper > select.form-control` |
| `text-area_boxed` | `textarea.form-control` |
| `text-field-otp_boxed` + slot `Digits` | `.form-otp.form-otp-boxed .input-group-otp` |
| `.input-otp_boxed` (tutte uguali) | `.input-group-otp input.form-control` |
| variabile `component/form/boxed/align-offset` (0 · 28 · 28 · 28) | lo scostamento di riga da sm |

I set boxed hanno **gli stessi nomi di property e di varianti** dei set a filetto (`text-field`, `select`,
`text-area`, `text-field-otp`, `.input-otp`): in Figma si passa da una forma all’altra con lo scambio d’istanza
senza perdere i valori, e nel kit la differenza resta il solo modificatore `.form-group-boxed` /
`.form-otp-boxed`. Che cosa non passa, e perché, sta in `INVENTARIO.md` §L.

---

## 7. Come si rifà la verifica

```
python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
python3 tools/ssi_inline.py /pages/ui-elements-form.shtml __uiform.html
python3 scratchpad/campi-boxati/costruisci.py         # copia il foglio e prepara le pagine di prova
python3 scratchpad/campi-boxati/combinazioni.py       # la matrice di 256 campi
(cd kit_posteit_current && python3 -m http.server 8077 &)
export NODE_PATH=$(npm root -g)
node scratchpad/campi-boxati/sonda.mjs                # form-01: box, etichette, blocchi
node scratchpad/campi-boxati/stress-vetrina.mjs       # vetrina, 4 larghezze, fuoco da tastiera
SRC=__combo.html node scratchpad/campi-boxati/stress-vetrina.mjs
ZOOM=1 W=320,640 node scratchpad/campi-boxati/stress-vetrina.mjs
node scratchpad/campi-boxati/sonda-motion.mjs         # transizioni, con e senza riduci movimento
python3 scratchpad/campi-boxati/provino.py vetrina    # provini degli scatti
```

Le pagine `__*` nel kit sono temporanee: le sonde le cancellano a fine corsa, e non vanno committate.

---

## 8. Decisioni aperte

Finché il gruppo di design non le prende, vale la proposta indicata.

1. **Dove vivono in libreria**: set separati `*_boxed` (oggi) oppure un asse `appearance` sui set
   esistenti. Nel kit cambia poco: il modificatore resta lo stesso. I due set devono poter
   viaggiare in parallelo, e oggi lo fanno (stessi nomi di property e di varianti, `INVENTARIO.md` §L).
2. **Etichetta in attenzione neutra** (unica soluzione che passa 1.4.3), oppure un arancio più scuro da
   aggiungere alla palette.
3. **Ritmo dei gruppi di scelta** (domanda → opzioni 15 px, fra gruppi ≥ 32 px): regola di modulo con i
   campi boxed (`form:has(.form-group-boxed) .form-inline`) oppure densità del componente.
4. **Intero allineato a destra nei centesimi** («€ … 21,00» invece di «€ 21 … ,00»).
5. **Sola lettura senza box**, oppure un box «spento» senza bordo.
6. **Stato di fuoco della text area a filetto**: in Figma si chiama `focused`, negli altri campi `active`.
   Rinominarlo in libreria fa passare anche il fuoco nello scambio con la text area boxed. Nel kit non cambia niente.
7. **Raggio delle caselle OTP**: tutte uguali (applicato) oppure tondo solo all’esterno della fila, che le
   legge come un valore solo. Nel foglio di studio è una regola sola, `border-radius: 1rem` sulle caselle.
8. ~~**Icone in testa o in coda**~~ — **applicata**: come sull’app, il calendario va in testa (`.input-group-addon:first-child`,
   etichetta a 57 px) e la coda resta all’icona «i» o a un comando sul valore. Nel kit non serve CSS nuovo.

---

## 9. Selettore boxed (nice to have)

Il kit ha già il selettore: le chip `.switch` dentro `.container-switch`, con un input radio o checkbox
vero. Il disegno dell’app ne cambia la misura; la proposta tiene il markup e aggiunge un modificatore sul
contenitore:

```html
<fieldset>
  <legend>Qual è la tua professione?</legend>
  <div class="container-switch switch-boxed" role="radiogroup">
    <ul class="list-inline-basic mt-0">
      <li><label class="relative switch" for="p1"><input type="radio" name="prof" id="p1"><span class="lever">Dipendente</span></label></li>
      …
    </ul>
  </div>
</fieldset>
```

- Misura: alta 48, raggio 8, testo 16/24, 8 fra le chip e fra le righe (`boxed.css` § selettore boxed).
  Misurato nel browser su ui-elements-form: 48, 8 e 8 a 360 e 414.
- Colori, stati, spunta della scelta multipla (a sinistra o `.switch-right`), focus ring: **del kit,
  invariati**.
- L’etichetta resta su una riga (`white-space: nowrap` del kit): se un’opzione è lunga, la domanda si fa
  con le scelte in box (`.box-rack` › `.form-check.form-boxed`), non con le chip.
- Tre comportamenti, decisi dal numero di opzioni e di risposte (proposta, da validare; inventario N9):
  - **binaria** (due opzioni): due box affiancati (`.box-rack` › `.form-check.form-boxed`), sempre aperti;
  - **scelta unica fra tre o più**: al clic, al tocco o con Spazio la domanda si chiude sulla risposta; le
    altre opzioni si tolgono (`hidden`), resta la chip scelta con un `button` «Annulla risposta: <valore>»
    (la ×), e sotto compare la domanda che ne dipende (`aria-live="polite"`). La × annulla: tornano tutte le
    opzioni senza scelta, le domande dipendenti spariscono e si svuotano, il fuoco va sulla prima opzione;
  - **multipla**: sempre aperta, spunta del kit, niente ×.
- ⚠ **Non si chiude al `change`**: in un gruppo di radio le frecce spostano e selezionano insieme, quindi la
  prima freccia chiuderebbe la domanda. L'evento giusto è il clic (che il browser genera anche per Spazio),
  distinguendo `event.detail`/il tasto, oppure la chiusura all'uscita dal gruppo.
- La × solo sulla risposta chiusa: sulla multipla dice «elimina» dove si sta ancora scegliendo.
- Figma: `button-group-chip_boxed` (Selection single · multiple, slot Items) con
  `button-group-chip-single_boxed` e `-multiple_boxed`, stessi nomi di property delle chip della libreria.

## 10. Importi (01/10)

Due casi diversi, che oggi il kit tratta allo stesso modo (un secondo input per i centesimi, in tutti e due):

- **Centesimi fissi** (arrotondamento forzato): un campo solo per gli euro; «,00» ed «€» sono testo fisso dopo la cifra, nel
  grigio dell’etichetta, il «,00» a 14 px. La nota dice «Solo euro interi»: grigio e corpo da soli non bastano (WCAG 1.4.1).
- **Centesimi da scrivere**: un campo solo, `type="text" inputmode="decimal"`, che accetta «21,30» e «21» e all’uscita
  mostra due decimali. Se il kit deve tenere i due input, vanno **separati per bene**: due box sulla stessa riga, «Euro» e
  «Centesimi», ognuno con la sua etichetta e il suo fuoco, la virgola fra i due, la legenda del gruppo sopra.
- **€ sempre dopo la cifra** (in italiano si scrive così: Manuale interistituzionale UE, §7.3.3). Oggi il kit lo mette prima
  quando ci sono i centesimi e dopo quando non ci sono.
- **Campo corto e cifre a destra** per importi e quantità: così «,00» ed € restano attaccati alla cifra con il solo
  `text-align: right`. Un «,00» che segue la cifra con l’allineamento a sinistra chiede JavaScript (un input che si
  allarga) o `field-sizing: content`, che è Baseline solo da giugno 2026. Mai cifre a destra in un campo largo quanto la
  colonna: il valore finisce lontano dall’etichetta (W3C, Accessibility Requirements for People with Low Vision, §3.6.2).
- `type="number"` va tolto (19 campi): la rotella cambia il valore senza volerlo e mostra «540.00» col punto.

## 11. Casistiche dei campi (01/10)

L’elenco completo, con accessibilità, fattibilità e fonti, sta nella tavola Figma `casistiche · campi di modulo` e
nell’inventario (§P). Per chi adegua il kit, in sintesi:

| | che cosa | lavoro |
|---|---|---|
| prefissi e suffissi fissi | testo dentro il box, grigio | solo CSS |
| prefissi e suffissi compilabili | un box per controllo, legenda sopra | markup (due `.form-group` in una riga) |
| data che si conosce | tre campi Giorno/Mese/Anno con `autocomplete` `bday-*` | markup |
| data con solo un limite | `type="date"` con `min`/`max` anche su desktop (oggi solo su telefono) | togliere il ramo «solo mobile» |
| data con disponibilità | chip se le date sono poche; calendario custom sul pattern W3C se molte | JavaScript nuovo e test con lettori di schermo |
| periodi | periodi pronti a chip + due `type="date"` | markup |
| mese e anno | due campi, mai `type="month"` | markup |
| ora | fasce a chip; `type="time"` solo per l’ora libera | markup |
| autocomplete | attivare l’accessible-autocomplete già presente (oggi commentato) e stilarlo col box | stile + attivazione |
| password | etichetta del bottone «Mostra/Nascondi password», `autocomplete` | attributi |
| contatore, verifica in corso, cancella | nuovi, con messaggi di stato | JavaScript |
| modulo | «(facoltativo)», riepilogo errori, validare all’invio, `autocomplete`/`inputmode` ovunque, bottone d’invio mai disabilitato | markup e JavaScript di validazione |

## 12. Focus ring sui box con addon: correzione (01/10)

Trovato coi fotogrammi del browser: sui box con addon il focus ring compariva anche al clic, perché per un campo di testo
`:focus-visible` è vero anche col mouse. La regola del box ora è
`.input-group:has(.form-control:focus-visible:not(.focus-mouse))`, come quella del kit sul campo nudo: la classe
`.focus-mouse` la mette già il JavaScript del kit al `mousedown`.

## 13. Il pacchetto pronto da innestare (01/10)

`consegna/nuova-ui-moduli/`: il foglio di produzione (`form-boxed.css`, il foglio di studio con le decisioni consigliate
applicate), un modulo completo di tutti gli elementi (`pills-light-genericform-boxed.html`), la pagina d’esempio
(`form-boxed.shtml`, stesso guscio di `form-01`), uno script facoltativo e il README con istruzioni, markup nuovo,
decisioni applicate e verifica (5 larghezze, focus ring solo da tastiera, axe 0 violazioni).

## 14. JavaScript nuovo (01/10)

Su richiesta dell’utente («se c’è bisogno di JS nuovo, fallo») `form-boxed.js` ha ora i comportamenti che il §11 dava
come «JavaScript nuovo»: validazione all’invio con riepilogo, contatore, autocomplete (APG Combobox), calendario con date
chiuse e consigliate (APG Date Picker Dialog), codice a caselle, codice sconto, chiusura del messaggio. Senza
dipendenze, attivati da attributi, verificati in `consegna/nuova-ui-moduli/verifica-js.mjs` (38/38 al 01/10, axe 0). Da fare
prima della produzione: prove con lettori di schermo veri e validazione lato server.

## 15. Dopo il 01/10: dove sta lo stato di oggi

Il 02/10 il pacchetto è cresciuto molto (controlli nuovi, pattern dalla libreria app Zenit, tema scuro, prove da
decidere). Questo documento resta la guida di principio per chi adegua il kit; **lo stato di oggi** sta in
`consegna/nuova-ui-moduli/README.md` (markup, misure, decisioni, specifiche per Figma), `PIANO-02-10.md` (richieste e
decisioni) e `scratchpad/campi-boxati/INVENTARIO.md` §Q (Q1–Q55). Verifica del JavaScript al 02/10 notte:
`verifica-js.mjs` **321 OK su 321**, axe 0 in chiaro e in scuro. Due cambi rispetto alle righe sopra: l’etichetta in
attenzione è decisa (`#A85700`), e l’ora non è più un `type="time"` ma un campo con il pannello degli orari
(mattina/pomeriggio, passo 15, orari pieni barrati).
