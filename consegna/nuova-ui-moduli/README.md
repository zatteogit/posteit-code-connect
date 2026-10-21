# Nuova UI degli elementi di modulo — pacchetto per il kit HTML

**In prova, da validare dal gruppo di design.** Il kit non è stato modificato: questi file si copiano nel kit
allo stesso percorso, e da lì il modulo è pronto.

| file | che cosa | dove va nel kit |
|---|---|---|
| `assets-da/core/css/form-boxed.css` | il foglio della nuova UI, da caricare **dopo** `core.min.css` | `assets-da/core/css/` |
| `assets-da/core/js/form-boxed.js` | i comportamenti che il kit non ha (v. sotto); senza, il modulo resta compilabile e si invia | `assets-da/core/js/` |
| `includes-da/object/pills-light-genericform-boxed.html` | il modulo completo, tutti gli elementi | `includes-da/object/` |
| `pages/posteit-area/form-generic/form-boxed.shtml` | la pagina d’esempio, stesso guscio di `form-01.shtml` | `pages/posteit-area/form-generic/` |
| `assets-da/core/css/focus-ring-proposta.css`, `hover-proposta.css` | PROPOSTE per tutto il kit: focus ring blu con distacco, hover di link e bottoni (v. sotto). Attive nella pagina d’esempio e nell’artefatto (dal 02/10 senza interruttore: solo la proposta); per il resto del kit vanno decise | da decidere |
| `assets-da/core/css/fondi-proposta.css`, `tema-scuro-proposta.css` | PROPOSTE: campi su fondi diversi (sezione «Campi su fondi diversi») e tema scuro (classe `tema-scuro` su `<html>` o su un contenitore; il KIT HTML attuale non ha un tema scuro). Caricate dalla pagina d’esempio, dopo gli altri fogli | da decidere |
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
| in cima | riepilogo degli errori: ogni voce porta al campo e sparisce quando il campo è corretto |
| Dati personali | campo compilato e vuoto · errore con esito e nota (`.help-block`, `aria-invalid`, `aria-describedby`) · codice fiscale in maiuscolo automatico · data che si conosce in tre campi (`bday-*`) · tendina · comune con suggerimenti · paese come campo misto con «Elenco» · radio in riga |
| Contatti | stato valido con esito e nota · prefisso a tendina con bandiera in un **box suo** + numero · prefisso fisso (+39) con stato di attenzione |
| Ricerca e indirizzo | barra di ricerca con suggerimenti · indirizzo cercato e scritto nei campi · **indirizzi salvati con «Un altro indirizzo»** (Zenit) · filtri a chip con **importo «Da» / «A»** (Zenit) |
| Pagamento | importo con **«,00» fisso** · importo con i centesimi in **un campo solo** · euro e centesimi in **due box** (con errore di gruppo) · suffisso fisso (%) · IBAN con «IT» fisso, che conta e controlla a fine · codice sconto «Applica» → campo congelato con «Rimuovi» · scelte in box, una **non disponibile col motivo** · tendina custom del conto con le carte, una **bloccata** (Zenit), e lo skeleton finché arrivano i conti · scelte in box a checkbox |
| Ritiro | data con un limite (`type="date"` con `min`/`max`) · fascia oraria a chip · ufficio postale su un servizio («Cerco gli uffici…») · data e ora dell’appuntamento (calendario e pannello degli orari) · peso con l’unità in un box a parte · area di testo col contatore |
| Quantità e scelte brevi | stepper − / + · cursore con l’importo scritto accanto · segmentato (Privato / Azienda) che cambia il campo sotto |
| Profilo | domanda che si chiude sulla risposta (M17) · chip a scelta multipla · scelta binaria Sì / No in box |
| Movimenti da scaricare | periodo a chip + «Altro periodo» con Dal / Al in cifre |
| Date: periodo e scadenza | intervallo con un calendario a due tocchi · scadenza della carta in mese e anno |
| Documenti e accesso | motivo come campo misto con «Elenco» · password con l’occhio (solo icona) e requisiti che si spuntano · più file con l’area di trascinamento (un box per file, cestino) · codice a 6 caselle (`one-time-code`) · campo disabilitato |
| Più scelte e codice | selezione multipla da un elenco lungo, con le scelte come chip · codice via SMS con «Invialo di nuovo», attesa e scadenza · prova caselle / campo unico |
| Consensi e preferenze | messaggi grande e medio con la × (il piccolo senza) · checkbox · interruttori nella colonna delle checkbox, uno che salva subito |
| Prove da decidere | la «i» dentro o fuori dal box · stacco fra i campi 16 o 24 · icona dell’errore · barra di ricerca · filtri in pagina o in un pannello (con le tessere a icona) · calendario del periodo con conferma |
| Stati dei campi | componente × stato, prima e dopo la compilazione (generata da `scratchpad/campi-boxati/genera-stati.py`) |
| Campi su fondi diversi | i fondi del kit su cui un modulo può stare, più il tema scuro |
| in fondo | bottoni del kit; quello d’invio non è mai disabilitato |

## Markup nuovo rispetto al kit

Tutto il resto è il markup che il kit usa oggi.

- **Un valore in più box** (prefisso e numero, euro e centesimi, giorno/mese/anno): un `<fieldset class="form-fieldset-boxed">`
  con la `<legend>` sopra e una `.form-boxed-row` di `.form-group-boxed`. Larghezze: `.form-group-w-prefix` (140),
  `.form-group-w-2` (due cifre), `.form-group-w-4` (quattro cifre, centesimi), `.form-group-w-euro`. I separatori
  («,» ed «€») sono `.form-boxed-sep` con `aria-hidden`.
- **Numeri e importi**: `.form-group-numeric` (cifre a destra) **con** `.form-group-short` (200 px). Mai cifre a destra
  in un campo largo. `type="text"` con `inputmode`, non `type="number"`.
- **Centesimi fissi**: `<span class="input-group-decimals-fixed">,00</span>€` nell’addon in coda.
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
| attenzione | etichetta (e legenda di gruppi, OTP e fieldset) nel colore del messaggio, `#A85700` (4,9:1 sul box), in scuro `#FFB95C`; bordo e icona restano `#DF7400` (decisione del 02/10, M6·M7) | etichetta `#DF7400` come oggi (2,9:1 sul box, sotto il 4,5:1); etichetta grigia (la proposta prima del 02/10) |
| focus ring | solo da tastiera, sul box intero quando ci sono addon | — |
| icone e testi a destra (×, calendario, cartella, «Applica», occhio della password) | stanno col testo su cui agiscono: sulla riga del valore quando c’è un valore (come la freccia della tendina), al centro col campo vuoto; si spostano insieme all’etichetta | al centro del box |
| icona di stato nell’etichetta | 20 × 14,4, la misura del kit | 20 nel kit; nella prima versione boxed era scesa a 14 |
| hint ed errori sotto il campo | a 17 dal bordo, allineati a etichetta e valore (Material: `supporting-text-leading-space` = `leading-space` = 16) | a filo del bordo |

## Dimensioni e spaziature: il calcolo (02/10)

Riferimento: lo standard **più severo** fra quelli verificati sulle fonti primarie (elenco in fondo alla sezione).
Area di tocco: **48 × 48** (Material/Android), sopra i 44 di WCAG 2.2 AAA e di Apple; 24 è il minimo AA.

| misura | valore | perché | stato |
|---|---:|---|---|
| altezza del campo | **66** = 1 + 8 + 20 + 4 + 24 + 8 + 1 | ≥ 48 su tutto il box; Material fa 56 con l’etichetta a 12/16, qui l’etichetta è 14/20 per leggibilità e i 10 in più sono quelli | invariato |
| valore nel campo | 16/24 | sotto 16 Safari su iOS ingrandisce la pagina al focus (fonte secondaria: Apple non lo documenta) | invariato |
| box → hint | 8 | Material usa 4; 8 tiene l’hint col suo campo (8 contro i 24 dal campo dopo: 1 a 3) | invariato |
| campo → campo | 24 | GOV.UK 20 mobile / 30 desktop; il kit HTML ~26; 24 è il gradino della scala più vicino | invariato |
| comandi nel campo (×, calendario, «Applica», occhio della password) | area **48 × 64** | erano 24 × 24: AA sì, AAA e Apple no | **corretto** (area invisibile, disegno uguale) |
| × del messaggio | area **48 × 48** | era 24 × 24 | **corretto** |
| checkbox, radio, interruttori | area **48** di altezza, larga quanto l’etichetta | erano 28 | **corretto** |
| passo fra le righe di scelta | **48** (28 di riga + 20) | con aree da 48 un passo minore le sovrappone; era 38 | **corretto** (visibile) |
| titolo del gruppo → opzioni | **8** | era 16 sul gruppo in riga e 8 sugli altri | **corretto** (visibile) |
| chip | 48 di altezza, 8 fra l’uno e l’altro | già a 48 | invariato |
| caselle OTP | 48 × 66, 4 fra l’una e l’altra | ogni casella è già ≥ 48: lo spazio fra i bersagli non serve | invariato |
| bottoni | 52 | ≥ 48 | invariato |

