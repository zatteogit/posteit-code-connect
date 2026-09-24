# Input — descrizioni tecniche archiviate (19/09)

## [A] Dove sta l'etichetta dentro la banda di 28 (blocco condiviso da text-field, text-area, select)

Misurato il 07/09, RESIDUI §6. Il `margin-top: 1.75rem` del `.form-group-abs` riserva una banda di 28 (core.css:4816), e dentro quella banda l'etichetta e' ASSOLUTA: `top: 3px` piu' `translateY(-116%)` su un blocco alto 24 (core.css:4868-4875). Non e' una centratura — la scatola comincia a 3,16, e ne restano 0,84 fino alla cima dell'input. Misurato dal DOM su 51 pagine × 4 larghezze (tools/gate/sonda_label_abs.mjs, 212 etichette rese): 3,16 su 112, su tutte e quattro le larghezze.

In Figma il portatore e' il `label-container`, FIXED 28 con counterAxisAlignItems CENTER: li' conta la DIFFERENZA dei due padding, non i loro valori. La ricetta e' paddingTop 2,32 e paddingBottom 0 — 2,32 = 2 × 3,16 − 4, dove 4 e' l'avanzo della banda sul testo alto 24. Prima erano 0 / 8, che centrano il testo a −2: 5,16 di scarto, che il cancello visivo leggeva come dy = −5.

La stessa ricetta mette l'icona di stato (.input-state, alta 14,44 di inchiostro) a 7,94, il valore del kit alla cifra: 2,32 + (28 − 2,32 − 14,44)/2. Con CENTER ogni figlio si centra per conto suo, quindi un padding solo serve due figli di altezza diversa.

⚠ RESIDUO DICHIARATO, 1,378 sulle varianti con l'icona. Nel kit l'icona sta DENTRO la label e ne alza la line box da 24 a 25,19: l'etichetta scende a 1,782 mentre l'icona resta a 7,94. Con CENTER la distanza fra i due figli e' fissa a 4,78 e il kit ne chiede 6,16. Si e' scelto di rendere esatta l'icona e la forma senza icona (112 casi del kit su 144) e di nominare il residuo.
⚠ E LA BANDA NON E' LA STESSA IN TUTTE LE ISTANZE. Dove il kit usa il `.form-group` SEMPLICE (label in flusso, inline-block, margin-bottom 4) l'etichetta sta a 1 dalla cima — l'1 e' la discesa della riga inline, lo stesso che porta il gruppo a 93 invece di 92. Quelle istanze portano paddingTop 0 e paddingBottom 2 come override dichiarato nel nome del nodo: 8 per banda (landing 3, premium 3, cerca-spedizioni 2).

---

## text-field — `8841:166211`

Campo di testo (.form-control: sottolineatura neutral/60, h40 — core.css:5089-5094). Stati: active = focus bordo 2px #0047bb; feedback error/warning/valid = 2px #ba1b1b/#df7400/#006d36 (:4980-4995); disabled tratteggiato #c6c6c9 (:5263-5270).
⚠ Questa famiglia modella `.form-group.form-group-abs` (label flottante, fuori flusso): margin-top 28 + input 40 + padding-bottom 24 = 92. Il kit ha anche il `.form-group` SEMPLICE, con la label in flusso: lì la label misura 25, non 24, quindi il gruppo rende 93 (113 con la nota). La differenza è un pixel e sta nella label.
Vedi [A].
[10/09 · default] has-trailing-icon e has-supporting-text nascono FALSE (erano true): il campo nudo è il caso frequente nel kit (form-01: 5 campi su 5 senza icona, 1 su 5 con testo di supporto). ⚠ Il campo porta il margin-bottom 24 del .form-group come padding interno (92 = 28 + 40 + 24): un contenitore con gap 24 raddoppia il passo.
VALORE A UNA RIGA SOLA (18/09, stress test sul contenuto). Il TEXT input-text porta textTruncation ENDING e maxLines 1: un input non va a capo MAI, e il kit lo conferma sul DOM (155 caratteri lasciano il campo a 428x40). Prima era autoResize HEIGHT senza troncamento: il testo cresceva a tre righe dentro una scatola ferma a 40 che non ritaglia, quindi dipingeva 12px FUORI, sopra il label. APPROSSIMAZIONE DICHIARATA: sull'input il kit rende text-overflow clip, cioe' taglia SENZA ellissi, e Figma non ha «una riga sola senza ellissi». Non vale per text-area né per summary-field. Verbale: RESIDUI 72z-alfa.

## text-area — `8841:158115`

Textarea (.form-control con raggio 8 — core.css:5538-5542); disabled tratteggiato su tutti e 4 i lati (:5272-5276). Nota: qui lo stato focus si chiama «focused», nel text-field «active» — rinomina in backlog, coordinata coi template Code Connect.
⚠ ALTEZZA RIPORTATA AL KIT (27/08). Il nodo input portava minHeight 72 — un morsetto senza ancora. Il kit rende 151,06: «textarea class="form-control" rows="6"» (pills-light-genericform.html:1148, unica occorrenza) con min-height 0, padding 6px 12px e line-height 22,857 — l'altezza viene da `rows`. Misurato dal DOM su ui-elements-form a 414 e 1334: 151,06 a entrambe (153,06 sulla variante disabled, dove il bordo è 2px).
⚠ L'interlinea del kit qui è 22,857 (line-height 1.42857 di Bootstrap), non i 24 del corpo di testo.
⚠ IL MORSETTO STA SUL CONTENUTO (06/09). component/text-area/min-height vale 137,0625 ed e' legato al minHeight di input-text, non a quello di input; il frame input ha strokesIncludedInLayout true, quindi la sua scatola e' contenuto + 12 di padding + 2 volte il tratto. Prima il morsetto stava sul frame e valeva 151,06: le undici varianti col tratto marcato rendevano 203,06 invece di 205,0625.
Vedi [A].

## select — `2019:4719`

