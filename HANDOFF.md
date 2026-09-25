# Stato al 25/09 (giri 384 → 421) — stress test, «Composizione», descrizioni, e «senza detach»

> ⚠ **Questo cappello era fermo al 04/09.** Dal 10/09 la cronaca vive in `DIARIO.md` e le voci aperte in
> `RESIDUI.md` (CLAUDE.md, tabella in testa): qui sta solo lo stato per chi riparte, con i puntatori. Le sezioni
> sotto questa sono storia e **non descrivono lo stato di oggi**.

**Cancello** (204 bande su `Pages` `11039:77203`, quattro parti interlacciate, FNV-1a): **identico 4/4** a fine di ogni
giro, letto **dopo** un relayout forzato su un consumatore — `1451243761 · 3716707128 · 1553767267 · 3976820568`,
somme `207469.8377 · 158823.5955 · 156673.8374 · 155964.4236`. Storia in
`scratchpad/gate-provamatteo/after16/impronte.txt`. Gate Code Connect (`check_template_{enums,variants,names,props}`)
a zero, `tsc` pulito.

## Giro 412 (24/09) — pulizia generale, a resa invariata

Variabili senza consumatori censite sui quattro carrier (151 su 1084: quasi tutte scale, tabelle e motion);
**7 legate** ai nodi che le portavano a mano, **40 TEXT** stilati (la firma dei legami era già quella dello
stile), **8 letterali** legati al token che i fratelli del set usavano già, **21 anelli di focus** aggiunti
alle varianti `enabled` (§114). Cancello identico 4/4. Aperto: le cinque variabili e i due stili da
cancellare **se l'utente conferma** (RESIDUI §115-a), il resto in §115-b/c/d.

**Giro 413**: cancellate le sei variabili e i due stili confermati; §115 lavorata (lente 9,98, divisore della
barra `#222427`, traccia di `.user` `#E2E2E6`, `.component/message/body`, `form-row` legata). Aperte: quattro
variabili `⛔ DEPRECATA`, cancellate nel giro 414 (1075 variabili).

**Giro 414**: §116 chiusa — `tile-field` a 69 come il `.tile-wrap` del kit, 184 istanze su 184 invariate.

**Giro 415**: `bacheca` senza wrapper (le 24 `tile-field` portano il padding del `.tile-wrap` come in `conti` e
`carte`); `text-field` alla misura del kit sul prefisso (`phone-choice` 91,59) e sui centesimi (60).

**Giro 416**: chiuse tutte le voci dell'elenco qui sotto che non dipendono da una persona. L'addon di `text-field`
ha i tre colori del kit (`state=feedback`); in `box-message-rack-custom` c'è la moneta di libreria al posto del PNG
incollato; le chip di `cerca-mappa` sono su `button-group-chip`, e la fila è al box della colonna `p-0` (era +12).
Il censimento §72a-bis è verde. Nuova §117: la griglia `tech/grid/width/*` è arrotondata all'intero.

**Giro 417**: i 12 thread azionabili lavorati (11 dell'utente cancellati dopo il lavoro, 1 di un'altra persona con la
risposta); restano 23 thread altrui da spuntare dall'interfaccia. Nuove §118 (`content-showcase` e `content-campaign`
non reggono sotto md) e §119 (focus a 2,98 sul fondo pagina, decisione di palette).

**Giro 418**: chiuse §7 (doppione dello stepper), §46 (logo Mastercard all'inchiostro del kit), §50 (CTA secondarie di
a03/b01/b03/menu: etichetta, padding `responsive`, famiglia e colore del kit; `button-default_on-color` ha ora
`Padding=responsive`) e §115-b. **Pin di modo**: il pin della main si stampa sulle istanze nuove, quindi i pin di
presentazione stanno sui contenitori (`panel`, `.modal-header`, `accordion-header-pills`); **513 pin ridondanti** tolti
dalle 204 bande, zero cambi di modo risolto. CLAUDE.md corretto (§4 della regola sulle variabili).

**Giro 419**: prese le decisioni dell'utente (§119 al kit, gradiente dichiarato, DEM ripulita, sr-only non disegnati,
§117 in un giro dedicato). §118 chiusa: `content-showcase` e `content-campaign` hanno l'asse `breakpoint`, clonato
dalle bande di `brand`. §120: 89 istanze di `panel` ripuntate dai ghost al set vivo. **Resta aperto**: §117 (griglia ai
decimali, giro dedicato) e la pubblicazione, che è una decisione tua.

**Giro 420**: i 23 thread aperti sono tutti di un'altra persona, e la REST non li spunta né li cancella: su ognuno
c'è una risposta con **`CHIUDI2409`**, così si trovano con la ricerca del pannello commenti. PR #95 (giri 412-420)
mergiata.

**Giro 421 (25/09)**: §117 chiusa — 16 token md ai decimali che Chrome rende (griglia di 1/64), cancello identico 4/4
dopo relayout forzato su 163 legami. Trovato e sbloccato un `content-multiwrap` congelato `FIXED` su `scheda-default`
lg (+1, l'unico su 107). Tavola `Larghezza Contenuto` di Foundations rigenerata.

### Per chi riparte

- **Prossimo lavoro**: nessuna voce di resa aperta. La coda di modello qui sotto, a scelta dell'utente.
- **Decisioni dell'utente**: la pubblicazione (prima si rifà il censimento §72a-bis, verde il 24/09). I 23 thread
  `CHIUDI2409` sono stati spuntati dall'utente il 25/09, e i PR #94 e #96 mergiati lo stesso giorno.
- **Coda di modello, senza urgenza di resa**: §105 (stati d'interazione, costo misurato), §72 (stress test), §109
  (unione dei `box-message`, metà raggiungibile), §13 (strutture ripetute), §100/§101/§104 (valori senza carrier), §60
  (spaziature letterali: si legano quando la famiglia si riapre).
- ⚠ Molti titoli vecchi di `RESIDUI.md` non dicono «chiusa» ma lo sono nel corpo (§87, per esempio): si ri-censisce
  prima di eseguire.

## Due rami paralleli, uniti il 24/09

- **PR #91** (giri 393-406, 18-19/09, altra sessione): la pagina **«Composizione»** (come si compone ogni tipo di
  pagina, esempi in wireframe 1:4 col link alla pagina vera), `abstract-registrazione-prelogin` → **`abstract-funnel`**,
  le **descrizioni** di tutti i 222 set e delle 1087 variabili (archivio in `docs/descrizioni-archivio/`), le voci
  §112-§113 di RESIDUI. Cronaca in `DIARIO.md`, giri 393-406.
- **PR #92** (altra sessione): la segnalazione degli asset del flusso MFA in `SEGNALAZIONE-LIBRARY.md`.
- **PR #90** e il merge dei due (giri 384-392 e 407-411, questa sessione): la tabella qui sotto. ⚠ I giri 407-411
  sono nati come 393-397 e sono stati rinumerati al merge: i messaggi di commit tengono i numeri vecchi.

## Che cosa è stato fatto (PR #90)

| filone | esito | dove |
|---|---|---|
| stress sui **contenuti** (stringhe lunghe, testi che non crescono) | 7 prove reggono, difetti chiusi; 1616 TEXT censiti, 11 candidati, 1 corretto | RESIDUI §72z (α·β·γ·δ), §72z-sexies |
| stress sui **form** | `toggle-single` asse `width`, `button-group` slot unico (§72z-bis, §72z-γ), `form-row` a xs **per banda** (il kit non usa una soglia), pannello a xs `tone=xs-basic` + pin rimossi | §72z-octies, §72z-decies |
| **senza detach**: il campo di testo | `text-field` ha il **suffisso** (`has-suffix`), prefisso **esposto**, prefisso disabilitato sulle varianti disabled | §72z-undecies |
| **senza detach**: la cardinalità fissa | unico set sotto il massimo del kit: `button-group-chip` → **slot `Items`**, radice che ritaglia (`.scroll-content-x`), chip **pubblicate** (atom → building block) | §72z-duodecies |
| **senza detach**: le icone | niente slot (lo swap verso un componente locale funziona, provato); `Icon Type` su 4 set dove il kit varia l'icona; **preferiti misurati** su 16 property d'icona e 8 d'illustrazione | §72z-terdecies |
| property senza nodo (prerequisito della pubblicazione) | verde su 267 owner e 473 property, 17 page; §72a-bis **scritta** (prima era solo citata) | §72a-bis |

Sonde nuove in `tools/gate/`: `sonda_varianza_form.mjs`, `sonda_varianza_toggle.mjs`, `sonda_cardinalita.mjs`,
`sonda_varianza_icone.mjs`, `sonda_varianza_illustrazioni.mjs` (dati in `scratchpad/detach/`).

## Aperto, in ordine di utilità

1. ~~`cerca-mappa` composte a mano~~, ~~`ico-generic-patrimonio`~~, ~~`form-row` legata alla banda~~, ~~`text-field`~~:
   ✅ **fatte (giri 413-416)**. `ico-generic-patrimonio` ha un'equivalente di libreria; l'asset vero resta chiesto in
   `SEGNALAZIONE-LIBRARY.md` §20.
2. **§117 — la griglia `tech/grid/width/*` arrotondata all'intero** (sotto il mezzo pixel, 48 token, tutte le bande):
   la correzione è un giro a sé, con previsione e cancello.
3. **La pubblicazione** è una decisione umana. Il censimento §72a-bis è verde al 24/09 (267 owner, 479 property, 0
   senza nodo): va rifatto se prima della pubblicazione si toccano le property.

## Da sapere prima di ripartire

- **Sandbox** (`6650:2723`): due componenti di prova rimossi via script (`PROVA icona locale`, `PROVA illustrazione 40`)
  sono **ghost** senza istanze: `remove()` su un COMPONENT stacca, non cancella. Vanno eliminati dall'interfaccia.
- **File VOL** (`ACiK7RvHunsoWjugIcG0Gu`): le 22 ricomposizioni hanno **zero stacchi**, slot compresi; le 17 page
  originali dei colleghi sono al 36-40% di frame staccati. `detachedInfo` dice *dove*, non *perché*: il perché si
  legge dal kit.
- ⛔ Niente check-in periodici sui PR, niente pubblicazione in Figma, nessun token scritto nel repo.

---

# Stato al 04/09 (venticinquesimo giro) — i tre commenti dell'utente

Tre rilievi, e il terzo ha corretto una mia risposta sbagliata. Cancello **identico riga per
riga** al baseline dopo ognuno dei tre interventi (556 345,4052), zero stantie e zero sbordi.

| commento | esito |
|---|---|
| «sborda» (`carousel-services`) | il sample tray rendeva 13px di inchiostro sopra la scatola: le frecce sono `ABSOLUTE` a `y=−45` su ogni variante e la scatola di un set è l'unione delle **scatole** delle varianti, non dei loro render bounds. `paddingTop` 16 → **45**, con la ragione in descrizione |
| «riordinare» (`hero-intro`) | 18 varianti posate a coordinate su una griglia irregolare → griglia regolare (righe = concept, colonne = breakpoint); set 4175x7046 → **4175x4782**; catena di antenati `FIXED` portata a `HUG` (8841 → 4918); sezione `Abstract` da −87 di margine a `[70,40,40,40]` e fila ricollocata a gutter 76 |
| «sfondo pagine?» | **42 sezioni su 69 senza fondo** su canvas `#F5F5F5`, cioè senza perimetro visibile. 69 su 69 legate a `section/color/surface/default`; tre canvas anomali allineati a `#F5F5F5` |

⚠ **La lezione del giro: avevo risposto a un'altra domanda.** Alle 07:37 «mancano sfondi di
pagina», alle 18:25 la mia risposta sui sample tray, alle 20:56 **«continuo a non
vederli»**, alle 21:08 la domanda riformulata. La sequenza dei timestamp era la misura, e non
l'avevo letta. *Quando un rilievo torna riformulato, il sospettato non è il lavoro fatto: è che
risponda a un'altra domanda.*

⚠ E qui **la maggioranza numerica avrebbe dato la risposta sbagliata**: «senza fondo» era 42
contro 27, quindi il predicato «l'eccezione è il difetto» avrebbe ordinato di togliere il
bianco alle 27. A decidere è la funzione, e la generazione di riferimento è Foundations — le
sue dieci sezioni erano le uniche col fondo già **legato**.

**E un quarto rilievo, il giorno dopo**: *«a proposito di italianismi… "vassoi"…!»*. I 213 nodi
si chiamano `sample tray` — il nome era giusto — ma nella **prosa** li chiamavo «vassoio», un
calco di `tray` che in italiano non è nemmeno un termine di dominio: due vocabolari per la
stessa cosa. La regola del 03/09 si affina: **quando la prosa nomina un oggetto che nel sistema
ha un nome, usa quel nome.** Il censimento su quel predicato dà **sette** termini nella stessa
condizione (campione→`sample`, cartiglio→`caption`, pista→`track`, corsia→`lane`,
guscio→`shell`, binario→`rail`) e tre che invece **non hanno un nome** e restano italiani
(scacchiera, timbro, fascia). Corretto il caso nominato — 13 nodi, 6 variabili, 70 occorrenze
in 9 file — e riportati gli altri sei (~1200 occorrenze in diari datati) senza riscrittura
retroattiva.

---

# Stato al 03/09 (ventiquattresimo giro) — la coda dell'utente, chiusa in tre voci

Coda dell'utente: *«eliminiamo gli italianismi … assicuriamoci che non ci sia nessun valore
hard coded per gap, padding, ecc … assicuriamoci che non ci siano stili o variabili ridondanti
o che non ne vadano creati altri»*. **Tutte e tre chiuse**, col cancello identico alla cifra
dopo ognuna.

| voce | esito | diario |
|---|---|---|
| italianismi | **residuo 0** — 1106 nomi di layer, 8 set, 44 property, 4 valori d'asse, 7 variabili, 121 pill, 35 template | `vocabolario-nomi.md` |
| spaziature hard coded | **3053 legami** sul cartiglio + **540** sul prodotto; 102 rampe e 3622 senza precedente riportati, non scritti | `spaziature-legate.md` |
| ridondanza di token e stili | **4 rimozioni su 1063**: la ridondanza quasi non c'è, e la misura è il risultato | `censimento-token-stili.md` |

⚠ **La trappola del giro, e vale oltre questo lavoro: `setBoundVariable` su un nodo di una
MAIN cancella l'override che un'istanza porta su quel campo.** Costo misurato: 5 righe su 200,
su due schermate chiuse a Σ 0. Le altezze sono il rilevatore completo per i campi che
governano un'altezza; il residuo di larghezza va censito a parte (fatto: nessun padding, 222
`itemSpacing` su contenitori orizzontali in HUG, cinque nodi distinti con **un solo valore**
sulle 200 bande — un clobbering ne produrrebbe due). E la riparazione non è rimettere
l'override: due volte su due l'override mascherava un difetto della **main** contro il kit.

---

# Il ciclo per schermata è finito, gate visivi compresi

**Il ciclo per schermata è chiuso su 48 schermate su 48.** `classifica.py --form` dà Σ 0 o un
residuo dichiarato su tutte: la peggiore è `vol-01` a **3,63** (−0,91 alle quattro bande, causa
scritta), poi `conti` 2,06 e `carte` 2,00 (il debito dell'atomo `pagination`, dichiarato nel
componente), `appuntamenti-home` 1,81 (l'equalizzazione di `doEqualize`), `assistenza-home`
1,57. Restano `menu` e `menu-detail`, tagliate al viewport di proposito e fuori classifica.
`banner` è uscita dalla page il 03/09 (sottoinsieme proprio di `home`).

**Le tre schermate col cancello visivo EREDITATO sono state eseguite tutte e tre**: `landing` e
`premium` il 03/09 (sei correzioni), `scheda-default` lo stesso giorno (sette). `SENZA_GATE` è
ora vuoto, e la tavola STATO dice **48 chiuse verificate · 0 gate da rivalidare · 0 in corso ·
0 da fare · 2 tagliate**, coi 54 marcatori di gruppo sulla page che concordano (48 ✅ · 2 ✂ ·
4 ⬜, che sono i drawer e non sono schermate del ciclo).

**Cancello delle 200 altezze: `556 345,4052`** — 167 650,6424 · 130 525,0096 · 129 174,3335 ·
128 995,4197, verificato **riga per riga** contro
`scratchpad/ciclo-schermate/grezzo/parti/p{0..3}.txt` dopo ogni scrittura; zero stantie e zero
sbordi.

> ⚠ **Il totale non è il cancello: lo è l'insieme delle righe che non devono muoversi.** Tre
> righe si sono mosse una volta mentre la somma di parte restava identica alla cifra, perché
> si annullavano dentro la stessa parte. Il confronto che tiene è `diff` su TSV ordinati.

> ⚠ **L'FNV per parte è sensibile all'ORDINE di camminata, la somma no.** Il 02/09 le quattro
> somme combaciavano e due impronte no: il diff ordinato dice che righe e valori sono
> identici e a divergere è solo la posizione di `a05` e `b04` nella camminata. Confrontare
> l'impronta è più forte della somma, ma va letto sapendo che un riordino del canvas la muove.

## Il giro in corso: raffinamento dei componenti

Direttiva dell'utente: *«no annidamenti inutili — ad es. ci sono spesso degli slot che hanno un
padre inutile — componentizzazione delle strutture ripetute in modo flessibile (con slot)»*,
confrontando sempre col kit per la resa.

**Chiuso in questo giro** (diari in `scratchpad/`):

| | |
|---|---|
| involucri monofiglio | **47 sciolti**, a resa invariata — `involucro-slot-hero-intro.md` |
| componenti scollegati | **59 → 0** — `componenti-scollegati.md`, `famiglia-navbar-object.md` |
| `navbar-object` | da **0 a 480** istanze, asse `icona`, verifica per **x** contro il DOM |
| `building-block-title-link` | famiglia nuova per l'`a` dentro `h3.cards-text-heading` |
| `Is Link` | ripristinata sui **cinque** set che i template leggono |

## Aperte — la raccolta è UNA, e sta in [`RESIDUI.md`](RESIDUI.md)

Fino al 04/09 le voci aperte vivevano sparse fra le code dei giri in `CLAUDE.md`, questa
sezione e i diari in `scratchpad/`. Il costo si è misurato raccogliendole: **25 voci si
dichiaravano aperte in `CLAUDE.md` e sei erano già state chiuse dai giri successivi**, senza
che niente lo dicesse — e una lista che contiene lavori già fatti costa un giro a chi la
esegue.

Ora la lista è una sola: **27 residui vivi**, ognuno con la misura, dove sta la prova e cosa
serve per chiuderlo, più le otto voci **chiuse** che i diari dichiaravano aperte.

| | n | |
|---|---:|---|
| 🔴 resa, misura pronta | 5 | `button-default` (tre padding, 133 istanze sbagliate), `outcome` xs, separatore breadcrumb (34 schermate), pista `slick-list` (due modi), marchio del footer a xs (50 pagine) |
| 🟡 chiedono misura kit-side o una decisione | 9 | 3622 spaziature senza precedente, ~1300 `col-*` con la larghezza a mano, 25 rampe `utility/spacing/*` da cablare, lo SLOT al primo livello (744 consumatori) |
| ⚪ coerenza e debito dichiarato | 13 | descrizioni degli stili, dump Code Connect, i sei italianismi della prosa, Motion |

Restano **archivi separati**, e lo smistamento è una regola: difetto del **kit** in
[`CENSIMENTO.md`](CENSIMENTO.md) (29 voci), buco della **library** in
[`SEGNALAZIONE-LIBRARY.md`](SEGNALAZIONE-LIBRARY.md), commenti su Figma (95 aperte, 44 senza
risposta, **tutte del 2024-2025**: zero thread del 2026 è muto).

⚠ **Prima di eseguire una voce, ri-censirla.** Su venticinque, sei volte il numero era vecchio
e due volte cambiava la causa.

## Difetti del kit trovati e archiviati

`CENSIMENTO.md` §«Difetti del kit da segnalare al team» è a **29 voci**. L'ultima: la stessa
classe `.navbar-object` rende **44** su `<button>` e **47** su `<a>`, perché sull'anchor vincono
`.nav > li > a` di Bootstrap e `#content-navbar .navbar-nav > li > a:not(.btn-link)`
(`core.css:8508`) — e lo spazio bianco fra i due `<span>` del markup diventa ~4px veri.

# Passaggio di consegne

## Stato al 29/08 (ventesimo giro) — `b02`, `b03`, `b04` chiuse, e la property cablata su una variante su venti

**Tavola STATO: 43 chiuse verificate · 3 gate da rivalidare · 3 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052**, quattro parti identiche alla cifra dopo ogni passo.

| schermata | Σ | blocchi 8×8 | correzioni |
|---|---|---|---|
| `b02` | 0 | 13,36 / 9,07 / 9,21 / 8,83 % | **nessuna** — i suoi difetti li aveva chiusi `b01` |
| `b03` | 0 | 12,66 / 7,98 / 9,20 / 7,55 % | **nessuna** |
| `b04` | 0 | 15,21 / 9,32 / 11,31 / 10,60 % | la banda della variante, e la riga `col-md-8` di `elenco-np` |

**Il difetto di `b04`, che è di famiglia.** Il frame `b04 — md` montava
`template=boxed, breakpoint=**lg**` mentre l'hero accanto montava `md`. Censito sui 48 frame
concept: **sei** casi, tutti a md e tutti sulle Concept B. Era **inerte** — il pin del modo sta
sulla main e l'istanza risolve al modo del proprio contesto (`Box.maxWidth` legge 444,6 e non
541,8) — ma correggerlo ha scoperto che su **`elenco-np` le due varianti non erano
equivalenti**: `lg` aveva un `FRAME row` con dentro lo slot `Voci` e un `col-md-4 (vuota)`
(1px, `width` legata a `price-width`, `visible` cablato sulla BOOLEAN **`list-col-md-8`**),
`md` no. Portando `b02 — md` a `md` la pagina è **scesa di 24**.

Il kit dice che servono tutte e due: `a02` ha la lista `col-xs-12` (piena), `b02`
`col-xs-12 **col-md-8**`. Due consumatori dello stesso template che divergono da md, che è
esattamente il caso per cui la BOOLEAN esiste — ed era cablata su **una variante su venti**.
`b02` rendeva giusto **montando la variante sbagliata**. Costruita la riga su `elenco-np, md`
(il `col` nasce spento e la property ha default `false`, quindi `a02` non si muove di un
pixel): `b02 — md` torna a 1979,1875 con `Voci` a 350,60 contro i 350,88 del kit.

⚠ **Il censimento della banda accusava altri dodici casi che sono CORRETTI**: il `footer` a lg
monta `breakpoint=md` e il suo asse ha **tre soli valori**, quindi `md` copre md *e* lg. È
l'errore contro cui la regola del 06/08 mette in guardia — *confronta i tagli, non le
etichette* — e il predicato «la banda del frame deve comparire nel nome della variante» non
conosce la partizione dell'asse.

Diari: [`b02`](scratchpad/schermata-b02.md) · [`b03`](scratchpad/schermata-b03.md) ·
[`b04`](scratchpad/schermata-b04.md).

**La prossima è `b05`**, l'ultima delle Concept B, e ha un lavoro suo: non è della famiglia
limitless (v. il giro di `b01`) — le serve `content-abstract-promo-01` (940×471) e la scatola
della foto a 938×470, che **non si scrive dall'istanza**.


## Stato al 29/08 (diciannovesimo giro) — `b01` chiusa, e due difetti di FAMIGLIA

**Tavola STATO: 40 chiuse verificate · 3 gate da rivalidare · 6 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052**, zero stantie e zero sbordi — identica alla cifra
dopo entrambe le correzioni.

Σ era **0** dai numeri (2261 · 1809 · 1979,1875 · 2034, il kit alla cifra); mancava il gate.
Blocchi 8×8 **13,93 / 14,28 / 16,28 / 8,49 % → 13,41 / 8,14 / 8,87 / 8,49 %**.