L’area dei checkbox e degli interruttori finisce col testo, non a fondo riga: un interruttore agisce subito, e un tocco
involontario mentre si scorre col dito ha effetto. Le scelte in box invece rispondono su tutto il box (sono pannelli).

**Da segnalare al kit, non nel pacchetto:** il focus ring `#E47701` fa 3,03:1 sul bianco ma **2,98:1** sul fondo
pagina `#FDFDFD` e 2,78:1 sul grigio del campo: sotto il 3:1 di WCAG 1.4.11 (AA) per un soffio. `#DA7201`, la stessa
tinta scurita di poco, arriva a 3,03–3,30:1 su tutti e quattro i fondi. Va cambiato in tutto il kit o in nessun posto:
due arancioni di focus sarebbero peggio di uno al limite. Il bordo del campo `#909194` fa 3,10:1 sul fondo pagina: passa.

Fonti (verificate il 02/10):
- W3C (2024), *WCAG 2.2*, SC 2.5.8 (AA, 24 × 24), 2.5.5 (AAA, 44 × 44), 2.4.13, 1.4.11 — https://www.w3.org/TR/WCAG22/
- Apple, *Human Interface Guidelines — Buttons* («a hit region of at least 44x44 pt») e *Accessibility* —
  https://developer.apple.com/design/human-interface-guidelines/buttons
- Google, *Android accessibility* («touch targets at least 48 dp, even if this extends past the UI element visual») —
  https://developer.android.com/design/ui/mobile/guides/foundations/accessibility
- Google, AndroidX Compose Material 3, `TextFieldDefaults.kt` (`MinHeight = 56.dp`), `TextFieldImpl.kt` (supporting
  text 4 dp); material-web `tokens/_md-comp-filled-field.scss` (rientri 16, supporting text 4)
- Government Digital Service, *govuk-frontend*: `components/input/_mixin.scss` (altezza 40), `objects/_form-group.mixin.scss`
  e `settings/_spacing.scss` (20 / 30) — https://github.com/alphagov/govuk-frontend

## Bordo al focus: 2 px ovunque (02/10)

Rilievo dell’utente sulla casella OTP attiva. Misurato in pixel: campo semplice **3 px** (il kit porta il bordo a 2 al focus
e l’ombra interna ne aggiunge 1), box con addon 2, casella OTP **1** (il kit annulla l’ombra al focus con `!important`). Ora
2 px su tutti — campo, tendina, area di testo, data, box con addon, OTP — e in ogni esito (errore, attenzione, valido): bordo
1 + ombra interna 1. Il bordo resta a 1 anche al focus, così il testo non si sposta di 1 px. In Figma era già 2
(`stroke/strong`): era l’HTML a non seguirlo.

## Segno sul pomello dell’interruttore (02/10)

Rilievo dell’utente: «le check dentro i toggle hanno un aspetto strano». Misurato a 8×: la spunta ereditava dal kit il
`border-radius: 50%` del pomello (nel kit il `::before` *è* il pomello), e le due gambette diventavano una virgola curva;
era anche più piccola di quella della checkbox e spostata in basso a sinistra. Ora è la spunta della checkbox (6,39 × 11,19,
tratto 2, raggio 1, ruotata di 40°) in scala 0,86, centrata **sull’inchiostro** (−0,25 e +0,19 px dal centro del pomello;
il browser aggancia la posizione al pixel intero, meglio non si può). Da disabilitato e spento anche il bordo del pomello è
grigio come il «−»: col bordo blu sembrava attivo. In Figma il componente dell’interruttore è passato alla proposta C della
tavola di prova (binario 28 × 14, pomello 18, stessi glifi della checkbox), come l’HTML.

## Fondo dei campi (02/10)

Rilievo dell’utente: `#FDFDFD` è troppo chiaro (il campo sparisce sul fondo pagina). Confrontati quattro fondi sul fondo
pagina e sulla card (`scatti/prova-fondo-campi-414.png`, `-1024.png`), misurando la differenza percepita (CIEDE2000; sotto
~1 non si vede) e il contrasto del bordo `#909194` col fondo interno:

| fondo | ΔE sul fondo pagina / sulla card | bordo / fondo interno | dal disabilitato `#E8E8EB` |
|---|---:|---:|---:|
| `#F5F5F7` (prima) | 1,9 / 2,3 | 2,89:1 | 2,8 |
| **`#F7F7F9` (scelto)** | **1,6 / 1,9** | **2,95:1** | **3,2** |
| `#F9F9FB` | 1,3 / 1,6 | 3,00:1 | 3,6 |
| `#FDFDFD` | 0 / 0,4 | 3,10:1 | 4,6 |

`#F7F7F9` è il punto in cui il box resta pieno su tutti e due i fondi (ΔE ≥ 1,6) ed è più leggero di prima; il disabilitato
se ne stacca di più. WCAG 1.4.11 chiede il 3:1 al bordo verso l’esterno (3,10 sul fondo pagina, 3,15 sulla card), che non
cambia. In Figma è un gradino nuovo della scala neutra (`color/neutral/98`), fra 97 e 99.

## Icone nel campo: dove stanno e quando si cliccano (02/10, decisione con l'utente)

| posizione | che cosa | cliccabile |
|---|---|---|
| in testa | icona di **tipo**: calendario, orologio, lente, bandiera, cartella del caricamento, icona della voce scelta | **no** (`aria-hidden`); il tocco su tutto il box fa la cosa giusta (apre calendario, ora, tendina) |
| in coda | **comandi sul valore**: ×, l’occhio della password, «Applica», la freccia dei campi misti | sì, ognuno col suo nome e un'area di 48 |
| fuori dal box | **aiuto**: la nota sotto il campo, sempre visibile; se serve di più, un link sotto la nota che apre la spiegazione (disclosure) | sì |

**La «i»: prove aperte (02/10 sera).** Il consiglio resta l'aiuto fuori dal box, ma la decisione la prende il gruppo
di design guardando le tre prove affiancate in fondo al modulo («Prove da decidere»): **A** «i» cliccabile in coda nel
box, **B** «i» cliccabile fuori dal box sulla stessa riga, **C** link sotto la nota. In A e B il clic apre il popover
del KIT HTML attuale (Bootstrap, `data-toggle="popover"`, sopra la «i», come in `ui-elements-form`; Esc e il clic fuori lo
chiudono); in C la spiegazione si apre sotto il campo, nel flusso (disclosure). Il colore della «i» (M9) dipende da questa
scelta: oggi è `#1A1C1E` come tutti i comandi nel box.

### Icona cliccabile o icona indicativa: quando e che aspetto