Select. Ancora: select.form-control dentro .form-group.form-group-abs » .select-wrapper (core.css:5085-5116 per la scatola e la freccia, :5263-5268 disabled, :4980-4982 has-error). Misurato dal DOM su ui-elements-form alle quattro bande, 06/09.
SCATOLA. Il controllo e' alto 40 (height 2.5rem), non 28: la cella del kit vale 28 (label) + 40 + 24 = 92, e fino al 06/09 il componente ne dava 80. Padding del testo 0 8, piu' padding-right 1.25rem che e' il posto della freccia.
IL TESTO NON E' GRIGIO, NEMMENO SUL PLACEHOLDER. In un select l'option vuota NON e' uno ::placeholder — quella pseudo-classe non combacia mai — quindi prende il color dell'elemento: #1A1C1E in ogni stato tranne disabled (#909194), e anche sotto .has-error. Percio' content=placeholder e content=value rendono IDENTICI: l'asse resta perche' non e' visivo ma semantico — decide quale option porta selected, e il template Code Connect lo legge. Un censimento che trova due varianti identiche e propone di collassarle sta guardando la resa e non il markup.
La variante mobile select-cyan (xs, fondo #eef0ff, :6706-6709) non e' modellata. La freccia e' un background CSS e nel DOM non esiste nessun elemento.
Vedi [A].
L'ICONA DI STATO NON VA SUL SELECT (07/09, RESIDUI §56). Le sei varianti con feedback portavano l'icona dentro il campo. Nel kit il select non ce l'ha in NESSUNO stato: l'icona e' markup esplicito che pills-light-genericform.html scrive sugli input (righe 36-45, 165-172) e non sul select (riga 813). La misura, dal DOM: fra i cinque .form-group.has-error resi, QUATTRO portano l'icona e uno no, ed e' il select — il positivo di controllo e' sulla stessa pagina. ⚠ Il predicato «il gruppo contiene un select» e' troppo largo: un .form-group.has-warning risulta col select E con l'icona, ma li' il controllo e' un input e il select e' il PREFISSO INTERNAZIONALE dentro un .input-group-addon. ⚠ Zero pixel: le quattro istanze vive avevano gia' visible false come override — ogni consumatore corretto sovrascriveva la stessa cosa, firma di una main sbagliata.

## text-field-search — `3993:6893`

Barra di ricerca (.form-searchbar .form-control: h60, raggio pillola, bordo neutral/60 → 2px #0047bb al focus — core.css:5123-5137).
@ancora sel=".form-searchbar .form-control" pagina="/pages/posteit/home.shtml"
(era .form-group.form-searchbar, cioe' il GRUPPO: il confronto con la geometria Figma dava raggio 30 contro 0, sfondo bianco contro trasparente e un bordo che il kit non ha — tutte differenze fra il gruppo e il campo.)

## text-field-otp — `5105:87947`

Campo OTP (.form-otp, core.css:5700-5705): caselle da 2rem centrate.
@ancora sel=".form-inline.form-otp" pagina="/pages/ui-elements-form.shtml" (ancora SOLO-VETRINA: il kit non rende questo elemento in NESSUNA pagina di produzione.)
MISURATO IL 06/08 alle quattro larghezze: NESSUN ASSE BREAKPOINT SERVE. Altezza 125 costante, padding 0, raggio 0, nessun bordo, tipografia identica. La larghezza cresce (317-323-433-533) perche' il form-inline si allarga col contenitore.
Otto caselle, sempre 32x40 e border-box: NON crescono col contenitore. Cio' che cambia col breakpoint e' solo il margin-right, 4 a xs e sm e 8 da md (base 0.5rem core.css:5700, riportata a 0.25rem da due bande CHIUSE, :6710 e :6750). Passo 36/36/40/40, contenuto 284/284/312/312; le caselle sono allineate a sinistra. Reso da component/input/otp/gap sull'itemSpacing di 'wrap', con le 8 istanze FISSE a 32. Erano FILL, e con un wrap a larghezza fissa crescevano: 33 col gap 8 e 36,63 col gap 4.
RESIDUO NOTO: la casella e' alta 42 in Figma e 40 nel kit. Sta nell'atomo .input-otp.
[10/09 · property] label e supporting-text sono property di testo. Le 8 caselle non sono uno slot: per mostrarne meno si nascondono le ultime.

## .input-otp — `5111:88023`

Casella OTP singola (.form-otp input, core.css:5700-5705). Nota: qui lo stato si chiama «status», nel text-field «state» — rinomina in backlog.

## .text-input-input-field-prefix — `8841:165767`

Prefisso del campo (telefono, valuta): monetario, phone e phone-choice.
@ancora sel=".input-group-addon" pagina="/pages/posteit-area/cerca/cerca-spedizioni.shtml"

## .input-state — `899:4973`

Indicatore di stato del campo. Ancora: pills-light-genericform.html righe 41-66 e forms-vol-example-01.html:21.
NON e' un simbolo dello sprite: il kit disegna tre SVG autonomi di 18x13 in /assets-da/app/generic/img. Ognuno e' una pillola piu' un GLIFO NUDO, senza cerchio ne' contenitore:
  error rx 6,5 su #BA1B1B + due rect 1,5x9 ruotati a ±45 gradi = una X
  warning #E47701 + rect 1,5x5 a (8,25 2) e 1,5x2 a (8,25 9) = un esclamativo
  success #047B42 + polyline stroke 1,5 = una spunta
rx 6,5 e' meta' dell'altezza: la pillola e' uno stadio, e il rapporto 18:13 e' l'invariante da cui discende ogni misura.
DUE ANCORE, DUE MISURE. label .icon img width 1.25rem (core.css:4968) + padding-bottom 2 dentro un .form-group (:5712) → inchiostro 20 × 14,4375: e' la misura di questo set. .object-state::after width 1rem, top .35rem, left 0 (:7959-7979) → 16 × 11,5556, FUORI FLUSSO: le dodici istanze cosi' ancorate sono in ABSOLUTE a (0 , 5,6).
⚠ I glifi sono ICONE DI LIBRERIA (009a-close-m, 053a-priority-high-m, 010a-check-m), non i tre .svg del kit: la forma e' quella giusta e le proporzioni no. Resi a larghezza 20 il kit da' X 8,25x8,25, esclamativo 1,67x10, spunta 9,84x7,33; la libreria da' 7,52x7,53, 2,19x10,16, 8,83x6,39.
⚠ Correggere la main NON basta: un'istanza puo' restare sull'icona vecchia con overrides VUOTO, e ne' resetOverrides ne' il giro di variante la sciolgono: serve rifare lo swapComponent sul nodo figlio. Il 06/09 erano 37 su 94.
PERCHE' IL GLIFO E' UN'ISTANZA REMOTA (07/09). Due direttive si incontrano e la piu' specifica vince: la CASCATA DEGLI ASSET (19/08) manderebbe questi tre SVG nella page Asset; la regola delle ICONE dice che ogni glifo si prende SEMPRE dalla library esterna. Un glifo X, un punto esclamativo e una spunta sono icone, quindi restano remoti.

---

## toggle-group — `22183:764`

Gruppo di controlli: «fieldset»«div class="form-group"»«legend class="label-like"»…«/legend» + N «div class="form-check"».

[kit] pills-light-genericform.html:846-864, core.css:5339-5519. Il gruppo NON ha una classe propria: è il fieldset col markup ripetuto, e il numero di opzioni non è fisso — per questo le righe stanno in uno SLOT e non sono figli fissi (era a cinque righe fino al 05/08).
group-name è l'attributo name condiviso da tutti gli «input»: è ciò che rende i radio mutuamente esclusivi, non ha nessuna resa e senza di esso due gruppi nella stessa pagina si interferiscono.
Il tipo (radio o checkbox) sta sull'atomo, che è l'unico che scrive «input type»: qui non c'è un asse type, perché un gruppo misto non esiste e ripeterlo su tre livelli obbligava a tenerli allineati a mano.
Passo fra due righe 38, misurato dal DOM il 05/08: riga 28 + 10 (4 di margin-bottom del label e 6 di discesa della riga inline). Il 10 della CODA — che l'ultima riga porta come tutte le altre — sta sul paddingBottom dello SLOT, e il 24 del .form-group sul paddingBottom del componente: ognuno sul nodo che lo possiede. Aritmetica verificata contro il kit su tutti e sei i gruppi del fieldset 6 di ui-elements-form: legend 24 + gap 4 + N righe da 28 con gap 10 + coda 10 + 24 = 128 (2 righe) · 166 (3) · 204 (4), e 100 quando la legend e sr-only.
⚠ La legend rende #333333, non #1A1C1E: e legend { color: #333333 } di Bootstrap (bootstrap.css:2505-2513), che .label-like non sovrascrive. La stessa classe su uno «span» rende #1A1C1E — 96 «span» contro 7 «legend» nel kit. Portata da color/text/legend.
⚠ Il label vestiva body/small/regular (14/20) dove l'ancora da 14/24: lo stesso difetto gia trovato il 19/08 su .building-blocks/summary/field, sulla stessa classe e con la stessa firma — la descrizione diceva gia «label-like 14/24» e il valore diceva un'altra cosa. Ora veste .component/form/label.
⚠ show-label spegne il label-container dove il kit da alla legend la classe sr-only: presente nel markup, invisibile nel render, e in Figma quindi fuori dal flusso — senza di essa il gap di 4 cadrebbe comunque.
La legend e gli input sono legati da aria-labelledby con DUE id: il legame va ricucito in integrazione, Figma non può emetterlo.

@ancora sel=".form-group:not(.form-group-abs):not(.form-searchbar)" pagina="/pages/posteit-area/private/myposte/bpol/conti.shtml"
(Il selettore porta dei `:not()` perche' questa e' la variante BASE della famiglia: la sua classe prende anche i fratelli, e le esclusioni sono le classi che i fratelli aggiungono. Derivate dai template Code Connect, non scritte a mano. Selettore dal template Code Connect, verificato il 06/08 contro il kit RENDERIZZATO con tools/gate/ancore.mjs --proponi e --discrimina: 35 resi, 3 firme, tag div.)

[10/09 · asse layout] stacked = un .form-check per riga (sopra). inline = i .form-check affiancati, come li rende .form-inline (core.css:4913-4917: display inline-block, margin-right 24, margin-top 8) — ancora RENDERIZZATA in form-privacy.shtml (4 gruppi «Accetto / Non accetto», legend sr-only). Aritmetica misurata a 390/768/992/1200: lo stacco fra due check e 28,5 (24 di margin-right + ~4,5 di spazio bianco fra inline-block, che il markup del kit ha sempre); la riga e 28 da sm e 38 a xs (label margin-bottom 4 + discesa 6, perche sotto 768 .form-inline non e inline-block); il form-group rende 70 a xs e 60 da sm. In Figma: SLOT HORIZONTAL + WRAP, gap 28,5, paddingTop 8 (il margin-top del check), paddingBottom legato a component/toggle-group/inline/padding-bottom (10 xs · 0 sm+), gli item in HUG (36 + testo, come il padding-left 2.25rem del label). Il gap verticale di 8 fra due righe a capo e una scelta dichiarata: il kit non rende mai un inline che va a capo. Con la legend visibile (show-label true) il gap 4 + 8 di margin-top danno 12, che e cio che il CSS produrrebbe (i margini non collassano su un inline-block) ma nessuna pagina del kit rende. Le 48 istanze restano su stacked (id del componente invariato).

## toggle-boxed-group — `2076:4704`

Scelta in riquadro: «div class="form-check form-boxed"» dentro un .box-rack (.box-recommended per il tag).

@ancora sel=".box-rack .form-check.form-boxed" pagina="/pages/ui-elements-form.shtml" — pills-light-genericform.html, fieldset «Campi radio boxed». Unica occorrenza in tutto il kit.

[kit] core.css:5545-5583 + 11144-11156. Card padding 16, raggio 8, margin-bottom 16.
IL BORDO NON STA SULLA CARD. Sta su .box-wrap::before, uno strato assoluto largo quanto il PADDING-BOX del .box-rack — qui modellato come figlio assoluto omonimo. Su .box-recommended la card tiene un bordo 1px TRASPARENTE (core.css:11144 piu' :5572), quindi lo strato e' inset di 1px e il contenuto rientra di 17 invece di 16.
Quattro stati e non di piu': niente / blu 2px #0047BB con fondo #F2F8FF / giallo 1px #EEDC00 / blu 2px. Da selezionato il giallo sparisce: la regola del checked (core.css:5564) batte quella del recommended (5576) per specificita' — (0,6,2) contro (0,5,1) — anche se viene prima nel file. Verificato sul reso il 06/09: il box 1 di fs7 e' recommended E checked, e rende blu 2px.
L'etichetta e' a 600 (core.css:5580-5583) e resta #1A1C1E: nel boxed l'errore arrossa SOLO il bollo, non il testo, perche' quella stessa regola batte .has-error .control-label.
Niente varia col breakpoint: le altezze che cambiano a xs sono riflusso del testo e wrap dei marchi, non una regola.

ARITMETICA DELLA COLONNA (misurata dal DOM il 06/09 alle quattro larghezze, scratchpad/uiform-fs7.json).
La label del kit e' inline-block: la sua line box vale label + 6 di discesa, e sotto ha 4 di margin-bottom — 10 in tutto. Il toggle-single di Figma e' 30 dove la label del kit e' 28, cioe' ne assorbe 2: resta 8, ed e' il gap della radice.
  box con sottotitolo  16 + 30 + 8 + 24 + 16 = 94   (kit: 94)
  box coi marchi       17 + 30 + 8 + 50 + 17 = 122  (kit: 122)
Le due combinazioni sono le sole che il kit rende: box 1 ha i marchi e nessun sottotitolo, box 2 e 3 il contrario. Il default del set li mostra tutti e due, ed e' un'anteprima.

MARCHI DI ACCETTAZIONE — corretti il 06/09, e il numero che c'era qui era sbagliato.
La riga precedente diceva «descrizione e loghi stanno entrambi in ms-5 ps-1, indent 36»: vero per la descrizione, FALSO per i loghi. La ul.list-inline porta margin-left -5 (Bootstrap) e i li hanno px-0, quindi i marchi cominciano a 31 dal bordo del contenuto, non a 36. Padding [10, 0, 4, 31]: il 10 e' il margin-top 8 della ul piu' i 2 che il toggle-single non assorbe, il 4 e' il pb-1 dell'ultima riga.
Il gap fra due marchi e' lo SPAZIO BIANCO fra due li inline-block: 4,5 a Inter 16, cioe' measure/inline-space — non un valore di spaziatura. Il gap fra le due righe e' 4, che e' il pb-1 della prima.
MISURA DEI MARCHI: 53x36, la naturale dei sei PNG del kit (@2x 106x72), resa senza nessuna classe di dimensione. Le carte della library sono nate 48x32 e qui sono ridimensionate. Non e' la stessa misura di conti/carte, dove payments-bp e' nativo 48x32: due famiglie di asset, due misure.
⚠ Due delle sei carte di library non scalano il proprio logo col riquadro (Maestro e Mastercard sono auto-layout con il marchio a misura naturale centrato): ingrandendo la carta il logo resta piccolo. E' una cosa della library, non del modello — v. SEGNALAZIONE-LIBRARY.md.
⚠ Il primo marchio del kit e' una POSTEPAY gialla (payments-PagaPp), non una BancoPosta blu: fino al 06/09 il componente montava Carte/Conto BancoPosta. Postepay in library non c'e' — Carte/Circuiti porta i cinque circuiti e Carta postepay e' un set di LOGOTIPI — quindi sta sulla page Asset, terzo gradino della cascata.

IL TAG E' ALLINEATO AL FONDO della label, non al centro: nel kit sta a +6 in una label da 30, cioe' a filo sotto. Due varianti su quattro avevano CENTER (incoerenza fra fratelli, corretta il 06/09).

## toggle-element-checkbox-radio — `2030:5760`

Segno di un checkbox o di un radio: nel kit non è l'«input» (invisibile, opacity:0) ma i due pseudo-elementi del «label».

[kit] .form-check [type=radio|checkbox] + label::before/::after — core.css:5381-5394 (radio), 5467-5473 (casella checkbox), 5475-5488 (spunta).
Misurato dal DOM il 05/08 su ui-elements-form.shtml a 375·414·768·900·992·1100·1200·1400: 18×18 esterni (16 + bordo 1) nella stessa posizione per entrambi i tipi; raggio 4 sulla casella; pallino Ø5.4 (= 18 × scale(.3)); ingombro reso della spunta 10,5×7,75 a (2,25 / 3,5) dall'interno.
Colori: enabled #0047BB su fondo TRASPARENTE (il kit non riempie la casella non selezionata); disabled fondo #E2E2E6, bordo e segno #C6C6C9; error #BA1B1B (.form-check.has-error, core.css:5417-5424 e 5510-5517).
Nessuna proprietà varia col breakpoint (verificato a due larghezze per modo). Hover e active NON esistono: provati col mouse reale, zero differenze.
Nota token: bordo e segno disabled sono legati a color/neutral/80 e non a interaction/default/border/disabled, che vale #E2E2E6 — cioè il valore del FONDO, non del bordo.

Aggiornato il 05/08: gli assi sono due e ortogonali (state = enabled|disabled, error booleano), e la matrice è volutamente SPARSA — «disabled + error» non esiste perché renderebbe identico a «disabled»: sul segno, a disabilitato, il rosso perde.
Difetto del kit trovato misurando: il checkbox disabilitato e selezionato ha la spunta #C6C6C9 su fondo #E2E2E6, cioè un contrasto di 1,32:1 — praticamente invisibile (core.css:5519-5521).

## toggle-element-switch — `2054:1249`

Pista e pomello dell'interruttore on/off. Attenzione all'omonimia: .lever qui è il pomello di .toggles, mentre nella pillola filtro (.container-switch) la stessa classe è il corpo intero della pillola.

[kit] .toggles label input[type=checkbox] + .lever — core.css:5978-6016. Misurato dal DOM il 05/08: pista 36×16 raggio 32; pomello 20×20 CON border-box (il bordo 1px sta dentro i 20), a left −1 / top −2 da spento e left 16 / top −2 da acceso, quindi sborda di 2px sopra e sotto e di 1px a sinistra. Icone: minus 10×10 (#0047BB) da spento, check 14×14 bianca da acceso.
Off #E2E2E6 → on #DAE2FF. Acceso+disabilitato: pomello e bordo #4270E4 (core.css:6052-6055), unica regola disabled superstite.
SPENTO+DISABILITATO È IDENTICO A SPENTO: le due regole che lo spegnerebbero sono COMMENTATE in core.css:6040-6051. Nessuna opacità: se qualcuno la rimette, è inventata.
Il ::before del kit (cerchio bianco con le stesse coordinate del ::after) non si modella: sta sempre sotto un pomello opaco e non è mai visibile.

@ancora sel=".toggles .lever" pagina="/pages/ui-elements-form.shtml"
(era `.lever` su cerca-mappa. Nel kit `.lever` nomina DUE cose e il discriminante e' l'antenato: sotto `.switch` e' il corpo della pillola (alto 35), sotto `.toggles` e' la pista dello switch. L'ancora vecchia misurava la pillola. `.toggles .lever` rende 36x16 e la famiglia Figma e' alta 16: l'altezza torna da sola. ATTENZIONE: `.toggles` non compare in NESSUNA pagina di produzione, quindi questa e' un'ancora SOLO-VETRINA, ed e' dichiarata tale. Verificata il 06/08 con --discrimina: 3 resi, 1 firma, tag span.)

## toggle-single-checkbox-radio — `2054:1303`

Un controllo con la sua etichetta: «div class="form-check"» + «input» invisibile + «label class="control-label"».

[kit] core.css:5339-5379. Misurato dal DOM il 05/08: label padding 4/0/0/36, min-height 24, line-height 24, font 16/400 #1A1C1E; il segno sta a (5,0 / 7,1) dall'angolo del label; il testo comincia a +36 — ed è un padding del label, quindi il testo su due righe RIENTRA di 36, non si allinea al segno.
Il wrapper .form-check è alto 38: 28 di label + 4 di MARGIN-bottom + 6 di discesa della riga inline. In Figma la riga è 28 e i 10 restanti sono il gap del gruppo, così il passo fra due controlli resta 38.
state ed error sono DUE ASSI ORTOGONALI, misurati il 05/08 su tutte e 8 le combinazioni: il SEGNO segue il disabled (grigio #C6C6C9 su #E2E2E6, pixel-identico al disabled puro) e l'ETICHETTA segue l'errore (#BA1B1B). Il rosso del testo non è una regola di .form-check: è .has-error .control-label (core.css:5027 → 5035-5037), e arriva solo perché il label porta quella classe. A disabilitato il rosso perde sul segno per due motivi diversi — SPECIFICITÀ sul radio (0,4,2 contro 0,3,2) e ORDINE DI SORGENTE sul checkbox, dove :not(:checked) porta la specificità del suo argomento e le due regole pareggiano: riordinando due blocchi del CSS, il checkbox in errore+disabled diventerebbe rosso e il radio no.
state=disabled NON sbianca l'etichetta: il kit la lascia #1A1C1E e cambia solo il segno e il cursore.
Niente varia col breakpoint. L'unica regola di modo che tocca questa classe è di Bootstrap e riguarda il contenitore .form-inline (bootstrap.css:2948, ≥768: margin-bottom 0 → wrapper 38→28).

@ancora sel=".form-check" pagina="/pages/posteit-area/form-generic/form-privacy.shtml"
(selettore estratto dal template Code Connect della famiglia; il 06/08 verificato contro il kit RENDERIZZATO con tools/gate/ancore.mjs --proponi (rende in produzione) e --discrimina (prende una cosa sola): 13 resi, 1 firme, tag div.)

ASSE width (18/09, stress test sul contenuto). fill = l item riempie la riga: e il caso STACKED, uno per riga, ed e il default — tutte le istanze esistenti sono qui e non si sono mosse di un pixel. hug = l item si dimensiona sul contenuto e si ferma a component/toggle-group/inline/item-max-width: e il caso INLINE, cioe .form-inline .form-check con display inline-block e max-width 100 per cento (core.css:4912-4916). PERCHE UN ASSE e non un solo modello: il testo e FILL dentro un item che hugga, e Figma risolve la circolarita sulla larghezza CORRENTE del figlio — misurato, l item restava 232 col testo fermo a 196 qualunque etichetta ci scrivessi, e i 32 item inline del file lo aggiravano sovrascrivendo a mano quattro campi ciascuno. Un cap unico non basta perche la stessa main serve i 17 item che vanno a capo, in contenitori da 320 a 860: un cap piu largo del contenitore farebbe sbordare il testo dall item. width NON si emette in Code Connect: nel kit la distinzione inline/stacked la porta il CONTENITORE, non l item. Verbale: RESIDUI 72z-beta.

## toggle-single-switch — `2054:1600`

La riga completa dell'interruttore: il «label» di .toggles, alto 32 con line-height 32 (core.css:5959-5965), non 24.

[kit] Misurato dal DOM il 05/08: pista a 4,5px dal bordo sinistro del label e testo a +4,5 dalla pista — sono i due SPAZI DEL MARKUP fra «input», «span class="lever"» e il testo, non padding. La pista è a y 9,64 per vertical-align:middle in una riga da 32.
Gli 8px sotto la riga sono il margin-bottom del label: stanno FUORI dalla scatola, quindi non sono padding del componente.
toggle-position descrive dove sta l'interruttore; nel kit non c'è nessuna classe, è solo l'ordine del markup (i commenti del kit dicono la stessa cosa al contrario, «label DX/SX»).
state=disabled: il kit non tocca pista né pomello (v. l'atomo) e sbianca solo il testo, a #E0E0E0, e solo se il markup mette .toggles-disabled sul contenitore (core.css:6036-6038). #E0E0E0 è fuori dalla rampa gray del sistema: è un letterale voluto, non un token mancante.
Il kit non ha error, né hover, né active su questa forma.

@ancora sel=".toggles" pagina="/pages/ui-elements-form.shtml"
(ancora SOLO-VETRINA: il kit non rende questo elemento in NESSUNA pagina di produzione, e va detto invece di scegliere un elemento di produzione che gli somigli. Resta un'ancora valida — la direttiva del 04/08 dice che tutto cio' che il kit rende, demo comprese, va modellato. Selettore dal template Code Connect, verificato il 06/08 contro il kit RENDERIZZATO con tools/gate/ancore.mjs --proponi --anche-vetrina e --discrimina: 3 resi, 2 firme, tag div.)

## slider — `2276:11142`

Slider. Ancora: .form-range (core.css:6358-6502) con input[type=range], .form-range-track, .form-range-rangeBubble. Consumatori vivi: ui-elements-form, 3 slider x 4 bande = 12 istanze.

IL MODELLO, misurato dal DOM su 12 punti e dal campionamento pixel a dsf 4 (07/09). Con W = larghezza dello slider e k = value/100:
· traccia blu = (W − 16)·k — il 16 e' l'1rem di setRangeTrack (utilita.js:997), NON il pomello;
· pomello 24x24 (1.5rem, core.css:6389), corridoio = (W − 24)·k;
· l'inchiostro blu VISIBILE finisce a 24 + (W − 24)·k: la fine della traccia CSS resta sempre coperta dal pomello opaco, che e' dello stesso colore;
· bolla: centro a W·k + 8 − 0,25·v (utilita.js:981). NON e' centrata sul pomello — sta 4 + 0,01v px alla sua sinistra, ed e' una correzione empirica che l'autore del kit dichiara nel proprio commento;
· altezze rese: binario grigio h4 (y 10..14), riempimento blu h6 (y 10..16), pomello y 3..27.

LA COSTRUZIONE. La tela della variante e' 632 perche' con quella ogni valore della main e' un INTERO: progress indicator 632k, riempimento 616k, pomello a 608k. Il progress indicator e' ABSOLUTE con vincolo SCALE, e sull'istanza rende W·k esatto — SCALE usa la larghezza del genitore NON arrotondata. Il riempimento e' STRETCH (offset destro 16k), il pomello MAX (offset destro −24(1−k)).

⚠ RESIDUO DICHIARATO, con la sua formula. Figma risolve i vincoli a OFFSET (MIN/MAX/STRETCH) contro la larghezza del genitore ARROTONDATA ALL'INTERO: misurato su 12 istanze su 12, lo spostamento del figlio e' round(PI istanza) − round(PI main). Con la tela a 632 il secondo termine e' zero, quindi il residuo vale round(W·k) − W·k: ZERO ogni volta che W·k e' intero (5 istanze su 12 — tutte le value=50 e tutte quelle a W=356) e 0,5 quando e' semi-intero. Chiuderlo del tutto chiede un livello in piu' (un corridoio STRETCH di larghezza intera con dentro un nodo SCALE), e la scelta di non farlo e' dichiarata qui.

⚠ NON usare resetOverrides() su un'istanza: riporta i figli ai valori della main e Figma non ri-risolve i vincoli finche' la larghezza del genitore non cambia. Si ripara con la perturbazione — FIXED, resize(W−1), resize(W), FILL.

⚠ Il binario grigio letto dal Plugin API resta a 631,23 anche dove rende a piena larghezza: e' cache stantia, verificata al raster (0..1089, ADB5BD, h4). Non e' un difetto da correggere.

⚠ Stato disabilitato: il kit disegna un SECONDO disco grigio (.form-range-disabled .form-range-track::after, core.css:6491) sovrapposto al pomello nativo; l'unione e' una capsula 24x27,8. Residuo dichiarato, non modellato.

## .slider-item — `2276:11097`

Pomello dello slider: 24×24 #0047BB, raggio pieno.

[kit] .form-range::-webkit-slider-thumb — core.css:6389-6400; disabled #ADB5BD (:6491-6502).
⚠ L'ancora registrata nel censimento era SBAGLIATA: diceva ««option» dentro «datalist» di .form-range». Misurato dal DOM il 05/08: quegli «option» **non renderizzano** — rect 0×0, zero client rect, checkVisibility() false, e il «datalist» genitore è display:none. Controllo positivo nella stessa passata: un «option» creato a runtime e appeso a un «div» misura 14,28×25. Lo screenshot a 4x dell'area slider contiene solo #FFFFFF, #ADB5BD e #0047BB: nessun tick.
E c'è un secondo motivo indipendente: due datalist su tre non sono nemmeno collegati (list="marcator0" contro id="marcatori0", refuso del kit alle righe 723 e 739), quindi input.list è null.
Questo componente modella il POMELLO, che invece renderizza, ed è corretto.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso: a escludere dalla libreria pubblicata basta il PUNTO in testa al nome, e Figma raggruppa da se tutti i nomi che cominciano col punto. Senza quel segmento l atomo sta sotto la propria famiglia, che e la stessa regola dei building block.

## .slider-item-label-container — `2276:10896`

Bolla del valore sopra il pomello (.form-range-rangeBubble, core.css:6471-6481), riempita dal JS del kit (utilita.js:973-1005), che ne scrive inline anche larghezza e posizione.

[kit] misurato dal DOM il 05/08: **41,56 × 28**, testo 14/20/600 #0047BB, **fondo TRASPARENTE** (era bianco), e sta a top −32, cioè **tutta sopra** il box dello slider.

@ancora sel=".form-range-rangeBubble" pagina="/pages/ui-elements-form.shtml"
(Questa famiglia non ha un template Code Connect: il selettore viene dalle CLASSI CITATE NELLA DESCRIZIONE — fonte piu' debole, perche' una descrizione cita anche le classi dei figli. Per questo ha attraversato un setaccio in piu' del solito, il confronto di TAGLIA fra il box del kit e le misure della famiglia Figma: e' quello che ha fermato `header` su `.navbar-brand`, che e' il logo. Verificata il 06/08 con tools/gate/ancore.mjs --proponi --anche-vetrina, --discrimina e tools/gate/taglia.mjs: 3 resi, 1 firma, tag output; taglia kit 42x28 contro Figma 42x28. ⚠ ancora SOLO-VETRINA: il kit non la rende in nessuna pagina di produzione.)

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## .slider-item-track — `2276:11091`

Traccia dello slider, in due strati che nel kit hanno altezze diverse.

[kit] misurato dal DOM il 05/08: la traccia **riempita** (.form-range-track, core.css:6483-6489) è alta **6** ed è #0047BB; la traccia **vuota** (::-webkit-slider-runnable-track) è alta **4** ed è #ADB5BD. Erano 6,4 e 3,2.
Le due **condividono il bordo alto, non il centro**: non sono concentriche.
Da DISABILITATO la traccia riempita **resta blu** — il kit non la grigia (era #909194, inventato). Cambia solo il pomello (#ADB5BD più un disco ::after).
Niente varia col breakpoint: le uniche @media che toccano la famiglia sono print e prefers-reduced-motion.

@ancora sel=".form-range-track" pagina="/pages/ui-elements-form.shtml"
(ancora SOLO-VETRINA: il kit non rende questo elemento in NESSUNA pagina di produzione. Selettore dal template Code Connect, verificato il 06/08 con tools/gate/ancore.mjs --proponi --anche-vetrina e --discrimina: 3 resi, 1 firme, tag div.)

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## file-upload — `3665:27860`

Area di caricamento con trascinamento: tre «div» annidati, ognuno porta una cosa sola.

[kit] .dragging-upload / .dragging-upload-percentage / .dragging-upload-bordered — core.css:6640-6669; markup pills-light-genericform.html:577, 602, 627, reso da pages/ui-elements-form.shtml.
Misurato dal DOM il 05/08 a 375·414·768·900·992·1100·1200·1400 (scansione pixel a 4x per il tratteggio): il componente qui modellato è lo strato .dragging-upload-percentage, 533×287 — fondo #F6F6F6, bordo 1px DELLO STESSO COLORE (invisibile a riposo, ma è lo strato che cambia all'hover), raggio 6,4 (0.4rem). Dentro, .dragging-upload-bordered: 2px dashed #0047BB, dash 6 / gap 4 (periodo 10,00 misurato — Chromium lo calcola, il kit non lo scrive), stesso raggio 6,4.
I due .p-3 sono DUE padding da 16 distinti, non uno da 32. Il ritmo verticale viene dai margini dei «p» (8 fra loro, e 8 anche sotto l'ultimo) più i .mt-4 da 24 sopra l'icona e sopra il bottone; l'immagine è 62×48 intrinseca, nessuna regola la dimensiona.
I 24 sotto e i 24 sopra l'intero blocco stanno su .dragging-upload e sono uno PADDING e uno MARGIN: fuori da questo componente.

Stati che il kit rende: default, hover (fondo E bordo 1px → #EEF0FF, cursor grab), uploading. Niente varia col breakpoint: zero regole @media toccano queste classi.
state=hover ha sostituito «dropping»: nel kit il secondo blocco «Rilascia qui il documento» è IDENTICO al primo al pixel (diff zero su 13 nodi × 40 proprietà) — è la copy del dragover, non uno stato, e nel kit non esiste nessun handler drag and drop.
state=uploading è reso da uno style INLINE nel markup (riga 628), non da una classe e non dal JS: linear-gradient(90deg, #eef0ff 54%, #f6f6f6 54%). Lo shorthand azzera anche il background-color, quindi la banda grigia viene dal secondo stop. Residuo dichiarato: il 54% del kit è del PADDING-BOX (287,74 su 533), qui è del box intero — 0,46px di differenza.
Rimosse il 05/08 le varianti success ed error: non esistono nel kit, provato per valore (i tre colori di stato compaiono su 213 elementi della stessa pagina e ZERO volte nei sottoalberi upload), per nome e per icona. Ciò che segue un upload riuscito è la ul.list-file fratella, cioè un altro componente da comporre.

@ancora sel=".dragging-upload" pagina="/pages/ui-elements-form.shtml"
(ancora SOLO-VETRINA: il kit non rende questo elemento in NESSUNA pagina di produzione.)

SPECIFICA ASSET — fonte ASSET-GRAFICI.md (lug-26; applicata il 09/08/2026).
Questa famiglia non è tra i componenti con specifica dimensionale/focus in ASSET-GRAFICI.md. Il main usa quindi un segnaposto di ruolo «grafica upload» senza contorno focus; l'asset reale va fornito dalla library esterna o resta un buco dichiarato.
Regola: il main porta il segnaposto; le immagini vere restano nelle istanze di esempio/pagina. Dove esiste, mostra-specifica è true sul main e false sulle istanze editoriali.

## abstract-search — `2960:29375`

[kit] blocco di intestazione della ricerca: .content.display-pop#content-main » .content-wrap » .container » .row » .col-md-10.col-md-push-1.col-structure » .row.mt-4.mt-sm-6 » (h2.h1.content-heading.text-center.mb-lg-3 + .col-sm-10.col-sm-push-1 » .form-group.form-searchbar). Markup: pages/posteit-area/cerca/cerca.shtml:60-92 e le altre cinque pagine del gruppo Cerca (cerca-mappa, cerca-mappa-risultati, cerca-risultati, cerca-risultati-luoghi, cerca-spedizioni). CSS: .form-searchbar core.css:5118-5145 (input h 60, bordo 1px #909194, raggio 30, padding 8/60/8/32; bottone assoluto right/top 4), .form-group core.css:4809 (padding-bottom 24), h1/h2 core.css:247-256 (margin 24/8), .mb-lg-3 core.css:4326 (16 a lg), .mt-4 core.css:1902 / .mt-sm-6 core.css:2904.

GEOMETRIA MISURATA DAL DOM (07/08, 6 pagine x 4 larghezze) — altezza del blocco .content: 182 (375) / 198 (768) / 200 (992) / 220 (1200). Le variante ci arrivano per somma di token: row/margin-top 24-40-40-40 + heading/margin-top 24 + titolo + heading/margin-bottom 8-8-8-16 + campo 60 + form/padding-bottom 24. Prima del 07/08 il componente aveva padding 80/80 fisso (280-292 di altezza) e nessun livello col-structure: titolo e campo erano larghi quanto il container.

ATTENZIONE AL MODO: a lg il titolo e' h1 con .display-pop, cioe' 48/56 (core.css:14383-14392). heading/extralarge risolve 48/56 solo con Typography Variant=pop: il set NON e' pinnato perche' un consumatore (assistenza-home.shtml) NON e' display-pop, quindi il pin va messo sull'istanza o sul frame di pagina. Senza pin il main rende 36/44 e 208 invece di 220 a lg.

DIVERGENZA NOTA: pages/posteit-area/assistenza/assistenza-home.shtml usa lo stesso blocco con h2 semplice (non .h1), col-sm-12 e col-sm-8 col-sm-push-2 — larghezze e tipografia diverse. Oggi non e' un asse; se serve, diventa una property.

COLLASSO DELL'ASSE breakpoint (28/08): 4 varianti → 1. Le quattro erano IDENTICHE — stessi 12 nodi, stesso layout, stesso stile di testo — e portavano gia' gli stessi legami sugli stessi nodi. A distinguerle c'era SOLO il pin del modo: ogni variante pinnava una banda e i legami risolvevano numeri diversi. L'asse era un'anteprima, non un modello.
Tolto il pin dalla variante superstite, l'istanza risolve al modo del frame che la contiene. Verificato sulle 24 istanze (6 pagine del gruppo Cerca x 4 bande): 414/768/1024/1200, col-structure 390 / 720 / 779,33 / 946, corpo del titolo 28 / 28 / 36 / 48 — identiche a quello che rendevano con le quattro varianti, e le 200 altezze ferme alla cifra.
Ripuliti nello stesso giro due residui che l'incoerenza fra sorelle aveva reso visibili: la `width` legata a tech/viewport/default-width sulla sola variante sm, e il minWidth letterale del text-field (336 / null / 642 / 776 fra le quattro), ridondante perche' col-field porta gia' il maxWidth legato.

⚠ La variante si chiama `breakpoint=responsive` e non ha sorelle: l'asse resta perche' Figma esige la sintassi chiave=valore sul nome di una variante — provato `responsive` nudo, e il set va in errore. Il valore dichiara che il componente vale a tutte le bande.

FONDO ASSENTE DI PROPOSITO (12/09, cancello visivo). Nel kit sotto questa fascia non dipinge niente: .content.display-pop, .content-wrap, .container, la .row e la colonna sono tutte trasparenti, e il fondo e quello del body (#FDFDFD). abstract-search non e una classe del kit, quindi il bianco legato a color/display/surface/default che stava qui non aveva ancora: tolto. Non rimettere un fill.

## square-control — `11753:16908`

Controllo selezionabile a tessera del kit Poste.it (.square-control). `state` descrive la resa default/selected; `ratio` segue aspect-ratio 4/3 oppure la classe .ratio-2-1; `selection` descrive la semantica HTML osservata (single=radio, multiple=checkbox). Matrice intenzionalmente sparsa: esistono solo 4-3/single e 2-1/multiple, le uniche che il kit rende.

MISURE DEL KIT (05/09, DOM di ui-elements-form a 414·768·1024·1334 — non ri-derivare).
Il bottone e' `width: 100%` con `aspect-ratio: 4/3` (o 2/1) e `min-height: 100px`: la sua ALTEZZA e' derivata dalla larghezza, che gliela da' la colonna Bootstrap. In Figma l'aspect-ratio non esiste, quindi l'altezza va scritta per banda sull'istanza — e sotto i 133,3 di larghezza (o 200 in ratio 2-1) vince il minimo, che qui e' `minHeight: 100`.

Anatomia, dall'interno: box-sizing BORDER-BOX (stroke INSIDE + strokesIncludedInLayout), bordo 1px #D8D8D8 a riposo e 2px #0047BB su selected, raggio 8, fondo #F2F8FF, padding 8. L'icona e' 22×22 (il markup le da' width/height 22 su un file svg da 24: si ridimensiona l'INCHIOSTRO, non solo la scatola) e sta in alto a sinistra del contenuto. L'etichetta e' in basso (`align-self: flex-end`) e comincia 2px dopo il bordo sinistro del contenuto, perche' nel kit e' un item di RIGA flex con `margin-left: -1.25rem` dopo un'icona da 22: in auto-layout e' un `itemSpacing` NEGATIVO (-20), non un secondo modello.
⚠ Il verticale NON si fa con VERTICAL + SPACE_BETWEEN: Figma non ha allineamento per singolo figlio (`layoutAlign` MIN/CENTER/MAX si scrive senza errore e rilegge INHERIT — no-op silenzioso), quindi l'etichetta e' FILL sui due assi con textAlignVertical BOTTOM.

TIPOGRAFIA. L'etichetta e' `body/medium/bold` — 16/24 peso 700 — perche' nel kit e' un label (peso bold da Bootstrap) sul corpo base, NON un h5: fino al 05/09 la famiglia legava la rampa heading/extrasmall (16/20 ls 0,17 semibold), cioe' il ruolo sbagliato.
Il colore e' `component/square-control/label-color` → nero PURO: `color: #000` su core.css:5607 e' l'unica occorrenza di #000 in tutto il foglio.

La larghezza finale e' responsabilita' della griglia contenitrice, non di una variante size. Etichetta, id e name restano dati di integrazione dell'istanza.

@ancora sel=".square-control.square-control-check" css="core.css:5586-5648" pagina="/pages/ui-elements-form.shtml"
(ancora SOLO-VETRINA: il kit non rende questo elemento in nessuna pagina di produzione.)