| difetto | raggio d'azione |
|---|---|
| la `<picture>` di Concept B cambia **file** col breakpoint e la partizione è **`xs \| sm-md \| lg`**; Figma ne portava due (`xs \| sm-md-lg`) e a sm e md dipingeva la fotografia di lg | **2 main**, propagate a 24 frame su 24 (b01 b02 b03 b04 b05 menu) |
| la **mezzaluna a xs**: `concept-b` porta gli stessi due pseudo di `concept-a.mode-promo` (`core.css:13012-13039`, blocco condiviso; l'unica differenza è `bottom: 0` contro 24). Figma aveva un'approssimazione 375×120 piatta | **1 variante** della main, 5 pagine b + menu |

I due `content-abstract-limitless{,-sm}-02` hanno la **stessa scatola 580×470** e sono due
fotografie diverse: si distinguono solo campionando il reso, e nessun censimento sulle
scatole poteva vederlo. La sagoma è stata ricostruita **dalla formula** (il `d` ha 1410
vertici e 19.937 caratteri, oltre il limite di `use_figma`): profilo identico al kit
**13 colonne su 13 con |Δ| ≤ 1**, e **9 su 9** su ciascuna delle altre quattro pagine b.

Diario: [`scratchpad/schermata-b01.md`](scratchpad/schermata-b01.md).

⚠ **Aperta per il giro di `b05`.** Quella pagina **non è della famiglia limitless**: il kit le
dà `content-abstract-promo-01` (**940×471**) da sm e `-promo-xs-01` (767×271) a xs, con la
scatola della foto a **938×470 / 738,42×370 / 764,16×270** contro i 580×470 di Figma. Le due
schede sono già nella page `Asset` (cascata al 2º gradino) e il **fill** si può correggere per
istanza; la **scatola no** — prova controllata su `b05 — md`:
`resizeWithoutConstraints(938, 470)` → `err=nessuno`, rilettura **580**, il no-op silenzioso
della struttura interna di un'istanza. Il carrier naturale è un valore **`concept = b-promo`**
sul set `hero/intro` (4 varianti), perché il kit marca `b05` `concept-b mode-promo`.

**La prossima è `b02`**, che condivide tutto con `b01` e ha già ricevuto entrambe le
correzioni: le resta il solo cancello visivo.


## Stato al 29/08 (diciottesimo giro) — `assistenza-recupero-credenziali` chiusa

**Tavola STATO: 39 chiuse verificate · 3 gate da rivalidare · 7 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052**, zero stantie — identica alla cifra dopo ognuno dei
sei interventi.

Σ era **0** dai numeri (1441 · 979 · 1022 · 1050). Blocchi 8×8 **18,53 / 14,05 / 10,94 /
9,94 % → 9,11 / 7,96 / 7,09 / 6,54 %**.

| difetto | raggio d'azione |
|---|---|
| **due coppie di errori che si compensano** — nella card `wrap.paddingTop` 16 invece di 24 contro un bottone `Size=default` (52) invece di `.btn-xs` (36); nella pillola il contenitore dei testi con `gap 16 / pb 0` invece di `8 / 8` | 8 card + 4 pillole, tutte di pagina |
| il **contenuto di default dello SLOT**: due bottoni mai autorati dove il kit ne ha uno («Prosegui») | 8 CTA |
| l'**icona**: il kit carica `ico-generic-placeholder` — il SUO segnaposto — e Figma montava `Badge-80x80/Prodotti Type=Luce` | 8 nodi, cascata chiusa al 2º gradino |
| l'**hero a sinistra a xs**: `concept-app` batte il `center` di `#content-abstract` | override d'istanza, 1 pagina su 10 consumatori |
| «Poste Business» come **link inline** | 4 nodi |

⚠ **Il frame `lg` di questa pagina è largo 1200, non 1334** — come altri nove
(`assistenza-*`, `cerca*`, `login`). `kit-altezze.tsv` ha **210 righe** perché per quelle il
kit è misurato a entrambe le larghezze: il gate va eseguito contro lo scatto a **1200**, che
la corsa di default di `scatta_pagine.mjs` non produce.

Diario:
[`scratchpad/schermata-assistenza-recupero-credenziali.md`](scratchpad/schermata-assistenza-recupero-credenziali.md).

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione.

### Il prossimo lavoro

1. **Le 7 `⬜`**, per grappolo: `b01`–`b05`, `cerca-risultati-luoghi`, `hub-scheda` — tutte a
   Σ 0 sui numeri, manca il cancello visivo. ⚠ **Nei Concept B manca il pattern dietro al
   soggetto** (rilievo dell'utente, 29/08): misura di partenza e i tre controlli che restano
   in [`scratchpad/concept-b-pattern.md`](scratchpad/concept-b-pattern.md) — si chiude in
   questa fascia.
2. **Le 3 `✅⚠`** — `scheda-default`, `landing`, `premium` — gate ereditato, non eseguito.
3. ⚠ **Il marchio del footer a xs** rende 117 di inchiostro contro i 124 del kit, su tutte e
   50 le pagine (aperta dal 21/08).
4. ⚠ **12 sottolineature di nodo intero** sono ancora a `textDecorationOffset: AUTO`:
   appartengono a componenti (`link/default` e sorelle) e vanno calibrate al loro tier.
5. ⚠ **`b04 — md` monta `template=boxed, breakpoint=lg`** invece di `md`: da guardare nel
   giro di `b04`.


## Stato al 28/08 (diciassettesimo giro) — `a06` chiusa

**Tavola STATO: 38 chiuse verificate · 3 gate da rivalidare · 8 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052**, zero stantie e zero sbordi — identica alla cifra
dopo ognuno dei quattro interventi. I due portatori dello stato (tavola e marcatore del
gruppo) sono stati **riallineati dagli stessi insiemi**: divergevano su 11 schermate.

`a06` era a Σ 0 sui numeri (2335 · 1889 · 2025,1875 · 2080, il kit alla cifra). Blocchi 8×8
**14,40 / 8,39 / 9,03 / 8,83 % → 13,11 / 8,32 / 8,92 / 8,75 %**.

| difetto | raggio d'azione |
|---|---|
| a xs l'**`h1` non dipingeva**: `itemReverseZIndex: true` sul `row` faceva dipingere `col-picture` per ultima | 1 variante di `hero/intro` (l'unica delle 14 fuori riga), consumatore `a06 xs` |
| la **sagoma di `mode-promo`** aveva il fondo piatto a 433 e l'arco 8px più basso — ricalcolata dalla formula del kit | `a06 xs` |
| il **prezzo nero** dove `.text-emphasis` lo vuole blu (`color=accent`, asse già esistente) | 4 istanze |
| **md e lg portavano il contenuto di default** dell'advantage (`Advantage · 7 · ,00`) | 8 TEXT |
| `h2.content-heading.text-left.text-sm-center` **CENTER a xs** dove il kit dà LEFT | `a06` + **`a05`**, trovata dal censimento delle 20 occorrenze su 13 pagine |

La sagoma: il bianco visibile è **l'ombra traslata meno la figura**, e il blocco contenitore
non è `.picture-wrap` (`static`) ma `.abstract-wrap`. Formula e controllo in
`scratchpad/calcola-mode-promo.py` — 11 colonne su 13 esatte contro il kit. La forma **non è
invariante di scala** (gli offset delle ombre sono assoluti, larghezza e raggi percentuali):
i valori sulla main sono quelli di pagina divisi per `390/351`, così lo `SCALE` li riporta
esatti alla banda che il cancello confronta.

Diari: [`scratchpad/schermata-a06.md`](scratchpad/schermata-a06.md) e il §5 di
[`scratchpad/schermata-a05.md`](scratchpad/schermata-a05.md).

### Il prossimo lavoro

1. **Le 8 `⬜`**, per grappolo: `b01`–`b05`, `cerca-risultati-luoghi`, `hub-scheda`,
   `assistenza-recupero-credenziali` — tutte a Σ 0 sui numeri, manca il cancello visivo.
2. **Le 3 `✅⚠`** — `scheda-default`, `landing`, `premium` — gate ereditato, non eseguito.
3. ⚠ **Il marchio del footer a xs** rende 117 di inchiostro contro i 124 del kit, su tutte e
   50 le pagine (aperta dal 21/08).
4. ⚠ **12 sottolineature di nodo intero** sono ancora a `textDecorationOffset: AUTO`:
   appartengono a componenti (`link/default` e sorelle) e vanno calibrate al loro tier.
5. ⚠ **`b04 — md` monta `template=boxed, breakpoint=lg`** invece di `md` (rilievo del giro su
   `a05`): da guardare nel giro di `b04`.
6. ⚠ **Nei Concept B manca il pattern dietro al soggetto** (rilievo dell'utente, 29/08).
   Tutte e cinque le pagine hanno nel markup **tre** cose distinte — il fondo
   `bg-color-custom-0N`, il `picture-pattern pattern-0N` **dietro al soggetto** e
   l'`animation-0N-objgroup` (le bolle). Misura di partenza, censimento del markup e i tre
   controlli che restano in
   [`scratchpad/concept-b-pattern.md`](scratchpad/concept-b-pattern.md); si chiude nel giro
   della fascia `b01`–`b05`, che sono le prossime ⬜.


## Stato al 28/08 (sedicesimo giro) — `a05` chiusa

**Tavola STATO: 37 chiuse verificate · 3 gate da rivalidare · 9 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052**, zero sbordi — identica alla cifra dopo ognuna delle
tre correzioni.

`a05` era a Σ 0 sui numeri. Blocchi 8×8 **12,39 / 8,59 / 9,57 / 8,13 % → 11,62 / 7,67 /
9,05 / 7,64 %**.

| difetto | raggio d'azione |
|---|---|
| l'asse **`value-emphasis`** del set boxed esisteva, rendeva il blu giusto e aveva **0 consumatori su 84 istanze** | 12 istanze (a05 è l'unica pagina con `.text-emphasis` sui valori) |
| contenuto dei box e nota (il `<br>` come **U+2028**) | a05 |
| la nota **8px più in basso** con l'altezza del blocco esatta — due errori che si compensano | main `template=boxed`, **7 pagine** |

Sulla nota: `Box.paddingBottom` 8 + `nota-wrap.paddingTop` 16 dove il kit dà 8 + 8, con il
`btn-container` che ne aveva 8 in meno — quindi il **bottone era al posto giusto** e il totale
pure. A xs era già corretto perché lo stesso totale era portato da un nodo diverso.

Diario: [`scratchpad/schermata-a05.md`](scratchpad/schermata-a05.md).

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione.

### Il prossimo lavoro

1. **Le 9 `⬜`**, per grappolo: `a06`, `b01`–`b05`, `cerca-risultati-luoghi`, `hub-scheda`,
   `assistenza-recupero-credenziali` — tutte a Σ 0 sui numeri, manca il cancello visivo.
2. **Le 3 `✅⚠`** — `scheda-default`, `landing`, `premium` — gate ereditato, non eseguito.
3. ⚠ **`b04 — md` monta `template=boxed, breakpoint=lg`** invece di `md`: da guardare nel giro
   di `b04`.
4. ⚠ Restano **12 sottolineature di nodo intero** con offset `AUTO`: sono di componente e
   vanno calibrate al loro tier.

---

## Stato al 28/08 (quindicesimo giro) — `a04` chiusa, e due difetti di sistema

**Tavola STATO: 36 chiuse verificate · 3 gate da rivalidare · 10 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052**, zero sbordi — **identica alla cifra** dopo ognuna
delle tre correzioni.

`a04` era a Σ 0 sui numeri e mancava il cancello visivo. Blocchi 8×8
**12,13 / 8,80 / 8,64 / 8,59 % → 11,58 / 8,03 / 8,64 / 8,43 %**. Tre difetti, e **due sono di
sistema**:

| difetto | raggio d'azione |
|---|---|
| `h2.content-heading.text-left.text-sm-center` centrata a xs dove il kit dà **left** | 1 nodo |
| **38 nodi `onda` su 80** con la larghezza di un'altra banda (da 96 a 1602 su frame 768/1334) | **9 pagine** |
| **132 segmenti `UNDERLINE` inline su 92 nodi** con `textDecorationOffset: AUTO`, che disegna il filo **2px più in basso** di Chromium | **17 pagine** |

Sull'onda, il sintomo visibile — «la foto dell'hero sborda sul blocco successivo» — **non era
l'ordine di disegno**: in Figma `hero/intro` è l'indice 0 e `content-main` l'indice 1, quindi
l'onda dipinge sopra per costruzione, e se la foto si vedeva è perché l'onda non arrivava fin
lì. Il componente è corretto (rettangolo 3300×100 con vincolo `CENTER`, che si ricentra da
sé): a sbagliare era la **larghezza scritta sull'istanza**, e il contenuto veniva centrato con
precisione sul numero sbagliato.

Sulla sottolineatura, la calibrazione **si misura sul render**: `1 PIXELS` porta il filo a
1026 con 143 pixel in entrambi, e vale per tutte e due le taglie in gioco (16/24 e 18/26).

Diario: [`scratchpad/schermata-a04.md`](scratchpad/schermata-a04.md).

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione.

### Il prossimo lavoro

1. **Le 10 `⬜`**, per grappolo (`python3 tools/gate/classifica.py --grappolo`): **tutte a
   Σ 0 sui numeri** — manca il **cancello visivo**. In testa `a05`, poi `a06`, `b01`–`b05`,
   `cerca-risultati-luoghi`, `hub-scheda`, `assistenza-recupero-credenziali`.
2. **Le 3 `✅⚠`** — `scheda-default`, `landing`, `premium` — hanno il cancello visivo
   **ereditato**, non eseguito.
3. ⚠ Restano **12 sottolineature di nodo intero** con offset `AUTO` sulle 200 bande: sono di
   componente (`link/default` e sorelle) e vanno calibrate al loro tier, con la loro taglia.

---

## Stato al 28/08 (quattordicesimo giro) — `a03` chiusa

**Tavola STATO: 35 chiuse verificate · 3 gate da rivalidare · 11 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052** (parti 167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197), zero sbordi — **identica alla cifra** dopo ognuna delle due correzioni.

`a03` era a Σ 0 sui numeri e riaperta per il solo cancello visivo. Blocchi 8×8
**12,69 / 8,96 / 9,48 / 8,37 % → 12,05 / 8,50 / 9,07 / 8,06 %**. Due difetti, tutti e due a
zero pixel di altezza:

| difetto | raggio d'azione |
|---|---|
| lo **slack del `min-height: 46`** della riga tabella spartito fra sopra e sotto, dove nel kit (`display: block`) cade tutto sotto | main `type=1-row` → `a03` e `b03`, 8 righe |
| il filetto legato a **`color/interaction/default/border/neutral`** (#1A1C1E, ruolo di bordo interattivo) dove l'ancora dà **#C6C6C9** | main + 8 override su `b03` |

E il filetto ha due valori per un fatto del kit: `b03` è `mode-light` (`core.css:2599`) e
rende #1A1C1E, `a03` non ha classe di modo e rende #C6C6C9, **con markup identico riga per
riga**. Creato `component/advantage-detail-spec/border-color-mode-light`; la main porta il
caso base, l'istanza la sovrascrittura. **Non** è esprimibile con la collection `Theme`: gli
stati del kit sono **tre** e i modi sono **due**.

Residui dichiarati, nessuno di questa schermata: il grigio **deliberato** di «Crescere
sostenibili» (114 blocchi su 1819 a xs, il 6 % da solo), il **marchio del footer a xs** a 117
contro i 124 del kit (voce aperta dal 21/08 su tutte e 50 le pagine), e l'antialiasing
sub-pixel del kit contro quello in scala di grigi di Figma.

Diario: [`scratchpad/schermata-a03.md`](scratchpad/schermata-a03.md).

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione, quindi i
commenti aperti non si leggono.

### Il prossimo lavoro

1. **Le 11 `⬜`**, per grappolo (`python3 tools/gate/classifica.py --grappolo`): **tutte a
   Σ 0 sui numeri** — manca il **cancello visivo**. In testa `a04`, poi `a05`, `a06`,
   `b01`–`b05`, `cerca-risultati-luoghi`, `hub-scheda`,
   `assistenza-recupero-credenziali`.
2. **Le 3 `✅⚠`** — `scheda-default`, `landing`, `premium` — hanno il cancello visivo
   **ereditato**, non eseguito.

---

## Stato al 28/08 (tredicesimo giro) — `a02` chiusa

**Tavola STATO: 34 chiuse verificate · 3 gate da rivalidare · 12 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052** (parti 167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197), `ok: true`, zero stantie e zero sbordi — **identica alla cifra** dopo ognuno
dei quattro interventi.

`a02` è la schermata più pulita del ciclo: blocchi 8×8 **3,12 / 1,84 / 2,70 / 2,44 %**. Tre
difetti, tutti a zero pixel:

| difetto | raggio d'azione |
|---|---|
| la prima voce di `.list-check` rendeva **una riga dove il kit ne fa due** (`Content` `FIXED 24` che ritaglia un TEXT da 48, più un a capo forzato nella stringa) | `a02` lg + 4 override inerti a sm |
| il morsetto del breadcrumb stava sulla **radice** invece che sullo **span** | main → **17 istanze md** corrette da sé |
| `trim=clamp` a lg, dove `-md-trim-b` è in **banda chiusa 992–1199** | **16 frame lg** |

Tolti anche i quattro `__backup content-main · offerta errata` (spenti, su a02), che avevano
già fatto rispondere il falso a un censimento.

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione, quindi i
commenti aperti non si leggono.

### Il prossimo lavoro

1. **Le 12 `⬜`**, per grappolo (`python3 tools/gate/classifica.py --grappolo`): **tutte a
   Σ 0 sui numeri** — manca il **cancello visivo**. In testa `a03`, poi `a04`–`a06`,
   `b01`–`b05`, `cerca-risultati-luoghi`, `hub-scheda`,
   `assistenza-recupero-credenziali`.
2. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo **ereditato**,
   non eseguito.
3. ⚠ **`brand` (chiusa) ha sei voci di lista ritagliate**, xs ×2 · sm ×2 · md ×2, con la
   firma di a02 — ma la causa a monte è una **larghezza**: il TEXT è 331 dove il kit dà
   **356,83**, quindi va a capo dove il kit non lo manda; il ritaglio nasconde la
   conseguenza e la pagina torna. Kit: `li` **32 su tutte e sei a sm**, 56 su due a xs, 56
   su quattro a md, 34 a lg.
4. ⚠ **Il separatore del breadcrumb, su 34 schermate**: kit `/` **12,78** e `→` ~18,9 con
   **4,5** di whitespace fra i `li`; Figma `wrap` **16** e **23** con `itemSpacing` **0**. A
   lg la terza voce parte a 294 dove il kit la mette a 297,95. Correzione di famiglia, solo
   orizzontale — chiede la misura del `→`.
5. ⚠ **La pista `slick-list`: tre convenzioni** — misurata e non eseguita. Per decisione
   dell'utente: prima si misura il **+8 a xs** che non ha ancora una causa, poi si decide.
6. **Architettura §2 e §3** contro i template Code Connect, e le 2646 spaziature del piano
   letterali.
7. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni
   **Motion** di Foundations.
8. Aperta e misurata: i **5 `Close button` dei modali** legati a `color/text/hint`
   (`CENSIMENTO.md` 27).
9. `copertura_cc.mjs`: **10 componenti produttivi scoperti** e 1 template orfano.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.
⚠ Il token Figma si passa in ambiente alla singola chiamata, mai su file tracciato.


## Stato al 28/08 (dodicesimo giro) — `a01` chiusa

**Tavola STATO: 33 chiuse verificate · 3 gate da rivalidare · 13 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052** (parti 167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197), `ok: true`, zero stantie e zero sbordi — **identica alla cifra** prima e dopo
il giro.

`a01` era a Σ 0 sui numeri e restava `⬜` perché il gate visivo non era stato eseguito.
Eseguito alle quattro bande (blocchi 8×8 **12,02 / 9,28 / 9,00 / 8,73 %**), ha trovato due
difetti di **contenuto**, tutti e due a zero pixel:

| difetto | raggio d'azione |
|---|---|
| etichetta CTA dell'hero: «Acquista online» dove il kit dice **«Spedisci online»** | `a01`, `a02`, `a06` (12 bande); censite tutte e 11 le concept, verificate 44 frame su 44 |
| i tre link inline di `pills-light-description-02.html` resi come testo corrente | **9 pagine su 11** × 4 bande = 36 frame, 3 tocchi ciascuno |

Il modello non andava progettato: `a03`, `gamma` e `scheda-default` lo avevano già — e le
ultime due consumano un include **diverso** (`description-01`) con le stesse frasi, quindi un
grep sul solo `-02` ne perdeva due, entrambe schermate chiuse.

### Il prossimo lavoro

1. **Le 13 `⬜`**, per grappolo (`python3 tools/gate/classifica.py --grappolo`): **tutte a
   Σ 0 sui numeri** — quello che manca è il **cancello visivo**, passi 4 e 5. In testa
   `a02`, poi il resto della fascia concept (`a03`–`a06`, `b01`–`b05`),
   `cerca-risultati-luoghi`, `hub-scheda`, `assistenza-recupero-credenziali`.
   ⚠ Su `a02`, aperta e misurata: porta le tre frasi dei link in Figma e nel kit **non ha
   nessuno dei tre include**. I due TEXT hanno `absoluteRenderBounds === null` (un antenato è
   spento), quindi non rendono e il suo Σ 0 è intatto — è materiale morto dentro un
   `main-pills` invisibile, da togliere in quel giro.
2. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo **ereditato**,
   non eseguito.
3. ⚠ **La pista `slick-list`: tre convenzioni** — misurata e **non eseguita**, con la ragione
   (v. quarto giro, più sotto). Per decisione dell'utente: prima si misura il **+8 a xs**
   che non ha ancora una causa, poi si decide.
4. **Architettura §2 e §3** contro i template Code Connect, e le 2646 spaziature del piano
   letterali. (§6 naming: **fatto** — i cinque file di `code-connect/action/` rinominati e
   allineati.)
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni
   **Motion** di Foundations.
6. Aperta e misurata: i **5 `Close button` dei modali** legati a `color/text/hint` — altra
   ancora, e nel kit quel glifo rende al **nero di default dell'UA** (`CENSIMENTO.md` 27).
7. `copertura_cc.mjs` riporta **10 componenti produttivi scoperti** (le schede nuove della
   page `Asset` e i componenti di `Extra`) e 1 template orfano — rilevato, non chiuso.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.
⚠ Il token Figma si passa in ambiente alla singola chiamata, mai su file tracciato.


## Stato al 28/08 (undicesimo giro) — `bacheca-messaggio` chiusa

**Tavola STATO: 32 chiuse verificate · 3 gate da rivalidare · 14 da fare · 1 tagliata.**
Base delle 200 altezze: **555.590,4052** (parti 167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197), `ok: true`, zero stantie e zero sbordi.

I tre giri di oggi, tutti a **zero pixel di altezza**:

| giro | schermata | che cosa ha trovato il gate |
|---|---|---|
| 9 | archivio | dodici difetti del kit che vivevano solo in prosa dentro `CLAUDE.md` → `CENSIMENTO.md` 15-26 |
| 10 | `appuntamenti-home` | icone della card ufficio (token di TESTO su un VECTOR, passo 28 contro 38,5); avatar del consulente (equivalente di libreria 56×56 contro `ico-consulente` 51×51); titolo del blocco assistenza 8px più in basso — ricetta di `.content-multiwrap-PATTERN` su un multiwrap che non lo è, corretta anche su `landing` e `premium` |
| 11 | `bacheca-messaggio` | il `.btn-container` del DEM allineato a sinistra dove `btn-container-center` centra |

### Il prossimo lavoro

1. **Le 14 `⬜`**, per grappolo (`python3 tools/gate/classifica.py --grappolo`): **tutte a
   Σ 0 sui numeri** — quello che manca è il **cancello visivo**, passi 4 e 5. In testa
   `a01`, poi il resto della fascia concept (`a02`–`a06`, `b01`–`b05`),
   `cerca-risultati-luoghi`, `hub-scheda`, `assistenza-recupero-credenziali`.
2. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo **ereditato**,
   non eseguito.
3. ⚠ **La pista `slick-list`: tre convenzioni** — misurata e **non eseguita**, con la ragione
   (v. quarto giro, più sotto).
4. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni
   **Motion** di Foundations.
6. Aperta e misurata: i **5 `Close button` dei modali** legati a `color/text/hint` — altra
   ancora, e nel kit quel glifo rende al **nero di default dell'UA** (`CENSIMENTO.md` 27).

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.
⚠ Il token Figma si passa in ambiente alla singola chiamata, mai su file tracciato.


## Stato al 28/08 (ottavo giro) — `vol-01` chiusa, e il segnaposto che aveva una sorgente

Trentesima schermata col cancello visivo **eseguito**. Blocchi 8×8
**12,50 / 8,85 / 7,13 / 5,71 % → 12,37 / 8,74 / 6,93 / 5,58 %**, **200 altezze identiche alla
cifra** (555.590,4052). Un difetto solo, e di colore. Diario in
[`scratchpad/schermata-vol-01.md`](scratchpad/schermata-vol-01.md).

Il disco promo del carrello era **`#E2E2E6`** — il grigio di *Figma* — dove il kit rende
**`#D8D8D8`**: `cart-promo@2x.png` è un PNG 320×320 che contiene un disco pieno senza
artwork, cioè il segnaposto **del kit**. Geometria giusta al pixel (100×100 a xs·sm,
160×160 a md·lg), colore sbagliato di dieci livelli.

Chiuso col **terzo gradino della cascata degli asset**: `cart-promo` aggiunto alla page
`Asset` (scheda nella convenzione, COMPONENT 160×160 con fill IMAGE `FIT`) e le **sei**
ellissi di `abstract/vol` sostituite con l'istanza.

> **Il nome del nodo dichiarava un buco che si poteva chiudere**: «non in library» era vero e
> incompleto. *Il vocabolario del segnaposto va usato per ciò che non ha una sorgente, non
> per ciò che nessuno è ancora andato a prendere.*

> **La sesta ellisse si chiamava `Ellipse 6`** — il nome di default di Figma — e il
> censimento per nome non la vedeva: cinque su sei portavano «segnaposto — cart-promo».
> L'ha trovata il confronto **struttura contro struttura fra le sei varianti del set**.

⚠ Conteggi della page `Asset` rigenerati dai nodi: «Illustrazioni, mappe e UI» **49 schede**,
intestazione **153**.

**Tavola STATO**: **30 chiuse verificate · 3 gate da rivalidare · 16 da fare · 1 tagliata**,
quattro colonne a 1484, margini `[80, 80, 80, 80]`.

### Il prossimo lavoro

1. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo ereditato.
2. **Le 16 `⬜`**, per grappolo: in testa `appuntamenti-home` e `bacheca-messaggio`, poi la
   fascia concept (`a01`–`a06`, `b01`–`b05`), `cerca-risultati-luoghi`, `hub-scheda`,
   `assistenza-recupero-credenziali`.
3. ⚠ **La pista `slick-list`: tre convenzioni** — misurata e **non eseguita**, con la ragione
   (v. quarto giro, più sotto).
4. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni
   **Motion** di Foundations.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.

## Stato al 28/08 (settimo giro) — `form-01` chiusa, e i due padding scambiati che non muovono un pixel

`form-01` era a **Σ 0** dai numeri e riaperta per il solo cancello visivo. Eseguito alle
quattro bande: **tre difetti, tutti invisibili ai cancelli numerici**. Diario in
[`scratchpad/schermata-form-01.md`](scratchpad/schermata-form-01.md).

| difetto | dove | n |
|---|---|---|
| il campo **in errore** aveva un'icona in coda (`062a-my-location-m`, cioè il default della property): il kit l'icona ce l'ha **dentro la label** e niente in coda | 4 bande | 4 |
| il campo **Telefono** era `content=none` — label flottante dentro il campo — dove il kit dà `label.control-label.**stable**`, cioè la label **sopra**, e nel campo il solo addon `+39` | 4 bande | 4 |
| i due padding del wrapper della **lista consigli** erano **SCAMBIATI**: `16/8` dove il kit dà `margin: 8 0 16` | 4 bande | 4 |

Blocchi 8×8 **15,87 / 12,05 / 8,56 / 6,95 % → 12,37 / 9,25 / 6,13 / 5,42 %**; **200 altezze
identiche alla cifra** dopo ognuno dei tre — 167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197 = **555.590,4052**, `ok: true`, zero stantie, zero sbordi.

> **Il terzo è la firma dei due errori che si annullano**: `16+8` e `8+16` fanno 24 in
> entrambi i casi, quindi l'altezza della pagina era esatta al pixel e il wrapper aveva
> l'altezza giusta — e **il blocco intero stava 8px più in basso**.

> **Lo strumento che l'ha nominato è `scostamento.py`, e la prima corsa mentiva**: le tre
> regioni più calde minimizzavano a `dy=+4` **col raggio esaurito**; allargando la ricerca a
> 14 il minimo è **`dy=+8` esatto su tutte e tre**, col diff che crolla da 25÷31 a 6,7÷8,9.
> *Uno scostamento che cade sul bordo del raggio non è una misura: è il raggio.*

**Passo 0**: dei 56 thread aperti, **solo due sono ancorati a «Pagine di esempio»** — i due
del 27/08 già lavorati. Gli altri 54 stanno sulle page di libreria o su nodi che non
risolvono più.

**Tavola STATO**: **29 chiuse verificate · 3 gate da rivalidare · 17 da fare · 1 tagliata**,
quattro colonne a 1484, margini `[80, 80, 80, 80]`.

### Il prossimo lavoro

1. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo ereditato.
2. **Le 17 `⬜`**, per grappolo: in testa `vol-01`, poi `appuntamenti-home` e
   `bacheca-messaggio`.
3. ⚠ **La pista `slick-list`: tre convenzioni** — misurata e **non eseguita**, con la ragione
   (v. quarto giro, più sotto).
4. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni
   **Motion** di Foundations.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.

## Stato al 28/08 (sesto giro) — `conti` chiusa, e il verde che il gate del giorno prima non aveva visto

`conti` era l'ultima riaperta per il **solo** cancello visivo: aveva i tre fix di `carte`
(condivide i blocchi) e non il gate. Eseguito alle quattro bande, ha trovato due difetti —
e uno era anche su `carte`, che avevo dichiarato chiusa poche ore prima. Diario in
[`scratchpad/schermata-carte.md`](scratchpad/schermata-carte.md).

| difetto | dove | n |
|---|---|---|
| gli **importi in accredito neri**: il kit dà `.text-success` = `#006d36` (`core.css:428`) al `<p>` delle sole righe positive, in Figma tutti e 40 gli importi erano `#1A1C1E` **legati** a `color/text/default` | `conti` **e `carte`**, 8 bande | **16** |
| l'etichetta «Preventivo luce e gas» senza il **`<br>` autorato** del kit: `carte` e `myposte-index` lo avevano, `conti` no | `conti` × 4 bande | 4 |

Creata **`utility/text/success`** (`Semantic`, alias di `color/green/40`). Blocchi 8×8
**14,46 / 10,53 / 9,50 / 7,56 % → 14,45 / 10,44 / 9,49 / 7,50 %**; **200 altezze identiche
alla cifra** — 167.922,6424 · 130.124,0096 · 129.016,3335 · 128.527,4197 = **555.590,4052**,
`ok: true`, zero stantie, zero sbordi, righe di `conti`/`carte` uguali al baseline committato.

Guardie di forma: il kit passa **50 su 50** (`0 pagine in cui il kit stesso varia`), e su
`conti` dà **2 `<img>` e 6 blocchi costanti**. Lato Figma i blocchi sono 13 costanti e le
immagini **8 · 10 · 12 · 12** — varianza attesa e scomposta (le icone del carosello, che nel
kit sono `background-image`).

Residuo dichiarato: **−0,5156 uguale alle quattro bande**, cioè il debito del
`pagination-wrap` già argomentato (la scatola di un TEXT si arrotonda a intero). Stessa
famiglia di `carte`.

**Tavola STATO rigenerata**: **28 chiuse verificate · 3 gate da rivalidare · 18 da fare · 1
tagliata**, quattro colonne a 1484, margini `[80, 80, 80, 80]`, verificata con lo screenshot.

### Il prossimo lavoro

1. ⚠ **La pista `slick-list`: tre convenzioni** — misurata per intero e **non eseguita**, con
   la ragione (v. quarto giro, più sotto).
2. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo ereditato.
3. **Le 18 `⬜`**, per grappolo (`classifica.py --grappolo`): in testa `form-01`, `vol-01`,
   poi `appuntamenti-home` e `bacheca-messaggio`.
4. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni
   **Motion** di Foundations.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.

## Stato al 28/08 (quinto giro) — `carte` chiusa col cancello visivo, e tre difetti a zero pixel

`carte` stava fra le **`✅⚠`**: chiusa sui numeri (Σ 2,00) col cancello visivo **ereditato** da
`conti`, mai eseguito. Eseguito alle quattro bande — e ne sono usciti tre difetti, **nessuno
visibile a un cancello numerico**. Diario in
[`scratchpad/schermata-carte.md`](scratchpad/schermata-carte.md).

| difetto | dove | n |
|---|---|---|
| property **`Label` orfana** su metà famiglia: le 4 varianti `shape=round` di `.atom/button-group/chip/single` non la referenziano, quindi le chip di «Risultati per pagina» rendono il default del set invece di 10 · 20 · 50 | main | 4 varianti |
| `Icon Type = 019a-plus-m`, cioè il **default della property**, dove il kit dà `017a-file-download-m` («Scarica lista movimenti») | `carte`, `conti` × 4 bande | 16 |
| **equivalenti di libreria** dove l'asset vero è ormai nella page `Asset` — `document` 93 · `risparmio` 27 · `ppay` 24 · `sim` 16 | 6 schermate | **160** |

Blocchi 8×8 **10,99 / — / — / 7,23 % → 10,76 / 8,94 / 8,42 / 6,94 %**; **200 altezze identiche
alla cifra** dopo ognuna delle tre correzioni (167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197 = **555.590,4052**, p0 confrontata riga per riga col baseline).

**Chiude il censimento aperto il 27/08**: 177 nodi con un'equivalente dichiarata nel nome, 17
chiusi su `brand` e 160 qui — e il conto atteso è stato anche la guardia.

⚠ **`conti` resta aperta**, benché abbia ricevuto le stesse tre correzioni (condivide i blocchi):
il suo cancello visivo non è stato eseguito, e *ereditare un gate non è eseguirlo*. (Rende **⬜**,
non `✅⚠`: `RIAPERTE_VISIVO` esce da `CHIUSE`, mentre `✅⚠` è l'insieme `SENZA_GATE`.)

**Tavola STATO rigenerata** da `tools/gate/tavola_stato.py`: **27 chiuse verificate · 3 gate da
rivalidare · 19 da fare · 1 tagliata**. Le quattro colonne sono alte **1484** tutte e quattro —
che è la verifica (un delta che va a capo allunga la sua colonna), non il conteggio delle righe,
che il metodo conserva per costruzione — e i margini della sezione sono `[80, 80, 80, 80]`.

### Il prossimo lavoro

1. **`conti`, cancello visivo** — ha già i tre fix di `carte`, manca l'esecuzione. È anche il
   modo più economico di chiudere una `✅⚠`.
2. ⚠ **La pista `slick-list`: tre convenzioni** — misurata per intero e **non eseguita**, con la
   ragione (v. quarto giro, qui sotto).
3. **Le 3 `✅⚠` rimaste**: `scheda-default`, `landing`, `premium` — cancello visivo ereditato.
4. **Le 19 `⬜`**, per grappolo (`classifica.py --grappolo`): in testa `form-01`, `vol-01`,
   `conti`, poi `appuntamenti-home` e `bacheca-messaggio`.
5. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
6. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni **Motion**
   di Foundations.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.

## Stato al 28/08 (quarto giro) — i puntini posati, e la compensazione era dentro la riga

Chiusa la voce che il terzo giro aveva lasciato aperta di proposito. **Non c'era nessun
compensatore altrove**: stava dentro la riga, e il difetto vero era 8px, non 39. Diario in
[`scratchpad/commenti-28-08.md`](scratchpad/commenti-28-08.md) §4-bis.

| | misura |
|---|---|
| invariante del kit | `dots.y = slickList.y + slickList.h + **8**` — **14 su 14**, tutte le bande, tutte e tre le pagine |
| flusso | `rowSpace.h = slickList.h + **16**` → il fondo dei puntini sta **16 sopra il fondo della riga**, e sbordano di 8 |
| perché il totale tornava | i 24 dei puntini in flusso occupavano **esattamente** i 24 che il kit lascia sotto la lista (`.slick-slider.slick-dotted { margin-bottom: 32 }` meno il `-8` della lista) |

Fatto: 14 istanze ad `ABSOLUTE`, vincolo **MAX**, `y = row.height − 16`, col `paddingBottom`
della riga aumentato di `gap + 24`. **Ogni riga invariata** (guardia `hPrima === hDopo`, 14/14),
ogni puntino **+8 esatti**, e la `y` risultante **combacia col kit su tutti e 14** (residui
≤ 0,04 di float). La regola, con le due pose distinte (campagna a −15 dal pannello, carosello a
+8 dalla lista) e il perché non vanno in flusso, sta nella descrizione di `atom/carousel-dots`.

**Cancello**: 200/200 frame, `ok: true` sulle quattro parti, zero monche, zero stantie, zero
sbordi; somme **167.922,6424 · 130.124,0096 · 129.016,3335 · 128.527,4197 = 555.590,4052**,
identiche alla cifra al baseline, con la p0 confrontata **riga per riga**.

### E poi il rilievo dell'utente: i dots non erano finiti

*«A me pare che qualche problemino coi dots ancora ci sia»* (screenshot con una selezione
**1317 × 24**) e *«ma poi è ancorata in alto»*. Aveva ragione su tutti e due i punti, e nessuno
dei due era fra le 14 istanze appena sistemate: **22 nodi in più**.

| difetto | dove | n |
|---|---|---|
| `w 1317` in un genitore da 940, `x −188,5` | le due varianti `breakpoint=md` di `banner-campaign` (sulla MAIN) | 14 |
| `w 1317` in un genitore da 940 | `scheda-default — md` | 1 |
| vincolo `MIN` dove la regola è `MAX` | gli 8 caroselli comparison di `a02` e `scheda-default` | 8 |

> **Il mio censimento non li vedeva per il NOME**: cercava `^slick-dots`, e questi si chiamano
> `.atoms/carousel-dots (11 pagine: …)`. Non ha fallito — ha risposto «35 nodi, tutti a posto».
> Col predicato `/dots/i` sono **78**.

Ora la classe si chiude con un invariante solo, lo **sbordo sotto il genitore**: **8** per i
caroselli `slick-h-scroll`, **39** per la campagna (15 + 24). **78 nodi su 78** in regola,
tutti `ABSOLUTE`, `x 0`, larghezza uguale al genitore, `STRETCH/MAX`. Cancello identico alla
cifra.

### E, nello stesso giro, il clamp che c'era su una variante su quattro

`.pattern/card/picture/mosaic` porta `.line-clamp-3` = `max-height` **72 · 72 · 72 · 81** — un
fatto già misurato il 26/08 e scritto in una tabella di questo repo. In Figma il `maxHeight`
stava su **`sm` e basta**: a xs il `<p>` di `home` rendeva 96 (quattro righe invece di tre) e la
card usciva **413 dove il kit dà 389**, sbordando da una pista `FIXED 389` — cioè senza muovere
un pixel di pagina. Messo sulle tre mancanti; le altre bande ferme (inerte sui consumatori di
oggi). Cancello rieseguito: **identico alla cifra**.

> A nominarlo non è stato il confronto col kit ma **l'incoerenza fra le tre card della stessa
> pista**: due a 389 e una a 413.

### Il prossimo lavoro

1. ⚠ **La pista `slick-list`: tre convenzioni** — misurata per intero e **non eseguita**, con la
   ragione. Il kit dà `pista = card + 36` in larghezza (18 per lato), `+8` sopra, `+15` sotto,
   `x = −18`, ritaglia (`core.css:12694`); `index · MyPoste` la modella già così, `home` sm·md·lg
   ha solo il verticale, `brand` ×4 ha `0/12/0/12`, `home` xs ×2 ha `0/0/0/0` e **non ritaglia**.
   Tutte e quattro mettono la prima card nello stesso punto. **Perché non l'ho fatto**: su queste
   14 righe non c'è nessuna ombra da proteggere (`.panel-cards-basic` non dipinge, e
   `:not(.slick-active)` toglie l'ombra alle altre — censito: zero effetti, l'unico `DROP_SHADOW`
   ha spread 0 e raggio 0), quindi l'unica differenza di resa è quanti px della card successiva
   si vedono al margine. ⚠ E resta **un 8 senza causa** a xs (slide = card + 8, costante a
   360·375·600·767, scritto inline da slick) da chiudere prima di eseguire. Misure in
   [`scratchpad/schermata-home.md`](scratchpad/schermata-home.md).
2. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo ereditato.
3. **Le 20 `⬜`**, per grappolo (`classifica.py --grappolo`): in testa `carte`, `conti`,
   `form-01`, `vol-01`, poi `appuntamenti-home` e `bacheca-messaggio`.
4. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni **Motion**
   di Foundations; i **177 nodi** con un'equivalente di libreria dove l'asset vero ora esiste.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.

## Stato al 28/08 (terzo giro) — i quattro commenti aperti, letti e lavorati

Passo 0 finalmente eseguibile (token in ambiente): **514 commenti · 379 radici, 56 aperte**;
le azionabili recenti erano quattro. Diario:
[`scratchpad/commenti-28-08.md`](scratchpad/commenti-28-08.md).

| commento | esito |
|---|---|
| **«sistemare»** ×2 (28/08) | page `Asset`: su 38 COMPONENT, **34 nella propria scheda e 4 con `parent: PAGE`** — due a (0,0), sovrapposti all'origine del catalogo. Depositati; le schede `payments-*` contenevano un'**anteprima duplicata** (stesso `imageHash`), sostituita dal main. Rigenerati anche i conteggi delle didascalie, **stale su 5 sezioni su 6** |
| **«colore icona»** (27/08) | `Vector` di un `button/default Type=primary` legato a `🎨 Illu_Cross/Nero` (nero su fondo blu) dove il main lega `interaction/icon-on-fill`. Censiti **497 vettori dentro bottoni/link: 2 sbagliati**, `cerca-risultati` xs e sm |
| **«check posizionamento dots»** (27/08) | sul nodo pinnato **niente da correggere** (auto-layout, posa al pixel del kit, 0,59 di residuo). Ma le **50 istanze** hanno **tre forme** — `ABSOLUTE` 36, `AUTO` gap 15 **6**, `AUTO` gap 0 **8** — e il kit le dà **assolute ovunque**. ⚠ Misurato e **non corretto** |
| **«stati pressed»** (27/08) | già risposto in giornata nel thread |

⚠ **Perché i dots non sono stati corretti.** Le 14 istanze in flusso occupano 24px (più 15 in
sei casi) che nel kit non esistono, e stanno su `home`, `brand` e `index · MyPoste`, **tutte a
Σ ≈ 0**: se quei pixel non si vedono nel totale, esiste un **compensatore**. Correggere la posa
prima di trovarlo sposterebbe tre schermate chiuse. È il prossimo giro, con la misura già fatta.

**Cancelli**: 200/200 frame, `ok: true` sulle quattro parti, zero stantie e zero sbordi, e le
quattro somme **identiche alla cifra** (167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.527,4197 = **555.590,4052**) prima e dopo ogni passo. Sulla page `Asset`: zero COMPONENT
fuori dalla propria scheda, zero nodi sciolti, zero sovrapposizioni.

### Il prossimo lavoro

1. ~~I puntini dei caroselli~~ — **chiuso nel quarto giro** (v. in cima).
2. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo ereditato.
3. **Le 20 `⬜`**, per grappolo (`classifica.py --grappolo`): in testa `carte`, `conti`,
   `form-01`, `vol-01`, poi `appuntamenti-home` e `bacheca-messaggio`.
4. **Architettura §6 (naming)** — ⚠ chiede una decisione dell'utente; poi §2 e §3 contro i
   template Code Connect, e le 2646 spaziature del piano letterali.
5. **Dai rilievi dell'utente**: le card che rendono lo stato **hover**; le animazioni **Motion**
   di Foundations; i **177 nodi** con un'equivalente di libreria dove l'asset vero ora esiste.

⚠ `commenti.py` **legge soltanto**: le risposte ai thread vanno scritte nell'interfaccia.

## Stato al 28/08 (secondo giro) — `home` chiusa, e il mosaic aveva un meccanismo, non un numero

`home` a **Σ 0,06** (6702,84 · 5236,54 · 5569,69 · **5138**, il kit alla cifra). Cancello delle
200 altezze **555.590,4052**: parti 0·1·2 identiche al baseline, **solo la parte 3 mossa, di
−40 esatti**, `ok: true` su tutte e quattro, zero stantie e zero sbordi. Diario:
[`scratchpad/schermata-home.md`](scratchpad/schermata-home.md).

### Che cosa era, e perché la voce di backlog diceva tre cause invece di una

La scomposizione blocco per blocco contro il kit mette **tutto** il +40 in `content-main`
(il mosaic) e **md è esatta su tutti e nove i blocchi**. Dentro il blocco, `padding-top` (45),
intestazione (42), stacco intestazione⇄riga (32) e `padding-bottom` (41) sono esatti: a
divergere è la **sola riga**, 472 contro 432.

Il meccanismo del kit —
`equalizeCycle('.equalize-mosaic-wrap', '.mosaic-wrap', mosaicPictureHeight)` — pareggia i
**tre** pannelli a `P` = max dei naturali e poi scrive sulla picture della card grande
`min-height = P + 26`. Da cui colonna 1 `2P+52` e colonna 2 `2(P+2)+48 = 2P+52`: **il 26 non è
un'altezza, è il vincolo che rende uguali le due colonne**. `P` = 210 a md, 190 a lg.

Il difetto: a lg **le due colonne erano tutte e due `FILL`** e a guidare restava il 210
congelato nel `wrap` delle card affiancate — il valore di md. La card grande, che aveva già
dentro i numeri giusti, si adeguava a 448. Corretto **senza scrivere nessun numero**: colonna 1
`HUG`, colonna 2 `FILL`, le due affiancate `FILL` in verticale. A md la stessa forma è **zero
pixel**.

⚠ Delle tre cause che la voce elencava (card, `paddingTop` 32 contro 24, `paddingBottom` di
troppo) **due non esistevano**: il 32 è `mb 8` della `h2` + `mt 24` della `.row-space`, e il 41
di coda è `−24 (.row-fix) + 32 + 32 + 1`. *Quinta volta che una voce ri-misurata prima di
eseguirla cambia il conto delle cause.*

### Il prossimo lavoro

1. **Le 3 `✅⚠`**: `scheda-default`, `landing`, `premium` — cancello visivo **ereditato**, non
   eseguito. È la fascia più vicina a chiudere.
2. **Le 20 `⬜`**, nell'ordine per grappolo (`classifica.py --grappolo`). In testa `carte`,
   `conti`, `form-01`, `vol-01`, e le due post-login `appuntamenti-home` e `bacheca-messaggio`.
3. **Architettura §6 — il naming.** 23 famiglie con `default` nel nome mentre `default` è anche
   un valore di sette assi vivi; quattro con la maiuscola. ⚠ **Chiede una decisione
   dell'utente**: è vocabolario di design system, non una misura.
4. **Architettura §2 e §3** — 8 assi a valore unico e 3 matrici non confrontabili, da leggere
   **contro i template Code Connect**, che metà di quei casi li documentano già.
5. **Piano letterali §4** — le 2646 spaziature: lavoro di fondo di ogni giro di famiglia.
6. **Dai rilievi dell'utente, ancora aperti**: alcune card rendono lo stato **hover**; le
   animazioni **Motion** di Foundations da riportare tali e quali al kit su main e istanze;
   i **177 nodi** con un'equivalente di libreria dove l'asset vero ora esiste (`sim` 20,
   `ppay` 30, `document` 100, `risparmio` 27, su sei pagine).

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in questo ambiente e i commenti stanno solo
nella REST — i thread aperti su queste schermate non sono stati letti.

## Stato al 28/08 — la fase architetturale, e tre liste di lavori che erano sbagliate

Il ciclo per schermata **non e' stato toccato**: cancello delle 200 altezze
**555.630,4052** (167.922,6424 · 130.124,0096 · 129.016,3335 · 128.567,4197), identico alla
cifra all'apertura e alla chiusura di ogni giro della giornata, zero stantie e zero sbordi.
La giornata e' tutta in `PIANO-ARCHITETTURA.md`.

### Che cosa e' stato chiuso

| voce | esito |
|---|---|
| **Tassonomia** (`scratchpad/tassonomia.md`) | il punto vuol dire INTERNO. 34 set scoperti in due giri, sulla misura «chi mette il contenuto nello slot, il consumatore o il main»; cinque doppioni vivi su `.backup` scambiati e cancellati; `.pattern/page-background` confermato interno (E200, A0) |
| **Orfane** (`scratchpad/orfane-stato-28-08.md`) | 27 variabili deprecate e **cancellate** (direttiva «deprecata vuol dire cancellata»), dopo il censimento sui quattro carrier su 146.008 nodi; tre difetti di tier cablati |
| **Morsetti** (`scratchpad/morsetti-card.md`, `censimento-morsetti.md`) | page Card 64 letterali → 5, poi il giro esteso alle altre nove; i morsetti di **radice** censiti (51 set con asse `breakpoint`, 32 col morsetto, 10 morsi su 603 istanze) e chiusi: tolto il pin di modo da `carousel-services` (200px di sbordo su cinque pagine), sentinella `9999` via, `hero-homepage` riallineata alle sue tre finestre |
| **Assi** (`censimento-architettura.md` §1) | collassati i due invarianti veri: `.atoms/carousel-b-item` 15 varianti → 5 (partizione **non contigua** `xs \| sm+lg \| md`, che un asse variante non sa esprimere) e `abstract/search` 4 → 1 (le quattro differivano **solo per il pin del modo**) |
| **Ancore** (§7) | **199 set su 199** hanno ora un'ancora leggibile a macchina |
| **Trendy** | lo sfondo alla misura e all'ancoraggio del kit (asset 1138, basso-DESTRA al padding box) e le dieci varianti che non avevano nessun `fill`: il kit dipinge 1px di bordo col `background-color` |
| **Drawer** | i quattro offcanvas composti al kit alla cifra e **uniti in un componente solo** (`offcanvas/default`, 5 booleani + 2 slot), con la sezione «Drawer» sulle pagine d'esempio |

### Le tre liste di lavori che erano sbagliate — ed e' il fatto della giornata

Tutte e tre erano scritte su un **conteggio** o su una **soglia**, e ri-misurarle prima di
eseguirle ha cambiato l'azione; in un caso l'ha invertita.

1. **I morsetti delle tabelle** (piano letterali §5, «non correggerli, scriverli nella
   descrizione»). Non erano `minWidth`/`maxWidth` che portavano le proporzioni di
   `table-layout: auto`: erano **`minHeight: 51`** inerti — il kit da' alla cella
   `padding: 24px` + `line-height: 1.5rem`, cioe' 72 — e **erano gia' stati rimossi il
   27/08**. Le larghezze proporzionali le porta una variabile per modo legata alla `width`
   sulla main, con l'ultima cella `FILL`: verificato sui consumatori vivi (`approfondimento`
   46,27 % costante, `cerca-risultati-luoghi` 27,42/33,52/19,05/20,00 %).
2. **Il collasso di `Card/bg/default`** (architettura §5, «12 varianti → 8»). Cinque misure
   indipendenti dicevano di si': incoerenza con le cinque famiglie sorelle, morsetto che non
   morde su nessuno dei quattro consumatori, asse incompleto, zero istanze in libreria. Ed
   era **sbagliato**: a divergere non era solo il morsetto ma la larghezza INTERNA —
   `card-content` modella la `col-sm-9` della riga — e collassando, `home — md` passava da
   184 a 160 dove il kit da' 184. Ripristinato al pixel.
3. **Le descrizioni senza ancora** (architettura §7, «13 set»). Il criterio era la
   LUNGHEZZA: sei dei tredici l'ancora ce l'avevano (`posteid/logo-spid` la porta in 50
   caratteri) e fuori dalla lista ne restavano **ventuno**, con descrizioni fino a 2546
   caratteri e nessun riferimento a un file.

### Due difetti di dichiarazione trovati scrivendo le ancore

- ⚠ **`.panel-cards-picture-stretch` e' CSS MORTO** — la regola c'e' (`core.css:9101` e
  `:9109`) e **nessun markup la porta** — ed era l'ancora dichiarata di
  `Card/picture/stretch`. Quella viva e' `.panel-cards-picture` + `mode-{xs,sm,md,lg}-stretch`.
  *Un'ancora falsa e' peggio di un'ancora mancante: manda chi verifica su una regola che non
  rende, e cio' che trova lo attribuisce al modello.*