| | icona **indicativa** (di tipo) | icona **comando** (cliccabile) |
|---|---|---|
| che cosa dice | che cosa si scrive: calendario, orologio, lente, bandiera, carta, cartella del caricamento | che cosa succede se la tocchi: «i» (apre l'aiuto), occhio, ×, freccia dell'elenco |
| dove | in testa al box | in coda al box, o fuori dal box |
| colore | neutro `#5D5E61` / `#1A1C1E` | `#1A1C1E`, come nel KIT HTML attuale (decisione del 02/10: tutti i comandi nel box neri, in scuro bianchi; il comando lo dicono area 48, disco all'hover, cursore e focus ring) |
| hover | nessuno | disco di 40 centrato sull'icona, nel colore dell'icona: all'8% su tutti i comandi (×, occhio, cestino, «i», − / +; 12% con l'aiuto aperto o il tasto premuto); sulla × dei messaggi nella tinta dello stato |
| focus | non lo prende | focus ring della proposta |
| area di tocco | — (il tocco su tutto il box fa la cosa giusta) | 48 × 48 |
| per il lettore di schermo | nascosta (`aria-hidden`) | bottone col nome dell'azione («Aiuto: dove trovo il codice cliente», «Mostra la password») e lo stato se ce l'ha |
| criterio in una riga | **a sinistra indica, a destra si clicca.** La cartella del caricamento è passata in testa per questo (02/10 sera): il kit la mette in coda, ma lì sembra un comando e non lo è — la scelta del file la apre tutto il box | |
| casi limite | l'icona di stato nell'etichetta (✓ ! ×) è indicativa, ha il testo alternativo «Valido:», «Errore:»; le icone nelle voci di una lista e nei messaggi sono indicative | un'icona che è insieme tipo e comando non esiste: se il calendario si apre, si apre dal box, non dall'icona |


## Prove da decidere: stacco fra i campi e icona dell’errore (02/10 notte)

Due commenti in Figma diventati prove in fondo al modulo, accanto a quella della «i». **Il default non cambia** finché
il gruppo di design non decide.

**Stacco fra i campi, 16 o 24.** Oggi è 24 e sta nel campo (padding-bottom del `.form-group`, come nel KIT HTML attuale),
più il margin-bottom del `fieldset.form-choices` e la nota sotto i gruppi di box (`margin: -16 0 24`). Misurato sul
modulo (`scratchpad/campi-boxati/sonda-stacchi.mjs`): 24 fra due campi in colonna a 360, 414, 768, 1024 e 1440; 8 fra box
e messaggio o nota. Nella prova un interruttore (24 · 16 · 16 a xs e 24 da sm) cambia i tre portatori insieme sul pezzo
`#pst-pezzo` (`data-stacco`). Pezzo di 6 campi: 707 → 659 a xs, 499 → 467 da sm; tutto il modulo −588 a 414 e −387 a
1024. A 414 × 748 (con le barre di Safari) entrano 3 campi con 24 e 4 con 16. Consiglio: **16 a xs, 24 da sm**, con
il valore deciso dal modulo e portato dal campo: `.form-ui-boxed { --stacco-campi: 1rem }` (da 768 `1.5rem`) e
`.form-group-boxed { padding-bottom: var(--stacco-campi, 1.5rem) }`. Scatti: `scatti/prove-stacco-<larghezza>.png`.

**Icona dell’errore.** La pillola d’errore del kit ha una × e nel box c’è la × che svuota. Quattro varianti sullo stesso
campo in errore con la × visibile: attuale, **A** pillola rossa con «!» e attenzione a triangolo (`004a-warning-m`),
**B** solo icone del kit (`003a-error-m`, `004a-warning-m`, `010a-check-m`), **C** ottagono rosso con «!» (forma nuova).
Le forme nuove sono SVG in linea (`.esito-*` in `form-boxed.css`, tinte scure in `tema-scuro-proposta.css`); A e C
chiederebbero un asset alla library (`SEGNALAZIONE-LIBRARY.md` §26). Consiglio: **B**. Nota: la pillola d’attenzione
del kit (#E47701) sul box #F7F7F9 fa 2,8:1, sotto il 3:1 delle forme; A e B usano il triangolo #A85700 (4,9:1).
Scatti: `scatti/prove-icona-errore-<414|1024>-<chiaro|scuro>.png`.

JavaScript (solo per le prove): `fieldset[data-prova-stacco]` e `[data-svuota-campo]` in coda a `form-boxed.js`.

## Pezzi aggiunti il 02/10

| pezzo | markup | JS |
|---|---|---|
| ricerca con suggerimenti | `input type=search` con `data-autocomplete`, lente in testa, × in coda | autocomplete esistente |
| campo misto con autocomplete | `data-autocomplete` + `data-autocomplete-tutte`, `[data-apri-elenco]` in coda | la freccia apre l'elenco intero |
| campo misto senza autocomplete | `data-autocomplete-filtro="no"` | testo libero; l'elenco si apre con la freccia o Freccia giù, non si filtra |
| tendina custom (bandiera, icona, dati ricchi) | `[data-tendina]` (role=combobox) + JSON delle voci + input nascosto; `data-tendina-mostra="valore"` per i prefissi | W3C APG Select-Only Combobox |
| orario | `input type=text` con `data-orario="08:30-19:00/15"` e `data-orari-esclusi`, l'orologio in testa (dal 02/10 notte; la prima versione era `type=time`) | pannello degli orari come il calendario (mattina/pomeriggio, passo 15, orari pieni barrati, frecce, Invio, Esc); il campo si scrive in 24 ore coi due punti automatici, controllo di apertura, passo e disponibilità |
| password con l'icona | `[data-mostra-password]` con l'occhio | cambia l'occhio e `aria-pressed`, il nome resta |
| scelte in box a checkbox | `.box-rack` con `type=checkbox`; `.box-recommended` per l'evidenza | — |
| domanda che si chiude sulla risposta (M17) | `fieldset[data-chiudi-risposta][data-dipende]` | chip scelta con la ×, frecce che non chiudono |
| messaggio medio con la × (il piccolo resta senza: con la × non regge, decisione del 02/10 sera) | `.box-messages-medium` + `.box-messages-dismiss` | quello del grande |
| aiuto sotto il campo | `.aiuto-campo` (aria-expanded) + `.aiuto-testo` | disclosure |
| conferma del valido | `.help-block.help-block-success` sopra la nota | si toglie quando il valore cambia |

Larghezze minime dei campi (stress sulla larghezza del campo, 120–560 px): campo con comando testuale 160; gruppi a più box
200 (data 208, prefisso + numero 184); data e ora di sistema 140. Sotto, i box escono dal contenitore: non si usano.

## Calendario del periodo: la fascia e i cerchi (02/10 sera, commenti su Figma)

Due commenti: «il fondo del cerchio dovrebbe essere azzurro» e «diamo un’evidenza accessibile della fascia colorata che
indica il periodo». Misure sul calendario di «Date: periodo e scadenza», a 414 e 1024, chiaro e scuro.

- **Il cerchio grigio** era la **fine in anteprima** (il giorno sotto il puntatore dopo il primo tocco): prendeva il
  grigio `#F5F5F7` dell’hover del calendario del modulo. Ora, nel calendario del periodo, ogni cerchio d’hover e
  d’anteprima ha il fondo della fascia: `#F2F8FF` col contorno blu `#0047BB` da 2 (in scuro `#3D3F42` col contorno
  `#EEDC00`). Fuori dalla fascia l’hover è lo stesso cerchio azzurro senza contorno: anticipa il periodo. Il calendario a
  data singola del modulo resta col grigio delle voci selezionabili.
- **La fascia** `#F2F8FF` sul bianco fa **1,07:1**: la forma del periodo non si vede (WCAG 1.4.11 chiede 3:1 per gli
  oggetti grafici che servono a capire). Provate tre strade: (a) fondo più saturo (`#D2E2FB` è 1,31:1, e per arrivare a
  3:1 il fondo diventa un blu medio che spegne i giorni barrati); (b) un segno sui giorni interni (punto o sottolineatura:
  ventotto segni in un mese, rumore); (c) **fondo chiaro e un filo sopra e sotto**. Scelta (c): è la più leggera e l’unica
  che dà il 3:1 senza toccare la leggibilità dei numeri.

| | chiaro | scuro |
|---|---|---|
| fascia (fondo) | `#F2F8FF` | `#3D3F42` |
| filo sopra e sotto, 1 px | `#4270E4`: **4,50:1** sul bianco del calendario, 4,21:1 sulla fascia | `#DAC900`: **7,45:1** sul calendario `#313335`, 6,20:1 sulla fascia |
| altezza della fascia | cella meno 4 sopra e 4 sotto: 36 nelle celle da 44, 32 in quelle da 40 (xs); fra due settimane 8 di vuoto | uguale |
| numeri nella fascia | `#1A1C1E` 15,99:1 | `#FFFFFF` 10,56:1 |
| giorni barrati nella fascia | `#909194` 2,95:1 (comando spento, come fuori: 3,2:1) | `#989B9F` 3,78:1 |
| estremi (inizio, fine) | cerchio pieno `#0047BB` 44, testo bianco; mezza fascia verso l’interno | cerchio `#EEDC00`, testo `#1A1C1E` |
| hover e fine in anteprima | cerchio 44 `#F2F8FF` + contorno 2 `#0047BB` (sborda dalla fascia da 36) | cerchio `#3D3F42` + contorno 2 `#EEDC00` |

**Per Figma** (da riportare così): *nel calendario del periodo la fascia è una barra per settimana alta 36 (32 a xs),
centrata nella riga da 44, riempita `#F2F8FF` (token `color/interaction/default/surface/hover`), con un filo da 1 px
`#4270E4` sul lato alto e su quello basso (stroke solo top e bottom, INSIDE); sotto inizio e fine la barra è metà cella,
verso l’interno; il cerchio d’hover e quello della fine in anteprima sono 44, riempiti `#F2F8FF` con stroke 2 INSIDE
`#0047BB`. In scuro: fascia `#3D3F42`, filo `#DAC900`, cerchio `#3D3F42` con stroke `#EEDC00`.*

## Calendario del periodo: conferma per chiudere, e la fascia ai bordi della riga (02/10 sera)

Richiesta dell’utente: «fare versione con conferma per chiudere». **Il default non cambia** (A, nella sezione «Date:
periodo e scadenza»: il secondo tocco scrive Dal e Al e chiude). La versione B è in «Prove da decidere · calendario del
periodo, con conferma» (`#pcc`), accesa da `data-intervallo-conferma` sul fieldset, stesso blocco `Date_` di
`form-boxed.js`:

- il primo tocco fissa l’inizio, il secondo la fine e **il calendario resta aperto**; la riga di stato (che è anche
  l’annuncio) dice «Dal 6 settembre all’11 settembre 2026: conferma per applicare»; un nuovo tocco ricomincia dall’inizio;
- in fondo, a destra, «Annulla» (secondario) e «Conferma» (primario); «Conferma» è spento con `aria-disabled="true"`
  (non `disabled`: resta nel giro del Tab, e al tocco la riga di stato dice che cosa manca) e ha `aria-describedby` sulla
  riga di stato;
- «Conferma» scrive Dal e Al, chiude e rimette il focus sul campo da cui si è aperto; «Annulla», Esc e il tocco fuori
  lasciano le date di prima (in B i campi non si scrivono finché non si conferma);
- tastiera W3C APG invariata; il Tab resta nel dialogo e comprende i due bottoni.

Pro e contro, consiglio (B per il periodo, A per la data singola) e fonti stanno nella voce di confronto delle due
sezioni. Scatti: `scatti/calendario-conferma-<414|1024>-<chiaro|scuro>.png` (periodo 6–11 settembre, inizio di domenica).

**Difetti corretti nel calendario, per A e B.**

- *La mezza fascia che finiva nel vuoto.* Con l’inizio la domenica (ultima colonna) la mezza barra a destra del cerchio
  andava fino al bordo della cella: a xs, dove la cella è più larga del cerchio (53 contro 40 a 414), sporgeva di 6,5 px
  oltre il cerchio verso il bordo del pannello, senza nulla da collegare; a 1024 ne restava il filo sopra e sotto. Ora la
  mezza barra si disegna solo se nella stessa riga c’è il giorno accanto: niente mezza barra per l’inizio la domenica o
  l’ultimo del mese, né per la fine il lunedì o il primo del mese. Le celle in mezzo restano piene e si fermano al bordo
  della cella: la riga dopo (7–10) parte dal bordo della prima cella, che coincide col bordo interno del pannello
  (padding 8 a xs, 12 da sm), mai oltre. Verificato a 320, 414 e 1024 su inizio la domenica, fine il lunedì, un giorno
  solo, più settimane e fine il 1° del mese dopo (`verifica-js.mjs`, «periodo: la fascia resta nella griglia»).
- *I fili e il cerchio.* Il filo da 1 px corre sotto il cerchio dell’estremo, che è pieno: tocca il bordo del cerchio
  senza attraversarlo (scatto a ×4).
- *Il doppio contorno sull’11* non è una somma di regole: è **la fine in anteprima** (cerchio `#F2F8FF` con contorno
  interno blu 2, una regola sola, `box-shadow` inset). Da tastiera il giorno ha in più il focus ring del calendario
  (3 px, fuori dal cerchio): è voluto, ed è l’unico caso in cui i contorni sono due.

**Per Figma** (da riportare così): *variante «con conferma» del calendario del periodo: stesso pannello (bianco, bordo
1 `#909194`, raggio 16, padding 8 a xs e 12 da sm, ombra 0 4 16 al 12%); sotto la griglia, 8 di stacco, una riga
allineata a destra con «Annulla» (bottone xs secondario: alto 36, padding 2/20, raggio pieno, bordo 1 `#0047BB`, testo
14/30 semibold `#0047BB` su bianco) e, 8 più a destra, «Conferma» (bottone xs primario, stesse misure, fondo `#0047BB`,
testo bianco); «Conferma» spento: fondo e bordo `#E2E2E6`, testo `#909194` (il primario spento del kit). Il bordo destro
di «Conferma» e il fondo dei due bottoni stanno a 9 dal bordo del pannello a xs e a 13 da sm. In scuro: Annulla a
contorno `#EEDC00`, Conferma `#EEDC00` col testo `#1A1C1E`, spento `#3D3F42` col testo `#989B9F`. La mezza fascia
sotto inizio e fine c’è solo se il giorno accanto è nella stessa riga.*

## Filtri a chip: una strada sola (02/10 sera)

Rilievo dell’utente: le chip scelte e la riga «Filtri applicati: 2» con le chip rimovibili dicevano la stessa cosa due
volte. **Default (A)**: le chip in pagina sono il filtro e il suo stato; sotto solo il conteggio dei risultati
(annunciato) e «Azzera filtri», che compare con almeno un filtro e riporta il focus sul primo filtro. Niente riga di chip
applicate. **Alternativa (B)**, in «Prove da decidere · filtri in pagina o in un pannello»: i filtri dietro
«Filtri (n)» (bottone secondario, `aria-expanded`, apre la sezione con le stesse chip sotto il comando), fuori solo le chip
applicate con la × e «Azzera filtri»; è la strada quando i filtri sono tanti o lo spazio è poco. Markup: in A
`.filtri-riepilogo` (conteggio + `.filtri-azzera[hidden]`); in B `[data-filtri-apri]` con `[data-filtri-quanti-bottone]`,
il pannello col suo id in `aria-controls`, e `.filtri-applicati`. Lo stesso `form-boxed.js` serve tutte e due: senza
`.filtri-applicati-elenco` lavora come A.

**Spunta**: resta sulle chip a scelta multipla e non sulle singole (filter chip e choice chip di Material); la legenda
lo dice («Tipo di movimento · anche più di uno», «Periodo · uno solo», `.legenda-quante`, grigio `#5D5E61`). La chip
scelta è `#0047BB` in entrambi i casi, anche in hover (sopra).

## Prove da decidere: la barra di ricerca (02/10 sera)

Quattro barre funzionanti (Invio cerca, × svuota e torna al campo, suggerimenti del modulo), stesse regole d’hover e di
focus, chiaro e scuro, 414 e 1024. **A** lente che indica a sinistra, «Cerca» scritto nel box (il default, invariato);
**B** niente lente a sinistra, a destra un comando solo lente + «Cerca» (`.ricerca-avvia-lente`); **C** lente a sinistra e
il bottone primario «Cerca» fuori dal box, alto 66 come il box (`.ricerca-con-bottone`, griglia: il box prende il resto);
**D** solo la lente a destra come comando a icona, `aria-label="Cerca"`, nera col disco in hover
(`.ricerca-avvia-sola-lente`). Consiglio: **C** dove la ricerca è il compito della pagina (GOV.UK, USWDS: bottone accanto
al campo), **A** nei moduli e nelle testate; B e D da scartare (B toglie l’indicazione prima di scrivere, D è il comando
meno riconoscibile e non ha parola visibile). Fonti e motivi nella voce di confronto della sezione.

## Pattern dalla libreria app Zenit (02/10)

Quattro pattern scelti dall’utente dalla relazione `ZENIT-PATTERN.md` (libreria Figma «Zenit · Libreria · Esperienza App»,
letta in sola lettura), costruiti coi pezzi che il modulo ha già e messi nelle sezioni affini, non in coda. Chiaro e scuro,
414 e 1024: `scatti/zenit-<pattern>-<414|1024>-<chiaro|scuro>.png` (script `scratchpad/campi-boxati/scatti-zenit.mjs`).
JavaScript nel blocco «Zenit» di `form-boxed.js`, CSS in coda a `form-boxed.css` e nel `@scope` di `tema-scuro-proposta.css`.

| # | pattern (nodo Zenit) | dove | come | KIT HTML attuale |
|---|---|---|---|---|
| 1 | **scelta non disponibile col motivo** (`card/selection/payments`, `6250:4993`), P1 | «Pagamento»: tendina custom «Conto da addebitare» (Postepay Evolution «Bloccata», Postepay Standard «Da abilitare ai pagamenti online») e scelte in box «Come vuoi ricevere la carta» (Corriere espresso «Non disponibile per questo indirizzo») | `aria-disabled="true"` e non `disabled`; il motivo è un `.tag` del kit, neutro (bianco, bordo `#909194`, testo `#1A1C1E`), collegato con `aria-describedby`. Nell’elenco le frecce ci passano (W3C APG: le opzioni spente di un listbox restano raggiungibili), Invio e il clic non la scelgono e l’elenco resta aperto, Tab esce senza cambiare; nelle scelte in box il clic, lo Spazio e le frecce non la scelgono (torna la scelta di prima). In tutti e due i casi si annuncia «non disponibile» col motivo. Testi `#5D5E61` (non il grigio del disabilitato), box a fondo pieno `#E8E8EB` senza bordo. Niente hover | radio `disabled` grigia senza motivo (vetrina: «Radio di esempio 3 - Disabled»); nessuna voce spenta nelle tendine |
| 2 | **indirizzi salvati con «Un altro indirizzo»** (`card/address/selectable`, `6846:5089`), P1 | «Ricerca e indirizzo», dopo l’indirizzo di residenza: «Dove consegniamo il pacco» | scelte in box a radio; badge testuali nell’etichetta (quindi nel nome accessibile): «Preferito» `.tag-info` azzurro, «Consigliato» `.tag-recommended` giallo. L’ultima scelta, «Un altro indirizzo», ha `aria-controls` e rivela subito sotto (filetto a sinistra, GOV.UK) la ricerca dell’indirizzo e i campi, gli stessi della residenza; chiusa, i suoi campi sono spenti (non si validano né si inviano) e diventano richiesti solo quando si apre (senza script restano in vista e facoltativi). Niente bottone «Seleziona»: risponde tutto il box | non c’è: l’indirizzo si scrive sempre da capo |
| 3 | **importo «Da» / «A»** (Range block, `1546:3684`), P2 | «Ricerca e indirizzo», filtri dei movimenti, dopo il periodo; e nel pannello B (terzo livello) | `fieldset.form-fieldset-boxed.form-importo-intervallo[data-importo-intervallo]`: due box importo affiancati (cifre a destra, € dopo, larghi al massimo 200; sotto 144 a testa vanno a capo), si applica all’uscita dal campo. Regole: cifre all’italiana («50», «1.250,50»); «A» non sotto «Da», errore sul solo «A» («L’importo massimo deve essere almeno 100 €»), sopra la nota del gruppo, e nel riepilogo all’invio; finché è sbagliato il filtro tiene solo «Da». «Azzera filtri» li svuota. È l’alternativa al cursore a due maniglie | nel pannello «Filtra» di conti e carte: «Importo minimo» e «Importo massimo», € prima del numero, `type="number"` con «540.00», nessuna regola fra i due, si applicano con «Applica e cerca» |
| 4 | **tessere a icona, primo livello dei filtri** (guida Filtri, `1596:1459`), P2 | «Prove da decidere · filtri…», pannello B: «Prodotto» (Conto BancoPosta, Postepay Evolution, Libretto Smart), poi le chip, poi l’importo | scelte in box a checkbox (`.box-rack.box-tessera`) in griglia, due per riga e tre da 768; icona di tipo in alto (neutra, `aria-hidden`), nome sotto, casella in alto a destra piena con la spunta quando è scelta (non solo il colore); ogni tessera scelta diventa una chip applicata. Niente piede «Azzera filtri / Applica» nel pannello, e la prova lo dice: i dati sono già nella pagina e i filtri si applicano subito; la coppia serve solo quando i filtri vanno al server | tessere quadrate con l’icona (`.square-control`) solo nella vetrina `ui-elements-form`; in conti i filtri sono tutti allo stesso livello |

**Per Figma** (da riportare così):

1. *Scelta non disponibile: variante `state=unavailable` di `option_boxed` e della voce della tendina custom: box a fondo pieno
   `#E8E8EB` senza stroke, titolo e testo 16/24 `#5D5E61`, radio con stroke `#909194`; sotto il testo, 8 di stacco, un tag
   (12/18 semibold, padding 2/9, raggio pieno, fondo bianco, stroke 1 `#909194`, testo `#1A1C1E`) con la property TEXT `reason`
   («Bloccata», «Sospesa», «Da abilitare», «Non disponibile per questo indirizzo»); nella voce della tendina il tag sta sotto
   il dettaglio, 4 di stacco, e l’icona passa a `#909194`. In scuro: box `#3D3F42`, testi `#C6C6C9`, tag `#252628` con stroke
   `#989B9F` e testo bianco. Nessuno stato hover.*
2. *Indirizzi salvati: `toggle-boxed-group` a radio con una property TEXT `badge` e una VARIANT `badge-type = none | preferred |
   recommended` sull’opzione: tag 12/20 semibold, padding 0/8, raggio pieno, 8 dopo il titolo; `preferred` fondo `#DAE2FF`,
   `recommended` fondo `#EEDC00`, testo `#1A1C1E` in tutti e due (anche in scuro). L’ultima opzione «Un altro indirizzo» senza
   riga di testo; sotto, quando è scelta, uno slot rientrato di 20 con un filetto a sinistra da 4 `#C6C6C9` (scuro `#5D5E61`) e
   20 di padding a sinistra, che contiene la ricerca dell’indirizzo.*
3. *Importo da/a: componente `amount-range` = legenda 16/24 semibold, riga di due `text-field_boxed` importo (cifre a destra,
   suffisso «€»), ognuno `FILL` con max 200 e min 144, gap 8, `WRAP`; sotto la riga, 8, la nota 14/20 `#5D5E61`; in errore il
   solo box «A» passa allo stato `error` e il messaggio 14/20 `#BA1B1B` sta sopra la nota, 4 di stacco.*
4. *Tessere: `option_boxed` con la VARIANT `layout = row | tile`; `tile` = icona 24 `#5D5E61` in alto a sinistra, nome 16/24
   semibold sotto (8 di gap), casella 18 in alto a destra, centrata sull’icona (19 dall’alto, 21 dal bordo destro; il nome finisce a 44 dal bordo destro),
   altezza minima 48; griglia di 2 colonne (3 da sm), gap 8. Scelta: stroke 2 `#0047BB`, fondo `#F2F8FF`, casella piena con la
   spunta bianca; scuro: stroke `#EEDC00`, fondo `#3A3A2C`, icona `#C6C6C9`.*

Fonti (verificate il 02/10): W3C APG, *Developing a Keyboard Interface — Focusability of disabled controls* («Options in a
Listbox») — https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#focusabilityofdisabledcontrols · W3C, *Understanding
1.4.1 Use of Color* · GOV.UK, *Radios — conditionally revealing a related question* (con l’avvertimento: tenerla semplice; chi
usa il lettore di schermo non sempre sente che si è aperta) — https://design-system.service.gov.uk/components/radios/ ·
GOV.UK, *Addresses* e *Date input* (errore sul solo campo che sbaglia) · Baymard, *Slider interfaces* (i campi di testo
accanto al cursore, per i valori precisi) — https://baymard.com/blog/slider-interfaces · Ministry of Justice, *Filter a list*
(«Apply filters» quando i filtri si inviano) · GOV.UK, *Checkboxes*. Le voci di confronto sono nelle sezioni «Pagamento»,
«Ricerca e indirizzo» e «Prove da decidere · filtri in pagina o in un pannello».

Verifica: `verifica-js.mjs` **321 OK su 321** (56 controlli nuovi «zenit …» a 1024 e 414: voce non disponibile raggiunta dalle frecce col motivo letto, Invio, clic e Tab che non la scelgono, radio non disponibile che il clic e le frecce non scelgono, «Un altro indirizzo» che apre e chiude e accende e spegne i campi, regola Da/A con l’errore sul solo «A» e nel riepilogo, tessere con la spunta e lo Spazio, chip applicate di tessere e importo, axe chiaro e scuro coi pezzi aperti); axe 0 sulla pagina intera in chiaro e scuro a 414 e 1024; nessuno sbordo da 320 a 1440; righe allineate (`allineamento-righe.mjs`); nessun caso nuovo nelle sonde degli hover (`sonda-hover-accessibili.mjs`, `sonda-hover-disabilitati.mjs`: la scelta non disponibile non reagisce).

## Hover accessibili: censimento (02/10 sera)

Richiesta dell’utente: «controlla che gli hover siano accessibili». Sonda `scratchpad/campi-boxati/sonda-hover-accessibili.mjs`
(uscita in `misure-hover-accessibili.json`): pagina del modulo a 1024, puntatore fine, mouse vero, chiaro e scuro;
**51 elementi × 2 temi = 102 prove**, più un controllo statico su tutte le regole `:hover` dei fogli del modulo. Criteri:
(a) testo in hover ≥ 4,5:1 sul fondo in hover, dischi e strati semitrasparenti composti, icone ≥ 3:1 (i comandi spenti
esclusi, come in WCAG); (b) indicatore ≥ 3:1 dove l’hover è l’unico segno che il pezzo si tocca — nessun caso: ogni
elemento a riposo ha già un bordo, un fondo, un’icona o un testo di comando ≥ 3:1; (c) l’hover non cambia solo il colore;
(d) niente contenuto che compare solo in hover; (e) area attiva ≥ 24 × 24 (misurata con `elementFromPoint` su una griglia
di 2 px) e coerente con l’area che l’hover dipinge; (f) tutto dentro `@media (hover: hover)` e un segno anche al focus da
tastiera. Disabilitati: nessuna reazione (anche `sonda-hover-disabilitati.mjs`).

**Corretti** (5 difetti, 6 regole):

- **etichetta che fermava il puntatore**: col campo vuoto l’etichetta sta al centro del box, e sopra di lei il bordo non
  scuriva (data, ora e ogni campo quando il puntatore stava sulle parole). Ora `pointer-events: none` sull’etichetta
  dentro il box: il clic arriva al campo, che è ciò che il `for` faceva già;
- **link del riepilogo errori** con l’area alta 20: ora `inline-block` con 2 sopra e 2 sotto, 24; il passo fra le voci resta 28;
- **hover fuori da `@media (hover: hover)`** che sul telefono restavano incollati: voci dell’elenco, giorni e frecce del
  calendario (chiaro e scuro), sottolineatura di «Applica», «Cerca», «Elenco». Restano fuori 10 regole che non aggiungono
  un hover: annullano quello del kit (che nel kit sta fuori dal media) o ripetono la forma a riposo; la sonda le elenca col motivo;
- **chip e segmenti scelti** (rilievi sui filtri): il fondo non cambia più in hover. A scelta multipla il testo si sottolinea, perché il clic toglie la scelta; a scelta singola (radio, segmentato) niente hover e cursore normale, perché il clic non fa niente;
- **cerchio dei giorni del periodo** grigio in hover e in anteprima: azzurro (sezione «Calendario del periodo»).

Checkbox, radio e cursore non hanno un hover, per scelta (sezione «Hover»): basta il puntatore; il cursore ha il focus
ring sul pomello (`::-webkit-slider-thumb`, che `getComputedStyle` non legge). Le «voci» (opzioni, giorni, ore) hanno il
focus come cursore attivo dell’elenco o della griglia; − e + dello stepper stanno fuori dalla sequenza del Tab (W3C APG).

| elemento | segnale in hover | contrasto in hover, chiaro | scuro | area attiva | esito |
|---|---|---|---|---|---|
| campo di testo | bordo | testo 6,48 | testo 5,43 | 434 × 66 | ok |
| campo con suggerimenti (box con addon) | bordo | testo 6,48 | testo 5,43 | 434 × 66 | ok |
| tendina di sistema | bordo | testo 6,48 | testo 5,43 | 434 × 66 | ok |
| tendina custom | bordo | testo 6,48 | testo 5,43 | 434 × 66 | ok |
| data con calendario | bordo | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 434 × 66 | ok |
| ora | bordo | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 434 × 66 | ok |
| area di testo | bordo | testo 6,48 | testo 5,43 | 890 × 138 | ok |
| caricamento file | bordo | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 434 × 66 | ok |
| OTP | bordo | testo 6,48 | testo 5,43 | 48 × 66 | ok |
| stepper (box) | bordo | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 200 × 66 | ok |
| × che svuota | fondo, disco o bordo, borderTopColor::after | icona 13,09 | icona 8,69 | 48 × 32 | ok |
| occhio della password | fondo, disco o bordo, borderTopColor::after | icona 13,09 | icona 8,69 | 50 × 64 | ok |
| «i» d’aiuto | fondo, disco o bordo | icona 13,64 | icona 8,69 | 56 × 64 | ok |
| × che svuota (prova icona) | fondo, disco o bordo, borderTopColor::after | icona 13,09 | icona 8,69 | 50 × 64 | ok |
| × del messaggio grande | fondo, disco o bordo, borderTopColor::after | icona 5,99 | icona 13,11 | 48 × 48 | ok |
| × del messaggio medio | fondo, disco o bordo, borderTopColor::after | icona 5,99 | icona 13,11 | 48 × 48 | ok |
| + dello stepper | fondo, disco o bordo | icona 13,64 | icona 8,69 | 56 × 64 | ok |
| cestino dell’allegato | fondo | icona 13,98 | icona 8,69 | 40 × 40 | ok |
| ricerca D: lente come comando | fondo, disco o bordo, borderTopColor::after | icona 13,09 | icona 8,69 | 50 × 64 | ok |
| «Applica» | bordo, sottolineatura | testo 6,48 | testo 5,43 | 92 × 62 | ok |
| «Elenco» | sottolineatura | testo 7,49 · icona 15,97 | testo 8,98 · icona 12,68 | 106 × 64 | ok |
| «Cerca» (A, nel box) | bordo, sottolineatura | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 78 × 64 | ok |
| ricerca B: lente + «Cerca» | bordo, sottolineatura | testo 6,48 · icona 7,49 | testo 5,43 · icona 8,98 | 106 × 64 | ok |
| link d’aiuto | sottolineatura | testo 6,06 | testo 4,54 | 160 × 44 | ok |
| «Azzera filtri» | sottolineatura | testo 6,48 · icona 17,09 | testo 5,43 · icona 15,15 | 106 × 48 | ok |
| «Inseriscilo a mano» | sottolineatura | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 174 × 48 | ok |
| bottone primario | fondo, bordo | testo 6,73 | testo 10,04 | 128 × 52 | ok |
| ricerca C: bottone «Cerca» | fondo, bordo | testo 6,48 · icona 15,97 | testo 5,43 · icona 12,68 | 96 × 66 | ok |
| bottone secondario «Scegli i file» | fondo | testo 7,5 | testo 5,41 | 116 × 36 | ok |
| «Filtri (n)» | fondo | testo 6,48 · icona 17,09 | testo 5,43 · icona 15,15 | 112 × 52 | ok |
| chip non scelta | fondo | testo 7,5 | testo 7,55 | 192 × 48 | ok |
| chip scelta (multipla) | sottolineatura | testo 8,02 | testo 12,1 | 122 × 48 | ok |
| chip scelta (singola) | nessuno: il clic non fa niente, cursore normale | testo 8,02 | testo 12,1 | 132 × 48 | ok |
| segmento non scelto | fondo | testo 7,5 | testo 7,55 | 216 × 48 | ok |
| segmento scelto | sottolineatura | testo 8,02 | testo 12,1 | 218 × 48 | ok |
| chip applicata con la × | fondo, bordo | testo 6,48 · icona 15,99 | testo 5,43 · icona 10,56 | 114 × 48 | ok |
| chip della scelta multipla con la × | fondo | icona 5,6 | icona 9,6 | 48 × 48 | ok |
| scelta in box non scelta | bordo | testo 17,09 | testo 15,15 | 890 × 94 | ok |
| checkbox | nessuno (per scelta) | testo 17,09 | testo 15,15 | 286 × 48 | ok |
| radio | nessuno (per scelta) | testo 17,09 | testo 15,15 | 112 × 48 | ok |
| interruttore spento | disco o bordo, backgroundColor::after | testo 17,09 | testo 15,15 | 176 × 48 | ok |
| interruttore acceso | fondo | testo 6,48 | testo 5,43 | 166 × 68 | ok |
| cursore | nessuno (per scelta) | — | — | 362 × 48 | ok |
| voce dell’elenco (autocomplete) | fondo | testo 15,7 | testo 10,56 | 432 × 48 | ok |
| voce della tendina custom | fondo | testo 15,7 | testo 10,56 | 432 × 48 | ok |
| giorno del calendario | fondo | testo 15,7 | testo 10,56 | 44 × 44 | ok |
| mese successivo del calendario | fondo | icona 7,5 | icona 7,48 | 44 × 44 | ok |
| ora del pannello orari | fondo | testo 15,7 | testo 10,56 | 74 × 44 | ok |
| giorno del periodo fuori dalla fascia | fondo | testo 15,99 | testo 10,56 | 44 × 44 | ok |
| giorno del periodo nella fascia | fondo, disco o bordo | testo 15,99 | testo 10,56 | 44 × 44 | ok |
| link del riepilogo errori | sottolineatura | testo 14,68 · icona 5,53 | testo 12,34 · icona 6,33 | 154 × 28 | ok |

Contrasto in hover: il minimo fra i testi (e le icone) del pezzo, sul fondo composto; i testi più bassi sono le etichette
grigie dei box (`#5D5E61` sul box, 6,48:1; in scuro `#989B9F`, 5,43:1), che l’hover non tocca.

## Hover (02/10)

Censimento con il mouse vero su 21 elementi del modulo (`scratchpad/campi-boxati/hover.mjs`). Regola di riferimento — W3C,
*Understanding 1.4.11*: l’hover non deve per forza contrastare 3:1 (lo indica già il puntatore), ma **non deve far perdere
contrasto al componente né confondere gli altri stati**, focus e selezione. Modello: lo strato di stato di Material all’8%
(`hover-state-layer-opacity: 0.08`). Confronto: `scatti/hover-attuale-proposta.png`.

**Nel modulo (`form-boxed.css`, tutto dentro `@media (hover: hover)`):**

| elemento | prima | ora |
|---|---|---|
| chip non scelto | si riempie di `#4270E4`, quasi il blu del chip **scelto**: un hover che sembra una selezione | fondo `#F2F8FF` (token `color/interaction/default/surface/hover`, lo stesso azzurro dell’hover del calendario), bordo e testo blu: resta non scelto |
| ×, calendario, × del messaggio | **nessun cambiamento** (l’icona ha un colore suo) | strato tondo da 40 (all'8%, v. «Hover: una regola per famiglia»; la × del messaggio nella tinta dello stato) |
| campi, tendina, caricamento, scelta in box | nessun cambiamento | bordo `#909194` → `#5D5E61` (non con il focus, senza esito) |
| cursore sul caricamento file | **barra del testo**, ma tutto il box apre la scelta del file | manina |
| cursore sulla tendina | freccia | manina |
| «Applica», occhio della password, voci dell’autocomplete, giorni del calendario | già a posto | invariato |
| checkbox, radio, interruttori | nessun cambiamento | invariato: basta il puntatore (WCAG), e un effetto in più qui sarebbe rumore |

**Proposta per il kit (`hover-proposta.css`, con `focus-ring-proposta.css`):**

| | attuale (core.css) | proposta |
|---|---|---|
| link in hover | `#4270E4`: **4,21:1** sul fondo `#F2F8FF` (footer, messaggi) — sotto il 4,5:1 del testo (WCAG 1.4.3) | colore invariato (7,5–8:1), sottolineatura a 3 px (GOV.UK `max(3px, .1875rem, .12em)`); nel footer, dove il kit la toglie, la rimette |
| bottone primario in hover | `#4270E4`, testo bianco **4,50:1** (al limite) | `#1456C0` (+8% di bianco), 6,73:1 |
| bottone secondario in hover | si riempie di `#4270E4`: **uguale al primario in hover** | fondo `#F2F8FF`, testo e bordo blu (7,5:1): resta secondario |
| bottone dopo un clic | resta schiarito (`.btn:focus` → `#4270E4`) finché non si clicca altrove | il fondo non cambia al focus: lo dice il focus ring |
| telefono | l’hover resta «incollato» dopo il tocco (nessuna regola del kit è in `@media (hover: hover)`) | annullato sui dispositivi senza puntatore |

Fonti: W3C, *Understanding SC 1.4.11 Non-text Contrast* (paragrafo «Hover states») —
https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html · Google, material-web,
`tokens/versions/v0_192/_md-sys-state.scss` (`hover-state-layer-opacity: 0.08`) · Government Digital Service, govuk-frontend,
`settings/_links.scss` (`$govuk-link-hover-underline-thickness`) — https://github.com/alphagov/govuk-frontend

## Focus ring: proposta (02/10) — `focus-ring-proposta.css`

Indicazione di esperti di accessibilità: focus ring dello stesso colore del focus, staccato di un paio di pixel. **Verificata e
confermata, con un’aggiunta per i fondi scuri.** Il file è a parte, non dentro `form-boxed.css`: va deciso per tutto il kit. La pagina d’esempio e l’artefatto lo caricano
sempre (dal 02/10 l’interruttore «Focus ring e hover» non c’è più: si vede solo la proposta).

| | attuale (core.css) | proposta |
|---|---|---|
| colore | arancione `#E47701` | blu del focus `#0047BB` (lo stesso del bordo del campo con il focus) |
| spessore / distacco | 3 / 0 (attaccato) | 3 / **2** (come Material: `width 3px`, `outward-offset 2px`) |
| contrasto sul fondo pagina `#FDFDFD` | **2,98:1** ✗ | 7,88:1 ✓ |
| sul grigio del campo `#F7F7F9` | 2,8:1 ✗ | 7,5:1 ✓ |
| sul giallo della navbar `#EEDC00` | 2,14:1 ✗ | 5,68:1 ✓ |
| sul blu dei bottoni `#0047BB` | 2,65:1 ✗ | 1:1 → lo regge l’**alone bianco** di 2 px nel distacco (8,02:1) |
| caselle OTP | 4 px fra l’una e l’altra | 8 px: il focus ring sporge di 5 e altrimenti invade la casella vicina |

Perché funziona:
- **WCAG 2.2, 1.4.11 (AA) e 2.4.13 (AAA)** chiedono 3:1 fra l’indicatore e ciò che gli sta accanto: l’arancione oggi non ci
  arriva quasi da nessuna parte, il blu sì su tutti i fondi chiari.
- **Il distacco** separa il focus ring dal bordo dell’elemento: su una scelta in box o un chip selezionati (bordo o fondo blu)
  il focus ring resta leggibile come «focus» e non come «bordo più spesso».
- **L’alone bianco** è la tecnica W3C **C40** (indicatore a due colori): dove il blu non contrasta (fondi blu e scuri) lavora il
  bianco. C40 garantisce ogni fondo con due colori a 9:1 fra loro; bianco e `#0047BB` fanno 8,02, quindi la garanzia l’ho
  verificata sui **28 colori di fondo di `core.css`**: su ognuno almeno uno dei due arriva a 3:1 (peggiore 3,15 sul grigio
  `#909194`). Se si vuole la garanzia generale, `#00297A` (blu «premuto» del kit) fa 13,14:1 col bianco.
- **I campi box non hanno l’alone**: la loro ombra disegna già il bordo da 2 px del focus (e cambia colore con lo stato), e
  stanno sempre su fondi chiari, dove il blu basta.

Confronto sugli stessi dieci casi, con il focus da tastiera vero: `scatti/focus-ring-attuale-proposta.png`.

⚠ Da decidere: la proposta cambia il focus ring di **tutto** il sito (link, bottoni, menu), non solo dei moduli. Applicarla solo
ai moduli darebbe due focus ring diversi nella stessa pagina, che è peggio di uno solo al limite. E in Figma la property
`Focus Ring` dei componenti disegna ancora l’arancione: va aggiornata insieme al kit.

Fonti: W3C (2024), *WCAG 2.2*, SC 1.4.11 e 2.4.13 — https://www.w3.org/TR/WCAG22/ · W3C, *Technique C40: Creating a
two-color focus indicator* — https://www.w3.org/WAI/WCAG22/Techniques/css/C40 · Google, material-web,
`tokens/_md-comp-focus-ring.scss` (`width: 3px`, `outward-offset: 2px`) — https://github.com/material-components/material-web

## Verifica fatta (01/10; per il JavaScript, al 02/10 notte, 321 OK su 321)

Nel kit vero (file temporanei `__*`, nessun file del kit toccato), `verifica.mjs`:

- **5 larghezze** (360, 414, 768, 1024, 1440), 24 campi: nessun box diverso da 66 (area di testo esclusa), nessun
  contenuto che esce dal box, nessuna etichetta sopra il valore o sopra un prefisso. Scatti in `scatti/`.
- **Focus ring**: al clic nessun focus ring su 4 campi (nudo, con prefisso, importo, numero); con Tab il focus ring c’è.
- **axe-core 4** (WCAG 2.0/2.1/2.2 A e AA) sul modulo: **0 violazioni**.
- **Script facoltativo**: «21» → «21,00»; l’occhio cambia tipo del campo e `aria-pressed` (solo icona dal 02/10 sera).
- **Interruttore e checkbox**: il testo parte alla stessa x a tutte le larghezze.

⚠ A 360 e 414 la pagina scorre di 6 px in orizzontale: lo fa **anche `form-01.shtml` del kit così com’è** (una `.row`
della struttura di pagina), quindi non viene dal modulo. Da segnalare al kit.

## JavaScript nuovo (form-boxed.js)

Nessuna dipendenza (niente jQuery), nessuna build, convive con `utilita.js`. Ogni comportamento si accende con un
attributo; senza lo script il modulo funziona lo stesso (il calendario lascia il campo scrivibile, l’autocomplete resta un
campo di testo, la validazione la fa il server).

| attributo | che cosa fa | riferimento |
|---|---|---|
| `form[data-valida]` + `[data-riepilogo-errori]` | all’invio controlla i campi, mette stato e messaggio sotto il box, riempie il riepilogo in cima e ci porta il focus; i link del riepilogo portano **al campo**; dopo il primo invio un errore sparisce appena si corregge | GOV.UK «Error summary», «Validation»; WCAG 3.3.1, 3.3.3 |
| regole dagli attributi del campo | `required`, `data-lunghezza`, `pattern`, `type="email"`, `data-gruppo-richiesto` sul fieldset; messaggi in `data-errore-richiesto` / `-lunghezza` / `-formato` | — |
| `textarea[data-contatore]` | «Hai ancora N caratteri», annunciato con 1 s di ritardo; oltre il limite diventa errore | GOV.UK «Character count»; WCAG 4.1.3 |
| `input[data-autocomplete]` | combobox con elenco: frecce, Invio, Esc (due volte svuota), numero di risultati annunciato; voci da un `<script type="application/json">` | W3C APG «Combobox» |
| `[data-cancella]` | la × che svuota il campo, visibile solo quando c’è un valore | — |
| `input[data-calendario]` + `[data-apri-calendario]` | calendario in un dialogo; il campo resta scrivibile (gg/mm/aaaa). Giorni chiusi (`data-esclusi-giorni`, `data-escluse`), date consigliate (`data-consigliate`), limiti in `data-calendario="min/max"`. Frecce, Home/Fine, PagSu/PagGiù (Maiusc = anno), Invio/Spazio, Esc; il Tab resta nel dialogo | W3C APG «Date Picker Dialog» |
| `.input-group[data-otp]` | una cifra per casella, il focus avanza, Canc torna indietro, incollare (o l’SMS del telefono) riempie tutto | web.dev «SMS OTP form best practices» |
| `[data-codice-sconto]` | «Applica» → «Verifica…» → «Rimuovi» col campo in sola lettura, o l’errore; esito annunciato | WCAG 4.1.3 |
| `.box-messages-dismiss` | chiude il messaggio e porta il focus al titolo della sezione | WCAG 2.4.3 |
| `[data-mostra-password]`, `input[data-decimali]` | mostra/nascondi password con `aria-pressed`; «21» → «21,00» | — |

⚠ La verifica del codice sconto qui è contro `data-codici-validi` (demo): in produzione è una chiamata al servizio.
⚠ Il calendario di W3C APG è dichiarato dal W3C «non pronto per la produzione» così com’è: questo segue il pattern ed è
verificato con axe e da tastiera, ma **va provato con i lettori di schermo** (NVDA, VoiceOver iOS e macOS, TalkBack)
prima di andare in linea.

**Verifica (`verifica-js.mjs`, a 1024 e 414): 38 prove su 38 al 01/10; al 02/10 notte 321 su 321** (v. «Pattern dalla libreria app Zenit»). Al 01/10: fra cui invio con 5 errori e focus sul riepilogo, link
→ campo, correzione che toglie l’errore, autocomplete da tastiera, calendario (focus, frecce, PagGiù, giorno chiuso non
sceglibile, Invio, Esc, Tab intrappolato), OTP, codice sconto valido e sbagliato, contatore, chiusura del messaggio;
**axe 0 violazioni** con riepilogo, elenco e calendario aperti; nessun errore JavaScript.

**Prova d’uso come una persona (01/10 sera, dopo il rilievo «apertura calendario, apertura file, focus ring su OTP…»)**:
clic veri del mouse e tocchi su mobile, Tab su tutto il modulo, nella pagina di prova pubblicata. Corretto:

| problema | causa | correzione |
|---|---|---|
| la data di sistema non si apriva col mouse | il kit nasconde il pulsante del selettore (`core.css:5098`) e il campo resta senza icona | icona del kit come sfondo del campo (solo Chrome/Edge, che hanno quel pulsante) e clic su tutto il campo che apre il selettore (`showPicker()`); il pulsante resta nascosto: in Chrome è una fermata di Tab su cui il focus ring non si disegna |
| la data di sistema raggiunta col Tab a volte senza focus ring | Chrome mette il focus nel sottocampo e non sempre accende `:focus-visible` | focus ring su `:focus:not(.focus-mouse)`, che con la logica del kit vuol dire «da tastiera» |
| il caricamento file non si apriva cliccando a destra (icona compresa) | l’area cliccabile del kit è l’`::after` dell’etichetta, larga etichetta + 64 | etichetta larga quanto il box e `::after` che lo copre tutto; da tastiera il focus ring va sul box |
| focus ring arancione sulle caselle OTP mentre si scrive | lo script sposta il focus dopo un tasto, e per il browser è focus «da tastiera» | il focus spostato dallo script porta `.focus-mouse` |
| scelta in box: rispondeva solo la riga dell’etichetta (rilievo dell’utente) | il box visibile è l’`::before` di `.box-wrap`, sopra il contenuto: il tocco sul testo secondario, a destra o nei margini andava a vuoto | l’input, già invisibile nel kit, si stende su tutto il `.box-rack` (solo CSS): risponde ogni punto del box, bordi compresi |
| errori già mostrati che non sparivano correggendo | la rivalidazione all’uscita dal campo partiva solo dopo un invio fatto in pagina | un modulo che arriva con errori segnati (risposta del server) conta come già inviato |

Esito: 18 campi cliccati senza focus ring, 43 fermate di Tab tutte con il focus ring, file che si apre in tre punti del box,
calendario, OTP, scelte, interruttori; un flusso intero (correzione degli errori, autocomplete col tocco, calendario,
invio) arriva alla conferma su desktop e su mobile. Script in `scratchpad/campi-boxati/audit-modulo.mjs`.

## Che cosa NON c’è (e perché)

- **Validazione lato server**: lo script aiuta, ma il controllo vero resta del servizio.
- **Prove con i lettori di schermo veri** (NVDA, VoiceOver iOS e macOS, TalkBack): axe e le prove da tastiera non le
  sostituiscono. Valgono soprattutto per i pezzi custom (tendina, autocomplete, calendario e intervallo, pannello degli
  orari, stepper, cursore, segmentato, scelta non disponibile).
- **Elenco dei comuni completo**: qui ci sono 30 voci di esempio; in produzione l’elenco ISTAT o un servizio.

## Stati di caricamento asincrono (02/10 notte, scelte di Matteo)

Il kit non ha né spinner né skeleton: la grammatica è nuova e minima. **Anello** 16, tratto 2, traccia `#C6C6C9`, arco
`#0047BB`; **skeleton** `#F0F0F3` (il grigio di superficie del kit) con un'onda lenta. Con `prefers-reduced-motion`
l'anello gira più piano e lo skeleton sta fermo.

| caso | comportamento | per il lettore di schermo |
|---|---|---|
| interruttore che salva subito (notifiche) | **ottimista**: scatta al tocco, nel pomello l'anello, la nota dice «Salvataggio…»; riuscito, «Salvato» in verde per 2,5 s; fallito, torna indietro e sotto «Non siamo riusciti a salvare: riprova» | `aria-busy` durante, annuncio «Salvato» o l'errore, `aria-invalid` sull'interruttore |
| autocomplete su un servizio (ufficio) | la lista si apre subito con la riga «Cerco gli uffici…» e l'anello, poi arrivano le voci | «Ricerca in corso», poi il numero di risultati |
| dati dal profilo (conto da addebitare) | skeleton nel box: etichetta vera, barra al posto del valore, niente freccia; non si apre finché non arrivano; sotto compare la nota «Carichiamo i tuoi conti», che sparisce quando arrivano (il campo non ha una nota sua) | `aria-busy` e `aria-disabled` finché non arrivano |
| caricamento file | con un file scelto compare a destra il **cestino** «Togli il file» (comando sul valore) | annuncio «File tolto», il focus torna alla scelta del file |
| codice sconto | «Verifica…» sul comando e nella nota (c'era già) | `aria-busy` sul gruppo |

## Hover: una regola per famiglia (02/10 notte, censimento di 31 pezzi)

Solo dove il puntatore sta sopra (`@media (hover: hover)`): sul telefono l'hover non c'è e non resta «incollato».

| famiglia | pezzi | hover |
|---|---|---|
| box | campo, tendina di sistema e custom, data, ora, OTP, caricamento, scelte in box | il bordo scurisce `#909194` → `#5D5E61` (la regola del kit per i campi, estesa a tutti i box) |
| comandi a icona | ×, occhio, cestino, «i», × dei messaggi | disco di 40 centrato sull'icona, nel **colore dell'icona**: `#1A1C1E` all'8% per tutti (×, occhio, cestino, «i», − / +; 12% aperta o premuto); tinta dello stato al 10% per la × del messaggio. Tutte le icone comando sono `#1A1C1E` (bianche in scuro) |
| comandi testuali nel box | «Applica», «Elenco» | compare la sottolineatura (a riposo non c'è, come nel kit) |
| link fuori dal box | link d'aiuto, link del riepilogo errori, «Rimuovi» | la sottolineatura si ispessisce (proposta hover dei link) |
| voci selezionabili | opzioni delle liste, giorni del calendario | fondo grigio `#F5F5F7`; l'azzurro `#F2F8FF` resta a ciò che è attivo o scelto |
| giorni del calendario del periodo | hover e fine in anteprima | cerchio azzurro `#F2F8FF` (in scuro `#3D3F42`), il fondo della fascia: l’hover anticipa il periodo; dentro la fascia anche il contorno blu da 2 (sezione «Calendario del periodo») |
| bottoni | primario, secondario, chip | primario `#1456C0`; secondario e chip non scelto: fondo `#F2F8FF`, bordo e testo blu |
| chip e segmenti scelti | chip a scelta multipla | il fondo **resta** `#0047BB` (in scuro `#EEDC00`) e il testo si sottolinea (2 px), perché il clic toglie la scelta. A scelta singola (radio, segmentato) **nessun hover** e cursore normale: il clic non cambia niente (rilievo dell'utente). Fino al 02/10 sera il fondo passava a `#1456C0` e sembrava un secondo stato |
| interruttore | spento / acceso | spento: binario e pomello scuriscono; acceso: binario `#1456C0` |

Difetti trovati dal censimento e corretti: «Elenco» tagliato dal `overflow: hidden` del `.btn` del kit; OTP senza hover;
opacità dei dischi diverse (8% e 12%) allineate all'8% su tutti i comandi a icona (02/10 sera); giorni del calendario in azzurro come le voci attive.