- **`panel-cards-default-up` non ha nessuna regola CSS**: e' una classe di solo markup, e la
  resa delle due card appuntamento e' quella di `.panel-cards-default`.

### Il prossimo lavoro

1. **Architettura §6 — il naming.** 23 famiglie portano `default` nel nome mentre `default`
   e' anche un valore di almeno sette assi vivi; e quattro famiglie usano la **maiuscola**
   (`List/Default`, `Table/Default`, `Offcanvas/Default`, `Social bar/Default`) dove tutto il
   resto del file usa la minuscola. ⚠ **Chiede una decisione dell'utente**: e' vocabolario di
   design system, non una misura.
2. **Architettura §2 e §3** — gli 8 assi a valore unico e le 3 matrici non confrontabili: da
   leggere **contro i template Code Connect**, che meta' di quei casi li documentano gia' come
   decisioni scritte.
3. **Piano letterali §4** — le **2646 spaziature**: non una passata, il lavoro di fondo di
   ogni giro di famiglia (`itemSpacing = 16` ha quattro candidati e la scelta e' di ruolo).
4. **Ciclo per schermata, in coda**: `home` lg +40 (blocco mosaic, giro sul set
   `picture/mosaic`); le tre `✅⚠` col gate ereditato (`scheda-default`, `landing`, `premium`);
   i **177 nodi** con un'equivalente di libreria dove l'asset vero ora esiste (`sim` 20,
   `ppay` 30, `document` 100, `risparmio` 27, su sei pagine).
5. **Dai rilievi dell'utente, ancora aperti**: alcune card rendono lo stato **hover**; le
   animazioni **Motion** di Foundations da riportare tali e quali al kit su main e istanze.


## Stato al 27/08 (quarto giro) — `brand` chiusa, e la classe che muove le schermate chiuse

**`brand` Sigma 0,06** (6489,24 · 5401,25 · 5617,25 · 5087,25, il kit ±0,02) con cancello
visivo ESEGUITO (lg 11,97 % -> 10,98 %). **`serv-online-spedizioni` Sigma 0.** Base
rigenerata: checksum **555.630,4052**, 196 righe su 200 identiche.

### La classe (tre schermate chiuse mosse in un giorno, una causa sola)

Celle di griglia con `layoutSizingHorizontal: FIXED` alla larghezza della **main** invece che
`FILL`. **Un `FIXED` che coincide col kit e' indistinguibile da uno sbagliato finche' nessuno
ricalcola**: al primo ricalcolo la cella torna al numero scritto e la riga va a capo dove il
kit non lo fa. La correzione non e' rimettere il valore, e' **togliere il numero**.

- `brand`: card di «Servizi online utili» a 232 -> `FILL` = 224 · 297,33 · 364; card del
  carosello Notizie a 232 -> 364 a lg.
- `serv-online-spedizioni`: card `col-xs-12 col-sm-6` a 360 -> `FILL` + i due token canonici
  (`tech/grid/wrap/xs-1-sm-2` su `minWidth`, `…/recipe/xs-12-sm-6` su `maxWidth`).
- `home`: difetto nel SET `picture/stretch` (4 varianti `stacked` con l'immagine `FIXED 185`
  su un figlio da 195; 3 `stretch` su 4 col `wrap` esterno `FILL`). Corretto il set, xs/sm/md
  tornano esatte e gli altri due consumatori non si muovono.

⚠ **Il 26/08 avevo archiviato questi stessi numeri (+249 e +849) come artefatto della sonda.**
Sono ricomparsi identici e il kit dice che erano veri.

### Il prossimo lavoro

1. **`home` lg, +40**: causa misurata nel blocco mosaic — card 448 contro 408, stretch 212
   contro 204, `paddingTop` 32 contro 24, `paddingBottom` 24 che il `.row-fix` cancella. E' un
   giro sul set `picture/mosaic`.
2. **Le 3 `✅⚠` rimaste**: `scheda-default`, `landing`, `premium` (gate ereditato).
3. **In coda, dai rilievi dell'utente**:
   - *alcune card rendono lo stato **hover*** (bordo blu, link sottolineato): censire su 200
     frame le istanze con l'overlay `.stretched-link` acceso o la variante di stato != enabled;
   - *le animazioni **Motion** di Foundations vanno riportate tali e quali al kit su tutti i
     main e le istanze* — «attualmente c'e' qualcosa (es. i bottoni) ma non e' fatto bene».
4. **177 nodi** con un'equivalente di libreria dove l'asset vero esiste (`sim` 20, `ppay` 30,
   `document` 100, `risparmio` 27) su sei pagine: da fare nei rispettivi giri.

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non e' in questo ambiente, i commenti stanno solo
nella REST (verificato anche dal plugin: nessuna chiave di commenti, nessun `fetch`). Il
commento lasciato dall'utente su `brand` non e' stato letto.

## Stato al 27/08 (terzo giro) — le varianti nuove erano invisibili, ed erano due ritagli

Rilievo dell'utente: *«forse non le vedo le varianti perche' clippate dal contenitore?»*.
Vero, e con **due** anelli, tutti e due introdotti dalla costruzione dell'asse
`Full Width At Xs` del giro precedente.

1. **La cella della griglia.** I due set sono `layoutMode: 'GRID'` 4x4, una variante per
   cella; `clone()` copia `gridRowAnchorIndex`/`gridColumnAnchorIndex`, quindi i 16 cloni
   sono finiti **nella stessa cella della sorgente**, sovrapposti al pixel. Estesa la
   griglia a **8x4** (`gridRowCount = 8` dopo il `resize` in altezza, perche' le righe sono
   `FLEX 1`) e riposizionati con `figlio.setGridChildPosition(riga + 4, colonna)`: le
   `=false` nelle righe 0-3, le `=true` nelle 4-7. Scatola **363 -> 670** su entrambi.
2. **Il contenitore che ritaglia.** `on-light` rendeva ancora **427** con 8 varianti a
   `absoluteRenderBounds === null`. Il numero lo dice: il set sta a `y = 564` e
   `564 + 427 = 991`, il fondo esatto dell'antenato **`corpo`** — `clipsContent: true`,
   `HORIZONTAL`, altezza (counter) `FIXED` a **491** con contenuto a **774**. Portato ad
   `AUTO` -> 798, e il set rende 670 con tutte e 32 le varianti visibili.

**Gate d'igiene**, sporcato dalla crescita di 307px per set: sulla page `Action` `Buttons`
sbordava di **-558** (307 di questo giro, 251 preesistenti) e `Links` di **-64**,
preesistente. Portate all'altezza del contenuto: tre sezioni a `y = 0`, gutter **76**
uniforme (la convenzione di `Action`), margini `[0,0,0,0]` su tutte e tre.

**Cancello: 200/200 frame, quattro parti `ok: true`, zero stantie, zero sbordi, e le quattro
parti del dump IDENTICHE riga per riga a quelle in repo** — checksum **555.590,4052** prima
e dopo. Diario: `scratchpad/schermata-form-privacy.md` §6.

⚠ **Le due righe anomale del giro precedente si sono smentite da sole**:
`cerca-spedizioni — lg` (100) e `index · MyPoste — md` (630) sono rientrate a **4425,55** e
**4280,64** senza che nessuno abbia toccato quei frame. Erano un fotogramma di un file che un
altro autore stava scrivendo, e non scriverle nella base era la scelta giusta. **La domanda
all'utente su quei due frame non serve piu'.**

### Il prossimo lavoro (invariato)

1. Le 4 `✅⚠` rimaste: `scheda-default`, `landing`, `premium`, `brand` — gate ereditato, non
   eseguito.
2. Le 20 `⬜`, nell'ordine per grappolo. ⚠ `form-01`, `form-02` e `vol-01` hanno gia' preso
   la correzione dei bottoni ma devono comunque il **proprio** gate.
3. Le due voci aperte e misurate su `profilo` e `assistenza-home`.

## Stato al 27/08 (secondo giro) — `form-privacy` col cancello visivo ESEGUITO

La prima delle cinque `✅⚠` e' chiusa davvero. Sigma era e resta **0**, e il gate ha trovato
un difetto che **nessun numero poteva vedere**: a xs i tre bottoni del `.btn-container`
rendono **390** (tutta la larghezza del contenuto) e Figma dava **202 / 110 / 247**.

Ancora: **`.btn-xs-expand`** (`core.css:13477`, dentro `@media (max-width: 767px)`),
`width: 100%` + `text-align: center`. Vale **solo a xs** — da sm in su il kit da'
201,8 / 109,69 / 248,5. In Figma **l'istanza era gia' larga 390**: a essere `HUG` era il
`wrap` interno, cioe' il nodo che **dipinge** la pillola.

**Non era una schermata sola.** Censimento dei consumatori **sul reso** (non sul markup):
`.btn-xs-expand` compare in 8 file del kit, ma su `carte` e `conti` quegli elementi misurano
**0x0** a xs. I consumatori veri sono **nove bottoni su quattro schermate** — `form-01` 3,
`form-02` 1, `form-privacy` 3, `vol-01` 2 — e sono stati corretti tutti e nove: lasciarne
tre sbagliati sapendolo sarebbe stato peggio che uscire dal perimetro, e la correzione e'
**provabilmente neutra sull'altezza**.

Cancello: **200/200 frame**, e le quattro somme di parte **identiche alla cifra**
(167922,6424 · 130124,0096 · 129016,3335 · 128527,4197) — zero pixel mossi mentre nove
bottoni si correggevano. Diario: `scratchpad/schermata-form-privacy.md`.

Tavola STATO rigenerata: **25 chiuse verificate · 4 col gate da rivalidare · 20 da fare ·
1 tagliata**.

### Il prossimo lavoro

1. **Le 4 `✅⚠` rimaste**: `scheda-default`, `landing`, `premium`, `brand`. Stesso motivo di
   `form-privacy` — gate ereditato, non eseguito.
2. **Le 20 `⬜`**, nell'ordine per grappolo della tavola. ⚠ `form-01`, `form-02` e `vol-01`
   hanno gia' ricevuto la correzione dei bottoni ma **devono comunque il proprio gate**: il
   difetto trovato qui era su di loro e nessuno l'aveva visto.
3. **Due voci aperte e misurate** su `profilo` e `assistenza-home` (v. sotto).

### Aperte da questo giro

- ✅ **`.btn-xs-expand` ha ora il suo carrier** (direttiva dell'utente: «per i button
  andrebbe prevista la variante»). Asse **`Full Width At Xs = false | true`** su
  `button/default/on-light` e `button/text/default`, 16 -> **32** varianti ciascuno, metà
  `false` `HUG` e metà `true` `FILL`. E' ortogonale a `Size` perche' il kit combina `.btn-xs`
  con `.btn-xs-expand` (`header-content-extra.html:13`). Le nove istanze sono passate dalla
  variante, e l'override che avevano non sopravvive allo scambio (verificato).
  ⚠ Scoperto costruendolo: `button/default/on-light` **dichiarava gia'** `Full Width At Xs`
  come **BOOLEAN orfana** — zero riferimenti su 16 varianti. Non poteva funzionare: una
  BOOLEAN pilota `visible`, non `layoutSizingHorizontal`. Sostituita dall'asse.
- ⚠ **Quattro pagine non usano `button-group/default`**: il `.btn-container` e' un FRAME
  grezzo e ogni bottone e' avvolto in un altro FRAME grezzo **che porta il nome del
  componente**. Materiale da ricondurre al componente: e' un giro suo.

## Stato al 27/08 — `posteid` chiusa, e il ciclo non ha piu' delta veri

**Base rigenerata dal file vivo** (200/200 frame, zero monche, zero stantie, zero
sbordamenti): checksum **555.590,4052**. Rigenerarla e' il primo passo del giro, e questa
volta ha confermato che il file non si era mosso dall'ultima lettura del 27/08.

**`posteid` era l'unica schermata con un delta numerico vero** — Sigma 6,11, tutto in un
+5,34 a sm — ed e' chiusa a **Sigma 0,09** (+0 alle quattro bande), **cancello visivo
compreso**. Lo scarto era dichiarato *intenzionale* dal giro del 25/08 («Figma rappresenta
l'intento del markup»), e la premessa era falsa: misurato a cache fredda, calda e calda-2,
il kit rende **369 / 374,59** e il documento **1484,8594** in tutte e tre le corse, alla
cifra. Dettaglio e lezioni in `CLAUDE.md` (sezione del 27/08) e
`scratchpad/schermata-posteid.md`.

### Dove sei

`classifica.py --grappolo` non ha piu' nessuna schermata con un delta che chieda lavoro:

| schermata | Sigma | causa, gia' scritta |
|---|---|---|
| `vol-01` | 3,63 | −0,91 x4, residuo dichiarato |
| `conti` | 2,06 | debito dell'atomo `pagination` (+0,16/riga) |
| `carte` | 2 | idem |
| `appuntamenti-home` | 1,81 | |
| `assistenza-home` | 1,57 | |
| tutte le altre | ≤ 1 | float |

Quindi **il lavoro che resta non e' numerico**. La tavola STATO (rigenerata, 53 righe,
quattro colonne a 1484, margini `[80,80,80,80]`) dice: **24 chiuse verificate · 5 col
cancello visivo da rivalidare · 20 da fare · 1 tagliata**.

### Il prossimo lavoro, in ordine

1. **Le 5 con il gate da rivalidare** (`✅⚠`): `scheda-default`, `landing`, `premium`,
   `brand`, `form-privacy`. Sono chiuse sui numeri e il cancello visivo e' stato
   **ereditato, non eseguito** — e questo giro ricorda perche' conta: su `posteid` il
   numero era a posto in tre bande su quattro mentre il modello era sbagliato in tutte e
   quattro.
2. **Le 20 `⬜`**, nell'ordine per grappolo che la tavola gia' stampa (`carte`, `conti`,
   `form-01`, `vol-01`, `appuntamenti-home`, `bacheca-messaggio`, poi i concept). Per
   quasi tutte serve **solo** il cancello visivo: i numeri ci sono gia'.
3. **Due voci aperte e misurate**, dal giro del 27/08 su `link/default`: su `profilo` le
   voci centrali della griglia card stanno **30px piu' in alto** che nel kit a sm, md e lg
   e l'ultima riga torna allineata (due difetti che si compensano dentro una schermata a
   Sigma 0; a md e lg le due card della stessa riga non sono nemmeno allineate fra loro,
   1439 e 1469 dove il kit da' 1469 a entrambe); e su `assistenza-home` cinque titoli di
   card sono istanze di `link/default` dove il kit ha un `<a>` dentro
   `<h3 class="cards-text-heading">`, che l'ancora del set non copre.

### Due cose da sapere prima di ripartire

- ⚠ **`FIGMA_TOKEN` non era nell'ambiente**, quindi il **passo 0 (commenti aperti) non e'
  stato eseguito** in questa sessione. `tools/gate/commenti.py` li prende dalla REST e
  nessun tool MCP li espone: se il token c'e', il passo 0 va rifatto prima di aprire la
  prossima schermata. Restano noti come aperti almeno il thread «da rivedere tutta» su
  `posteid` (coperto dal lavoro, da chiudere a mano) e i ~74 censiti il 26/08.
- **Il container parte senza dipendenze**: `npm install` e `pip install -r
  requirements.txt` prima di qualunque sonda, altrimenti `playwright-core`, `PIL` e
  `numpy` mancano e la catena di misura muore prima di misurare.


## Stato al 26/08 — base rigenerata, mozzo chiuso, e la classe dei gusci vuoti

**La base era stale in entrambe le direzioni**: `grezzo/figma.tsv` e
`figma-altezze.json` non coincidevano fra loro, e nessuno dei due col file vivo.
Rigenerata (200/200 frame, 50 pagine, zero monche/stantie/sbordamenti).
*Rigenerare la base non e' igiene: e' il primo passo del giro, e saltarlo manda a
lavorare su numeri di ieri.*

**Un difetto solo spiegava quattro regressioni.** Dentro le due varianti di
`picture/default` l'istanza `.atom/media/picture/image` era **185** con il proprio
figlio e il main dell'atomo a **195** — una scatola piu' corta del contenuto, che
ritagliava; il kit da' `.picture-wrap` = 195 alle quattro bande. Le 26 istanze di
pagina avevano geometria stantia: si sciolgono con un toggle `visible` **sul blocco
che le contiene** (l'unica di quattro leve provate che attecchisce).

| | prima | dopo |
|---|---|---|
| `scheda-default` (il mozzo) | Σ 79,95 | **Σ 0,06** |
| `landing` | Σ 148 | **Σ 0** |
| `premium` | Σ 152 | **Σ 0** |
| `myposte-index` | Σ 38 | Σ 18 |
| `home` | Σ 123 | Σ 98 |

Su `landing`/`premium` restavano due residui: la card `reactive` **centrale** non porta
`.btn-container mt-2` (footer 52/44, non 60/52 — e le sette di `scheda-default`, che
`mt-2` ce l'hanno, non vanno toccate); e a xs l'ultima riga di card teneva il proprio
margine dove a sm/md/lg e' gia' 0 (il `.row-fix`).

**Il taglio di `menu` e' una scelta dell'utente, ora dichiarata.** I 4 frame sono
`FIXED` all'altezza del viewport con `clipsContent` perche' il drilldown e'
`position: fixed`: sotto, la pagina resterebbe scoperta. Li avevo riportati ad `AUTO`
leggendoli come il difetto «frame di pagina FIXED» del 19/08. Ripristinati, e
dichiarati in `classifica.py` (fuori classifica, con la ragione stampata) e in
`dump_altezze.js` (fuori dalla guardia sullo sbordamento).
*Un valore deliberato che non si dichiara viene ripristinato dal primo cancello che
passa.*

### La classe dei gusci vuoti — CHIUSA: 362 riempiti, 0 residui su 200 frame

I due commenti Figma di stamattina («sparito il contenuto», «scomparsi...») puntavano
allo stesso oggetto: **un FRAME col nome di un componente, la scatola giusta e zero
figli**. Predicato che li trova senza il kit — frame visibile, senza figli, senza fill
e senza stroke, > 8×8 — e ne trova **459 su 33 pagine**. Censimento e conto per pagina
in `scratchpad/censimento-gusci-vuoti.md`.

Chiusi **224** in giornata, su sette pagine: `assistenza-home` 28, `cerca-mappa` 36,
`cerca-mappa-risultati` 12, `bpol/conti` 44, `bpol/carte` 44, `cerca-spedizioni` 28,
`bacheca` 32. **Le 200 altezze sono identiche alla cifra prima e dopo** (557.250,8827):
il guscio occupava la scatola giusta, ed e' per questo che la classe e' sopravvissuta a
ogni cancello numerico.

La larghezza del guscio e' la verifica gratuita, ma quella che DECIDE e' il kit:
`show-more` 178 contro 177,39, «Richiedi» 112 contro 111,55, i cinque lever di `bacheca`
74·91·86·75·83 contro 73,02·90,27·85,70·74,86·82,30, «Scarica Pdf» 115 contro 115,03.

**Chiusi gli altri 138 nella seconda meta' del 26/08**, e il censimento finale — a taglio
interlacciato su **200 frame su 200** — riporta **residui `{}`** in entrambe le meta'. Il
checksum delle altezze e' rimasto **557.250,8827 a ogni singolo passo dei nove**.

| passo | pagine | nodi |
|---|---|---|
| 1 | `trendy/single` + `trendy/stretch` (**mains**), `home` | 18 |
| 2 | `login`, `form-privacy` | 28 |
| 3 | `cerca-risultati-luoghi`, `bacheca-messaggio`, `vol-01` | 44 |
| 4 | `bacheca`, `myposte-index` | 24 |
| 5 | `profilo`, `landing`, `premium`, `form-02`, `gamma`, `glossario`, `documentale`, `cerca-risultati`, `a02` | 38 |

**Falsi positivi dichiarati** (esclusi dal predicato, ognuno guardato prima): `Track` 32
(la pista della progress bar, che dipinge dal genitore), `left` 18 (il gruppo di sinistra
dell'header, vuoto per centrare il marchio), `col` 3 (il distanziatore che da' meta'
pannello al trendy), piu' i nodi il cui **nome dichiara** di essere uno spazio. `left` e
`col` si sono qualificati con la stessa prova, che non chiede il kit: **mancano entrambi a
xs**, cioe' esattamente dove il modello non li richiede.

⚠ Il predicato ora risponde vuoto e **non vuol dire che non ci siano piu' segnaposto**:
restano fuori per costruzione i nodi con un fill o uno stroke, quelli sotto 8x8, quelli
**invisibili** e le classi dichiarate.

Il nome dice **quale** componente ci va, mai **con che etichetta**: quella si rilegge dal
kit, pagina per pagina. Trappole gia' pagate e scritte in
`scratchpad/censimento-gusci-vuoti.md`: `setProperties({'Icon Type'})` non cambia il
glifo (serve anche `swapComponent`); un'istanza appena inserita puo' nascere `FIXED` alla
larghezza della main; un guscio **invisibile** sostituito torna **visibile**; e il secondo
`.btn` di una riga prende 4px di padding per lato.

### `home` chiusa a Σ 0,06 — il ritaglio del mosaic che mancava a md e lg

Commento Figma **1900181395** («check altezze», pin su `home` a md): la pagina era a
**+39 a md e +59 a lg**, Σ 98,06. Tutto il delta nel blocco 2 (`content-main`, il mosaic),
e dentro il blocco una causa sola: `picture/mosaic` (`417:4370`) ha una variante per
breakpoint, e `xs`/`sm` avevano `.atom/media/picture/image` in `FIXED` a **185** mentre
`md`/`lg` erano rimaste in `HUG` sull'altezza **naturale dell'asset (275)**, dove il kit
ritaglia a **236** e **216** (`core.css:13318`, `:13906`).

Fissate le due: `home` md 5608,6924 → **5569,6924**, lg 5197 → **5138**, cioè il kit
(5569,6875 / 5138). Nient'altro si è mosso — le 200 altezze passano da 557.250,8827 a
**557.152,8827**, e la differenza è esattamente `39 + 59`. Diario in
`scratchpad/schermata-home.md`.

*Due varianti dello stesso set con due regimi di sizing sono un'incoerenza fra fratelli, e
non chiede il kit per essere vista: il kit serve solo a dire quali due numeri mettere.*

Rigenerata di conseguenza la tavola Figma **STATO** (53 righe · 7 chiuse verificate ·
5 gate da rivalidare · 6 in corso · 31 da fare · 1 tagliata), con le quattro colonne alte
**1484** — l'invariante che prova che nessuna è andata a capo — e il gate di igiene della
sezione a `[80, 80, 80, 80]`.

### Commenti Figma

**74 thread aperti** su 351 radici. I 14 dal 23/08 in poi sono proiettati sui nodi;
i due di stamattina sono chiusi e hanno la risposta nel thread. La lettura chiede
`FIGMA_TOKEN` nell'ambiente (`GET /v1/files/:key/comments`): nessun tool MCP li espone.


## Stato al 23/08 — `hub-scheda` chiusa a Σ 0; audit visibilità completato

`hub-scheda` è passata da **Σ 1483,4688** a **Σ 0**. Kit e Figma:
**2984,5 · 3314,5 · 3296,9688 · 3508,5**. Il dump completo trova
**200/200 frame**, 50 pagine, zero monche, zero geometrie stantie e zero
sbordamenti; checksum **559.170,8576**. Diario:
`scratchpad/schermata-hub-scheda.md`.

Creato il set `hero/content-double` (`15631:5930`) con quattro breakpoint,
perché il consumer portava un segnaposto e non esisteva una famiglia
equivalente. La main `Embed/Video` (`11302:10471`) espone ora le BOOLEAN
retrocompatibili `show-play` e `show-controls`; YouTube e video base usano le
due combinazioni senza duplicare il componente. Corretti anche rapporto 16:9,
colonne sm/md, trascrizione e barra social.

La tavola Figma è rigenerata: `a02`, `assistenza-chiamaci` e `hub-scheda` sono
fra le chiuse; 52 righe, Delta senza wrap e margini sezione 80 px verificati
su screenshot. Prossima priorità per grappolo: **`milano-cortina` (Σ 761,89)**,
poi **`hub-indice` (Σ 463,26)**.

Audit header in `scratchpad/visibilita-header-landing-iniziative.md`: landing e
premium riusano la stessa navbar; PosteID spegne menu, ricerca e assistenza ma
mantiene visibili i frame laterali vuoti. Il drawer assistenza può restare
montato e chiuso: la sua presenza è indipendente dal trigger. Nessuna nuova
famiglia iniziative necessaria; bastano BOOLEAN di istanza e variabili
responsive esistenti.

Audit commenti: i tre pin noti su `assistenza-chiamaci` ricadono nelle aree già
corrette (`Card/call/default`, item lista e `h2.content-heading`). Non emerge un
difetto statico residuo; la risoluzione formale dei thread richiede però gli ID
REST dei commenti, non disponibili nel tool corrente.

## Stato al 23/08 — `a02` chiusa a Σ 0, carosello e hero riallineati

`a02 · Concept A (Elenco, no prezzo)` è passata da **Σ 1530** a **Σ 0**.
Kit e Figma: **2475 · 2125 · 2451,1875 · 2412**. Il dump completo trova
**200/200 frame**, 50 pagine, zero monche, zero geometrie stantie e zero
sbordamenti; checksum **557.832,3888**. Diario:
`scratchpad/schermata-a02.md`.

Il difetto dominante non era un blocco semplicemente assente: il consumer
mostrava il contenuto di «L'offerta» dentro una scatola quasi della stessa
altezza. È stato sostituito con la composizione `slick-h-scroll` già validata
su `scheda-default`, riusando `Card/comparison/default`, offer box, frecce e
puntini. Il consumer è stato poi ricondotto al markup reale di `a02`: **4 card**
e puntinazione **4/2/2/2**. Nessun nuovo componente o asse di variante.

Nell'hero sono stati ripristinati il testo integrale della prima voce,
`Spedisci online` e il margine responsive lista→CTA a xs/sm. Il margine
inferiore `.content` (16/24/32/32) era contato due volte fra carosello e blocco
successivo: rimosso solo sull'istanza di pagina. La main
`Card/comparison/default` ora conserva la barratura anche su «al mese» nel
ramo `previous-offer`, come il `<del>` del kit.

Il gate visivo server-side conferma stessa struttura, contenuti e asset. Le
sole differenze macroscopiche nei PNG del kit sono lo stato temporale del
carosello (slide/dot attivi) e il pulsante torna-su iniettato a runtime, non
divergenze del consumer statico. Prossima priorità live per grappolo:
**`hub-scheda` (Σ 1483,47)**.

## Stato al 23/08 — `assistenza-chiamaci` chiusa a Σ 0, cancello visivo compreso

`assistenza-chiamaci` è passata da **Σ 1665** a **Σ 0**. Kit e Figma:
**3726 · 2935 · 3183 · 3199**. Il dump completo trova **200/200 frame**, 50
pagine, zero monche, zero geometrie stantie e zero sbordamenti; nessuna chiusa
è stata riaperta. Diff a blocchi 8×8: **6,73 / 6,16 / 8,35 / 7,36 %**. Diario:
`scratchpad/schermata-assistenza-chiamaci.md`.

Corretto `Card/call/default` con tipografia responsive e geometria naturale;
la BOOLEAN esistente `has second contact` porta il ramo opzionale. Creato
`.building-blocks/accordion/rich-body` (`15595:5262`) dentro lo SLOT `Content`
degli item aperti. Aggiunto alla page `Asset` l'editoriale esatto
`ico-cloud-assistenza-01` (`15600:46`) e riusato `ico-cloud-online`
(`14743:115287`). A xs la griglia card usa la variabile esistente
`component/main/card-grid/row-gap` e il media object collassa verticalmente,
come Bootstrap nel kit.

I tre commenti noti (due label di lista e `h2.content-heading`) sono coperti ma
restano aperti: mancano id REST e token per risolverli verificabilmente.
Prossima priorità live per grappolo: **`a02` (Σ 1530)**, poi
**`hub-scheda` (Σ 1483,47)**.

## Stato al 23/08 — `posteid` chiusa a Σ 1,43, cancello visivo compreso

`posteid` è passata da **Σ 1944,0313** a **Σ 1,4313**. Kit:
**1811,4531 · 1484,8594 · 1125,8594 · 1121,8594**; Figma:
**1811,2 · 1484,2 · 1125,6 · 1121,6**; delta:
**−0,2531 · −0,6594 · −0,2594 · −0,2594**. Il dump completo trova
**200/200 frame, zero monche e zero sbordamenti**. Gate a blocchi 8×8:
**8,88 / 7,27 / 7,07 / 6,58 %**. Diario completo:
`scratchpad/schermata-posteid.md`.

Creati i set `Card/posteid-data` (`15560:5337`) e
`Accordion/posteid-credentials` (`15564:5371`); esposta la TEXT
`Message#15551:0` su `box-message/default/small`. Le quattro pagine riusano
componenti vivi e asset remoti esatti, senza placeholder.

L'header condiviso non è stato duplicato: aggiunte tre BOOLEAN retrocompatibili
`show-menu`, `show-search`, `show-assistance`, tutte `true` di default. Nelle sole
quattro istanze PosteID sono `false`; i frame laterali restano visibili e
simmetrici. Le variabili BOOLEAN della collection `Responsive` continuano a
governare collapsed/extended, ricerca, azioni ed etichette per modo.

Il commento «**da rivedere tutta**» è coperto dal rifacimento ma resta aperto:
nessun tool disponibile espone i commenti Figma e manca il token REST. La
priorità successiva di quel giro era `assistenza-chiamaci`, ora chiusa nel
paragrafo sopra.

## Stato al 22/08 — `gamma` chiusa a Σ 0, cancello visivo compreso

**Base**: 200 frame, checksum **552.694,7888**. **35 schermate chiuse su 50, tutte ferme.**

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --form      # ⚠ SEMPRE con --form: la priorità è a fasce
    python3 tools/gate/tavola_stato.py           # e si incollano le 4 colonne nella tavola Figma

`gamma` da **Σ 2373** a **Σ 0**: 5072 · 3604 · 3813 · 3815, il kit al pixel alle quattro
bande. Diff a blocchi 8×8 **26,49 / 21,09 / 18,35 / 16,07 % → 13,69 / 10,97 / 8,64 / 8,22 %**.
Diario completo in `scratchpad/schermata-gamma.md`; il cancello visivo è il §11.

Chiusi in questo giro: **«Link utili»**, **«I vantaggi»**, le tre card
`.building-blocks/card/details-content`, **l'hero**, la **card 5**, la **card 3** e infine la
**card 4** — che ha richiesto uno **SLOT `Corpo`** nuovo sulle 8 varianti di
`Card/detailed/bg` (spento di default, quindi le altre 22 istanze non si muovono).

Chiusa di conseguenza anche **`assistenza-home`**: Σ 22,28 → **1,57**, perché il «−8 di sm e
md» dichiarato residuo il 13/08 era il buco di clearing dei float, già modellato su `cerca` e
`scheda-default` e mai riportato lì.

### Che cosa il cancello visivo ha trovato, e che cosa resta

Dieci difetti, **zero pixel di altezza** (200 frame identici alla cifra prima e dopo).
L'elenco è nel diario §11; i due che valgono oltre `gamma`:

- **La page `Asset` aveva UNA scheda per TRE asset**: `content-abstract-01` esiste in
  `generic/` (24 usi), `postemobile/` (3) e `postepay/` (3) con fotografie diverse, e la
  scheda unica — senza cartella nel nome — conteneva la postemobile. Rinominata, e caricate le
  altre due. Vale la pena censire **tutte** le schede della page `Asset` per lo stesso difetto.
- **Le etichette dei bottoni delle card stavano nelle main**, non nelle istanze: i tre
  consumatori del kit dicono tutti «Spedisci online» e «→ Scopri di più».

Restano, non toccate in questo giro:

1. **`premium`, `conti`, `myposte-index`**: chiuse sui numeri col cancello visivo **ereditato**
   dalla gemella invece che eseguito (`✅⚠` nella tavola, `tavola_stato.SENZA_GATE`).
2. **Il censimento della page `Asset`** di cui sopra.
3. La prossima schermata la decide `classifica.py --form --grappolo`: la fascia «da fare» parte
   da **`posteid`** (Σ 2348), ed è tutta nella terza fascia.

## Stato al 21/08 (quarto giro) — `myposte-index`: due blocchi chiusi, Σ 629 → 368

**Base**: 200 frame, checksum **548.747,6789**. **30 schermate chiuse su 50, tutte ferme.**

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --form      # ⚠ SEMPRE con --form: la priorità è a fasce
    python3 tools/gate/tavola_stato.py           # e si incollano le 4 colonne nella tavola Figma

Delta di pagina **−141 / −15 / −105 / −107**. Diario: `scratchpad/schermata-myposte-index.md`
§11 (In evidenza) e §12 (Profilo finanziario).

### Che cosa è stato fatto in questo giro

**«Profilo finanziario» a 424 · 272 · 256 · 256** (era +60 / +140 / +20 / +20), carta
**368 · 208 · 184 · 184**. `cards-bg-04` è `bg-config-01` **senza** `mode-stretch`, quindi
un'altra regola (`core.css:9316`) e il pattern `-01`; `Card/bg/config-01` ha **4 istanze vive,
tutte qui**. Quattro difetti: a sm la carta era impilata dove il kit la affianca; il
`padding-right` **È** la banda dell'immagine (240 a sm, 280 da md) e Figma lo sommava; il gap
dopo il titolo era 16 dove l'`h2.h3` dà 8, e al `p` mancava il suo `margin-bottom`; mancava il
`margin-bottom` della carta (token `component/card/margin-bottom`, già esistente).

⚠ **Il quarto difetto mascherava il secondo**: a sm carta +24 e margine −24 davano un blocco a
delta **0** con entrambi i pezzi sbagliati. Il controllo che lo rompe è confrontare carta e
blocco **separatamente**.

⚠ **Terzo morsetto in due giri**: un `minHeight` **sulla variante** (214 a xs·sm, 160 a md·lg)
che `overriddenFields` non elenca e che teneva la carta sm a +6. Il valore vero del kit è **166
sul `.panel-wrap`** (`core.css:9299-9303`), dove non morde mai: rimesso lì con l'ancora, perché
al posto suo non ci si rimetta un numero arbitrario.

Cancello visivo: blocchi 8×8 **16,49 % a lg** e **27,41 % a xs**, e il confronto a scorrimento
dice che nessun `(dx, dy)` fra −3 e +3 riduce la differenza su titolo, paragrafo e CTA — sono
allineati al pixel, il residuo è antialiasing.

### Aperte su `myposte-index` (misurate, NON eseguite)

Tutti i residui sono ora **negativi** (Figma più corta del kit): `abstract` −16/−24/−30/−8 ·
`Operazioni veloci` −24/−16/−16/−16 · `Le tue attività` −45/−35/−19/−43 · `Per i dipendenti`
−56/+60/−40/−40.

### Aperte, di sistema

1. **`maxLines` su un TEXT non attecchisce** in `Card/picture/stretch`: scritto `2`, rilegge
   `null` subito. Il clamp è stato messo come **altezza fissa del TEXT** dentro un frame che
   cresce. Da capire se serve `textTruncation` prima.
2. **I morsetti `min`/`maxWidth`/`minHeight` sulle varianti** sono ormai una classe: tre casi in
   due giri, nessuno visibile in `overriddenFields`. Varrebbe un censimento dedicato.
3. **`.pattern/card/picture/mosaic-stretch` è quasi un doppione** di `Card/picture/stretch` con
   l'asse `layout`: differisce per la CTA e per la classe `mosaic-wrap`. Da valutare.
4. Restano le voci del 21/08 mattina: `bacheca-messaggio` con l'hero senza titolo; la guardia
   delle immagini che non copre i `background-image`; la didascalia «12 asset» della page `Asset`
   che ne ha 26; e le tre del 20/08 (slot di `button-group/default` a `HUG`, `has border` da
   cablare, portatori di illustrazione che sono FRAME invece di istanze del catalogo).

### Il prossimo lavoro

Finire `myposte-index` con i quattro blocchi minori — il più grosso è **`Le tue attività`**
(−45/−35/−19/−43) — poi `bacheca-messaggio` (Σ 5172).

## Stato al 21/08 (terzo giro) — `myposte-index`: «In evidenza» CHIUSA, Σ 629 → 378

**Base**: 200 frame, checksum **548.987,6789** (era 549.076,6789 a inizio giro; il calo è
−89, cioè la somma dei quattro delta di `myposte-index` e nient'altro). **30 schermate chiuse
su 50, tutte ferme.**

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --form      # ⚠ SEMPRE con --form: la priorità è a fasce
    python3 tools/gate/tavola_stato.py           # e si incollano le 4 colonne nella tavola Figma

Diario: [`scratchpad/schermata-myposte-index.md`](scratchpad/schermata-myposte-index.md) §11.
Delta di pagina **−81 / +125 / −85 / −87**.

### Che cosa è stato fatto

1. **«In evidenza» a 454 · 287 · 325 · 309**, il kit alla cifra (era −13 / +170 / −45 / −23):
   era una `row` di **due** card senza ritaglio che a xs sbordava di 354px; il kit è un
   carosello di **tre** slide con `slidesToShow` 2 da 992.
2. **Asse `layout = stretch | stacked` su `Card/picture/stretch`** (4 → 8 varianti). Le
   quattro `mode-<banda>-stretch` del kit sono regole in **banda chiusa**: ogni banda impila o
   affianca per conto suo, e **tutte e otto le combinazioni esistono** fra i tre include. Le 32
   istanze di `home` e `brand` non si sono mosse.
3. **Cinque difetti di famiglia** trovati misurando: `min-height: 186` sulla colonna immagine;
   il `margin-bottom: 8` del `<p>`; il clamp mal calibrato (62 dove `.line-clamp-2` dà 48); il
   gap `.mb-1` = 4; e l'`h4` a 20/28 — da cui lo stile nuovo **`heading/h4`** coi tre token
   `typography/heading/{size,line-height,letter-spacing}/h4`.
4. **`Card/bg/config-01-stretch`**: il `padding-right` del kit **È** la banda dell'immagine
   (240 · 180 · 240), non 24 + 240. Zero istanze, correzione a costo zero.
5. **Cancello visivo, sei correzioni a zero pixel** (diff a blocchi lg 21,24 % → 16,50 %): la
   specifica focus dashed accesa su tutte e 8 le varianti (si vedeva anche su home e brand), il
   fondo `cards-pattern-02` mancante, `bg-risparmio@2x` caricato nella page `Asset` (terzo
   gradino della cascata), l'asset `01a/01b` al posto di quello di brand, le frecce slick, e la
   CTA 12px alta perché il `.panel-body` del kit è `flex: 1 1 0%`.

### Aperte su `myposte-index` (misurate, NON eseguite)

`abstract` −16/−24/−30/−8 · `Operazioni veloci` −24/−16/−16/−16 · `Le tue attività`
−45/−35/−19/−43 · `Per i dipendenti` −56/+60/−40/−40 · `Profilo finanziario` +60/+140/+20/+20.

### Aperte, di sistema (nuove di questo giro)

1. **`maxLines` su un TEXT non attecchisce** in questa famiglia: scritto `2`, rilegge `null`
   subito. Il clamp è stato messo come **altezza fissa del TEXT** dentro un frame che cresce.
   Da capire se serve `textTruncation` prima.
2. **`Card/picture/stretch` porta un `maxWidth` per variante** (743 · 472 · 619 · 752) di cui
   nessuno ha scritto la ragione, e il clone se lo porta dietro: una slide restava 472 dentro
   una pista da 720 **con l'altezza giusta**. Da misurare kit-side o da togliere.
3. **`.pattern/card/picture/mosaic-stretch` è ora quasi un doppione** di
   `Card/picture/stretch` con l'asse `layout`: differisce per la CTA (`.btn-default` senza
   `.btn-link`) e per la classe `mosaic-wrap`. Da valutare se collassarle.
4. Restano le voci del 21/08: `bacheca-messaggio` con l'hero senza titolo; la guardia delle
   immagini che non copre i `background-image`; la didascalia «12 asset» della page `Asset` che
   ne ha 26; e le tre del 20/08 (slot di `button-group/default` a `HUG`, `has border` da
   cablare, portatori di illustrazione che sono FRAME invece di istanze del catalogo).

### Il prossimo lavoro

`python3 tools/gate/classifica.py --form`. La fascia **post login**: finire `myposte-index`
partendo da **`Profilo finanziario`** (+140 a sm, il pezzo più grosso del residuo), poi
`bacheca-messaggio` (Σ 5172, e il punto 4 è già mezza diagnosi).

## Stato al 21/08 (secondo giro) — `myposte-index` IN CORSO: Σ 5002 → 629

**Base**: 200 frame, checksum **549.076,6789**. **30 schermate chiuse su 50, tutte ferme.**

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --grappolo   # ⚠ SEMPRE con --grappolo (direttiva 20/08)
    python3 tools/gate/tavola_stato.py            # e si incollano le 4 colonne nella tavola Figma

Diario: [`scratchpad/schermata-myposte-index.md`](scratchpad/schermata-myposte-index.md).
Delta di pagina **−94 / +295 / −130 / −110**; **quattro blocchi su dieci a delta 0** e la
scomposizione che torna alla cifra col delta di pagina a tutte e quattro le bande.

### Che cosa e' stato fatto

1. **«Il mondo Poste» (era l'86 % del delta) a 1928 · 1654 · 1352 · 1358**, il contributo del
   kit alla cifra: chiusa la riga delle dieci `Card/service`, l'equalizzazione delle etichette
   del `box-summary`, il `.btn-container` che mancava sotto l'intestazione, e il
   `margin-bottom` dell'`h2` spostato sulla colonna che lo trattiene.
2. **«Potrebbe interessarti» a 608 · 624 · 640 · 646**: era una griglia di tre card che a xs
   impilava, il kit e' un carosello di **quattro** slide che ritaglia. Ricostruito con la
   ricetta gia' usata sul carosello Notizie di `home`.
3. **La main `Card/picture` corretta al tier giusto**: mostrava i **due bottoni ereditati**
   dallo slot e `Size=default` dove il kit da' un solo `.btn-xs`. Censimento prima di
   scrivere: **88 istanze di pagina su 88 lo sovrascrivevano gia'**.
4. **«Il tuo patrimonio» a 221,64 · 173,64 · 189,64 · 195,64**: mancavano quattro margini
   adiacenti (`h2` mb 8, `row-space` margin-top, i due 16 del `my-3`). Ricostruito l'albero
   del kit, un frame per margine, ognuno col suo token.
5. **Il corpo di `Card/service` e' passato a SLOT** (ripreso su richiesta dell'utente): la nota
   «uno SLOT non hugga» era falsa — `createSlot()` da' un nodo senza auto-layout, ed e' quello
   a non huggare. Tolte cinque property (9 → 6), venti card riautorate col contenuto del kit,
   **200 altezze identiche alla cifra**.
6. **«Aiutaci a migliorare» a 384 · 272 · 280 · 280**: dentro c'era un'istanza di
   **`media-wizard`**, che nel markup della pagina **non compare** — stesso difetto gia' chiuso
   su `cerca-spedizioni`. Ricostruito l'albero del kit; l'illustrazione `ico-cloud-online`
   **era gia' nella page `Asset`** (la segnalazione di library che la dava per mancante era
   invecchiata) ed e' arrivata come istanza.

### Aperte su `myposte-index` (misurate, NON eseguite) — §8 del diario

- **«In evidenza»** (−13 / **+170** / −45 / −23): terzo carosello della pagina, **tre** slide
  (414 · 744 · 482 · 582) alte 363 · 188 · 210 · 188, senza puntini. Figma ne ha due, in una
  riga che non ritaglia. Le card 2 e 3 sono **`Card/bg/config-01-stretch`**, che esiste gia' e
  porta in descrizione l'ancora di *questa* pagina.
- ⚠ **`Card/bg/config-01-stretch` ha il padding doppio**: il suo `wrap` porta
  `paddingRight 24` **oltre** alla colonna `img-wrap` da 240, mentre nel kit il 240 *e'* il
  `padding-right`. A 558 il pannello di testo esce 270 contro i 292 del kit. **Zero istanze**:
  si corregge sul componente senza toccare nessun consumatore.
- Restano `abstract`, `Operazioni veloci`, `Le tue attivita'`, `Per i dipendenti`,
  `Profilo finanziario`.

### Aperte, di sistema

1. **`absoluteBoundingBox` sul frame di pagina NON scioglie una scatola stantia piu' in
   basso.** Il dump ha riportato `myposte-index — lg` a 4202,28 con dentro 163,64 di
   contenuto; leggere i discendenti (o il round-trip del `primaryAxisSizingMode` sulla catena)
   lo rimette a 4136,64. Il dump della base ora **scende di qualche livello in ogni frame**
   prima di leggerlo; `tools/gate/dump_altezze.js` va allineato.
2. **`layoutSizingHorizontal` e' un no-op silenzioso su un nodo invisibile**, e il giro
   accendi-scrivi-rispegni lascia la scatola alla misura ACCESA (si scioglie sulla main col
   `resize()` a un valore diverso).
2-bis. **`setProperties` che cambia una VARIANTE va da solo nella chiamata**: scritti `Size` e
   `Type` insieme, `Type` attecchisce e `Size` torna al default, senza errore. Va sempre
   riletto.
3. Restano le voci del 21/08 mattina: `bacheca-messaggio` con l'hero senza titolo; la guardia
   delle immagini che non copre i `background-image` (gia' dichiarata in
   `tools/gate/misura_forma.mjs`); la didascalia «12 asset» della page `Asset` che ne ha 26.
4. E le tre del 20/08: lo slot di `button-group/default` a `HUG` (685 istanze), `has border`
   da cablare su `advantage-detail-spec/contenitore`, i portatori di illustrazione che sono
   FRAME con un fill invece di istanze del catalogo.

### Il prossimo lavoro

Finire `myposte-index` partendo da **«In evidenza»** (da sola +170 a sm, cioe' il grosso del
residuo), poi i cinque blocchi minori e il cancello visivo.

⚠ **Un'altra sessione lavora sullo stesso file**: il PR **#44** («Base rigenerata dopo il
merge: 31 chiuse su 50») e' aperto in parallelo. Prima di riaprire, rigenerare la base e
confrontare le liste delle chiuse.

⚠ Prima di riaprirla, **rigenerare la base**: e' il primo passo del giro, e il file vivo ha
piu' di un autore.

## Stato al 21/08 — `profilo` CHIUSA, trentesima; apre la fascia POST LOGIN

**Base**: 200 frame, checksum **544.113,6788**, rigenerata dal file vivo a inizio giro
(544.321,6788) e poi **invariata per tutto il cancello visivo**. **30 schermate chiuse su 50.**

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --form      # ⚠ SEMPRE con --form: la priorita' e' a fasce
    python3 tools/gate/tavola_stato.py           # e si incollano le 4 colonne nella tavola Figma

`profilo` chiude a **Σ 0** (2653 · 2005 · 1735 · 1726, il kit alla cifra) e col cancello
visivo eseguito su tutte e quattro le bande: blocchi 8×8 **11,04 / 10,03 / 9,10 / 6,72 % →
10,05 / 7,91 / 7,24 / 5,45 %**. Diario: `scratchpad/schermata-profilo.md`.

**La fascia «con form» e' interamente chiusa**, quindi si e' passati alla seconda:
`classifica.py --form` la ordina, e dentro la fascia decide la distanza dal kit.

### Che cosa e' stato fatto

Sui numeri, due difetti in un blocco solo (`abstract/default-12col`, −33/−97/−56/−56):

1. **`has breadcrumb` non pilotava niente**: la property esiste con default `true`, ma nelle
   varianti `xs` e `sm` **il nodo non esisteva**. Aggiunto e cablato.
2. **Il `paddingBottom` di `mode-reverse`** (64 + 32 di margine): `profilo` e' l'unica delle
   **dieci** consumatrici ad avere quella classe → override d'istanza, non main.

Col cancello visivo, **sei difetti a delta di altezza zero**: l'illustrazione dell'hero
mancante (un `background-image` di `myp.css`, non un `<img>`), il pattern `::after` di
`mode-reverse`, l'anello di completamento (era la famiglia della HEADER), il grassetto di
`<strong>`, un punto di troppo, e il titolo centrato a xs dove il kit lo vuole a sinistra.

### Aperte, di sistema (misurate, NON eseguite)

1. **`bacheca-messaggio` e' scesa da Σ 4722 a Σ 5173** — e non e' una regressione: le sue
   istanze dell'hero erano **congelate all'altezza della main**, e toccare la main le ha
   sciolte. Sotto c'era che il frame `title + subtitlexx` e' **`visible: false` a tutte e
   quattro le bande**: l'hero di quella pagina non ha titolo. Il dato e' pronto per il suo
   giro.
2. **La guardia delle immagini non copre i background CSS.** Conta gli `<img>`, e la sua
   ipotesi (`<picture><source>` scambia il file senza cambiare il numero di elementi) non vale
   per un `background-image` che il breakpoint accende e spegne. Su `profilo` il kit da' 0 a
   tutte e quattro le bande e Figma 0 · 2 · 2 · 2, **correttamente**. Da dichiarare nello
   strumento.
3. **La sezione «Illustrazioni, mappe e UI» della page `Asset` dichiara «12 asset» e ne ha
   26** — il conteggio in didascalia era gia' stale prima di questo giro. Non toccato per non
   metterci un secondo numero non verificato.
4. Restano le tre voci di sistema del 20/08: lo slot di `button-group/default` a `HUG`
   (685 istanze), `has border` da cablare su `advantage-detail-spec/contenitore`, e i
   portatori di illustrazione che sono FRAME con un fill invece di istanze del catalogo.

### Il prossimo lavoro

`python3 tools/gate/classifica.py --form`. La fascia **post login** continua con
**`myposte-index`** (Σ 5002) e **`bacheca-messaggio`** (Σ 5173) — che condividono l'hero e per
cui il punto 1 qui sopra e' gia' mezza diagnosi.

⚠ Prima di aprirle, **rigenerare la base**: e' il primo passo del giro, e il file vivo ha piu'
di un autore.

---

> ⚠ **La sezione qui sopra e' la piu' recente e i suoi numeri di base sono quelli validi.**
> Quella che segue viene dalla **sessione parallela** (PR #44) ed e' stata scritta prima: le
> sue misure restano vere per tutto tranne le tre schermate toccate dopo — `profilo`,
> `myposte-index` e `bacheca-messaggio` — quindi il suo checksum **543.296,6788** e' un
> fotogramma superato, non un numero sbagliato. Le altre 190 righe delle due basi coincidono
> alla cifra, `menu` compreso: la differenza *e'* il lavoro fatto in mezzo.

## Stato al 21/08 — PR #41 MERGIATO, e il file ha due autori

⚠ **Leggi questo prima di tutto.** Il PR #41 e' stato **mergiato** in `main`, e nello stesso
periodo un'altra sessione ha mergiato #40, #42 e #43. Il ramo `claude/continua-il-lavoro-z6kqwy`
e' stato riportato in avanti fino a `main` (fast-forward): **non ci sono commit locali non
mergiati**. Ogni lavoro nuovo e' un PR nuovo.

**Base rigenerata dal file vivo il 21/08**: **200 frame su 200**, 50 pagine, zero monche,
checksum **543.296,6788**. ⚠ La base che stava su `main` ne dichiarava **539.215,4913**, e la
differenza — **4081,19** — sta tutta su **`menu`**: `main` la registra a 988 · 1000 · 1000 ·
1002, cioe' l'altezza del **velo** del drilldown (`position: fixed`, alta quanto il viewport)
invece di quella della pagina. Il file vivo e il kit dicono 2251 · 1807 · 1979,19 · 2034.
*Quando due basi «dal file vivo» divergono non si sceglie un lato: si ri-misura* — e qui la
misura di adesso coincide con questa alla cifra. Non fidarti di nessun numero scritto prima di questa riga —
`conti`, `carte`, `scheda-default`, `serv-online-*` e `appuntamenti-home` sono state chiuse
dall'altra sessione mentre questa lavorava.

    tools/gate/dump_altezze.js  incollato in use_figma   →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --grappolo

> **La prova di merge che regge non e' una sola.** Il webhook diceva `outcome: merged`, ma
> `git log origin/main | grep '(#41)'` **non trova niente** — perche' questo merge e' un
> *merge commit* e il numero non finisce nel soggetto. A confermarlo sono state le altre due:
> `git merge-base --is-ancestor <head> origin/main` (vera qui, falsa su uno squash) e la
> presenza dei file (`git show origin/main:tools/gate/condivisione.py`). *Una prova scritta
> contro un solo modo di mergiare vale finche' non cambia la strategia di merge* — e' scritto
> in CLAUDE.md, e questo giro l'ha ripagato al contrario: li' aveva fallito l'antenato, qui il
> numero.

### Stato reale: 31 chiuse su 50

Testa della coda, `classifica.py --grappolo`:

| Σ | schermata | |
|---:|---|---|
| 5002 | `myposte-index` | ● post login |
| 4723 | `bacheca-messaggio` | ● |
| 2373 | `gamma` | |
| 2348 | `posteid` | |
| 1665 | `assistenza-chiamaci` | |
| 1530 | `a02` | condivide `cards-comparison-01` con `scheda-default` |
| 1483 | `hub-scheda` | |
| 1267 | `profilo` | ● |
| 762 | `milano-cortina` | |
| 463 | `hub-indice` | |
| 338-340 | `a03` `a04` `a05` `a06` `assistenza-recupero-credenziali` | |
| 12-80 | `b01` `b02` `b03` `menu` | |

### Che cosa ha lasciato questa sessione (tutto gia' su `main`)

**1 · L'ordine di lavoro e' per GRAPPOLO, dal mozzo.** `tools/gate/condivisione.py` misura la
condivisione sugli include SSI del `main`; `classifica.py --grappolo` ordina. `tavola_stato.py`
passa il flag da se' e si rifiuta se non trova le bande. Ragione e limiti in
`PIANO-SCHERMATE.md` §«Ordine — per GRAPPOLO».

**2 · La page «Pagine di esempio» e' in fila unica**: y=0, gutter 200, margine 80 sui quattro
lati, page da (0,0), zero materiale sciolto, zero sbordamenti. Ogni pagina e' un **gruppo**
delle sue quattro bande dentro una **colonna** di sezione; lo stato sta nel nome del gruppo.
I confini delle sezioni sono i **tredici titoli di `index.shtml`**, ordine del kit compreso.

**3 · I drawer.** `sonda_dom.mjs --js=<espressione>` accende uno stato dinamico prima di
misurare. `Offcanvas/Default` ha ora **4 varianti** (aggiunte `sites` e `bacheca`), con il
**menu a pannelli** completo dei due livelli e del `back-side-panel`; nasce
`.atom/menu-navigazione/item`; assemblata la composita `drilldown/menu`.

**4 · `menu` costruita** — ed **era `b01`** (stesso `main`, stesse altezze del kit): il
drilldown e' un velo assoluto che non contribuisce all'altezza. La page e' tornata a **200
frame**, `ATTESI` e `FUORI_PAGE` aggiornati.

**5 · Due censimenti nuovi**: `scratchpad/dls-kit.md` (34 elementi nominati dal kit nel box
«Design language system») e `scratchpad/censimento-stati-nascosti.md` (509 righe: stati chiusi
di default e stati d'interazione, misurati).

### Quel che resta

| # | lavoro | dove |
|---|---|---|
| 1 | scendere il grappolo dalla testa: `myposte-index`, `bacheca-messaggio`, `gamma`… | `classifica.py --grappolo` |
| 2 | **il contenuto dei tre strati del drilldown** (titoli fatti, voci no) | `scratchpad/drawer-kit.md` |
| 3 | **cancello visivo su `premium` e `conti`**: `✅⚠`, gate **ereditato** dalla gemella | `tavola_stato.SENZA_GATE` |
| 4 | **join DLS ⇄ Figma**: due nomi in ogni descrizione | `scratchpad/dls-kit.md` |
| 5 | stati nascosti che pesano: accordion chiusi (**325**), tab non attive (**45 su 51**), skip link (**151**) | `scratchpad/censimento-stati-nascosti.md` |

### Voci aperte, misurate, da non ri-misurare

1. **`Card/bg/stretch` ha un morsetto sulla main**: `minWidth 471` / `maxWidth 472`, che
   `overriddenFields` non elenca.
2. Le tre voci di `scratchpad/schermata-brand.md` §9: le 16 card di `home` ad altezza
   congelata, l'asse `size` mancante su `.atom/carousel-serviceso/sm-xs`, `hub-indice` a +2.
3. **Difetti del kit da segnalare, non da modellare**: le funzioni che aprono il livello 1 del
   menu a pannelli sono **commentate** in `utilita.js` (496-559) — CSS e markup vivi su 31
   pagine; **37 pagine** hanno un bottone `aria-controls="drilldown-menu"` e l'elemento esiste
   su **una sola**; `#overlay` (`#1A1C1E @ .5`) e `.modal-backdrop` (`#000000 @ .5`) sono due
   scrim diversi per lo stesso ruolo allo stesso z-index.

## Stato al 20/08 (diciannovesimo giro) — `scheda-default` CHIUSA

**Base**: 200 frame, checksum **544.762,8527**, invariato per tutto il giro — e sono state
corrette **una ventina di cose vere**. **28 schermate chiuse su 50**.

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --grappolo
    python3 tools/gate/tavola_stato.py        # e si incollano le 4 colonne nella tavola Figma

`scheda-default` chiude a **Σ 0,06** sui numeri e col cancello visivo eseguito su **tutte e
quattro le bande**: blocchi 8×8 **7,59 / 9,21 / 8,71 / 12,46 %** (partiva da 8,47 a lg e
15,50 a xs). Ogni regione sopra 6500 di somma è stata classificata e chiusa; quelle rimaste
sono righe di testo le cui bande d'inchiostro **coincidono riga per riga**, cioè
rasterizzazione orizzontale.

### Che cosa è stato fatto — e nessuna di queste muoveva un pixel di pagina

| # | difetto | dove |
|---|---|---|
| 1 | contenuto della card ancorato in **fondo** (`primaryAxisAlignItems: MAX`), 46px di scarto | `Card/bg/stretch` |
| 2 | `ico-cloud-scrivi` **assente** dalla library e dalla page `Asset` | terzo gradino della cascata |
| 3 | 4 nodi dipingevano `ico-cloud-ufficio-postale` dove il kit dice `-online` | `img.img-responsive` |
| 4 | il kit ha il `display:flex` **commentato via**, quindi il corpo sta in cima | `box-message/default/small` |
| 5 | sottolineature **2px più in basso** (AUTO ≈0,21em, Chromium ≈0,07em) | 4 famiglie, 208 nodi su 50 pagine |
| 6 | allineamenti dedotti dalle classi invece che misurati | 10 titoli + 6 blocchi + 2 intestazioni |
| 7 | immagine `pill-showcase` ancorata in fondo invece che in cima a xs | 6 varianti |
| 8 | 12 gruppi di bottoni **8px più in alto** (manca l'`mt-*` nel `paddingTop`) | 4 bande |
| 9 | il `.panel` di Bootstrap ha **border 1px trasparente su 4 lati** | `accordion/item`, 198 istanze |
| 10 | spazio doppio dopo lo `</strong>` (l'HTML lo collassa, Figma no) | 4 bande |
| 11 | `pills-showcase-02a` è nativamente **308×650** e il kit lo forza a `width: 310` | `.atom/pill-showcase/image` |

Scritte due ancore che mancavano: l'asse `focus` di `.atom/pill-showcase/image` **è**
`mode-img-{top,middle,bottom}` (`core.css:3312-3324`, da 768; a xs è inerte), e la ricetta
del bordo trasparente sul `.panel`.

⚠ **Il token del bordo è stato spostato in `component/`** (indicazione dell'utente):
`utility/border/color` era **orfano** — creato nel giro precedente e mai applicato — ed è ora
`component/advantage-detail-spec/border-color`, nella collection `Component`.

### Aperte, di sistema (misurate, NON eseguite)

1. **Lo slot di `button-group/default` andrebbe a `HUG`**, così l'allineamento del gruppo
   torna a governare — ma sono **685 istanze** e il censimento dice che la maggioranza va a
   sinistra, cioè la resa attuale è accidentalmente giusta. Da fare come giro di famiglia,
   con il join kit ⇄ Figma per consumatore (`tools/gate/sonda_btn_align.mjs`).
2. **`has border` va cablata** su `.building-blocks/advantage-detail-spec/contenitore`, e il
   suo `defaultValue` portato da `true` a `false`: nel kit 21 occorrenze su 36 il bordo non ce
   l'hanno. Le classi in gioco sono `border-md-left` (8), `border-sm-left` (3),
   `border-xs-bottom border-sm-bottom` (4), più i padding `ps-md-4` / `ps-md-5` / `ps-sm-4`.
   Il token è pronto (`component/advantage-detail-spec/border-color`).
3. **I portatori di illustrazione sono FRAME con un fill immagine**, non istanze del catalogo
   (`img.img-responsive m-auto`, convenzione di tutto il file). Convertirli è un giro di
   sistema: finché restano così, un'illustrazione sbagliata passa ogni censimento sui legami.

### Il prossimo lavoro

`python3 tools/gate/classifica.py --grappolo`. Chiuso il mozzo, il grappolo continua con
**`serv-online-pagamenti`** (Σ 859,65) e **`serv-online-spedizioni`** (Σ 1225,92), che
condividono `campaign-alfa` e `accordion-more` con `scheda-default` — e quindi ereditano le
correzioni di questo giro: **ri-misurarle prima di aprirle**, la Σ in tavola è di ieri per
tutto ciò che non si è mosso in altezza.

⚠ Due cose da sapere prima di eseguire il cancello visivo:

- **`get_screenshot` può servire un render dalla CACHE**, e la firma è un conteggio di
  blocchi identico alla cifra. Si forza cambiando `maxDimension`, ma **più grande del
  naturale** (uno più piccolo SCALA e il diff peggiora invece di migliorare).
- **Il `.gitignore` copre `scratchpad/affiancate/`**: i PNG di lavoro non entrano nel repo,
  ci entrano i rapporti.

---

## Stato al 20/08 (diciassettesimo giro) — il cancello visivo di `scheda-default`

**Base**: 200 frame, checksum **544.762,8527** — invariato per tutto il giro. **27 schermate
chiuse su 50**; `scheda-default` è a **Σ 0,06** sui numeri e il cancello visivo è a metà.

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --grappolo

### Che cosa è stato fatto

Diff a blocchi 8×8 di `scheda-default`: **19,65 / 17,4 / 16,1 / 14,6 % → 16,56 / 11,18 / 10,19
/ 8,96 %** — da sm in su sotto la soglia del 12 %. **Sei difetti, e nessuno muoveva un pixel**:

1. **frecce e puntini** del carosello comparison (`active=next`, e **11 · 6 · 4 · 4** puntini,
   che è il numero di *pagine*);
2. il **prezzo dell'advantage**: i testi del kit («A partire da / 250 mila € / fino al
   31/12/2016», «Spedisci online») e l'asse **`color=accent`**, che esisteva già ed è il
   `.text-emphasis` del kit;
3. l'**immagine della prima `pill-showcase`** (`01b` a xs, `01a` da sm — le schede erano già
   nella page `Asset`);
4. il **link e il grassetto** nel `<p>` della seconda showcase, come range con la vernice
   ri-legata a `color/interaction/default/label/enabled`;
5. la **macchia gialla** delle quattro `ico-cloud-lettera`: non l'asset ma **16 override**
   d'istanza legati a `color/feedback/background/accent`, chiusi con `resetOverrides()`.

### Il prossimo lavoro

Finire il cancello visivo di `scheda-default`. Le regioni ancora accese sono elencate nel
diario §19 con banda, coordinate e numero di blocchi — la più grossa è il `<p>` della seconda
showcase a lg (picco già sceso da 239 a 100,8), poi i `.btn-container` (scostamento piccolo e
costante, da misurare per colonne d'inchiostro) e le due `pill-showcase` a xs.

Poi il grappolo: `serv-online-pagamenti` (859,65) e `serv-online-spedizioni` (1225,92), che
condividono `campaign-alfa` e `accordion-more` col mozzo.

---

## Stato al 20/08 (sedicesimo giro) — `scheda-default` a Σ 0,06 sui numeri

**Base**: 200 frame, checksum **544.762,8527** (invariato: le correzioni di questo giro non
muovono un pixel). **27 schermate chiuse su 50** più `scheda-default` chiusa **sui numeri** e
aperta sul cancello visivo.

    tools/gate/dump_altezze.js  in use_figma  →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --grappolo

### Che cosa è stato fatto

**`scheda-default` Σ 12 → 0,06**, tutto sulla card comparison, e in due parti.

1. **I numeri.** L'`.atom/offer-box` era `FIXED 64` su tutte e due le varianti dove il kit dà
   **56** e **66** (`.offer-box` ha `line-height: 20px`, e solo la prima riga di `offer-value`
   è 24/30). Creati `component/pricing/offer-box/line` (16/20) e la variabile
   `component/pricing/offer-box/line-height` — **non** si toccava
   `component/pricing/discount`, che ha 67 consumatori e un'altra ancora. E a xs il
   `paddingBottom` del `button-group` è stato **scollegato** da
   `component/button/group/margin`: in CSS quel margine collassa col `mt-3` che segue, in
   auto-layout si sommerebbe.
2. **Quattro difetti a delta di altezza ZERO**, tutti trovati dall'affiancamento: il carosello
   mostrava **una** card dove il kit ne mostra **tre** (il ritaglio stava sulla traccia invece
   che sulla finestra — nuova variabile `component/carousel/h-scroll/viewport-width`);
   l'immagine era di un altro asset (ora `postepay/cards-comparison` nella page `Asset`, e le
   **44 istanze** la sovrascrivevano tutte); `ut lorem` e `+ Button` al posto dei testi del
   kit; il `previous-offer` non barrato.

### Il prossimo lavoro

**`scheda-default`, cancello visivo**: la card comparison è chiusa, restano da guardare gli
**altri diciotto blocchi**. Diff a blocchi 8×8 **19,65 / 17,4 / 16,1 / 14,6 %**. Due voci già
misurate e pronte da eseguire, nel diario §18:

1. **Frecce e puntini** del carosello comparison — tabella completa delle posizioni per banda,
   frecce 36×36 gap 8 a `fine contenuto − 92`, puntini **11 · 6 · 4 · 4** a **23 px** sotto la
   card. Vanno `ABSOLUTE`, perché il blocco è già a delta 0.
2. Il **prezzo dell'advantage** porta contenuto segnaposto («Advantage / 7,00 € / Lorem ipsum
   dolet» dove il kit dà «A partire da / 250 mila€ / fino al 31/12/2016»; «Acquista online»
   invece di «Spedisci online»).

Poi il grappolo: `serv-online-pagamenti` (859,65) e `serv-online-spedizioni` (1225,92).

---

## Stato al 20/08 (quindicesimo giro) — le tre PR riunite, e `landing`/`premium` a Σ 0

**Base**: 200 frame, checksum **544.762,8527**. **27 schermate chiuse su 50.**
Rigenerala **prima di qualunque decisione** — il file Figma ha più di un autore, e in questo
giro se n'è avuta la prova più netta:

    tools/gate/dump_altezze.js  incollato in use_figma   →  scratchpad/ciclo-schermate/grezzo/figma.tsv
    python3 tools/gate/monta_altezze.py
    python3 tools/gate/classifica.py --grappolo

### 1 · Le tre PR aperte sono state riunite

`#39` (`carte`/`conti`), `#40` (Code Connect), `#41` (`home`/`brand`/`scheda-default`, la page
rifatta, i drawer) partivano **tutte da `main`** e lavoravano **sullo stesso file Figma**.
Il lavoro nel file c'è una volta sola; a divergere erano i documenti che lo raccontano —
`CLAUDE.md`, `HANDOFF.md`, la base delle altezze, `tavola_stato.py`, e `schermata-carte.md`,
che esisteva su due rami con contenuto diverso.

Risolti tenendo **entrambi i lati** ovunque il contenuto fosse additivo; per la base, **nessuno
dei tre valori** (546.406 · 546.502 · 544.790) era quello corrente: si è ri-dumpato dal file
vivo. I titoli di `HANDOFF.md` che vengono da #39 portano ora il marcatore `· PR #39`, perché
le due sessioni avevano numerato i propri giri per conto loro e i numeri collidono.

### 2 · `landing` e `premium` chiuse a Σ 0 — un difetto di famiglia contato tre volte

Il residuo dichiarato di `+8 a xs` stava in tre diari (`landing`, `premium`,
`scheda-default`) con **lo stesso numero**, e l'unità — **+4 per istanza** — diceva che il
portatore era per-istanza. È il `margin-bottom: 4` della `.slick-list`
(`accessible-slick-theme.css:129`), che nel kit **esiste solo dove slick si inizializza**:
`.campaign-alfa` senza `campaign-scroll` rende **497,98**, con **501,97**; da sm il
`max-height: 362px` mangia la differenza. In Figma quel 4 era `paddingBottom` **fisso** del
nodo `panel` sulle due varianti `xs`, quindi arrivava anche alle **7 istanze su 14** senza
carosello. Ora è un **nodo di 4px** con `visible` legato a `has carousel`.

Cancello: **196 bande su 200 ferme**, somma **−28 = 7 × 4 alla cifra**. `home`, `brand` e
`cerca` (chiuse) usano `-04`, cioè il carosello: non potevano muoversi, ed era una previsione
fatta prima di scrivere, non una speranza.

Tavola Figma `STATO — ciclo per schermata` rigenerata e verificata con lo screenshot: quattro
colonne a **1456 = 52 × 28**, nessun a-capo, margini della sezione `[80, 80, 80, 80]`.

### Il prossimo lavoro

`python3 tools/gate/classifica.py --grappolo`. In testa **`scheda-default`** (Σ 12), che è il
mozzo del grappolo: resta `+6 / −2 / −2 / −2` sulla card comparison (`content` 638/622/710/638
contro il kit 632/624/712/640) — misure nel diario, §16. Poi `serv-online-pagamenti` (859,65)
e `serv-online-spedizioni` (1225,92), che condividono `campaign-alfa` e `accordion-more`.

### Aperte

Le liste delle tre PR restano valide e non sono state ri-misurate in questo giro: vanno
ri-censite prima di eseguirle (è la regola scritta). Le due che questo giro tocca da vicino:

1. **Le slide autorate in pagina** (`home` e `banner` mettono la propria `slide-current` nello
   SLOT dell'hero) restano frame sciolti — lavoro per schermata, non scambio meccanico.
2. **Sei property orfane su `hero-homepage`** (`has-cta`, `has-head-pill`, quattro `Pillole`):
   nessun nodo le referenzia, e i template Code Connect le leggono (§ Code Connect di #40).

---

## Stato al 19/08 (dodicesimo giro) — `brand` da Σ 14 077 a Σ 0,06

Dieci blocchi su dieci a delta 0, piu' il cancello visivo (sei difetti a checksum
invariato). Il dettaglio sta in `CLAUDE.md` (§«`brand` chiusa a Σ 0,06» e §«Il cancello
visivo su `brand`») e in [`scratchpad/schermata-brand.md`](scratchpad/schermata-brand.md);
le tre voci lasciate aperte sono elencate nel §9 di quel diario e richiamate qui sopra.

## Stato al 19/08 (undicesimo giro) — `home` da Σ 9923 a Σ 0

**Base**: checksum delle 196 altezze **536.219,0896**. Rigenerala **prima di qualunque
decisione**: il file Figma ha piu' di un autore, e la sezione qui sotto racconta cosa costa
non farlo.

### Che cosa e' stato fatto

1. **Lo spazio prima dell'euro** su `carte` e `conti` (l'ultima voce di `carte`): il kit
   scrive `-15,35&euro;` **senza spazio** sulle cinque righe di movimento, Figma rendeva
   `-15,35 €`. 40 TEXT corretti, **zero pixel di differenza** — e' la classe di difetto che
   nessuna misura di altezza puo' vedere. ⚠ Nella stessa pagina il kit usa **entrambe** le
   forme (`+ 0,00 &euro;` ce l'ha): una passata per regola generale avrebbe rotto le altre.

2. **`home` aperta e portata da Σ 9923 a Σ 562** (+92 / −246 / −128 / −96). Diario completo in
   [`scratchpad/schermata-home.md`](scratchpad/schermata-home.md). Sei blocchi su nove chiusi
   al pixel: Notizie e `content-main` (i due **caroselli** che Figma impilava),
   `picture-stretch` (che portava un'intestazione **commentata via** nel kit), il trendy
   spezzato nei due blocchi del kit, il blocco `content (pills basic)` **rimosso** perche' nel
   kit non esiste, e il media object costruito con la pillola `tone=accent`.

3. **`main-pills tone=accent` non aveva il bordo.** E' l'unica variante del set senza lo stroke
   1px con `strokesIncludedInLayout`, mentre `default`, `xs-basic` (da sm) e `lead` ce l'hanno.
   Il kit: `.main-pills-clear` mette `border-color: transparent` ma il bordo **resta e occupa
   2px**. Effetto fuori da `home`: `assistenza-chiamaci` e `assistenza-recupero-credenziali`,
   entrambe lontane dal kit di centinaia di pixel.

4. **`home` chiusa a Σ 0**, cancello visivo compreso. L'ultimo blocco («Cerca spedizioni +
   Servizi in evidenza») era una costruzione: nel kit e' UN blocco con cinque righe di cui due
   si escludono a vicenda, e l'ordine cambia fra xs·sm e md·lg. E i **44 px** che restavano a
   xs — con una causa gia' scritta e credibile, «contenuto della slide» — erano di
   `tools/ssi_inline.py`: il lettore di attributi troncava `value="<h3 class=\"h2\">"` e il
   titolo spariva dal render **senza rompere la pagina**. Riparato.

5. **Tavola `STATO — ciclo per schermata` rigenerata**: 26 chiuse su 50, gate di igiene della
   sezione a 80 sui quattro lati, verificata con lo screenshot (il conteggio dei `\n` non e'
   una verifica).

### Da dove riparti

`classifica.py --form` mette in cima, nella fascia col form, **`brand`** (Σ 14077) e
**`scheda-default`** (Σ 14203,68) — le due schermate piu' lontane dal kit rimaste. Prima di
sceglierne una, **rigenera la base**.

Aperte e nominate su `home`, tutte senza effetto sull'altezza:
- il **+1** del `.main-pills-wrap` della campagna, misurato e non attribuito;
- la **pista dei servizi parte 12 px piu' a destra** del kit (proprieta' di
  `carousel-services`, condivisa con `myposte-index`, `conti` e `carte`);
- le **`content-heading` centrate a xs** su altre pagine (`appuntamenti-home`, `landing`,
  `premium`, `brand` in un censimento parziale). ⚠ La regola **non e' universale**: il kit usa
  sei combinazioni di classe diverse e a xs la base e' `center`. Va misurato per intestazione.

## Stato al 19/08 (dodicesimo giro · PR #39) — `carte` e `conti` chiuse

> ⚠ **La numerazione dei giri si biforca qui.** Dal 19/08 due sessioni hanno lavorato in parallelo sullo **stesso file Figma** e hanno contato i propri giri per conto loro: le voci marcate «· PR #39» vengono dal ramo `claude/continue-work-agents-jkibr1`, le altre da `claude/continua-il-lavoro-z6kqwy`. Riunite al merge del 20/08. Il numero del giro non è un ordinamento globale — lo è la **data** e, dove serve, il checksum della base.

**Base**: `scratchpad/ciclo-schermate/grezzo/figma.tsv` → `tools/gate/monta_altezze.py`,
checksum delle 196 altezze **546.406,2785**. **25 schermate chiuse su 50**, nessuna in corso.
Tavola Figma `STATO — ciclo per schermata` rigenerata e verificata con lo screenshot (quattro
colonne a 1484, nessun a-capo, margini della sezione `[80,80,80,80]`).

| | inizio giro | fine giro |
|---|---|---|
| `carte` | Σ 114,67 | **Σ 2,61** |
| `conti` | Σ 56,25 | **Σ 2,62** |
| `bacheca` | 0 | **0** |

Tutte e tre rendono `−0,65 / −0,65 / −0,66 / −0,66` contro il kit: è il **solo residuo di
float** già argomentato, uguale su tutte le bande. Blocchi 8x8 di `carte`:
**11,76 / 10,45 / 9,90 / 8,11 %** (a sm era 24,97 %).

> **Il giro è nato da sei rilievi visivi dell'utente, e nessuno dei difetti trovati muoveva
> un'altezza prima di essere corretto.** Il conto è quello che conta più dei Σ: le frecce del
> carosello mancavano su *ogni* carosello del file, i tab non avevano icone, un'istanza larga
> 1200 su 1334 spostava il breadcrumb di 67px, e un SVG scalato a metà mandava a capo il numero
> di carta tre volte. Nessun cancello numerico poteva vederli.

### Che cosa è stato fatto

1. **Frecce del carosello.** slick le inietta a runtime, quindi ci sono a tutte le bande;
   `.atoms/carousel-arrows` esisteva già e non era mai stata messa. Aggiunte a `carousel-services`
   (3 varianti, con `slick-list` come nodo che ritaglia e la coppia `ABSOLUTE` fuori dal box) e al
   carosello `carte payment` di xs: x resa **310 · 652 · 890 · 1145**, il kit al pixel.
2. **Asse icona su `.atom/tab/tab-item`** — `Has Icon` (default `false`) + `Icon Type`, gap 4, col
   glifo **blu** (`color/interaction/default/icon/enabled`, perché nel kit `a svg { fill: #0047bb }`).
   Acceso su `carte` e `conti`; `documentale` e `glossario` restano senza, come il loro markup.
3. **`.scroll-content-x > ul` non va a capo: scorre** (`core.css:632`). ⚠ Correzione a un mio giro
   precedente: avevo tolto il ritaglio citando `core.css:10781`, ma `.list-inline-basic` da sola
   non dichiara `overflow` — **l'antenato sì**. Otto righe di chip a **43,27**, blocchi
   `#content-filter` a **67,27 · 75,27 · 75,27** (59,27 su `conti` a xs, dove non è `hidden-xs`).
4. **`abstract/myposte-conti` rifatto.** Il pin diceva «completamente sbagliato» ed erano quattro
   difetti insieme: l'ultimo accesso in fila col breadcrumb invece che accanto all'`h1`, corpo
   12/18 bold invece di 14/20 regular, gap fra le righe che il kit non ha, e le istanze più
   strette del frame. Ora **171 · 155 · 189 · 201**, e `bacheca` — che condivide la famiglia — non
   si è mossa di un pixel.
5. **Le quattro `cards-payment`** riportate alla scala del kit (390×247,03 a xs, 455,98×288,83 da
   sm) coi corpi di testo scalati; il blocco «Le tue carte» chiude a **336,03** contro 336,02.
6. **`paragraphSpacing` a 0** sul box-message di `conti` e sulle 7 varianti del main.
7. **La property `label` di `.atom/user`** collegata al TEXT: 24 bande con header loggato
   rendevano «Anna Rita» col disco «P».
8. **Il titolo del riepilogo di `conti` a xs** ora va a capo come nel kit (colonna 294,33), e la
   `.payment-card` di `carte` rende 455,98×288,83 con i 6 della riga inline.

### Cose nuove nel file

Property `Has Icon` + `Icon Type` su `.atom/tab/tab-item`, `Icon Type` su
`box-message/rack/custom`; variabile `component/carousel/servizi/arrows-offset-top` (0·0·10·0);
`carousel-services` ristrutturato con un figlio `slick-list` che ritaglia. Descrizioni riscritte
sui tre set toccati.

### Sette cose che il giro ha insegnato

1. **Una scatola `FIXED` sbaglia in due direzioni opposte con lo stesso valore.** 16 istanze di
   `link/default` erano `FIXED 142`: la stessa misura rendeva un'etichetta da 111 «lontana 39» dal
   bottone e una da 160 «sbordante di 18». Il rilevatore è `layoutSizingHorizontal === 'FIXED'` su
   un'istanza che dovrebbe huggare, non il confronto col kit.
2. **Un legame su `width` riporta l'istanza a `FIXED`.** `abstract/myposte-conti` aveva la `width`
   legata a `tech/viewport/min-width`: finché c'è, `FILL` non regge. *La firma che lo distingue da
   una scrittura persa è che il valore **ritorna**, e si vede solo in un giro successivo.*
3. **`paragraphSpacing` vale 8 di default, e un `<br>` non è un paragrafo.** Un testo con
   interlinea 24 la cui altezza non è multipla di 24 ha un paragrafo di troppo. ⚠ La proprietà
   **non si scrive** su un TEXT dentro un'istanza e la rilettura conferma il valore scritto: il
   valore vero emerge solo **riscrivendo i `characters`**.
4. **`SCALE` scala la scatola, non il font.** È il difetto opposto al vettore stirato di `landing`:
   lì l'inchiostro seguiva la scatola, qui non la segue e la scatola resta coerente con sé stessa.
5. **Una property che esiste e non pilota niente è peggio di una property che manca**: il pannello
   mostra il valore giusto e chi lo imposta non vede cambiare nulla. Si trova solo leggendo
   `componentPropertyReferences` sul nodo, mai dal valore.
6. **Prima di dire che un testo va a capo diversamente, fai la prova controllata.** Le label di
   «Operazioni veloci» sembravano divergere: misurando i pezzi di stringa fuori tela, Figma spezza
   **esattamente dove spezza il kit**. Due numeri plausibili non discriminano.
7. **Lo stesso difetto costa 2,83 a una banda e zero alle altre tre.** La `.payment-card` è
   sbagliata ovunque, ma da md la sua colonna non è la più alta della riga.

### Il prossimo lavoro, in ordine

1. **`tools/gate/classifica.py --form`** (sempre con `--form`). La fascia col form è ora chiusa
   fino ad **`assistenza-home` (Σ 22,28)**, che è la prima aperta; poi `home` (9923), `brand`
   (14077), `scheda-default` (14228).
2. **L'asse `forma` sul box-rack** — misure kit-side pronte in `scratchpad/kit-misure-box-rack.md`;
   la C e la D restano da valutare (D è solo su `myposte-index`, raggio 16 da `myp.css`).
3. **Il residuo di 1,64 della nav-tabs**: `ul` con padding `4/0/24/0` e `li` a margine −1 fanno
   75,64 nel kit contro i 74 del componente condiviso. Vale su tutte le pagine con le tab.
4. **I 4px di scarto orizzontale** delle voci del carosello «Operazioni veloci»: nel kit la riga
   slick ha il margine negativo della `.row` (−12) e la `.slick-list` un padding di 8, quindi le
   voci partono a `container − 4`; in Figma la pista comincia al bordo del contenuto. Dichiarato,
   non corretto — non muove nessuna altezza.

> ⚠ **Buco di famiglia, ancora aperto**: `button/icon/on-light` ha `Size = default` (52) e `xs`
> (30); il kit chiede **36**, la taglia di `.btn-responsive`, che `button/default/on-light` ha e la
> famiglia icon-only no.

---

## Stato al 19/08 (undicesimo giro · PR #39) — dove sei, e da dove riparti

**Base**: `scratchpad/ciclo-schermate/grezzo/figma.tsv` → `tools/gate/monta_altezze.py`,
checksum delle 196 altezze **546.185,0296**. **23 schermate chiuse su 50**, tutte ferme.
Tavola Figma `STATO — ciclo per schermata` rigenerata e verificata con lo screenshot
(quattro colonne a 1484, nessun a-capo) — la sezione era andata a margine **−140** perché il
diario è cresciuto, ed è il gate di igiene ad averlo trovato.

| | inizio giro | fine giro |
|---|---|---|
| `carte` | Σ 592,47 | **Σ 198** |
| `conti` | Σ 797,53 | **Σ 211,10** |

### Che cosa è stato fatto

1. **La forma B del box-rack.** Le due righe «Carta di debito / Carta di credito» di `conti` e
   `carte` — **16 istanze** — rendevano la forma A (icona 24, contenuto che riflette a 768) dove
   il kit dà icona **48** e nessun riflusso. Nuovo componente `box-message/rack/payment-card`:
   **80 a xs e 96 da sm**, larghezze esatte su tutte e otto le bande.
2. **Il pannello di riepilogo.** `#content-main` rendeva un pannello di **login** — che era il
   *default della main* `Box summary/Default family=rack-cyan`, la cui ancora è il riepilogo di
   un **form**, non di un conto. Costruito `box-summary/riepilogo` (la forma C del censimento)
   con i campi in uno **SLOT**, perché il numero cambia per pagina: `carte` 2 campi
   (292 · 186 · 300 · 194), `conti` 4 in griglia 2×2 (462 · 274 · 282 · 282). Il kit al pixel.
3. **`.label-like` è 14/24, non 14/20.** Il building block `.building-blocks/summary/field`
   portava `body/small/regular`; lo stile giusto (`component/form/label`) esisteva già a 14/24 e
   non lo consumava nessuno. La descrizione del set diceva **già** «label-like 14/24»: era il
   valore a mentire, non la documentazione.
4. **Due difetti che non muovono un pixel**, trovati affiancando a scala 1: la freccia d'azione
   del tile di `bacheca` (uno slot `ABSOLUTE` **ignora** `counterAxisAlignItems` — il carrier è
   `constraints.vertical`, e la mia prima diagnosi era sbagliata) e l'**iniziale del bollino
   utente**, che era `A` dove il kit scrive `P` su tutte le pagine con header loggato.

### Cose nuove nel file

Componenti `box-message/rack/payment-card`, `box-summary/riepilogo`, `payments-bp` (page
`Asset`). Variabili `utility/display/hidden-xs`, `utility/spacing/n3-sm-n4`,
`component/tile/row/actions-padding-top`, `component/summary/bg/{width,height,offset-right,offset-bottom}`,
`component/summary/account/{wrap,col-1,col-2}-width`,
`component/summary/riepilogo-conti/{wrap-width,col-1-width,col-2-width,iban-buttons-gap}`.
Asset caricati: `payments-bp`, `bg-conti`.

### Sei cose che il giro ha insegnato

1. **Un figlio `ABSOLUTE` ignora l'allineamento del genitore.** L'incoerenza fra fratelli ha
   indicato il nodo giusto e io ho corretto la proprietà sbagliata: portare
   `counterAxisAlignItems` a `MIN` non ha mosso la freccia di un pixel. *La prima proprietà
   divergente che leggi non è per forza quella che rende — cambiala e guarda se qualcosa si muove.*
2. **Quando ciò che cambia col breakpoint è un ALLINEAMENTO, il carrier per-modo è il padding.**
   Né `constraints` né `layoutAlign` sono legabili a una variabile. E `STRETCH` è la scelta
   sbagliata quando vuoi che il valore **non** si adatti: ricalcola `y` e altezza sul genitore.
3. **Un figlio `ABSOLUTE` non si accorge che il genitore è cresciuto**, e col vincolo `MAX`
   l'errore si propaga **identico a tutte le istanze**. Lo sfondo del riepilogo stava 92px sotto
   il fondo, quindi ritagliato via, mentre il pannello misurava esattamente il kit.
4. **In auto-layout un `itemSpacing` NEGATIVO è lecito**, ed è l'unica forma che un margine
   negativo può assumere: un padding non può esserlo.
5. **`addComponentProperty` per un INSTANCE_SWAP vuole l'id del NODO, non la key** — la stessa
   trappola già scritta per `setProperties`, e la key era valida.
6. **Un `setBoundVariable` che non attecchisce non lo dice.** Su una cella che aveva anche
   `itemSpacing` legato nello stesso ciclo, il legame di `width` non è mai stato scritto: la
   cella portava a ogni banda il numero di lg, e a lg il numero era giusto. *Dopo aver legato una
   variabile, controlla che il LEGAME ci sia — non che il numero torni.*

### Il prossimo lavoro, in ordine

1. **Il +91,32 di `conti` a sm.** Il pannello ora è giusto (274 contro i 168 di prima), e quel
   +91 **era già lì, mascherato**: è la firma già documentata di un difetto e una compensazione.
   Va cercato negli altri blocchi di `conti` a sm.
2. **I blocchi per-pagina residui di `carte`** (−79,68 / −34,25 / −23,43 / −60,68). Misure
   kit-side già fatte in `scratchpad/kit-misure-carte-blocchi-2-3-4.md`; resta da confrontare la
   riga meta dell'header («BancoPosta online — Internet Banking / Ultimo accesso»), che in
   Figma sta sopra l'h1 e nel kit accanto.
3. **Il residuo di 1,64 della nav-tabs**: `ul` con padding `4/0/24/0` e `li` a margine −1 fanno
   75,64 nel kit contro i 74 del componente condiviso. Vale su tutte le pagine con le tab.
4. **Le forme C e D del box-rack** restano da valutare (D è solo su `myposte-index`, raggio 16
   da `myp.css`).

> ⚠ **Buco di famiglia, dichiarato**: `button/icon/on-light` ha `Size = default` (52) e `xs`
> (30); il kit chiede **36**, la taglia di `.btn-responsive`, che `button/default/on-light` ha e
> la famiglia icon-only no.

---

## Stato al 19/08 (decimo giro) — dove sei, e da dove riparti

**Base**: `scratchpad/ciclo-schermate/grezzo/figma.tsv` → `tools/gate/monta_altezze.py`,
checksum delle 196 altezze **546.486,2785**. **24 schermate chiuse su 50**, tutte ferme.

> ⚠ **Il checksum è cambiato di 6.746,8 rispetto al nono giro senza che io avessi scritto
> niente**: `conti` e `carte` — le due «scheletro» in cima alla fascia col form — sono state
> **costruite dall'utente** fra i due giri, e sono passate da Σ 3085 e Σ 3594 a **Σ 2,61 e
> Σ 2,62** (−0,65 costante alle quattro bande, la firma dei float). *Rigenerare la base è il
> primo passo del giro, non un'igiene: senza, `classifica.py` avrebbe mandato a lavorare su
> due schermate già chiuse.*

### Che cosa è stato fatto in questo giro

Chiusa la **voce 1** delle aperte: la `row row-space row-fix row-group` del blocco 8 di
`landing`/`premium` — 9 celle in assoluto dove il kit ha **tre** `.row.equalize-group` — è ora
`HORIZONTAL + WRAP` con la ricetta del blocco 6. Ma la misura ha trovato prima un difetto di
**famiglia**, e i due andavano fatti insieme:

1. **`Card/picture` era corta di 8 px a tutte e quattro le bande.** Il kit somma sopra il
   bottone **due** margini che stanno su elementi diversi — `mt-2` su `.btn-container` e
   `margin-top: 8` sul `.btn` (`core.css:9118`) — e in Figma ce n'era uno solo. Ora il
   `paddingTop` del `button-group` della card vale **16**, come le altre 89 istanze che
   portano `mt-2`. 100 istanze su 4 pagine.

   > ⚠ **Prima avevo costruito un wrapper `panel-footer`, ed era sbagliato** — l'ha detto
   > l'utente: `button-group/default` **è** `.btn-container`, e avevo avvolto in un frame
   > grezzo il componente che modella l'elemento di cui cercavo il portatore. Il censimento
   > delle **685** istanze mostra che quel `paddingTop` porta già **`8 + l'utility del
   > consumatore`** (8→469, 16→89, 24→49, 32→17, 0→61). Wrapper rimosso.

1-bis. **`button-group/default` ha ora lo SLOT `Bottoni`** (direttiva dell'utente: *«andrebbe
   fatto per bene, con gli slot»*). I due bottoni erano figli fissi di un frame `row` e i
   consumatori ne **nascondevano** uno; il censimento dà **20 firme di contenuto distinte** su
   171 istanze, con tre famiglie di bottone diverse. Convertito su tutte e quattro le varianti,
   geometria identica. Prima di eseguire, **positive control**: main finto → istanza →
   override → conversione → rilettura pulita: gli override sopravvivono e il figlio di slot è
   rimovibile. Esito sul vivo: **685 istanze su 685** su `SLOT`, zero slot vuoti, le 20 firme
   identiche, 196 altezze a **delta 0**.
1-quater. **Cancello visivo su `landing`, su richiesta dell'utente** — diff a blocchi
   **15,02 % → 6,99 %**, e le **196 altezze ferme in ogni passo**. Due difetti veri, nessuno
   dei quali un cancello numerico poteva vedere:
   - **tutte le card picture del file dipingevano l'asset sbagliato — 100 istanze su 100**
     (`landing`, `premium`, `scheda-default`, `myposte-index`). L'immagine giusta era già
     nella page `Asset`: bastava riusarne l'`imageHash`. Geometria e focus area erano già
     corrette (`ASSET-GRAFICI.md` p.39-40);
   - **il form di `landing` rendeva le etichette dentro il campo**: va su
     `content=placeholder` con `placeholder` **vuoto**, non su `content=none` — che modella
     `.form-group-abs`, la label flottante di `form-01`/`vol-01`.

   > ⚠ **Ho sbagliato una volta e vale la pena leggerlo**: ho «corretto» `content=none`
   > accendendo la label su tutte le varianti, e il controllo su un secondo consumatore
   > (`form-01`) l'ha smentito subito. Il kit ha **due pattern di campo**, e l'incoerenza fra
   > fratelli non lo sa. Ripristinato.

   Aperte, misurate: l'**hero è 3-4px più in alto in Figma** (inchiostro 117..298 contro
   120..302), e il main è condiviso da cinque pagine; **`myposte-index` ha 3 card picture dove
   il kit ne ha 4** (carosello, tre slide visibili — scelta legittima ma da dichiarare).

1-ter. **I margini del button-group cambiano col breakpoint — in due modi** (rilievo
   dell'utente). Misurati i 474 `.btn-container` del kit alle quattro larghezze
   (`tools/gate/sonda_btn_container.mjs`, nuovo): il **`margin-bottom`** è responsive su
   **420** e Figma lo modella già bene con `component/button/group/margin`; il
   **`margin-top`** lo è su **18**, perché l'utility del consumatore può essere una rampa
   (`mt-md-3` → 8/8/24/24, `mt-3 mt-md-4` → 24/24/32/32, `mt-2 m-sm-0` → 16/8/8/8,
   `mt-n3 mt-sm-n4` → −8/−16/−16/−16). Join col lato Figma: 6 già corrette, **`gamma` e
   `serv-online-pagamenti` a 24 costante** dove il kit dà 24/24/32/32 → corrette, **+8 a md e
   lg**, 4 righe su 196 mosse e le 24 chiuse ferme.

   > ⚠ **Restano 5 pagine dove Figma non ha un `button-group/default` in quella posizione**
   > (`vol-01`, `login`, `conti`, `cerca-risultati-luoghi`): là il `.btn-container` è
   > modellato altrimenti. Non è un difetto di geometria — `cerca-risultati-luoghi` è a Σ0 —
   > ma è un'incoerenza di modellazione da guardare quando toccherà a quelle schermate.

2. **La riga sciolta era l'alibi del difetto.** Il frame congelato distribuiva
   `24 + 407 + 32 + 383 + 32 + 359 + 8 = 1245` dove il kit fa
   `415 + 24 + 391 + 24 + 367 + 24 = 1245`: **stesso totale, ogni pezzo sbagliato**. Convertita,
   la riga è neutra per costruzione — i 24 di `.row-space` passano dal vuoto interno al
   `paddingTop`, e l'ultima riga non porta il `margin-bottom` della card perché lo annulla il
   margine negativo di `.row-fix`.
3. **Propagazione completata** su `myposte-index` e `scheda-default`, dove le card erano
   rimaste congelate e su `landing — sm` **ritagliavano via il bottone** (il `wrap` esterno
   ritaglia: una scatola incoerente coi propri figli è sempre un ritaglio che aspetta).

Dettaglio, misure del kit e le sette leve provate per scongelare la geometria:
[`scratchpad/card-picture-mt2.md`](scratchpad/card-picture-mt2.md).

**Cancello**: 196 altezze, **189 ferme**; `landing` e `premium` invariate a tutte e quattro le
bande; le 24 chiuse tutte immobili. Le 7 mosse sono le due pagine che consumano la card e non
erano al kit — `myposte-index` Σ 5078 → **5022**, `scheda-default` Σ 14227,68 → **14203,68**,
entrambe *sotto* il kit, quindi gli 8 le avvicinano.

### Il prossimo lavoro

`tools/gate/classifica.py --form` (**sempre con `--form`**). Nella fascia col form le tre
grosse aperte sono **`home`** (Σ 9923), **`brand`** (Σ 14077) e **`scheda-default`**
(Σ 14203,68).

⚠ `carte` (Σ 2,61) e `conti` (Σ 2,62) sono **costruite ma non chiuse**: il residuo è −0,65
costante alle quattro bande, cioè la firma dei float, ma su di loro **non è ancora passato il
cancello del ciclo** (diff a blocchi 8×8 e affiancamento a scala 1) e non hanno un diario. Sono
il giro più economico disponibile — e per questo non le ho marcate chiuse nella tavola STATO:
lo stato è un giudizio, e quel giudizio chiede la verifica visiva.

⚠ Prima di aprirne una, **ri-misurare la voce**: in questo giro la voce di backlog descriveva
una conversione strutturale e il difetto dominante era un'altra cosa. È la quarta volta.

### Aperte

1. **Le slide autorate in pagina** (`home` e `banner` mettono la propria `slide-current` nello
   SLOT dell'hero) restano frame sciolti: contenuto editoriale **diverso** dal default, quindi
   convertirle in istanze di `.building-blocks/hero-slide` è un lavoro **per schermata**.
2. **Sei property orfane su `hero-homepage`** (`has-cta`, `has-head-pill`, quattro `Pillole`):
   nessun nodo le referenzia. Erano orfane da prima del nono giro.
3. **Il segnaposto del Banner Campaign Alfa** resta un buco di libreria dichiarato
   (`SEGNALAZIONE-LIBRARY.md`), come `ico-generic-document` (§8).
4. **Due debiti sullo SLOT di `button-group/default`**, scritti nella descrizione del set:
   `createSlot()` genera un id di property nuovo a ogni chiamata, quindi il set dichiara
   **quattro** property `Bottoni` (stesso debito di `main-pills` e `banner-campaign`); e
   `setProperties` su figli di slot **ereditati** è mutuamente esclusivo fra fratelli, quindi
   chi scriverà sulle 685 istanze deve **materializzare** il contenuto prima, oppure scrivere
   `characters` direttamente.
5. **Residuo dichiarato, `landing — lg`**: due istanze di card su nove tengono la scatola
   vecchia (383 e 359) mentre il loro `wrap` — il nodo che dipinge — è 391 e 367, giusto, e
   `absoluteRenderBounds` coincide coi fratelli sani. Riga, colonna e pagina sono esatte e lo
   screenshot lo conferma; **nessuna delle sette leve le muove**.

> ⚠ **Il censimento delle «altezze congelate» conta anche i `FILL`**: un figlio `FILL` ha
> `primaryAxisSizingMode: 'FIXED'`. Chi lo rifà deve escluderli guardando `layoutSizingVertical`.

### Chiusa: `landing` — Σ 2770 → **8**

Ventitreesima schermata. **11536,98 · 7520 · 6341 · 6245** contro il kit: **sm, md e lg al
pixel**, +8 a xs con la causa scritta. `premium`, che condivide otto blocchi su dieci, è
scesa da Σ 2772 a **574** senza un intervento suo. Diario:
[`scratchpad/schermata-landing.md`](scratchpad/schermata-landing.md).

Cancello: 172 bande su 196 ferme al primo giro; le 22 schermate già chiuse **tutte immobili**,
`banner` compresa (il suo hero ha cambiato portatore e il totale non si è mosso di un pixel).
Le uniche altre mosse sono `home` e `milano-cortina`, entrambe **sopra** il kit, dove il +16
corretto dell'hero allontana il numero.

**Fatto**: `tone=lead` su `main-pills` (quinto valore, 20 varianti, 5 variabili e lo stile del
paragrafo che il kit esclude dal `pop`); il **form del blocco 7 costruito** al posto del
segnaposto (771 · 537 · 529 · 535); **sei blocchi su dieci** che non portavano il proprio
`margin-bottom`; `component/abstract/hero/padding-bottom` = 53 sui sei main dell'hero.

### Il prossimo lavoro

`tools/gate/classifica.py --form` — la prima aperta della fascia col form è **`premium`**
(Σ 574), che è già stata mezza chiusa di rimbalzo e ha gli stessi dieci blocchi di `landing`:
è il giro più economico che ci sia.

### Aperte, con la misura già fatta

1. **Le card `Card/reactive/icon` del blocco 2 di `landing`**: l'illustrazione sta **sopra il
   titolo**. Il kit dà `.picture-wrap` alto **160** con `margin-bottom: 24` e immagine
   160×160; la card riserva **80** (un `Badge-80x80/Prodotti` invisibile) e l'illustrazione è
   un **vettore incollato** fratello della card, che la copre per 56px. Due difetti in uno —
   scatola sbagliata **e** violazione della regola «le illustrazioni sono istanze di main
   remoti» — e la scatola sta dentro un'istanza, quindi non si scrive dall'esterno: chiede un
   giro suo sulla famiglia.
2. **`campaign-alfa-00` e `-02` rendono le frecce del carosello in flusso a xs**: +4,01
   ciascuno, ed è l'unico residuo di altezza di `landing`. `has carousel` accende
   `.atoms/carousel-arrows` dentro `content-wrap`; nel kit le frecce sono fuori flusso e la
   card senza carosello non le ha affatto. La famiglia `banner-campaign` è condivisa da otto
   pagine: va misurata prima di toccarla.
3. **La `row-group` del blocco 8 di `landing` non è auto-layout**: 9 celle in assoluto dove il
   kit ha **tre** `.row.equalize-group`. Il margine dell'ultima riga di card è portato a mano
   dall'altezza del frame, col perché scritto nel nome del nodo.

### Chiusa: `cerca` — Σ 16 → **0**

Ventiduesima schermata, **1871,99 · 1542 · 1730 · 1718**, delta +0 su tutte e quattro.
Cancello: **195 bande su 196 ferme**. Diario:
[`scratchpad/schermata-cerca.md`](scratchpad/schermata-cerca.md).

Il residuo era archiviato come «quello dei float» e non lo era: **−8 tondi su due bande**.
Stava tutto nella `ul.list-tailback` del blocco «link utili», modellata come
`HORIZONTAL + WRAP` — che impagina per righe, mentre i float riempiono lo slot libero.
Ricostruita a due colonne con la ripartizione misurata dalla `x`.

### La prossima

`classifica.py --form` mette in testa alla fascia col form, fra le aperte,
**`assistenza-home`** (Σ 22,28) e poi le grosse (`landing`, `premium`, `conti`, `carte`).
⚠ Eseguire **sempre con `--form`**: senza, l'ordine e' un altro e sembra quello giusto.

### Chiusa: `bacheca` — Σ 1014,08 → **0**

Ventesima schermata. **1163,91 · 1177,48 · 984,84 · 996,84** contro il kit, cioè residui
sotto il centesimo di float. Cancello: **192 bande su 196 ferme**; blocchi 8x8
**11,48 / 8,76 / 8,09 / 6,49 %**. Diario:
[`scratchpad/schermata-bacheca.md`](scratchpad/schermata-bacheca.md).

Il grosso era **il riflusso del tile**, e il censimento dei 5 consumatori aveva rovesciato la
diagnosi: non un asse di `Tile/Default` (tre partizioni diverse su quattro pagine vive) ma
**contenuto dello slot `Fields`, autorato in pagina** — una `row gx-3` `HORIZONTAL + WRAP` con
le celle a **frazioni della larghezza dello slot**, che e' il modello vero perche' Bootstrap e'
proporzionale. Tile **208/209 · 225/225 · 102/103 · 102/103**, il kit al pixel.

⚠ **Residuo dichiarato**: la freccia d'azione del tile sta accanto alla descrizione invece che
in cima. L'allineamento del contenitore e' corretto; a posizionarla e' la sua scatola dentro
lo slot `Actions`. Non muove nessuna altezza.

### Chiusa nello stesso giro: `cerca-mappa-risultati` — Σ 432 → **0,06**

Delta **−0,0156 alle quattro bande**, cioe' il solo 0,02 della riga inline del track slick,
dichiarato nella descrizione di `component/search-filter/padding-y`. Cancello: **187 bande su
196 ferme** (le altre 5 differenze sono ≤0,04 e sono precisione — la base vecchia le teneva a
due decimali). Diario completo, con tutte le misure:
[`scratchpad/schermata-cerca-mappa-risultati.md`](scratchpad/schermata-cerca-mappa-risultati.md).

Le due cause previste erano quelle giuste, ma **la seconda aveva la diagnosi sbagliata**: non
«40 in piu' di contenuto» ma un `<p class="mb-3">` col chip distanza — **26 di line box + 16 di
margine = 42**, che e' esattamente lo scarto fra 252 e 210. E le card **non chiedevano una
famiglia nuova**: sono `.panel-cards` nuda, che la cascata rende **identica** a
`.panel-cards-default` (`core.css:9057` fa gia' cio' che fa `:9402`), quindi la famiglia era
gia' `Card/simple/default` — estesa con `has tag` e `has second line`, booleani di default
`false`, che e' il motivo per cui 187 bande non si muovono.

Token creati, tutti con l'ancora in descrizione: `component/search-filter/{padding-y,
button-height,track-width}`, `component/card/margin-bottom` (16·24·32·32),
`component/button/margin-top` (8).

### Il cancello visivo di quella schermata: una chiusa, tre aperte

Blocchi 8×8 **9,09 / 7,88 / 6,98 / 6,01 %**. **Nessuno dei tre residui muove un'altezza**, e
per questo nessuno era visibile prima dell'affiancamento. Sono misurati: chi li chiude non
deve rifare nessuna sonda (numeri nel diario, sezione finale).

1. **Le frecce slick della barra filtri.** Esistono al **solo sm** (a xs `prev` e' a x = −81,
   fuori schermo, e `next` e' `display:none`; a md e lg **non stanno nel DOM**). Bottone 36×36,
   cerchio `::before` **70% = 25,2** inset 15%, bordo 1px `#0047BB`, pieno `#E2E2E6` da
   disabilitato + icona a `opacity .33` (`accessible-slick-theme.css:188-280`). A sm `prev`
   x=22, `next` x=708 — ed e' anche la ragione del `margin-left: 50` del bottone «Filtri».
2. **La spunta della chip selezionata sta dal lato sbagliato**: il kit la mette **in coda**,
   `.atom/button-group/chip/multiple` la mette in testa e col glifo cerchiato. E' un difetto
   **dell'atomo**, da misurare sui suoi consumatori e correggere in un giro suo.
3. **I 24px di gutter della barra filtri.** La sua colonna porta **`p-0`**, quindi e' larga
   quanto il box del container (414 · 744 · 803,33 · 970) e appartiene alla famiglia
   `tech/grid/width/**container**`, non `content`. ⚠ Il carrier NON e' il `maxWidth` ma il
   `padding 12/12` del `container` a monte: chiuderla vuol dire spostare quel gutter sulle
   altre righe (la ricetta di `vol-01`), cioe' una scrittura su una main condivisa.

⚠ Le misure della barra filtri stanno in **`cerca.css`, non in `core.css`**, e sono dichiarate
per **banda chiusa** (`min-width … and max-width …`): non cascatano, ognuna va letta per se'.

### Voci di sistema chiuse in questi due giorni

- **`display-pop` sta sul BLOCCO, non sulla pagina** — 152 pin di pagina tolti, 200 pin di
  blocco accesi, rampa **cross** di `.content-heading` costruita
  (`component/section/heading`, 192 TEXT). `scratchpad/display-pop/RAPPORTO.md`.
- **Quarta rampa** `.h4.content-heading` (solo `profilo`): `component/section/heading-h4` +
  `typography/heading/weight/h4`.
- **Censimento `display-pop` rifatto**: un blocco commentato non e' un blocco — 213 → 210.
  Ora e' uno strumento, `tools/gate/censimento_display_pop.py`.
- **`cerca-risultati` chiusa a Σ 0** (il `−1` era il `min-height: 1px` di ogni `.col-*` di
  Bootstrap), con la foto della card stretch scalata come il kit (asse `scala` su
  `.building-blocks/media/detailed/image/vertical`).

### Aperte, nominate e misurate

1. **`home` modella un blocco del kit come due**: il kit ha un solo `<div class="content">`
   (righe 63-220) con dentro **sia la barra di ricerca sia le card «Servizi in evidenza»**;
   Figma ne fa due. Il testo del primo («Cosa stai cercando?») su `home` nel kit non c'e' — e'
   di `cerca`. Da fondere nel giro della schermata `home` (Σ 9859, la piu' lontana di tutte).
2. **I sei stili `heading/*` sono senza descrizione**, quindi nessuna delle loro rampe e'
   falsificabile contro il kit. `heading/small` e' 20/**30** e non copre `.h4` (20/28).
3. **`brand`** ha sciolto +366 a sm di geometria stantia: difetto vecchio diventato visibile.
4. **A xs la terza card di `cerca-risultati`** porta ancora una foto che il kit non le da'
   (743×285); l'altezza e' comunque giusta.

### Le regole nuove, tutte in `CLAUDE.md`

Le tre di questo giro: **in una riga `WRAP`, se OGNI figlio e' `FILL` sul counter axis niente
definisce l'altezza della linea e la riga collassa** — il piu' alto deve restare `HUG`, ed e'
anche il modello fedele dell'equalizzazione JS; **il `pop generic` non tocca `.panel-cards`**
(la lista vera e' cinque classi, `core.css:14393`), quindi il pin `Typography Variant` sul
blocco e' piu' largo del selettore del kit e va ristretto dove il kit non lo applica; **prima
di costruire una famiglia per una classe «diversa», leggi la cascata** — due classi possono
rendere identiche e la seconda essere ridondante.

Le tre del giro precedente: **un `FILL` senza `minWidth` in una riga `WRAP` non impila,
distribuisce** (il `minWidth` e' il carrier del riflusso, e si calcola come **intervallo** su
tutte le bande insieme); **gli override d'istanza si ritrovano per nome, ma solo se i nomi
coincidono NEL MOMENTO dello swap** — rinominarli dopo non li recupera; **un `use_figma` andato
in timeout PUO' aver applicato tutto**, quindi passate idempotenti e rilettura prima di
ri-eseguire.


## Il giro del 15/08 (secondo): `display-pop` per BLOCCO — giro di sistema, 50 pagine

**Cancello: 17 schermate chiuse su 17 FERME.** Checksum delle 196 altezze
**532345,4015 → 531757,4264**. Rapporto:
[`scratchpad/display-pop/RAPPORTO.md`](scratchpad/display-pop/RAPPORTO.md); sezione nuova in
`CLAUDE.md`. Base rigenerata (`dump_altezze.js` → `monta_altezze.py`) e tavola Figma
`STATO — ciclo per schermata` riscritta, cappello compreso.

Nel kit `display-pop` e' una classe del **blocco** `main > .content` — 213 blocchi, 122 pop,
**28 pagine miste** — e non sta mai sul `<body>`. In Figma **120 frame di pagina** pinnavano
`Typography Variant = pop`: un carrier che nel kit non esiste, e che faceva rendere pop anche
i 91 blocchi normali. Tolti tutti e **152** i pin di pagina, accesi **200** pin di blocco,
spenti 4. Creata la rampa che mancava — `.content-heading` e' 28/42 a lg **senza**
`display-pop` (`core.css:14377`, `/* Pop - cross */`) — con lo stile
**`component/section/heading`** su **192 TEXT**.

**`cerca-risultati` e' passata da Σ 14 a Σ 4: −1 a tutte e quattro le bande.** Resta **un**
residuo di altezza, la `.row.collapse` alta 1, gia' nominato e misurato. Per chiuderla
mancano solo due cose senza effetto sull'altezza: il **contenuto segnaposto del blocco 3**
(due bottoni dove il kit ne ha uno) e l'**affiancamento visivo a scala 1** alle quattro bande
(`tools/gate/scatta_pagine.mjs --fermo` + `get_screenshot` + `tools/gate/blocchi.py`).

### Cosa il giro ha lasciato aperto, gia' misurato

1. **`.h4.content-heading`** (solo `profilo`, 4 nodi) e' una **quarta** rampa:
   **20/28 · 20 · 20 · 28/42/0,19**. Oggi portano `heading/large`, cioe' 28/42 costante:
   sbagliati di 8 e 14 a xs·sm·md. La passata li ha **saltati apposta** (guardia sul nome).
   Serve `component/section/heading/h4` o equivalente.
2. **`landing` e `premium` hanno 10 blocchi in Figma contro 11 del kit** (manca un
   `content content-multiwrap`); `cerca` ne ha 3 contro 4, ma il quarto e'
   `content mb-3 sr-only`, invisibile: **non e' un difetto**.
3. **Contenuto segnaposto divergente** dove Figma non dice quello che dice il kit: `a02`
   («L'offerta» invece di «Scegli l'opzione»), `landing`/`premium` («Main pills Lead»,
   «Scopri di piu'»). Tutti dentro blocchi pop, quindi **inerti** oggi.
4. **`brand`** ha sciolto **+366 a sm** di geometria stantia. Non e' un difetto nuovo: e'
   quello vecchio diventato visibile — e a lg si e' mossa di −68 dove nessun valore e'
   cambiato, che e' la firma del ricalcolo, non della correzione.

> Il prossimo lavoro lo decide `python3 tools/gate/classifica.py --form` **sulla base
> appena rigenerata**. Dopo `cerca-risultati`, la prima aperta della fascia col form e'
> `cerca-mappa-risultati` (Σ 940), poi `bacheca` (Σ 1014) e `cerca-spedizioni` (Σ 2265).


## Il giro del 15/08: la base era stale, e il blocco 2 di `cerca-risultati`

⚠ **Prima di qualunque cosa, rigenerare la base.** All'apertura di questa sessione
`classifica.py` dava `cerca-risultati` a **Σ703**; il file diceva **202**. Il lavoro del
14/08 (pin del modo, `block-xs`, `abstract-advantage`) l'aveva gia' mossa e nessuno aveva
rimisurato. La base si rigenera con `tools/gate/dump_altezze.js` in `use_figma` →
`scratchpad/ciclo-schermate/grezzo/figma.tsv` → `tools/gate/monta_altezze.py`.
*Una base che non si rigenera non e' una base* — ed e' la terza volta che costa un giro.

**`cerca-risultati` da Σ202 a Σ84**, delta **+19 / +9 / −35 / +21**. Checksum delle 196
altezze **532521,4015 → 532351,4015**; le 17 schermate chiuse **tutte ferme**, si muovono
solo le tre pagine che condividono `Card/detailed/bg` (`cerca-risultati`, `gamma`, `brand`).
Diario: [`scratchpad/schermata-cerca-risultati.md`](scratchpad/schermata-cerca-risultati.md).

### Il blocco 2 chiuso a xs, sm e lg — dieci difetti in una card sola

Il **blocco 3 era gia' chiuso** (riga per riga contro il kit) e la tabella «cosa resta» del
diario era stale su cinque voci su sette. Tutto il lavoro stava nel blocco 2, e dentro il
blocco 2 in una card: `Card/detailed/bg`. Elenco completo nel diario; le tre voci che valgono
oltre la schermata:

- **l'asse `recommended` non faceva quello che dichiara**: pilotava il bordo giallo e lasciava
  il tag acceso in **tutte e otto** le varianti. L'asse pero' e' ancorato — non nel markup di
  produzione, ma nello **showcase** (`ui-elements-cards.shtml:700`, «Varianti supportate:
  `.panel-cards-recommended`»). *La pagina di showcase e' una fonte d'ancora.*
- **creato `component/section/body-bold`**, gemello grassetto di `component/section/body`:
  `body/medium/bold` e' 16/24 costante e **non porta la rampa pop**, quindi un range grassetto
  dentro una voce pop rendeva 16/24 dove il resto della riga rendeva 18/26.
- **creato `component/list/margin-top`** (8 costante): `ul { margin-top: 8px }`,
  `core.css:10717`, vale per ogni lista del kit. Non e' `utility/spacing/2` — quello e'
  ancorato al passo 2 delle classi di utilita', e due ancore diverse restano due token.

### Il separatore delle pillole, che nessuno aveva migrato

La prima scrittura ha fatto emergere un **−16 su `form-01` e `form-privacy` a xs**, due
schermate chiuse a Σ0. Non era una regressione: la scatola nuova era internamente coerente,
quindi il valore di prima era **geometria stantia** e le due pagine non erano davvero a zero.

`core.css:6678` da' a xs a `.main-pills-basic.separator` **e** a `.main-pills-xs-basic.separator`
un `border-bottom: 8px #f0f0f3` piu' un `padding-bottom: 8px`. La variante `tone=xs-basic`,
costruita il 14/08, li modella gia'; ma le **20 istanze** di `form-01`, `form-privacy` e
`form-02` sono rimaste sul workaround precedente (`tone=basic` a xs, `default` da sm, padding
a mano). Migrarle **non si puo'**: le property `Content` dello SLOT hanno id diverso per
variante, quindi `setProperties({tone})` lascia lo slot vuoto — provato, `form-02 lg` e' passata
da 304 a 190 e il contenuto e' tornato solo rimettendo la variante di partenza.

Risolto seguendo il kit: la regola CSS elenca **tutt'e due** le classi, quindi il separatore
appartiene anche a `tone=basic`. Portati li' i due nodi, `visible: false` di default.

## Tre correzioni al metodo, pagate in questo giro

1. **Una `use_figma` andata in timeout puo' aver applicato.** Il file lasciava intendere un
   no-op. Falso: la prova su `form-02 lg` e' andata in timeout **e la scrittura era passata**.
   Dopo un timeout si rilegge sempre, assumendo che possa aver scritto.
2. **`absoluteBoundingBox` sul frame di pagina non forza il ricalcolo dei discendenti
   profondi.** Il dump delle 196 dava ancora `form-privacy` a 3077; letta l'istanza della
   pillola, la pagina e' uscita 3093. Il dump non e' un rilevatore di geometria stantia in
   profondita': va letto il nodo che e' cambiato.
3. **Su un frame ORIZZONTALE il `primaryAxisSizingMode` e' la LARGHEZZA.** Usandolo per
   sbloccare l'altezza ho mandato due righe della card a `HUG` e il testo e' rifluito. Per
   l'altezza di un frame orizzontale si usa `counterAxisSizingMode`. (Regola gia' scritta nel
   diario di `banner`, ri-pagata.)

E una camminata che cerca un frame **per nome** scende dentro tutti gli altri: tre timeout di
fila non erano il file occupato, era la ricorsione che non si fermava ai frame di pagina.

## La prossima, in ordine

⚠ **L'ordine e' a tre fasce** (direttiva utente): prima le schermate **con un form**, poi le
attivita' **post login**, poi il resto — e la distanza dal kit vale **dentro** la fascia. Si
legge con `python3 tools/gate/classifica.py --form`; **senza il flag l'ordine e' globale e fa
scegliere la schermata sbagliata**.

**In corso: `cerca-risultati`** (Σ **50**), con quattro residui tutti nominati e misurati:

| # | difetto | costo |
|---|---|---|
| 1 | blocco 2 a md: il titolo sta in `col-md-4` (281px) e va a due righe; Figma lo tiene `FILL` su 610 | −36 |
| 2 | `display-pop` e' **per blocco** nel kit e **per pagina** in Figma: +5 sul blocco 3, +6 sul blocco 4 | +11 a lg |
| 3 | blocco 3, riga 5: la `.row.collapse` alta 1 | −1 ×3 |
| 4 | contenuto segnaposto nel blocco 3: due bottoni dove il kit ne ha uno (non muove l'altezza) | 0 |

**Chiuso il blocco 4** (era +20/+10/+2/+16): delta **0 a xs, sm e md**, e il difetto non era
nel blocco ma nel **componente**. `media-wizard` ha l'ancora `.media.media-wizard`, che nel kit
esiste **solo** su `assistenza-recupero-credenziali` (`pills-light-wizard-05`); le altre
**cinque** pagine che lo istanziano hanno un blocco diverso (`pills-light-wizard-02`: griglia
`col-sm-3` + `col-sm-9`, `h3` invece di `h2`, bottone primario invece di link inline,
illustrazione `cloud-online` invece di `risparmia-tempo`, e l'immagine dal lato opposto).

Costruito l'asse **`layout = media | grid`** con default `media`, quindi i cinque consumatori
non migrati **non si muovono** (verificato). Migrata solo `cerca-risultati`. Piu' due token
`component/media-wizard/grid/image-{width,height}`: `img-responsive` e' una percentuale del
genitore, e Figma non la sa esprimere — `targetAspectRatio` **non esiste su INSTANCE** in
questa versione dell'API (provato), e `FILL` con due figli divide in parti **uguali**, non 3:9.

> **Una scatola ferma non e' sempre geometria stantia.** La colonna di testo restava 100 con
> dentro 70 + 60: era `FIXED 100` ereditata dalla variante `media`, col blocco di testo `FILL`
> schiacciato dentro a 40. Il round-trip non la scioglie. Si distinguono cosi': la stantia si
> scioglie ricalcolando, il sizing sbagliato torna al valore di prima.

⚠ **Aperta, e ora misurata**: le altre quattro pagine con `media-wizard` nella forma sbagliata
— `cerca-spedizioni` e `myposte-index` usano `wizard-02` verbatim (basta `layout=grid`),
`profilo` e `bacheca-messaggio` hanno varianti proprie di `box-editable-area`, da misurare.
Non migrate: il ciclo e' una schermata alla volta, e migrarle senza misurarle sarebbe indovinare.

> Il residuo 2 e' **strutturale**: il kit da' a `.panel-body` un `margin-left` negativo che lo
> fa spanare l'intera card, e spinge le colonne con `col-*-push-*`; Figma modella il pannello
> come la sola colonna destra e calcola le colonne su 610 invece che su 891. E' anche la
> ragione per cui a sm la colonna della lista e' 355 contro 380,83 (li' invisibile, perche' il
> testo va a capo negli stessi punti). Va deciso guardando anche `gamma` e `brand`, che
> condividono la main: **non e' un numero da scrivere a mano**.

Poi `cerca-mappa-risultati` (940) e `bacheca` (1014). Post login: `appuntamenti-home` (641).
Nel resto: `b01` (36), `b03` (38), `b02` (104).

⚠ **`menu` e' temporaneamente fuori dalla page** (decisione dell'utente, 14/08): la camminata
trova **196** frame, non 200. Non va piu' tenuta a mano nel TSV: `monta_altezze.py` ha una
deroga `FUORI_PAGE` che **riporta i valori dell'ultima base e li dichiara** in output
(«⚠ valori RIPORTATI»), e fallisce se non ha niente da riportare — cosi' la guardia di
`classifica.py` sulle 50 chiavi regge senza che un numero vecchio si spacci per fresco. E
`dump_altezze.js` ha la guardia sul **totale atteso** (196): `monche` non basta, perche' una
schermata che sparisce per intero non e' monca, e' assente.

## Chiusa: `cerca-risultati-luoghi` — Σ|Δ| **0** (13/08)

**2131 · 1887 · 1855 · 1889: il kit al pixel alle quattro bande**, tre blocchi a delta zero
ciascuno, cancello visivo passato (blocchi 8,44 / 6,25 / 6,43 / 4,85 %). Sesta schermata
chiusa. Diario completo, con tutte le misure kit e le prove, in
[`scratchpad/schermata-cerca-risultati-luoghi.md`](scratchpad/schermata-cerca-risultati-luoghi.md).

Cosa e' stato costruito, e vale oltre questa pagina:

- **`component/tile/padding-x`** (rinominata da `component/tile/padding`) e
  **`component/tile/padding-y`**: il kit da' al `.panel-heading` padding **asimmetrico**
  (`16px 24px`, a xs `8px 16px`), che una variabile sola per quattro lati non puo' esprimere.
  Piu' il **bordo inferiore trasparente** di Bootstrap sullo slot `Content` — il pixel che
  mancava sempre. Tocca le **64 istanze** di `Tile/Default` su 5 slug.
- **`component/content-wrap/padding-x`** (16·0·0·0): l'utility `.px-3 .px-sm-0`, che nel file
  la portano due nodi soli e uno dei due non ce l'aveva.
- **`component/main-pills/table/margin-bottom`** (24·24·32·32): il massimo dei due margini
  che in CSS **collassano** (pillole 16·24·32·32, `.table-wrap` 24 costante).
- **`.building-blocks/table/row-cap`** (3 varianti): le colonne di una tabella del kit sono
  **proporzionali al contenuto** (`table-layout` non e' dichiarato), Figma divide in parti
  uguali e `width` non si scrive dentro un'istanza. La main generica `columns=4` ha 44 istanze
  su altre tabelle, quindi le larghezze hanno chiesto un set dedicato.

⚠ **Da fare nei rispettivi giri**, scoperto qui: `bacheca`, `conti` e `carte` vogliono il
`border-top: none` dal secondo riquadro in poi (36 override) e il contenuto vero dei tile —
sono scheletri, Σ 1014 / 3116 / 3673.

## La prossima, in ordine

1. ~~**La sagoma `content-pattern` ai padri**~~ — **chiusa il 13/08**. Costruito
   `.atom/content-pattern` (`13803:5119`, asse `pattern = 01|02`, rettangolo coi **vincoli**
   invece della `x` a mano) e un BOOLEAN `content-pattern` di default **false** sui tre set
   che la ospitano (`registrazione-prelogin`, `default-12col`, `my-poste`); le 12 copie a mano
   sono sparite. Zero differenza di resa: 200 altezze ferme, bordo a delta 0 su 7 colonne.
   Diario: [`scratchpad/content-pattern-ai-padri.md`](scratchpad/content-pattern-ai-padri.md).
2. ~~**Le due forme di `mode-reverse` a xs**~~ — **chiusa il 13/08**, e la voce sbagliava due
   cose: `profilo` **non le rende** (`.mode-xs-basic` le mette a `display:none`,
   `core.css:12926`), quindi l'unico consumatore è `index`; e quello che si vede non è la
   figura ma **la figura traslata MENO la figura** — una mezzaluna, perché l'ombra esterna è
   ritagliata fuori dal border-box di chi la getta. Modellata come vettore **calcolato** dentro
   la variante xs di `abstract/my-poste`, accesa dallo stesso booleano `content-pattern`:
   curva a **21 colonne su 23 esatte** contro il kit, 200 altezze ferme.
   Diario: [`scratchpad/mode-reverse-xs.md`](scratchpad/mode-reverse-xs.md).
3. ~~**Censimento degli sfondi sui 200 frame**~~ — **eseguito il 13/08**, con l'invariante delle
   **fasce a tutta banda** (`tools/gate/fasce_kit.mjs`, 50 pagine × 4 larghezze dal DOM). Ha
   trovato che **14 pagine su 50 non avevano lo sfondo di pagina** che il kit disegna
   (`body.pattern-*` → SVG 2300×6000, `core.css:7564-7610`): 56 frame. Corretto — creata la
   variante `pattern=bottom-02` mancante e acceso `show-bg` su 56 frame; ora 16 pagine su
   16, **0 difetti**, 200 altezze ferme.
   Diario: [`scratchpad/censimento-sfondi.md`](scratchpad/censimento-sfondi.md).
   **La pila**, seconda metà della voce, chiusa lo stesso giorno: censite le 200 bande col
   predicato «strato assoluto che dipinge sopra un fratello precedente» — **179 strati, 5 casi**,
   tutti `bg-pattern-abstract-04` a xs sulle 5 pagine dell'hero, dove il kit dà
   `z-index: -1` (dietro) e Figma lo metteva davanti. Corretto in 3 punti (1 nel main, 2 nelle
   slide autorate di `home` e `banner`); 20 pattern su 20 dietro la foto, 200 altezze ferme.
   Diario: [`scratchpad/censimento-pila.md`](scratchpad/censimento-pila.md).
4. ~~**L'header slim a xs**~~ — **chiusa il 13/08**, e non era «l'header slim»: il numero e'
   **18** (non 20), la causa e' `margin: 0 12px` su `.navbar-brand` a xs (`core.css:12786`) e
   riguarda **tutte** le famiglie d'header. Il token c'era ed era stato **azzerato** su una
   misura fatta dove i due margini si annullano. Ora 50 pagine su 50 a delta 0, 200 altezze
   ferme. Diario: [`scratchpad/header-marchio-xs.md`](scratchpad/header-marchio-xs.md).
5. ~~**Le bolle `.animation-objgroup`**~~ — **chiuse il 13/08**. Decisione dell'utente: un
   **fotogramma dichiarato**, t = 12,5 s. Costruito `.atom/animation-objgroup` (asse
   `gruppo = 01|02`) e messo nelle 5 varianti `concept=b` di `hero/intro`, acceso da un BOOLEAN
   `show-bubbles`. La forma che rende tutto possibile e' il **binario**: `relative-transform`
   non e' sovrascrivibile su un'istanza, quindi le posizioni devono essere indipendenti dalla
   larghezza — un frame largo 0,01 con vincolo `SCALE` porta la percentuale, la forma dentro
   porta l'offset costante. Il tema segue la collection `Theme`, non un asse.
   Cancelli: **200 span su 20 bande, nessuno oltre 0,5 px**; 200 altezze ferme.
   Diario: [`scratchpad/bolle-fotogramma.md`](scratchpad/bolle-fotogramma.md).
6. ~~**`cerca`** (Sigma 20)~~ — **chiusa il 13/08 a +0 / −8 / −8 / +0** (Sigma 16). Il +4 di
   xs era tutto nel blocco campagna: mancavano i 4px di
   `.slick-slider .slick-list { margin-bottom }` (accessible-slick-theme.css:129, che mordono
   solo a xs perche' da sm il `max-height: 362px` li clampa) e ce n'erano 8 di troppo per un
   doppio conteggio del margine del bottone (`my-3` sostituisce il `margin-bottom: 8` di
   `.btn-container`). Correggendo sono emersi **tre difetti della main `banner-campaign`** che
   `cerca` mascherava con override — bottone `Size=default` con icona dove il kit da'
   `.btn-xs` senza, un **secondo bottone acceso** che il kit non ha, `p-small` senza il
   margine 8 — e un difetto dello strumento: `dump_altezze.js` leggeva `n.height`, stantio
   dopo una scrittura su una main condivisa. Il residuo di sm·md resta quello **gia'
   argomentato** dei float. Diario:
   [`scratchpad/schermata-cerca.md`](scratchpad/schermata-cerca.md).

7. ~~**`assistenza-home`** (Sigma 22,28)~~ — **chiusa il 13/08**, con Sigma invariato e
   tre difetti veri corretti che nessuna altezza vedeva: `col-md-10 col-md-push-1` applicato
   gia' a sm (la pillola rendeva **596 a x=86** invece di **720 a x=24**), il gap fra freccia e
   testo a 0/6 invece di **4** (`.list-arrow-large.list-tailback` indenta 40 con `::before` a
   left 12, non 30 con left 0), e `component/main-pills/collection-link/item-min-width` che
   includeva il **gutter** di 12. Corretta anche la ripartizione fra le due colonne: i float
   non alternano pari/dispari quando una voce e' alta il doppio. La voce di backlog che
   descriveva il blocco 6 era sbagliata su tutti e tre i punti. Residui dichiarati: il **−8 di
   sm·md** (clearing dei float, stessa classe di `cerca`) e lo **0,55 per card icona**.
   Diario: [`scratchpad/schermata-assistenza-home.md`](scratchpad/schermata-assistenza-home.md).

8. ~~**`a01`** (Sigma 128)~~ — **chiusa il 13/08 a Sigma 0** (2323 · 1853 · 2025,19 · 2080, il
   kit al pixel; blocchi 8x8 **11,96 / 8,85 / 8,68 / 8,53 %**). Il blocco `content-main`
   portava l'ipotesi «probabilmente una griglia che non riflusce»: erano **quattro difetti
   indipendenti**, nessuno di riflusso, e **identici sulle 44 bande delle 11 concept** — il
   `margin-top` di `.row-space` non modellato (token gia' esistente), il `pop` che non arrivava
   alle voci di `.list-check` (il kit lo dichiara in **due regole gemelle**, `core.css:14419` e
   `:14425`), gli 8 di `margin-bottom` del `.btn` mancanti nel `btn-container`, e il `...`
   della pillola wizard trattato come paragrafo quando e' un **testo nudo**. Tutta la famiglia
   concept e' scesa con lei.
   Diario: [`scratchpad/schermata-a01.md`](scratchpad/schermata-a01.md).

9. **`b03` e con lei tutta la famiglia Concept B** — giro del **14/08**, quattro cause su
   cinque chiuse: **Sigma 1340 → 260** sulle cinque pagine (b01 258→60, b02 338→104,
   b03 218→**58**, b04 282→**16**, b05 244→**22**), **180 frame su 200 fermi**.
   L'avvertimento di questa consegna («il +163 di `b03` e il +124 di `a04`/`a06` hanno la
   stessa forma, scomponi il blocco xs comune») aveva **il metodo giusto e il perimetro
   sbagliato**: la forma comune non e' delle undici concept ma delle **cinque Concept B**, e
   non e' del blocco xs ma di `#content-main` a tutte e quattro le bande.
   - **le cinque b portavano il chrome `.content-multiwrap-pattern`**, che il kit da' solo a
     Concept A: `padding 1px` + `margin-top 28` + `padding-top 16` + `margin-bottom 32` =
     **+78 costante** (core.css:8144-8156). I quattro token erano **giusti**, con l'ancora in
     descrizione: sbagliato era **chi li consuma**, e nessun censimento sui letterali o sui
     valori poteva vederlo. Censito sui due lati: kit 10 pagine, Figma 14;
   - i due `.content-wrap` sono `bg-white`, e **`.bg-white` non dipinge bianco: e'
     trasparente** — Figma li dipingeva dell'azzurrino di Concept A su 40 nodi;
   - l'`h2` `.content-heading` vestiva `heading/large` (28/42 a tutte le bande) dove il kit
     da' **24/36 e 28/42 a lg**, cioe' `heading/medium`, che la rampa la risolve da se'; piu'
     l'allineamento `left`→`center` da sm e il `margin-bottom: 8` che mancava;
   - **la pillola dell'offerta era larga come il `.container`, non come la sua colonna**
     (336·744·964·1164 dentro 390·596·779,33·946): messa a `FILL` rende **658·514·466·488**,
     il kit al pixel. Un difetto che a xs allunga di 126 e a lg accorcia di 78 e' sempre una
     **larghezza**, mai un valore;
   - creata `component/main/utility/margin-bottom-2-sm-5` (8·32·32·32) per l'utility
     `mb-2 mb-sm-5` dell'hero, e messa come `paddingTop` del blocco **successivo** perche'
     l'hero **dipinge** e il margine deve stare fuori dalla vernice.
   Diario: [`scratchpad/schermata-b03.md`](scratchpad/schermata-b03.md).

10. **`abstract-advantage` `template=tabella`** — stesso giorno, secondo tempo. Censito prima
    di toccare: lo spec `riga` e' usato **solo** da quel template e solo su `a03` e `b03`
    (16 istanze ciascuna, camminate sui 200 frame), quindi nessuna schermata chiusa e'
    esposta — e la descrizione del set, che citava anche `a01-elenco`, era **stale**.
    Corretti quattro difetti del set (padding `0/0/8/0` → **8/4/8/4**, `FIXED 48` →
    **HUG + `min-height: 46`** di `core.css:8822`, filetto `#1a1c1e` → **`#c6c6c9`**,
    `strokesIncludedInLayout` → **true**), tolto il bordo alla `price` che nel kit non ce
    l'ha, e trasformata la quarta "riga" in quello che e': il `<p>` della nota. Righe
    **46 · 59 · 46**. `b03` chiude a **−56 / −4 / +2 / +2** e il blocco di `a03` a
    **−48 / −4 / −4 / +2**; **192 frame su 200 fermi**, gli 8 mossi sono le due `*03`.

11. ~~**`b04` e `b05`**~~ — **chiuse il 14/08 a Sigma 0**, il kit al pixel alle quattro bande
    (`b04` 2135 · 1743 · 1919,1875 · 1960; `b05` 2039 · 1697 · 1919,1875 · 1946). **Il «+34 da
    trovare» non esisteva**: a sm·md `.abstract-wrap` ha `min-height: 290px` e a lg `356px`, il
    contenuto naturale della colonna e' 208 e 310, quindi il **clamp domina** e l'errore
    dell'advantage non arriva all'altezza. A xs `min-height` e' `auto` e li' si vede tutto.
    Due correzioni: la **nota di `b05`** (che e' di pagina, non di template — `template=base`
    rende esattamente il kit di `a04`) modellata come BOOLEAN `nota` di default **false** e
    accesa sulle 4 bande; e gli **8 del `margin-bottom` dei box** di `b04`, che il kit conta
    nella cella `.advantage-spec` (86) e non nel box (78, uguale in entrambi).
    Diario: [`scratchpad/schermata-b04-b05.md`](scratchpad/schermata-b04-b05.md).

## Prossima schermata

⚠ **L'ordine e' a tre fasce, non a Sigma globale** (direttiva utente, ribadita il 14/08):
prima le schermate **con un form**, poi le attivita' **post login**, poi il resto — e la
distanza dal kit vale **dentro** la fascia. Si legge con `python3 tools/gate/classifica.py
--form`; senza il flag l'ordine e' globale e **fa scegliere la schermata sbagliata**.

**In corso: `cerca-risultati`** (Sigma **202**, +55 / +45 / −85 / −17 — diario
`scratchpad/schermata-cerca-risultati.md`). Il **blocco 3 e' a delta 0 a xs, sm e md**;
restano il `+6` del titolo a lg (voce di sistema, sotto) e i **blocchi 2 e 4**, che valgono
insieme +56 / +46 / −84 / −22.
Poi `cerca-mappa-risultati` (940) e `bacheca` (1014). Post login: `appuntamenti-home` (641).
Nel resto: `b01` (36), `b03` (38), `b02` (104). Le schermate chiuse sono **diciassette**, tutte
nella fascia col form tranne le cinque del resto (`a01`, `approfondimento`, `b04`, `b05`,
`banner`).

> ⚠ **Il Sigma di `cerca-risultati` e' salito due volte (607 → 703) mentre il modello si
> avvicinava**, ed e' il pattern gia' scritto: le righe che si chiudono smettono di compensare
> il residuo. Le righe 2 e 3 del blocco 3 sono ora a **delta zero contro il kit a sm e lg**.
> *Il cancello non e' il totale: e' l'insieme delle pagine che non devono muoversi* — e le 17
> chiuse non si sono mosse in nessuno dei tre giri di oggi.

> **I giri del 14/08 (b03 → b05) stanno nella terza fascia**: il lavoro e' buono e verificato,
> ma **l'ordine era sbagliato** — erano stati scelti seguendo un HANDOFF che indicava `b03`,
> cioe' un segnalibro, invece dello strumento con la fascia. *Quando il piano e lo strumento
> divergono sull'ordine, ha ragione lo strumento — a patto di eseguirlo con le opzioni giuste.*

> ⚠ **`menu` e' temporaneamente fuori dalla page** (decisione dell'utente, 14/08). La
> camminata sui frame di pagina ne trova **196**, non 200: una guardia sul totale a 200
> fallisce a ragione, va passata a 196 finche' la schermata non rientra. La riga di `menu`
> resta nella base, altrimenti salta la guardia di `classifica.py` sulle 50 chiavi.

> ⚠ Di `b03` restano **due residui nominati**, tutti e due di tier componente e tutti e due
> con le misure gia' fatte (diario `scratchpad/schermata-b03.md`):
> 1. **la cella prezzo e' una composizione, non un numero**: il kit fa `p.price-detail` un
>    `table-row` con `price-value` 36px/**34** (40 a lg) + supvalue/currency 20/26 → cella 34,
>    riga **50**; Figma ha un testo solo. Vale −4 a xs·sm e +2 a md·lg. Il pezzo giusto
>    **esiste gia'**, e' il `price-detail` di `advantage-detail-spec/contenitore` (portato a 34
>    nel giro `a01`);
> 2. ~~**i due bottoni non si impilano a xs**~~ — **chiusa il 14/08**. Costruito l'asse
>    **`layout = inline | stacked`** su `button-group/default` e applicato a `b03` a xs, che era
>    `responsive=false, layout=inline` (**sbagliato due volte**: il kit da' `.btn-responsive`,
>    36 a xs, *e* lo span). Ora il gruppo misura **104**, il kit al pixel, e la pagina passa da
>    **−56 a −28** a xs.
>
> ⚠ E le sei **Concept A** restano nella fascia 292-358 con la stessa firma (+124 a xs,
> negative da sm): il chrome li' e' legittimo, quindi la causa e' un'altra e va scomposta a
> parte. `a03` e' l'unica che ha gia' l'advantage a posto.

## Due schermate chiuse si sono mosse, e NON sono rientrate da sole (15/08)

> ⚠ **Correzione, scritta al merge dei due rami.** Il titolo originale di questa sezione
> diceva «rientrate da sole» e concludeva «non serve altra azione». La causa era un'altra, e
> vale la pena saperla perche' porta a comportamenti opposti: i `−16` di `form-01` e
> `form-privacy` erano **veri**, e sono rientrati perche' **una sessione parallela li ha
> corretti** nello stesso file Figma, nella stessa ora. Il `−40` di `brand` idem (era il tag
> della card spento sulla main). Diagnosi e prove nella sezione di testa di questo file: la
> scatola nuova era **internamente coerente**, quindi il valore di prima era geometria
> stantia — le due pagine non erano davvero a Σ0, le reggeva una scatola mai ricalcolata, e
> ci e' voluto modellare il separatore delle pillole su `tone=basic` (`core.css:6678`).
>
> Resta vero, ed e' la lezione che vale, il paragrafo qui sotto sullo **stato intermedio**:
> se due sessioni scrivono lo stesso file Figma, un numero che si muove va ri-misurato prima
> di diagnosticarlo. Ma «si e' rimosso da solo» non e' una spiegazione: **qualcuno lo ha
> rimosso**, e finche' non si sa chi, la voce non e' chiusa.

### Il racconto originale, per come e' stato osservato dal ramo parallelo

Episodio chiuso in un'ora, e vale la pena tenerlo scritto perche' **nessun cancello di
questo progetto lo aveva rilevato**. Al check-in delle 15:28, rigenerata la base dopo il
merge di `origin/main`, `form-01` e `form-privacy` — tutte e due **chiuse a Σ0** — davano
**−16 a xs** (sm·md·lg fermi), e `brand` **−40 su tutte e quattro le bande**. I 16px stavano
dentro `content-main` (kit 2057,19 contro 2041,2 di Figma; a sm il blocco combaciava al
centesimo). Al check-in successivo, rimisurate: **2594,2 e 3093, il kit al pixel, Σ0**.

Non serve altra azione **su queste due pagine** (l'ha gia' fatta l'altro ramo, vedi la
correzione qui sopra). Restano due cose.

> **Il totale non lo rileva, e in quell'ora era pure SCESO.** L'unica cosa che ha visto la
> regressione e' rigenerare la base e rileggere le pagine **gia' chiuse**. *Il cancello non
> e' il totale: e' l'insieme delle pagine che non devono muoversi* — e questa e' la prima
> volta che quella regola trova qualcosa che nessun'altra misura vedeva.

> **Una misura presa mentre un'altra sessione scrive nello stesso file Figma non e' lo stato
> del file: e' uno stato intermedio.** Vale per Figma come gia' scritto per una cartella e
> per un file di dump. Prima di aprire una voce su un numero che si e' mosso, ri-misurare al
> giro dopo costa niente e qui avrebbe risparmiato una diagnosi.

Sonde lasciate pronte, utili comunque: `scratchpad/sonda-blocchi.mjs` (altezze dei blocchi
`main > .content` di qualunque pagina, a piu' bande) e `scratchpad/sonda-btncontainer.mjs`
(`.btn-container` e `.btn` con scatola e margini — sul kit di `form-01` a xs c'e' **un**
container alto **188 + 8**, tre `.btn` da 52 con margini 8/8 che collassano, e **68** da sm).

## Voce di sistema aperta il 14/08: `display-pop` e' per BLOCCO, il pin di Figma per PAGINA

Trovata chiudendo il blocco 3 di `cerca-risultati`, e vale su tutte e 50 le pagine. Nel kit
`display-pop` sta sul singolo `main > .content` (`cerca-risultati` ce l'ha sui blocchi 1 e 2,
non su 3 e 4); in Figma `Typography Variant=pop` e' pinnato sul **frame di pagina**. Il
titolo delle card dei blocchi non-pop rende cosi' **42 dove il kit da' 36** a lg.

⚠ **Non basta pinnare `default` sui blocchi non-pop**: dentro convivono due rampe che in
Figma usano lo **stesso** stile `heading/medium` —

| | kit | scopato a `.display-pop`? |
|---|---|---|
| `.content-heading` | 24/36, **28/42 da 1200** | **NO** (`core.css:14377`) |
| `h2`/`.h2` della card | 24/36, 28/42 da 1200 | **SI** (`core.css:14393`) |

Quindi serve **prima** uno stile con la rampa **incondizionata** per `.content-heading`
(oggi non ce l'ha: usa `heading/medium`, che a lg aliasa `Typography Variant`), **poi** il
pin `default` sui blocchi che nel kit non sono `display-pop`. Prima di eseguire, il
censimento dei due lati: quali `main > .content` portano `display-pop` nel kit contro quali
frame di blocco in Figma non pinnano `default` — e' lo stesso invariante che ha trovato i
`content-multiwrap` sbagliati sulle Concept B.

## Aperti nominati, senza schermata assegnata

- **L'include del footer** si sposta di ~20px al suo interno a sm: vale per tutte e 50 le
  pagine, va misurato al turno di una schermata dove il footer e' il soggetto.
- **`pills-light-usefull-link-01` su `gamma` e `scheda-default`.** Il kit lo include anche li'.
  In Figma su `gamma` il blocco usa `col-sm-10 col-sm-push-1` dove il kit dice `col-md-*` e il
  `main-pills` rende **1164 dentro una colonna di 946**; su `scheda-default` c'e' **solo il
  titolo**, la lista manca.

## 0. L'architettura delle collection: decisa ed eseguita (forma A)

**Chiusa il 30/07/2026, sera.** Scelta la **forma A** — quella proposta dal team:
i componenti consumano `Semantic` direttamente; ciò che varia al breakpoint vive
in `Responsive`, ciò che varia in pop in `Typography Variant`. Le ragioni, tutte
ri-censite prima di scrivere: dei 28 token di `Component`, **19** erano passaggi
puri 1:1 verso `Semantic`, **7** verso `Typography Variant`, uno era un **salto di
tier** verso `.Primitives` e uno un letterale; **zero alias entranti**; e l'unico
argomento per lo strato-cuscinetto (`tag/radius → radius/large`) cade perché
`radius/large` è un valore di componente travestito, già in backlog come tale.

### Come è stata eseguita, coi numeri

| Passo | Esito |
|---|---|
| Text style ripuntati | `component/content-heading/medium` (fontSize+lineHeight) e `component/list/list-item` (fontSize) legano ora **direttamente** i gemelli in `Typography Variant` |
| Nodi sorgente ripuntati | Data display **159/159**, Feedback **56/56** (i 7 main del tag), Containment **203** (144 override reali sulle radici di 18 istanze tag + 59 su figli d'istanza — convergenza **in una passata**: gli override erano già materializzati), Foundations **7** (campioni tipografici → gemelli TV, `setRangeBoundVariable`) |
| Seguiti da soli | Input, Section, Backup, Overlays: **zero residui senza toccarli** — compresi i 2.912 legami di Backup e gli 8 override dei link in linea su Section |
| Cancellazione | **26 variabili** rimosse a riferimenti zero verificati su tutti e tre i portatori (variabili, style, nodi) |
| Dangling dopo | **0** su 9.927 binding ricontrollati (Data display) e 2.750 (Feedback); screenshot dei main lista e tag corretti |
| `Component` ora | **2 variabili**: `modal/title/font-size` = **26 letterale** (kit `core.css:9778`, `1.625rem`; prima aliasava `.Primitives:typography/size/7` = 26 — salto di tier chiuso a valore invariato) e `modal/title/line-height` = **37 letterale** (Bootstrap `.modal-title` 1.42857143 × 26). Entrambe con `$description` |

**Effetto collaterale registrato:** i gemelli pop `Typography Variant:component/{area-heading,panel-card/heading}/*`
(4 variabili) hanno perso l'unico alias entrante e oggi **non li consuma nessuno**.
Non cancellati di proposito: codificano la variante pop misurata sul kit e
serviranno ai cicli di categoria. In backlog.

**Il secondo pezzo della forma A — fatto anche questo (30/07, tarda sera):** gli
11 ruoli tipografici che vivevano solo in `Responsive` ora esistono in `Semantic`
(`typography/heading/size/{medium,large,extralarge}`, line-height e
letter-spacing omologhi, `typography/body/{size,line-height}/large`) come **alias
al gemello di `Responsive`**, ognuno con la `$description` che dichiara come varia
— l'obbligo del meccanismo A. I **23 legami dei 14 text style** che puntavano ai
gemelli sono stati ripuntati sui ruoli: ora ogni style lega `Semantic` (o
`Typography Variant`/`Component` per il tier componente), e chi cerca «heading
size medium» lo trova sempre in `Semantic`. Verificato: zero style residui sui
gemelli, alias corretti su tutti e 11, i 44 ruoli preesistenti restano a un salto
dalla primitiva. Chiuso di conseguenza anche il buco `body/size/large` che era in
backlog. I gemelli in `Responsive` restano: sono il portatore dell'asse.

Il resto di questa sezione è il resoconto della discussione com'era prima della
decisione, e resta come documentazione del ragionamento.

### Com'era

Otto collection: `.Primitives` (132) · `Semantic` (184) · `Responsive` (153, modi
xs/sm/md/lg) · `Component` (28, un modo) · `Typography Variant` (24, modi
default/pop) · `Theme` (8, light/dark) · `.Personas` (399) · `.Content` (1) ·
`.Documentation` (17).

`Component` è nata il 30/07 per togliere da `Responsive` i token costanti, che
facevano comparire la tendina dei modi dove non c'era niente da scegliere (sul
**77%** dei nodi di Containment). Ci sono finite sei famiglie interamente
costanti: `tag`, `modal`, `list`, `panel-card`, `content-heading`, `area-heading`.

### L'obiezione, che è fondata

**21 dei 28 token in `Component` sono passaggi puri 1:1** verso un semantico —
`tag/padding-x → spacing/padding/compact-inline`,
`list/label/link → color/interaction/default/label/enabled`. Non aggiungono
informazione, aggiungono un salto. Sono la stessa cosa che il 30/07 mattina è
stata **cancellata** nell'elevazione (sei passaggi costanti verso `Semantic`), e
ricreata il pomeriggio senza accorgersene.

### Le due forme in campo

**A — quella proposta dal team (più semplice).** I componenti consumano
`Semantic` direttamente. Un semantico che varia al breakpoint **punta** a
`Responsive`; uno che varia in pop punta a `Typography Variant`. `Component` si
scioglie, o si riduce a ciò che nomina una decisione che il semantico non può
nominare.

```
.Primitives → Semantic → nodi e componenti
                 ├─→ Responsive           (varia al breakpoint)
                 └─→ Typography Variant   (varia in pop)
```

**B — con lo strato di componente.** Come sopra, ma i nodi legano `Component`, che
a sua volta sceglie l'asse. Cuscinetto: se domani il tag deve divergere dal
semantico, si cambia un token invece di ripuntare N nodi.

**Il meccanismo che rende possibili entrambe** — e che va saputo perché non è
ovvio: **un token in una collection a un modo può puntare a uno a più modi**, e la
variazione si risolve nel contesto del nodo che lo consuma. Lo dimostra
`elevation/raised`, che rende correttamente su tutti i breakpoint pur legando
token di `Semantic`. Il costo è che l'alias corre da **meno** modi a **più** modi,
il contrario dell'invariante seguita finora: non si perde variazione (il token è
un puntatore, la variazione vive a valle), ma si perde la possibilità di capire
**dal nome** se qualcosa varia. Per questo la descrizione deve dirlo.

**Argomento a favore di A che va pesato:** l'unico caso che sembrava giustificare
lo strato è `tag/radius → radius/large`, dove `radius/large` (16px) è usato
**soltanto** dal tag — senza lo strato, «il raggio grande» e «il raggio del tag»
diventano la stessa cosa. Ma la lettura giusta è che **`radius/large` non è un
semantico**: è un valore di componente travestito, ed è già nel backlog come tale.
Sistemato quello, cade anche l'ultima ragione.

**Cosa costa passare ad A:** ripuntare all'indietro ~200 sorgenti e sciogliere
`Component`. La tecnica è collaudata (§ sotto, «i tre livelli»): si scrive **solo
sulle sorgenti**, le istanze seguono, e per la tipografia si toccano gli **style**.
Il lavoro vero non è quello — è portare in `Semantic` i ruoli tipografici che oggi
vivono in `Responsive`, così che chi cerca «heading size medium» lo trovi sempre
nello stesso posto.

> ~~**Da decidere prima di scrivere altro: A o B.**~~ **Deciso: A.** Vedi sopra.

---

## 1. Le due regole che governano ogni decisione

> **Il kit HTML in `kit_posteit_current/` è la sorgente e non si tocca.** Ma non è la
> misura di tutto: la libreria Figma porta esigenze che il kit non ha e non può avere
> — l'impianto a token. Dove i due divergono, prima di correggere si stabilisce **chi
> ha ragione**.

> **L'obiettivo di ogni decisione è la resa grafica identica a quella del kit.** Non
> «concettualmente corretta», non «coerente col design system»: identica a schermo.

La seconda è arrivata dopo, e cambia il modo di lavorare più di quanto sembri.
**«Questo cambia la resa» non è una ragione per fermarsi:** se la resa attuale
diverge dal kit, cambiarla *è* il lavoro. Restano da girare al team solo le decisioni
**distruttive** (ritirare un componente pubblicato) o quelle dove il kit non dà una
risposta — non quelle dove il kit è chiaro e la risposta costa fatica.

Regola operativa aggiunta strada facendo: **icone e illustrazioni restano librerie
esterne, tutto il resto deve essere interno.**

---

## 2. Il metodo, in cinque righe

Vale la pena seguirlo alla lettera: quasi tutti gli errori di queste sessioni sono
venuti dal saltarne un pezzo.

1. **Leggi il CSS del kit** e ricava i numeri veri. Non dedurli dalla struttura Figma.
2. **Censisci prima di scrivere**, e registra un baseline: altezze, testi, conteggi.
3. **Cambia l'unità più piccola che propaga di più** — spesso è un puntamento di
   variabile, non un nodo.
4. **Verifica in una chiamata separata** dalla scrittura, e **confronta il contenuto,
   non solo i conteggi**.
5. **Guarda uno screenshot della composizione**, non solo del componente isolato.

La skill `figma-code-sync` è nel repo in **`.claude/skills/figma-code-sync/`** e si
carica da sola in una sessione che lavora qui. Contiene il metodo per esteso e un
catalogo di trappole dell'API che sono costate ore: leggi almeno §1, §6 e
`references/slots.md` prima di scrivere su Figma.

### 2-bis. Ripuntare una variabile: i tre livelli, e i due sbagliati

Costato mezza giornata il 30/07. Vale per qualsiasi spostamento di token, ed è la
cosa che serve appena si tocca l'architettura di §0.

Una variabile **non si sposta** fra collection: si crea la gemella, si ripuntano i
consumatori, si cancella l'originale. Ripuntare al livello sbagliato **non
fallisce con un errore — non fa niente e dice di averlo fatto.** Il sintomo è
sempre lo stesso: un ciclo che non converge, con **lo stesso numero trovato a ogni
giro**.

| Livello | Quando | Come |
|---|---|---|
| **Nodo sorgente** | il caso normale | scrivi solo sui nodi il cui id **non contiene `;`** — il `;` marca un figlio d'istanza |
| **Text style** | `fontSize`, `lineHeight`, `letterSpacing`, `fontName` | `style.setBoundVariable(...)`. Il nodo riporta solo ciò che lo style gli detta |
| **Istanza** | quasi mai | scriverci sopra tenta un *override*; se il main sta su un'altra pagina non attacca nemmeno |

**Le istanze si sistemano da sole.** Su Containment 549 legami vecchi su istanze
sono andati a zero **senza toccarli**, appena sono stati ripuntati i main che
stavano su *Data display*. Corollario: **una pagina che sembra sporca può essere
pulita da un'altra pagina** — verifica dopo aver fatto tutte le sorgenti, non
durante.

E `figma.loadAllPagesAsync()` **non esiste** in `use_figma`: un censimento su tutto
il file è sempre un fan-out, una chiamata per pagina, con la tabella dei nomi
costruita dentro ogni script così nessun id viaggia a mano.

---

## 2-ter. I difetti aperti, in ordine di gravità

Tutti misurati il 30/07/2026. Il dettaglio con i numeri sta in
**[RESPONSIVE.md](RESPONSIVE.md)** §3 (breakpoint) e §4-ter (pop).

| Difetto | Cosa | Priorità |
|---|---|---|
| **`content-heading` è sull'asse sbagliato** | Figma lo modella come variante **pop** (24 → 28); il kit lo cambia a **`lg` per tutte le pagine**, pop o no (`_pop_theme.scss:18-22`, regola *non* governata da `.display-pop`) | alta |
| **`abstract` immobile** | 4 token costanti in Figma, **66** dichiarazioni responsive nel kit | alta |
| **numerazione `neutral` divergente** | `#f0f0f3` è `$color_neutral_95` nel codice e `neutral/93` in Figma; `neutral/95` in Figma è `$border_default`, che neutral non è | alta |
| **`abstract/advantage` default sbagliato** | Figma 18 → 18 (nessuna variazione); il kit fa 16 → 18 in pop | media |
| **`abstract/subtitle` default sbagliato** | Figma 30 → 36; il kit 28 → 36 | media |
| **`pricing` invertito** | Figma muove `line-height` a **lg**; il kit cambia i `.price-*` **solo a xs** e a sm/md/lg non tocca nulla | media |
| **`pricing` in pop probabilmente inventato** | Figma dice 20 → 28; nel kit **non c'è nessuna regola pop** sui `.price-*` | media |
| **pop non è solo tipografia** | 6 blocchi su 14 cambiano `height`/`max-height` (`.line-clamp`, solo su `#homepage`): non modellati | bassa |
| **`list-item/line-height` manca** | il kit fa 24 → 26 in pop, Figma non lo modella | bassa |
| **lo sconfinamento del separatore** | a xs il kit porta il separatore a filo viewport (`margin-left/right: -12px`): non modellato | bassa |
| ~~`modal/title/line-height` = **37** letterale~~ | **non è più un difetto**: dal 30/07 sera `modal/title/{font-size,line-height}` sono letterali **di proposito** (26/37 dal kit), con `$description` che lo dice — l'unica decisione di componente senza gemello semantico | — |

⚠ **`divider` NON è un difetto** — lo è stato scritto per errore e poi corretto. La
regola nel `@media` *ripete gli stessi valori* della base: nominare le proprietà
non basta, vanno letti i valori.

---

## 3. Stato: cosa è fatto e cosa no

### ⚠ Niente è pubblicato in Figma

Tutte le modifiche sono **salvate nel file ma non pubblicate**: non raggiungono chi
consuma la libreria finché qualcuno non decide di pubblicare. È una decisione umana e
va presa con consapevolezza — le sessioni hanno toccato token, componenti e istanze.

Unica eccezione: la **libreria icone** `wh4cIS4loTocyflgpCl1ce` è stata pubblicata, e
`dettaglio/066a-credit-card-m` con lei.

### Code Connect

⚠ **PUBBLICATI il 14/08**, per decisione dell'utente — `npx figma connect publish`,
etichetta **`Code`**, su entrambi i fileKey. Da quel momento gli snippet sono
visibili in Dev Mode a chiunque apra la library: non è più materiale di repo.
La **library Figma** invece resta non pubblicata (le modifiche ai componenti non
raggiungono i consumatori finché non lo decide una persona dall'app).
Tre template rimossi dopo la prima pubblicazione sono stati tolti anche da Figma
con `npx figma connect unpublish --node … --label Code`: **`publish` non
disinstalla ciò che non trova più**, quindi cancellare un file dal repo lascia lo
snippet vivo in Dev Mode. È il modo in cui questo lavoro produce orfani dal lato
pubblicato, e va fatto nello stesso passaggio.

**274 template** — 181 sulla libreria più 93 icone — con `tsc --noEmit`,
`figma connect parse` e i tre controlli di accordo puliti, e **tutti e 274 i
bersagli che risolvono sul file vivo**. Rimisurato il **19/08** (§8 per i
comandi). I template **non sono mai stati pubblicati** con
`send_code_connect_mappings`.

⚠ **E non sono nemmeno pubblicati con `npx figma connect publish`**: l'ultima
pubblicazione è del 14/08, quindi gli otto template nuovi e i tre aggiornati del
19/08 **non si vedono in Dev Mode**. La pubblicazione è una decisione, non un
passo del giro.

#### Il riallineamento del 19/08 — quattro giorni di lavoro grafico, due gate rossi

Il giro sulla struttura (`landing`, `premium`, footer, caroselli) ha spostato
componenti sotto ai template, e i controlli di accordo l'hanno detto **prima**
di qualunque lettura a mano:

| gate | difetto |
|---|---|
| `check_template_props` | `banner-campaign` leggeva `title`, `lead`, `p`, `note`: quattro property **non più dichiarate**, i testi sono passati nel pannello |
| `check_template_enums` | `main-pills` non mappava `tone=lead`, nato col blocco `landing`/`premium`: **rendeva `undefined`** |

Chiusi tutti e due, più la copertura: **otto template nuovi** — i cinque
componenti nati in questi giorni (`.building-blocks/campaign-slide`,
`.building-blocks/hero-slide`, `.building-blocks/footer/accordion-item`,
`.atom/carousel-dot`, `.atoms/carousel-dots`), i due SVG di card reattiva
(`ico-cloud-lettera`, `ico-cloud-raccomandata`) — e **tre aggiornati**
(`banner-campaign` e `.atoms/carousel-b` passati agli SLOT, `main-pills` col
quarto tono).

> **Il conteggio dei puntini era cablato e nessun gate poteva vederlo.**
> `.atoms/carousel-b` risolveva **cinque** istanze a indice fisso (`dotAt(0..4)`):
> un carosello con sei pannelli ne perdeva uno in silenzio, uno con tre emetteva
> due `<li>` vuoti. Ora è lo SLOT `Dots`. Un numero cablato non è un errore di
> valore — è un errore di *forma*, e i controlli di accordo confrontano i nomi
> delle property, non quanti figli ti aspetti.

> **Una property può smettere di fare qualcosa senza che niente diventi rosso.**
> Su `hero-homepage` ho letto i `componentPropertyReferences` di tutte e sei le
> varianti: gli unici riferimenti vivi sono `Slide` (e `Dots`, che è
> dell'istanza annidata). `has-cta#3657:2`, `has-head-pill#3657:3` e i quattro
> `Pillole#13004:*` **non pilotano più nessun layer** — i loro nodi sono passati
> dentro `.building-blocks/hero-slide`. Il template continua a leggerli, quindi
> `check_template_props` è verde; `check_template_props_unread` non li vede
> perché sono letti. **Sono morti e nessuno dei tre gate può dirlo**: si trova
> solo interrogando la coerenza fra property dichiarate e riferimenti vivi. Voce
> Figma-side aperta: vanno rimosse dal set, e nello stesso passaggio dal
> template.

#### La copertura ora è un comando: `tools/copertura_cc.mjs`

`dump_component_props_rest.mjs` legge **solo i bersagli che il codice cita**, e
per costruzione non può accorgersi di un componente nuovo — che è il modo in cui
la copertura si perde. Il censimento del 14/08 era stato fatto a mano; ora è

```
FIGMA_TOKEN=figd_… node tools/copertura_cc.mjs [fileKey]
```

Cammina ogni page con `/v1/files/:key/nodes?ids=<pageId>` **senza `depth`** (con
`depth=6` il censimento del 14/08 perdeva nove componenti annidati, e non
falliva: rispondeva un numero plausibile), si rifiuta se una page non torna, e
scrive `scratchpad/copertura-cc.json` con l'ora. Prima corsa del 19/08: **186
componenti e set vivi, 12 scoperti, 0 orfani**; dopo il giro restano i **5 su
`.backup`**, che sono morti con la page.

> ⚠ **Una fotografia di un file che qualcun altro sta scrivendo non è un
> censimento.** Questo giro è stato fatto mentre un altro agente disegnava nel
> file: i numeri valgono per l'ora stampata nel JSON, e vanno riletti prima di
> concludere che manchi qualcosa.

La page **Pagine** per scelta non diventa Code Connect: quegli elementi sono
composizioni, non componenti, e in Figma sono diventati frame — la conversione è
avvenuta, e i 12 template di pagina sono stati rimossi il 14/08 perché puntavano
a nodi che non esistono più. Vedi `code-connect/pagine/README.md`.

#### Copertura: chiusa — i 14 scritti, due ritirati

Censita il 14/08 camminando l'albero di ogni page (`/v1/files/:key/nodes` **senza
`depth`**, che è la parte che conta: a `depth=6` nove componenti non comparivano):
**181 fra componenti e set vivi**, di cui 5 su `.backup`. Erano 33 senza template;
oggi sono **zero**.

Dei 33, **30 hanno avuto il loro template** e **tre sono stati ritirati**: `OTP-item`
(2403:17522) e `codice_OTP` (2403:17525) rendevano la stessa cosa di
`.atom/input/OTP` (5111:88023) e `text-field/OTP` (5105:87947), che il template ce
l'avevano già — e sono le loro stesse descrizioni a dirlo. Stanno ora nella sezione
**«Deprecati»** (13970:5201, page Section, in coda alla fila) con la nota che spiega
perché. Verificato prima di spostarli: l'unica istanza di `OTP-item` sta dentro
`codice_OTP`, e tutte e 14 quelle di `codice_OTP` vivono dentro componenti
`dialogs/*` che sono **ghost**.

> **Scrivere un template per un doppione lo legittima.** La copertura si misura su
> ciò che il **kit** rende, non su quanti componenti Figma lo rappresentano: la voce
> giusta era il ritiro, non la riga di codice in più. È la regola bidirezionale
> applicata al Code Connect.

Il terzo ritiro è **`.pattern/password/requirements`**: era una vetrina di
campioni, non un componente riusabile — il suo asse `breakpoint` ha anche il
valore `all`, che non è una larghezza ma la colonna che li mostra tutti. Chi la
istanziava si portava in pagina sei criteri di esempio. Resta vivo
`password/requirement`, che è il componente vero.

> ⚠ **Un ritiro senza `unpublish` lascia lo snippet vivo.** I tre template rimossi
> erano già stati pubblicati: `publish` non disinstalla ciò che non trova più, e
> senza `npx figma connect unpublish --node … --label Code` sarebbero rimasti in
> Dev Mode a puntare a componenti ritirati. Da qui in avanti le due mosse vanno
> nello stesso passaggio.

I due **ghost PosteID** (`abstract/profilo-PosteId` 3000:36060, `nav-posteID`
3666:89640) non sono stati ritirati in «Deprecati», ed è una scelta: hanno
`parent: null` e 10 e 1 istanze, tutte dentro altro materiale ghost, e la regola
del progetto dice che **un ghost non si riesuma** — ri-ancorarlo alla tela per
ritirarlo sarebbe proprio il gesto che la regola vieta. Muoiono da soli; sono
stati rimossi i loro template, che erano l'unica cosa viva che li citava.

Due componenti hanno template ma sono **ghost** — risolvono per id, non stanno
su nessuna page: `abstract/profilo-PosteId` (3000:36060) e `nav-posteID`
(3666:89640), quel che resta della famiglia PosteID dopo la cancellazione di
`header/PosteID`, `abstract/logo-PosteID-Prelogin` e `card/codice-sicurezza`.

> **Come si trova un ghost dalla REST**, che il Plugin API non sa fare
> (`findAllWithCriteria` non vede `parent: null`): un nodo che
> `GET /nodes?ids=` **risolve** ma che la camminata dell'albero di tutte le page
> **non incontra** è per definizione fuori dal documento. La differenza fra i due
> insiemi è l'elenco dei ghost.

#### Le property dichiarate e mai lette: 47 → 22, e non ne resta nessuna da chiudere

Passate a mano **tutte**, il 14/08. Il conto è sceso perché tre righe erano un
**falso positivo dello strumento** e **quattordici erano difetti veri**, tutti
chiusi. Le 22 che restano non sono un arretrato: sono state guardate e lasciate
stare, con la ragione qui sotto. Questo è il *risultato* del censimento, non il
suo elenco — l'elenco lo rifà `tools/check_template_props_unread.mjs`.

| Quante | Property | Verdetto |
|---|---|---|
| 14 | `Focus Ring` (bottoni, link, tutti gli input) | **legittima** — `:focus` è una pseudo-classe, non c'è nessuna classe da emettere. Solo `button/default/on-light` la legge, e lo fa per documentarla: incoerenza di stile, non difetto |
| 5 | `show-spec` (media/*, comparison, banner-campaign) | **legittima** — governa i rettangoli `SPECIFICA FOCUS — …`, cioè la sovrapposizione di documentazione di `ASSET-GRAFICI.md`. È una didascalia del disegno, non markup |
| 1 | `theme` su `Card/trendy/stretch` | **legittima** — il template lo legge dai `metadata.props` dell'istanza **figlia**, che è la fonte unica. Il controllo guarda solo il ricevente e non lo distingue |
| 1 | `In bordered table` su `.atom/table/caption` | **legittima, e già scritta nel template**: la condizione del kit sta sull'ANTENATO (`table.table-bordered`), le classi della caption non cambiano |

**I quattordici chiusi**: `content-pattern` sui tre abstract, i quattro di
`Modal`, `Titolo` di `abstract/search`, `state` di `.atom/pagination/control`,
`breakpoint` di `box-message/default/large`, `layout` di `button-group/default`,
`has CTA` e `content` di `Card/simple/default`, `value-emphasis` dello spec
prezzo, `show-top-band` del `Footer`, e i due slot di `hero-homepage`.

Quattro chiusure hanno richiesto una misura kit-side, e ognuna ha prodotto un
fatto che vale oltre il caso:

- **`layout` non ha una classe sul contenitore.** In `.btn-container` le uniche
  regole sono i margini (`core.css:9118-9128`): i bottoni stanno affiancati
  perché `.btn` è `inline-block`, e a impilarli è **un wrapper per bottone**,
  `<span class="block-xs">` (22 occorrenze). Che però vale **solo sotto 767** —
  quindi `layout=stacked` guardato a lg descrive una resa che il kit non ha.
- **`content=related-links` aggiunge una lista `hidden-xs`**: sotto 768 quei
  link **spariscono**. Non è riflusso, è contenuto che a xs non c'è, e un asse
  senza breakpoint non sa dirlo.
- **`value-emphasis` ha una controparte vera e simmetrica**: nel kit
  `fs-medium fw-bold mb-0 text-emphasis` (blu) e la stessa senza (nera)
  compaiono **tre volte ciascuna** dentro `advantage-detail-spec`. Non è un
  default con un'eccezione: sono due rese pari. ⚠ I valori di variante sono
  `True`/`False` **con la maiuscola** — in minuscolo la lettura resta `undefined`.
- **`show-top-band` non segue l'area.** Dei 54 file del kit **due
  rendono solo la coda** del footer — `banner` e `login` — cioè una pagina
  pubblica e una di accesso. Per questo in Figma è un booleano accanto ad `area`
  e non un suo terzo valore.

> **Una riga di divergenza invecchia come qualunque altra fotografia.**
> `hero-homepage` portava scritto «il carosello che lo contiene non è
> modellato»: letto l'albero della variante `lg`, il componente **è** il
> carosello — slot `Slide` col pannello, `.atoms/carousel-b` coi puntini, le due
> frecce. E le pillole erano risolte a **tre indici fissi** invece che dallo
> slot: uno slot con quattro pillole ne perdeva una in silenzio. La nota diceva
> il contrario e nessuno l'aveva ricontrollata.

> **Un falso positivo che accusa il codice giusto è peggio di nessun controllo.**
> `pattern-card-appointment-office` legge le sue tre `Icon N Type` con un helper
> (`swapName(propName)`), quindi l'argomento non è una stringa letterale e la
> regex non lo vedeva. Ora il file si dichiara «a lettura indiretta» e non viene
> accusato: meglio un silenzio dichiarato che tre righe false.

### Figma — fatto e verificato

| Ambito | Esito |
|---|---|
| Tre component set in stato di errore | riparati |
| Modo `lg` pendente su 11 componenti | corretto |
| Collection `Theme` / `Semantic` | create, otto token su tre modi |
| Famiglia bottoni | 7 set su 7 migrati ai token di tema |
| Primo piano su tutte le page | 856 layer migrati |
| Chip e breadcrumb | internalizzati, **5 componenti esterni eliminati** |
| Bollino delle liste | giallo `#eedc00` con l'icona vera, come il kit |
| Asse `link` su `.building-blocks/list/item` | 15 varianti, `yes` per la sola `check` |
| Indentazioni delle liste | allineate al kit famiglia per famiglia |
| Scambio `list/container` → `List/Default` | 25 contenitori, Section e Display, zero-shift |
| Icona `066a-credit-card-m` | creata dall'SVG del kit, pubblicata, agganciata |
| Didascalia tabelle | 5 varianti, `bordered` + `surface`, a filo con la tabella |
| Token `*/list/*` | scopati per tipo, via da `ALL_SCOPES` |
| Scambio delle liste su **Pagine** | **51 su 51, capitolo 1 chiuso**: zero residui su tutto il file |
| 4 ghost main `card/detailed/default/*` | scambiati alla sorgente, 13 riflessi sistemati con loro |
| Link nelle liste | in linea: range col token `component/list/label/link`; voce intera: `link=yes` |
| 2 ghost main `headers/scheda-prodotto/*` | **riportati sulla tela**, in sezione nominata su Pagine |
| `button/href` (capitolo 2) | ri-ancorato su Action coi fratelli; 72 paint `enabled` sui token `Theme`, modi espliciti su 102 varianti; asse `Color` ora ridondante |
| `header/pubblica` (capitolo 3) | 3 variabili **deleted-still-bound** recuperate nella grammatica del file; 6 ripuntamenti (2 alla sorgente); icona account al `#1a1c1e` del kit |
| Tipografia tabelle (capitolo 4) | 3 text style che **legano i token semantici** (`component/table/*`), 12 nodi vestiti, istanze ereditano |
| Gusci di `Figure/Table` (capitolo 4) | 11 fill bianchi non legati rimossi (il kit li dichiara trasparenti) |
| Pagine → frame (ex capitolo 5) | **interrotto a metà**: 5 set su 29 convertiti in 20 frame (pilota zero-diff; 8 frame con diff di soli conteggi da spiegare), gusci cancellati, frame su «Pagine di esempio» — stato e ripresa in `PIANO.md` |
| Riordino (fase propedeutica) | page senza WIP (`Backup` = ex Pagine, «Pagine di esempio» nuova casa dei frame), 10 sezioni nominate, 4 randagi eliminati, `.Primitives` privata, page Template (vuota) eliminata — criterio in `PIANO.md` |
| Scioglimento di `Component` (forma A, Ciclo 0) | 26 token cancellati dopo ripuntamento di 2 style, 425 legami-sorgente e override; collection ridotta a `modal/title/*` (26/37 letterali dal kit); zero dangling verificati — resoconto in §0 |
| Ciclo Action, prima metà | `button/href`: +22 varianti `disabled` (kit 10341-10372), singleton assorbito (77 istanze) e cancellato; fondo `#fff` del secondary enabled uniformato su 3 set (kit r. 10050); tavola in fila `Button groups · Buttons · Href buttons · Links` — stato e restante in `PIANO.md` |
| **Tutti i cicli di categoria (30-31/07, notte)** | Action, Input, Navigation, Display (Containment+Data display), Feedback, Overlays e Section **chiusi al primo giro completo**: ~20 difetti kit-decisi corretti, 7 token di componente nuovi (grammatica forma A), 12 ghost ri-ancorati o instradati a zero, ~60 descrizioni, tavole in fila su ogni page. Resoconti per ciclo in `PIANO.md`; i lavori grossi nominati (53 deleted-still-bound ×383 refs su Section, mappa ghost 15×149, Pagine→frame congelato) sono registrati con numeri |

### Checkpoint corrente — C-NAV-01 fase 0 (03/08/2026)

Il lavoro attivo è il consolidamento `tab/alfabeto` → `tab/tab`. Il gate
pre-scrittura è chiuso e non ha modificato Figma: `tab/alfabeto` e tutti i suoi
8 consumer sono ghost; i 18 consumer di `tab/tab` sono anch'essi dentro alberi
ghost, ma il sorgente `tab/tab` è vivo sulla page Navigation. Perciò non esiste
una migrazione di istanze/pannelli su pagine vive.

Contratto candidato: `tab/tab`, `align=default|distributed`, slot `Items`,
breakpoint `lg|md|sm|xs` da confermare. La barra alfabetica contiene 25 item
(`A–J`, `L–Z`). Prossima azione sicura: una probe temporanea dello slot
condiviso fra varianti; non ri-ancorare né modificare i ghost. Evidenza e stato
riproducibile sono in `scratchpad/studio-fusione.{md,tsv}` e `PIANO.md`.

La probe è stata completata con esito positivo e autocancellata: una sola
definition `SLOT Items` condivisa tra due varianti, slot istanziato 2→3 figli,
zero residui. La prossima azione è quindi la mutation controllata del solo main
`tab/tab`, preceduta da snapshot sufficiente al rollback. Nel Plugin runtime
non usare `instance.getSlot`: risolvere il figlio diretto `type=SLOT`.

È ora presente anche il candidato parallelo `11796:1734`, ancora nominato
`tab/tab [candidate C-NAV-01]`; il legacy `2447:3850` è intatto. Il candidato
ha 8 varianti, uno slot condiviso, 10/25 item e zero binding BOOLEAN. Screenshot
in `work/c-nav-01/tab-tab-candidate.png`. Prossima azione: probe temporanea a 26
item e, se passa, promozione atomica + aggiornamento Code Connect. Non lasciare
entrambi i set pubblicati con lo stesso ruolo.

Il gate a 26 item è passato: slot 25→26, viewport xs invariato 336×47.01,
overflow orizzontale fino a x=1179 e contenuto preservato al cambio di variante.
La probe è stata rimossa. Il candidato può essere promosso; il legacy va
ritirato nella stessa mutation e poi verificato `parent:null`.

**Chiusura C-NAV-01.** Promozione eseguita: `11796:1734` è l'unico main live
`tab/tab`; `2447:3850` è ghost con 18 consumer ghost e `3619:89716` resta ghost
con 8. Il main ha 8 varianti, uno slot condiviso e zero booleani. Code Connect
locale punta al nuovo ID e `figma connect parse` passa; il mapping alfabetico
separato è stato eliminato. Nessun probe residuo e ordine tavola
`tab/tab → atoms`. Gli screenshot delle singole varianti sono validi; non usare
l'export incompleto del set intero come rollback signal senza confrontarlo col
census. Prossima ripresa: `C-NAV-03`; non estendere implicitamente il lotto alle
property dell'atomo, che ha 140 consumer e richiede un gate autonomo.

### Checkpoint corrente — C-NAV-03 fase 0 (03/08/2026)

Il gate pre-scrittura è chiuso e non ha mutato Figma. Sorgente di rollback:
`.atom/breadcrumbs-item` `2287:5564` (`level=root|middle|last`, TEXT `label`);
parent `breadcrumbs` `6255:190657`, già componente con slot `Items`.

Il contratto candidato è `label`, `href`, `title`, `current`, `trim`, `first`.
`current` governa link vs current non-link; `trim` resta indipendente perché tre
item middle reali non lo usano; `first` conserva la resa Figma dei
pseudo-elementi posizionali senza mantenere l'enum `level`. Il parent continua
a possedere `<ol>`, classi responsive e slot. Baseline: 38 breadcrumb/96 item;
ricerca libreria negativa per alternative. Prossima azione: creare un set
candidato parallelo, validarlo con matrice root-middle-current, quindi migrare
solo consumer vivi verificati e aggiornare Code Connect. Non ritirare il legacy
finché override `label`, resa `/`/`→` e semantica current non sono provati.

**Checkpoint candidato/migrazione.** Il candidato `11805:1531` ha 8 varianti
`current × first × trim`, property `label/href/title` e screenshot strutturalmente
integro. La probe dati/variant è passata e si è autocancellata. I tre consumer
del `SLOT Items` del parent sono ora `11807:45`, `11807:47`, `11807:51`, con
ordine, label e geometrie invariati; nessun ghost è stato toccato. Il solo delta
render è l'antialias del glifo `→` (57 pixel) a parità esatta di sublayer/style/
token/transform. Code Connect locale punta al candidato, il parent usa lo slot
senza limite e il parser passa. Il legacy è ancora live come rollback: prima di
ritirarlo confermare census legacy=0 vivo / candidato=3.

**Chiusura C-NAV-03.** Il main canonico è `11805:1531`, 8 varianti
`current × first × trim`, TEXT `label/href/title`; il legacy `2287:5564` è
ghost `parent:null` e ha zero riferimenti. Sono stati migrati tutti i 54 override
SLOT legacy su 21 parent, per un totale finale di 84 riferimenti canonici in 30
istanze fisiche di `breadcrumbs`; nessuna geometria è cambiata. Il consumer
PosteDelivery `3055:34228` è byte-identico prima/dopo (SHA-256
`2e1ec6bb79d35f0b1e30809bf9d1410b7649826fd2084c6fa6d3120f0a5183e6`).
Zero candidate/probe residui; Code Connect locale aggiornato e parser valido.
Prossima ripresa: `A-02` OTP, con gate obbligatorio su ID progressivi, label
accessibili, cardinalità/slot e contatore tentativi.

### Checkpoint A-02 — riclassificato, nessuna mutation Figma (03/08/2026)

Il gate visuale ha mostrato che `OTP-item` `2403:17522` è un'immagine CAPTCHA e
`codice_OTP` `2403:17525` è quella singola immagine con due azioni Ascolta/
Riprova. Non sono equivalenti a `.atom/input/OTP` `5111:88023` e
`text-field/OTP` `5105:87947`, che modellano otto caselle di testo con stati e
feedback. A-02 è quindi un falso doppione: zero swap, zero ritiro, zero mutation
Figma. I due Code Connect Section sono stati rimossi perché emettevano markup
OTP errato per il CAPTCHA. Prossima ripresa: `B-04` progress-bar; gli ID/label/
slot della vera famiglia OTP restano backlog distinto.

### Checkpoint B-04 — fase 0 (03/08/2026)

Nessuna mutation ancora applicata. Sorgenti: `progress-bar` `2393:14979`, item
`2141:1711`, preset `2197:4936`/`2197:4937`, divider documentale `2141:4988`.
Contratto candidato corretto dopo audit: item
`tone=yellow|orange|blue-light|blue-dark`, `kind=standard|extra`, TEXT
`value/label`; parent `layout=single|overlap|overlap-extra` con slot `Segments`.
L'extra resta 55 px, ingloba la resa del divider e usa i gradient già presenti:
sono stati reali del kit, non varianti spurie. Unico consumer del parent:
`2354:8641`, 627×12, da preservare byte-identico. Prossima azione: candidate-first
dell'item e probe delle property, senza ritirare alcun legacy.

Fase 1 completata: item candidato `11820:284`, 8 varianti
`tone × kind`, TEXT `value#11820:0` e `label#11820:9`. Probe property e geometria
verde (55→40→55 con valori persistenti); screenshot SHA
`cd9188732b167c633c78ae1ecd270d67d97678e13a780bed41296c5816262d38`.
Legacy intatto. Riprendere dal parent candidato con SLOT `Segments`.

Fase 2 completata: parent candidato `11822:290`, `layout=single|overlap|
overlap-extra`, SLOT `Segments#11822:7`. Probe 1/2/3 e persistenza contenuto
verdi; il resize conserva il rapporto legacy esatto. Screenshot preliminare SHA
`dd71400aa4c337de9e8bd5498dbdd25bb07a9d0843ef1186b528bac6c694b052`.
Prossima azione: swap controllato di `2354:8641` e confronto col baseline.

Fase 3 completata: canonici promossi `progress-bar/item` `11820:284` e
`progress-bar` `11822:290`; consumer `2354:8641` migrato. Il confronto corretto
sul carrier `stepper` `2354:8649` è byte-identico, SHA
`5c0dfbd54df2a1084304ec8c35ac4f389b05e3b75c3f8bfeee98a90a022720a8`.
Legacy `2393:14979`, `2197:4936`, `2197:4937`, `2141:1711` sono ghost
`parent:null`. Code Connect locale converge sui canonici e parse passa; remote
map vuote/non pubblicate. Riprendere da `C-OVR-01`, ultimo lotto applicabile.

Gate C-OVR-01: `popover` `2131:5104` e `popover-link` `3504:57788` sono entrambi
a N=0, ma il secondo non ha una controparte link-list nel kit. Non costruire uno
SLOT: il dismissible focus-trigger si chiude al focusout. Contratto approvato:
clone candidate-first del campione overlay a 4 placement con property del trigger
`content/title/trigger-label/dismissible`, Code Connect sul trigger Bootstrap e
ritiro di `popover-link` dopo validazione.

Fase 1 C-OVR-01 completata: candidato `11830:83`, quattro placement, property
`content#11830:0`, `title#11830:5`, `trigger-label#11830:10`,
`dismissible#11830:15`. Probe verde; export isolato legacy/candidato byte-identico
SHA `331464ee77ff4526c1ac89cf6afe59b18dbd0f8e6455af4d633ec19653399548`.

Fase 2 C-OVR-01 completata: promosso `popover` `11830:83` nel container
`8836:150254`; legacy `2131:5104` e `popover-link` `3504:57788` sono ghost
`parent:null`, con zero riferimenti e zero loose node. Code Connect ora emette il
trigger Bootstrap e il mapping link-list è rimosso; parse passa. Export finale
isolato byte-identico SHA
`331464ee77ff4526c1ac89cf6afe59b18dbd0f8e6455af4d633ec19653399548`.

Stato finale del programma: 10 interventi completati; `A-01` e `C-DAT-01`
sospesi correttamente ai gate source-first; nessun lotto applicabile residuo.

**Allineamento 04/08.** `link/lever` e' presente in Figma (`11696:282`): tre
stati (`enabled|hover|active`), testo e icona opzionale, senza asse breakpoint.
E' stato aggiunto il template Code Connect locale; la pubblicazione/remotizzazione
resta soggetta alla decisione di pubblicazione della libreria.

---

## 4. Da dove ripartire, in ordine

> **L'ordine vero è in `PIANO.md`** (programma a cicli: Fondamenta, poi le
> categorie). I capitoli 1–4 sono chiusi; il 5 (Pagine → frame) è **interrotto a
> metà** con stato congelato in `PIANO.md`; il 6 è assorbito nel passo 3 del
> ciclo. Le sottosezioni chiuse qui sotto restano come resoconto; le aperte
> (4.2, 4.3, 4.5, 4.6) sono le **decisioni parcheggiate**.

### 4.1 — Pagine: **chiuso**. Lo scambio delle liste è completo su tutto il file

I «60 contenitori» erano un conteggio di **istanze**, non di nodi da lavorare: 15 dei 60
erano riflessi di appena **6 nodi sorgente** dentro altrettanti **ghost main**
(`parent: null`, `UNPUBLISHED`, su nessuna page). Nodi distinti: **51, tutti fatti**,
zero-shift verificato su larghezza, altezza, altezza di ogni voce e **testo di ogni
voce**. Censimento finale su Pagine: `list/container` **0**, `.atom/list/item-container`
**0**, `List/Default` **80**. Con Section e Display già a zero, restano solo i **due
vecchi componenti da ritirare** (decisione del team, §4.2).

Che quei sei main non stessero su nessuna page **spiega perché le sessioni precedenti
dichiaravano «zero residui»**: un censimento per page non può vedere un ghost main.

La modellazione del link è stata decisa **leggendo il kit** (`a { color: #0047bb }`,
underline da contesto o hover — quindi non era una decisione da team): link in linea come
override di range sull'istanza col token `component/list/label/link`; voce-intera-link
come variante `link=yes`. I due `headers/scheda-prodotto/base/{sm,xs}` sono stati
**riportati sulla tela** (`page.appendChild(main)`) perché nello slot dentro un ghost
main l'append **evapora in silenzio** — vedi trappola 11. Stanno su Pagine in una
sezione nominata; i quattro `card/detailed/default/*` restano ghost (in backlog).

Resoconto completo in `INTERNALIZZAZIONE.md`, sezioni «Fatto: Pagine, 46 su 51» e «Il
secondo giro».

### 4.2 — Quale dei due componenti lista ritirare

`.atom/list/item-container` (`604:4343`) è un **main orfano**: locale, `publishStatus`
`CHANGED`, `parent: null`, assente da ogni page. È quello **pubblicato**; l'interno
`.building-blocks/list/item` è `UNPUBLISHED`. Ritirare un pubblicato è l'unica
operazione distruttiva per chi consuma la libreria e va annunciata. **Decisione del
team.**

### 4.3 — `single-button/on-light`, 81 istanze

L'esterno è **un** component set da 56 varianti; internamente le stesse cose sono
**tre** componenti (`button/default`, `button/icon`, `button/text`). Lo scambio è un
*instradamento*, non una sostituzione. Va deciso prima se l'interno debba restare
diviso in tre o unificarsi come l'esterno — che su quell'asse è più sensato. Le
property principali (`Label Text`, `Has Icon`, `Icon Type`) hanno già lo stesso nome,
quindi gli override sopravvivono comunque.

Nota: il criterio «resa identica» **non** decide questo caso — tre componenti o uno
rendono uguale. È una scelta di modellazione, quindi è del team.

### 4.4 — `button/href`: **portato al tema** (capitolo 2 del PIANO, chiuso)

La premessa del documento era sbagliata, e il ri-censimento l'ha corretta:
`button/href` **non era da costruire** — esisteva già, locale, come **ghost main**
`UNPUBLISHED` da 102 varianti con 597 istanze (550 Pagine, 47 Section). L'asse
`Color: On Light | On Dark` usava i token Semantic `…/inverted`: il tema come token
diversi anziché come modi.

Fatto: ri-ancorato su Action (sezione «.button-href — main ripristinati dalla tela»),
72 paint `enabled` sui token `Theme` con la convenzione della famiglia
(`label`/`label-on-fill`, `icon`/`icon-on-fill`, `border`, `background`), modi
espliciti su tutte le 102 varianti, hover/active su Semantic come negli altri set.
Ogni rebinding verificato per uguaglianza di colore risolto; screenshot identico;
i colori risolti combaciano col contratto del kit riga per riga (`#0047bb`, inversione
dark, `#4270e4`/`#00297a` per gli stati).

L'asse `Color` è ora **ridondante come nelle coppie on-light/on-dark**: il
dimezzamento è distruttivo e ricade in §4.5. Due lacune trovate e messe in backlog:
manca lo stato `disabled` (il singleton da 44 istanze è la spia) e il secondary
On Light non ha il fondo `#fff` del kit.

### 4.5 — Il ritiro dei componenti `on-dark`

I sette set bottoni sono ora funzionalmente equivalenti a coppie (`on-light` + modo
`dark` = `on-dark`), ma i duplicati esistono ancora. Distruttivo: va fatto dopo aver
migrato le istanze nei file dei consumatori, come operazione annunciata.

### 4.6 — Le decisioni che restano al team

- ~~**`header/pubblica` non è raggiungibile dal tema**~~ **Risolto (capitolo 3 del
  PIANO).** La diagnosi era imprecisa: non era una libreria esterna ma **tre
  variabili locali cancellate e ancora legate** (deleted-still-bound). Recuperate
  nella grammatica del file (`semantic/color/display/surface/light`,
  `…/surface/brand-secondary` → brand book, `component/header/menu-icon/bg` coi modi
  breakpoint verbatim), sei ripuntamenti di cui due alla sorgente nei main e un
  override d'istanza, più l'icona account portata al `#1a1c1e` del kit. Censimento
  di chiusura pulito. Resta aperto — ma è un altro lavoro — il tema *dark*
  dell'header, che il kit ha (`.mode-dark`, righe 8430–8579) e Figma no.
- **Gli stati `hover`, `pressed`, `disabled` non hanno controparte invertita.** Un
  bottone su fondo scuro usa gli stessi colori di hover di uno su fondo chiaro. Non è
  un difetto introdotto dalla migrazione — c'era già — ma ora è visibile.
- **La collisione di numerazione delle icone social.** Nello sprite `503a`-`507a` sono
  facebook…linkedin; in Figma gli stessi numeri sono `myposte/503a-conti`…
  `507a-posta-pacchi`. **Stessi numeri, significati diversi**: non si risolve
  aggiungendo componenti, va deciso quale sistema rinumera. È il motivo per cui quei
  cinque id restano senza template Code Connect.
- **Le convenzioni di nome**: ~30 casi che non sono refusi ma scelte. Separatore spazio
  contro trattino nei booleani, maiuscole della page Action, italiano/inglese misti.
- **`button/text/on-white` e `on-light`: la causa non era quella scritta qui, e il nome
  del secondo è INVERTITO** (misurato dal DOM e dal CSS il 15/08). Questa voce diceva
  «è enfasi, non tema»: giusto sull'effetto, sbagliato sulla causa. Il CSS
  (core.css 10057-10067) dice che la differenza la fa l'**antenato**:

  ```
  .btn-default, .mode-light .btn-default               → color: #0047bb   (blu)
  .concept-b:not(.mode-dark) .btn-default,
  .panel-cards-trendy:not(.mode-dark) .btn-default     → color: #1a1c1e   (neutro)
  ```

  Quindi `on-white` è il caso **base** e `on-light` è quello che vale **dentro
  `.concept-b` o una card trendy**. Tutti e due hanno controparte: nessuno dei due è
  inventato, e **non vanno unificati** — ma per una ragione diversa da quella scritta.

  > ⚠ **`.mode-light .btn-default` rende BLU.** Il componente chiamato «on-light» è
  > esattamente quello che `.mode-light` NON produce: il nome non è vago, è invertito.
  > Va rinominato dicendo l'antenato, non una superficie — ed è una scelta di
  > vocabolario, non una misura, quindi resta da decidere.

  Cade con questa anche l'affermazione opposta che conviveva nel repo: il template di
  `on-light` diceva «producono lo stesso codice, vanno unificati». *Un template che
  guarda le classi del proprio elemento non può vedere una regola che dipende
  dall'antenato* — ed è la stessa forma del difetto già registrato su `.list-file`
  (glifo blu o nero a seconda di `.list-black`) e su `box-message/rack/file`.
- **`CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`**: non è
  chiaro se abbiano un equivalente interno o vadano costruiti.

### 4.7 — Debito noto ~~, non urgente~~ — **risolto (capitolo 4 del PIANO)**

- ~~La tipografia della didascalia tabelle scavalca il carrier~~ **Fatto.** Le
  legature per-nodo puntavano a token semantici vivi: creati tre text style che
  legano **gli stessi token** (`component/table/caption`, `caption-body`,
  `figcaption-bottom`) e vestiti sui 12 nodi sorgente; le istanze ereditano, la
  modalità breakpoint è preservata per costruzione. Verificato: geometrie identiche,
  12/12 con style.
- ~~Contenitori che dipingono~~ **Fatto.** Ripuliti 11 fill bianchi non legati dai
  gusci di `Figure/Table` e `Table/Default` (il kit li dichiara trasparenti),
  compresi i due di `striped` e `hover` fuori dal censimento originale.
- **`060a-pin-drop-m` e `500a-cap-c`** sono nello sprite senza template — e **non sono
  una lacuna**: nessuna pagina li rende, compaiono solo in `sprite-viewer.html`.

---

## 5. I documenti, in ordine di lettura

| Documento | A cosa serve |
|---|---|
| **`PIANO.md`** | **il documento che governa**: capitoli, definizione di fatto, parcheggio decisioni, backlog |
| **`GATE-VISIVO.md`** | **il risultato del cancello visivo sulle 50 pagine**: le due guardie di forma coi numeri di entrambi i lati, i dieci difetti a raggio più largo, i blocchi assenti e i componenti sbagliati, le cinque classi segnalate dall'utente. **Da qui riparte il ciclo pagine.** Dettaglio per sezione in `scratchpad/gate-visivo/` |
| **`TOKEN-LAYOUT.md`** | i letterali di layout: perché il numero vero è ~420 e non 21.390, la regola che disambigua (**il tier, non il valore**), i valori per cui il token semantico **non esiste**, e le spaziature — vere, grosse e non automatizzabili |
| **`SHOWCASE.md`** | come si costruisce una pagina d'esempio: lo scheletro misurato su 54 pagine su 54, la ricetta in otto passi, i difetti di libreria che le pagine hanno fatto emergere |
| **`TIPOGRAFIA.md`** | la tipografia per intero: la regola del portatore, i **due assi** (breakpoint × variante pop) e perché pop scatta solo a `lg`, dove vive ogni token, la corrispondenza col kit riga per riga, i 50 style, i difetti noti e la procedura di migrazione riusabile |
| **`RESPONSIVE.md`** | **i due assi**: cosa cambia ai breakpoint (§2-§3) e cosa cambia con la variante **pop** (§4-ter), famiglia per famiglia, col modello Figma e il kit affiancati. I disaccordi fra le due colonne **sono** i difetti. Contiene anche l'architettura proposta (§4-bis), la procedura di spostamento coi tre livelli sbagliati (§6), le tre soglie strette del kit che quattro modi non possono esprimere (§4), e la tabella default→pop completa coi valori in px |
| **questo file** | punto d'ingresso, stato e metodo |
| `MEDIAZIONE-FIGMA.md` | i tre verdetti — *errore*, *contratto*, *decisione* — con cui leggere le divergenze |
| `DIVERGENZE-FIGMA.md` | l'inventario per tipo di intervento. **Non leggerlo da solo**: è scritto guardando Figma *dal codice*, e `MEDIAZIONE` ne ribalta tre voci |
| `INTERNALIZZAZIONE.md` | cosa è ancora esterno, e la procedura di scambio collaudata |
| `PROPOSTA-TEMA.md` | la struttura delle collection. Piano eseguito |
| `code-connect/pagine/README.md` | lo scheletro di pagina e le otto famiglie |

> ⚠ **Dal 30/07 i nomi dei token sono cambiati**: il prefisso di tier si scrive solo
> dove la collection non lo dichiara già, quindi `semantic/` e `primitive/` sono
> spariti dai nomi in `Semantic`, `Theme` e `.Primitives` (in `Theme` anche `color/`).
> Restano in `Responsive` e `Typography Variant`, dove convivono tier diversi. La
> regola completa e la tabella di lettura sono in `PIANO.md`. I documenti storici
> citano i nomi vecchi di proposito.

> ⚠ **Un documento di findings è un'ipotesi con una data.** Ri-censisci ogni voce prima
> di agire. In queste sessioni due voci in cima alle priorità erano **già state
> risolte** e il documento non era aggiornato, e una terza descriveva il difetto in
> modo sbagliato — il «✓ blu» era un glifo del colore giusto su una superficie
> sbagliata. Seguire la descrizione avrebbe fatto cambiare la cosa sbagliata.

---

## 6. Trappole dell'API che costano ore

Tutte incontrate sul campo, tutte verificate. Il catalogo completo è in
`.claude/skills/figma-code-sync/SKILL.md` §6, che le divide in **«riesce e mente»** e
**«fallisce rumorosamente»** — distinzione che conta, perché le mitigazioni sono
opposte.

Le undici che mordono più spesso — le ultime cinque raccolte sullo scambio delle liste
di Pagine:

1. **`clone()` perde i `componentPropertyReferences`.** Il layer clonato smette di
   rispondere alla property, in silenzio. Riagganciare a mano e verificare.
2. **Gli `styledTextSegments` sono condivisi** fra nodi che referenziano la stessa
   property TEXT: sottolineare una variante sottolinea anche l'altra. Il `fill`, che
   sta sul nodo, resta indipendente. La decorazione va portata da un **text style**.
3. **Uno slot non può contenere un layer legato a una property** — `Cannot set
   component property references on slot sublayer`. Lo slot **sostituisce** la
   property, non le si aggiunge: va messo in conto *prima* di proporlo.
4. **Una scrittura per sottoalbero per chiamata.** Scrivere su un figlio invalida i
   fratelli, e ri-risolverli nella stessa chiamata non basta. Batchare lo stesso
   indice su radici diverse è la forma che funziona.
5. **`stretchChildOnInsert` non vale per un `appendChild` da script** — il figlio entra
   a larghezza fissa.
6. **`absoluteBoundingBox` può essere in anticipo sul proprio `relativeTransform`.**
   La misura diceva «allineato», il render tornava 776 invece di 800. **La larghezza
   del PNG di `get_screenshot` è il controllo incrociato più economico che esista.**
7. **Su uno slot ancora ereditato, `setProperties` è un override *esclusivo*:** un solo
   figlio per volta lo tiene, e ogni chiamata azzera i fratelli riportando successo. Si
   risolve materializzando lo slot (rimuovendo o aggiungendo un figlio) oppure — dove
   la rimozione è vietata, cioè dentro un ghost main — pre-risolvendo gli id dei nodi
   TEXT **prima di ogni scrittura** e assegnando `characters` direttamente.
8. **`swapComponent` conserva il *modo* di sizing, non il *valore*.** Un contenitore
   `FILL` mantiene la larghezza; uno `FIXED` prende quella del main di destinazione
   (403 → 360, su 29 nodi). Registrare `layoutSizingHorizontal` nel baseline, non solo
   la larghezza.
9. **`skipInvisibleInstanceChildren` va impostato esplicitamente a `false` in ogni
   chiamata.** Nel file esistono contenitori dentro antenati `visible: false`
   (breakpoint non attivi): col flag sbagliato i loro figli si leggono come **zero**, e
   il censimento passa senza aver guardato niente.
10. **Un guard sul *nome* dell'istanza non regge:** 9 contenitori su 14 si chiamavano
    «Items number 2» invece di `list/container`. Il criterio è l'identità del main.
11. **L'`appendChild` in uno slot dentro un ghost main *evapora*.** Riporta successo,
    il figlio si legge presente per più chiamate — riflessi compresi — e poi sparisce
    senza errore. Una verifica in chiamata separata **non basta**: serve il ricontrollo
    a distanza. La spia precoce sono id irrisolvibili sui nodi «presenti». La cura è
    togliere il ghost: `page.appendChild(main)` ri-àncora il main alla tela e da lì
    tutto si comporta normalmente. (E un override impostato su un'istanza staccata non
    sopravvive all'ingresso in uno slot ereditato: etichettare **dopo** l'append, con
    scrittura diretta di `characters`.)

E due cose che non sono trappole ma limiti da conoscere:

- **La selezione dell'utente non è leggibile.** `figma.currentPage` si resetta alla
  prima page a ogni chiamata di `use_figma`, quindi `selection` torna vuota. Se
  qualcuno dice «guarda il nodo selezionato», chiedi nome o id.
- **Pubblicare non include i componenti nuovi.** Nel dialogo stanno in una sezione da
  spuntare a parte, quindi una pubblicazione può riuscire senza di loro — è successo.
  Verificare con `getPublishStatusAsync()` prima di dare per fatto un aggancio: finché
  un componente è `UNPUBLISHED`, `importComponentByKeyAsync` risponde
  `Component with key ... not found` dagli altri file.

---

## 7. Cose da sapere prima di toccare Figma

- **MCP Figma** autenticato come `matteo.sgambato@posteitaliane.it`, seat Full
  sull'org enterprise `POSTE ITALIANE SPA`.
- **Prima di ogni `use_figma` va caricata la skill `figma-use`** — è obbligatorio.
- **I template Code Connect si legano al `node-id`, non al nome.** Rinominare un
  componente non rompe nulla; eliminarlo sì; ricrearlo da zero gli dà un id nuovo e va
  aggiornato il commento `url=` del template.
- **I nomi di property sono case-sensitive** e i template li leggono come stringhe:
  rinominarli in Figma richiede di aggiornare i template **nello stesso passaggio**.
- **Gli script `use_figma` sono atomici**: se uno fallisce non viene applicato nulla.
  È ciò che ha evitato danni più volte.

---

## 8. Il repo

Verifiche da rieseguire dopo ogni modifica ai template:

```
npm install                                            # senza node_modules `parse` non esiste
FIGMA_TOKEN=figd_… node tools/dump_component_props_rest.mjs   # PRIMO: rilegge Figma
npx tsc --noEmit
npx figma connect parse
node tools/check_template_props.mjs scratchpad/component-props.json
node tools/check_template_enums.mjs
node tools/check_template_props_unread.mjs             # censimento, non cancello
FIGMA_TOKEN=figd_… node tools/copertura_cc.mjs        # componenti vivi senza template
```

I primi due comandi guardano la **forma** del codice; gli ultimi tre il suo **accordo con
Figma**, e ognuno vede un difetto che gli altri non vedono:

| controllo | trova | come fallisce il difetto che trova |
|---|---|---|
| `check_template_props` | property **lette e non dichiarate** | `undefined` → markup rotto |
| `check_template_enums` | valori di variante **non mappati**, chiavi **morte**, metodo sbagliato per il tipo | `undefined` → markup mutilato, **in silenzio** |
| `check_template_props_unread` | property **dichiarate e mai lette** | non fallisce affatto: il codice ignora una capacità del componente |
| `copertura_cc` | componenti **vivi senza template**, e template senza componente | non fallisce affatto: i primi quattro guardano solo ciò che il codice cita già |

Il secondo termine del confronto sta in Figma, quindi il dump va **rigenerato prima** di
ogni giro. Dal 14/08 lo fa `tools/dump_component_props_rest.mjs` via REST (serve un token di
sola lettura in `FIGMA_TOKEN`), che ha sostituito il copia-incolla di
`tools/dump_component_props.js` dentro `use_figma`: **finché rigenerare costava un plugin e
un incolla, il modo più comodo di eseguire il controllo era eseguirlo sui numeri di ieri**,
che è esattamente il difetto contro cui il controllo esiste.

**238** template, nessun errore, nessun `node-id` duplicato, nessun drift di enum, e
**tutti e 238 i bersagli risolvono sul file vivo** — misurato il **14/08**. Erano 256:
i 18 rimossi puntavano a componenti cancellati (11 le pagine, che il README di
`code-connect/pagine/` prevedeva da tempo; 4 le `hero/scheda-prodotto/*`, messe in
«Deprecati» il 06/08 e poi cancellate con la sezione; 3 la famiglia PosteID). (Prima qui c'era «261», e prima ancora «271» mai verificato: il
numero va **riletto**, non copiato. `parse` li conta fra questo file e la libreria icone
`wh4cIS4loTocyflgpCl1ce`.)

⚠ **Il gate va eseguito, non citato.** Il 05/08 `tsc` dava **10 errori** rimasti dal ritiro
degli atomi del 01/08, mentre questa riga prometteva «nessun errore» da giorni. Serve anche
`npm install` prima: senza `node_modules` la riga di `parse` fallisce con «could not determine
executable to run», che si legge come un guasto e non come una dipendenza mancante.

La skill `figma-code-sync` è versionata in `.claude/skills/figma-code-sync/`. È una
**copia** di quella a livello utente: se la modifichi qui, l'originale non lo sa.

## Segnalazione utente (13/08) — parzialmente chiusa

**Il fondo azzurrino di `.concept-app`.** Dettaglio e misure in
[`scratchpad/fondo-concept-app.md`](scratchpad/fondo-concept-app.md).

- **Chiuso**: il *colore*. Tre difetti trovati e corretti (12 nodi su
  `color/display/surface/evidence`, altezze invariate): `index · MyPoste` era **bianco** a
  xs·sm·md, `profilo` non aveva **nessun fondo**, `assistenza-recupero-credenziali` portava
  `surface/light` — che e' il token della **fedbar**. Le quattro pagine `form` erano gia'
  giuste nel colore.
- ⚠ **Aperto, ed e' il difetto che l'utente vedeva**: manca la **sagoma** `content-pattern`
  — l'onda azzurra 120px che nel kit sborda **sotto** la fascia (`::after`, `bottom:-120px`,
  `bg-pattern-cyan-0{1,2}.png` 3300x800) e su cui la card si appoggia. In Figma **non esiste
  su nessuna delle 4 pagine e nessuna banda**. Non muove nessuna altezza (e' assoluta) e non
  e' un colore sbagliato: si vede solo guardando. Bordo gia' campionato su `form-02` a lg;
  serve il campionamento per 2 pattern x 4 bande e poi il vettore, come per l'ellisse di
  Concept A.
