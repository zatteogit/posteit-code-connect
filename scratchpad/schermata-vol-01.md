# Schermata `vol-01` — aperta e portata a Σ3,63 il 13/08

> **Stato: Σ 301,63 → 3,63**, cioè **−0,91 uniforme alle quattro bande**, con una causa sola
> e nominata. Blocchi 8×8 diversi: **12,82 / 8,89 / 7,59 / 6,06 %**, da 13,76 / 10,56 / 9,13
> / 6,76 all'inizio del giro.
>
> **Passo 5 completo alle quattro bande.** Ogni regione superstite è: i **due marchi Poste**
> (vettori remoti), il **testo del footer**, le **intestazioni di pannello** (≤1px, verificate
> colonna per colonna) e antialiasing. Nessuna differenza di layout, colore o contenuto.
>
> **Resta un solo lavoro, di tier**: il blocco prezzo del carrello è modellato con **frame
> grezzi** dove il kit usa `.advantage-detail-spec`, che ha già la sua famiglia Figma. È il
> punto 4 della definizione di fatto, e per questo `vol-01` è **🔄 e non ✅**.

## Il contenuto del prezzo precedente

Figma diceva «**Invece** di **39,99€** al mese» dove il kit dà «invece di **8,99€** al mese»
(`vol-01.shtml:88`), e la porzione `<del>8,99€</del>` **non era barrata**: `textDecoration`
era `NONE` sull'intero testo.

Corretti contenuto e barratura (`setRangeTextDecoration` sui soli 5 caratteri, indici 10-15).
Prima colonna d'inchiostro: kit **882**, Figma **883**.

> **Una decorazione che vale su una porzione non si vede in nessuna proprietà del nodo.**
> `textDecoration` letto sul TEXT dice `NONE` — che è vero per il 78 % dei caratteri e falso
> per quelli che contano. Si legge con `getStyledTextSegments`, come i pesi.

## Il link del carrello — la famiglia era innocente

L'etichetta rendeva **16/24 Semi Bold** dove il kit dà **14/24 Regular**, e la tentazione era
correggere `link/default`. Il CSS assolve la famiglia:

| regola | valore |
|---|---|
| `.btn.btn-link` (`core.css:10322`) | 16 / **600** / 24 — cioè **esattamente** `body/medium/semibold`, che `link/default` porta già |
| `.content-cart .btn.btn-link` (`core.css:6605-6608`) | `font-size: .875rem !important`, `font-weight: 400 !important` |

`vol-01` ha `class="content content-cart concept-app display-pop"`: il 14/400 è un **override
di contesto**, non un difetto della famiglia. Creato `component/link/cart` (Inter Regular
14/24) e applicato all'etichetta dell'istanza — la stessa forma di
`component/pricing/cart/detail-*`, e per la stessa ragione.

> **La voce «`link/default` è 28 dove il kit rende 24» è già chiusa**: la main ha padding 0 e
> altezza 24. Era una riga di backlog invecchiata — ri-misurarla è costato una lettura.

Chiuse nello stesso passaggio due cose che l'avevano nascosta: il link non huggava
(`FIXED 128` contro 109) e il **blocco di testo era `FILL`**, quindi il link finiva a fondo
colonna invece di seguire il titolo col `mt-md-3` di 16.

> **Lo stesso difetto, tre volte, a tre livelli di annidamento.** «Colonna Bootstrap
> centrata invece che allineata in alto» è comparso sul `box-message`, poi sul `Text
> Container`, poi sulla colonna `title + subtitle + info` che li contiene. Ogni correzione
> scopriva la successiva perché **spostava il contenuto e rendeva visibile il centraggio del
> livello sopra**. Non erano tre difetti: era una convenzione sbagliata applicata in tre
> punti.

Esito: titolo a **76 · 104 · 161 · 161** e link a **253** (md) e **265** (lg) — il kit al
pixel a tutte e quattro le bande.

## Il passo 5 sulle altre tre bande — due difetti che l'altezza non vedeva

| difetto | dove | prova |
|---|---|---|
| il blocco titolo era **centrato** nella sua colonna invece che allineato in alto col `margin-top: 24` dell'`h1` | tutte le bande, visibile a md | titolo a **76 · 104 · 161 · 161**, il kit al pixel |
| il link «Mostra dettaglio» aveva l'**icona accesa**, dove il kit non ne ha nessuna | tutte | `Has Icon` = false |

> **A lg il titolo era giusto per coincidenza.** Il contenitore centrava il contenuto, e a lg
> lo scarto di centratura valeva esattamente i 24 del `margin-top`. A md valeva 30, e il
> titolo usciva 6px più in basso. *Un valore giusto a una banda su due non è un valore
> giusto: è un valore che non è stato ancora chiesto alla banda che lo smentisce.*

> **Avevo letto la VARIANTE invece delle ISTANZE, e me ne ero quasi uscito con un difetto
> inventato.** Sulla variante il titolo dice 36/44 a md *e a lg*, e sembrava mancare una banda
> `lg`. Ma `heading/extralarge` lega variabili, quindi non è mode-blind: sulle istanze rende
> **20/28 · 28/42 · 36/44 · 48/56**, cioè il kit a tutte e quattro. La trappola era già
> scritta — «i main rendono al modo di default della collection» — e ci sono ricascato.

## Il passo 5, regione per regione — e i tre difetti che ha trovato

Il diff a blocchi dice *quanto*; le regioni dicono *che cosa*. Le prime tre per somma erano
tre difetti veri, non antialiasing, e nessuno di loro toccava un'altezza.

| regione (somma) | difetto | prova |
|---|---|---|
| «Messaggio breve…» (7519) | `<strong>` reso **Semi Bold** dove il kit dà **700 = Bold**: la riga finiva 4px prima | dopo: la seconda riga finisce a **832 in entrambi** |
| «250,99€» (5285) | margine fra prezzo e immagine **16** dove `me-md-5` dà **32**, e corpo di `,99`/`€` a **28** invece di 24 (override d'istanza) | colonne d'inchiostro entro **2px** |
| intestazioni pannello (3009) | — | entro **1px** su ogni colonna e riga: rasterizzazione |

> **Un override d'istanza sopravvive all'applicazione dello stile.** Riapplicare
> `component/pricing/detail-cent` sui `,99`/`€` non ha tolto il `fontSize: 28`: è servito
> scriverlo. *Applicare uno stile non è la stessa cosa che ripulire un override.*

> **Nessuno di questi tre spostava un pixel di altezza.** Il delta di pagina era già a −0,91
> quando tutti e tre erano ancora lì. È la ragione per cui il passo 4-5 esiste: un ciclo che
> si fermasse alle altezze li avrebbe dichiarati chiusi.

## Il residuo di −0,91, con la sua causa — riscritta

Le **due intestazioni di pannello** rendono **84,45** nel kit e **84** in Figma: il
`.panel-title` è `24/36` e la sua scatola misura **36,45**.

> ⚠ **La prima causa che avevo scritto era falsa: «Figma non ha allineamento a baseline».**
> `counterAxisAlignItems` accetta **`BASELINE`**. Provato — e non cambia niente qui:
> **otto combinazioni** (icona 24 e 34 × `CENTER`/`BASELINE`/`MIN`/`MAX`) danno tutte **84**.
> La ragione vera è un'altra: la scatola di un auto-layout è `max(altezza dei figli)`, e il
> testo (36) è già il più alto; la line box del CSS invece è **ascendente + discendente
> attorno alla baseline**, e un `inline-block` alto 34 con `vertical-align: middle` la
> allunga di 0,45. Non è l'allineamento che manca: è l'aritmetica della riga.

0,45 × 2 intestazioni = **0,90**, ed è tutto il delta di pagina.

## L'icona dell'accordion — censita, corretta, e la prima diagnosi era sbagliata

Il censimento che avevo rimandato dice che `.atom/accordion-header/closed/lg` (**2448:21952**)
ha **18 istanze: 8 su `vol-01` e 10 fuori dalle pagine d'esempio**. `documentale` e
`form-privacy` **non lo usano**: la cautela con cui avevo lasciato aperta la voce era basata
su un'ipotesi, non su un conteggio.

Il modello di partenza era **coerente in sé**: icona `ABSOLUTE` a relX 16 **più
`paragraphIndent: 32`** sul titolo, cioè «icona fuori flusso e testo rientrato a mano».
Il kit invece la mette **in flusso** (`.icon { display: inline-block }`, core.css:7799, alta
**34** nell'accordion per `core.css:9759`).

> **Correggere metà di un modello coerente lo rompe più di quanto lo ripari.** Rimessa
> l'icona nel flusso ma lasciato il rientro, i due si sono **sommati**: il titolo è finito
> 34px più a destra e le regioni del cancello sono **peggiorate** (picco 122 → 181). Il
> segnale è arrivato dallo strumento, non dall'occhio.

Chiuso togliendo il `paragraphIndent` e portando il gap a **6** — la larghezza dello spazio
della stringa a Inter 24 (a 16 vale 4, precedente già scritto in `CLAUDE.md`).

**Prova al pixel**: campionando le colonne di inchiostro su «Dati personali» a lg, kit e
Figma danno **`[231, 258, 275, 289, 299, 311]`** — icona e ogni glifo sulle stesse colonne.

> **Un ritaglio ridotto mi aveva fatto vedere l'icona «dal lato sbagliato».** Era al posto
> giusto in entrambi (primo inchiostro a 231): a divergere era il *testo*. Il campionamento
> dei pixel ha nominato il difetto in una riga, dopo che l'occhio lo aveva attribuito
> all'elemento sbagliato.

## `col-structure`, sistemata

Il frame lg legava i token **piatti** `content/col-10` e `container/col-1` — che valgono a
ogni modo, e a lg risultavano giusti solo per l'accidente del modo di quel frame. La classe
è `col-xs-12 col-lg-10 col-lg-push-1`: sotto 1200 la colonna è piena e lo scostamento è zero.

Creati sul modello dei `col-md-*` già esistenti (precedente di `cerca`):

| token | valori | ruolo |
|---|---|---|
| `tech/grid/width/content/col-lg-10` | alias `col-12` a xs·sm·md, `col-10` a lg → 743·720·940·946 | **`maxWidth`** su una colonna `FILL` |
| `tech/grid/width/container/col-lg-push-1` | 0·0·0·alias `container/col-1` → 0·0·0·97 | `paddingLeft` della riga |

`col-structure` è passata da **`FIXED` con larghezza legata** a **`FILL` con `maxWidth`**, su
tutte e quattro le bande: nessun numero nuovo, quindi segue da sola le ribasature della
griglia. Larghezze e altezze invariate.

## La nota del titolo — lo stile era sparito, non sbagliato

`<span class="fs-extrasmall">` è **12px / ls 0,6 / lh 18** (`core.css:401-405`), e la sua
line box è **24** perché la detta lo strut del blocco genitore.

Avevo applicato `body/extrasmall/regular` e poi sovrascritto l'interlinea a 24 per tenere la
scatola. Esito: `textStyleId` **vuoto**.

> **Sovrascrivere una proprietà dopo `setTextStyleIdAsync` non scollega quella proprietà:
> butta via l'intero stile.** I valori restavano giusti — 12, ls 0,6, Regular — quindi
> nessuna misura di geometria poteva accorgersene, e infatti l'ha visto l'occhio di chi
> guardava lo screenshot. *Un censimento dei letterali non trova un testo che ha i valori
> giusti e nessun portatore.*

Creato **`component/abstract/heading-note`** (Inter Regular 12/24 ls 0,6) con l'ancora e la
ragione dei 24 in descrizione — esiste apposta perché `body/extrasmall/regular` porta
l'interlinea dell'**elemento** (18) e qui serve quella della **riga**.

---

# Diario della schermata

Scelta **con la misura**: `python3 tools/gate/classifica.py --form` la mette prima fra le
schermate davvero aperte della fascia «con form» (le quattro sopra di lei sono a Σ0, e
`glossario`·`documentale`·`login`·`cerca` sono chiuse con residuo dichiarato).

Delta di partenza: **−92,91 / −92,91 / −57,91 / −57,91** (xs · sm · md · lg).

> La firma è già un'informazione: il deficit è **identico dentro le due coppie di bande** e
> cambia di **35** fra loro. Non è rumore distribuito, sono poche cause con una soglia a md.

## Header e footer combaciano: tutto il difetto sta in `main`

| | xs | sm | md | lg |
|---|---|---|---|---|
| header + footer, kit | 316,996 | 240,996 | 240,996 | 240,996 |
| header + footer, Figma | 317 | 241 | 241 | 241 |
| **`main`, kit** | **1978,91** | **1430,91** | **1472,91** | **1472,91** |
| **`main`, Figma** | **1886** | **1338** | **1415** | **1415** |
| Δ `main` | −92,91 | −92,91 | −57,91 | −57,91 |

Il Δ di `main` **è** il Δ di pagina: non c'è niente da cercare fuori.

## I tre blocchi, misurati (`tools/gate/sonda_dom.mjs`, `scratchpad/vol-01-kit.json`)

| blocco | banda | kit | Figma | Δ |
|---|---|---|---|---|
| `content-abstract` | xs | 236 | 252 | **+16** |
| | sm | 216 | 148 | **−68** |
| | md · lg | 274 | 241 | **−33** |
| `content-stepper` (+ margine) | tutte | 112 · 120 · 128 · 128 | 112 · 120 · 128 · 128 | **0** |
| `content-main` | xs | 1630,91 | 1522 | **−108,91** |
| | sm · md · lg | 1094,91 · 1070,91 | 1070 · 1046 | **−24,91** |

Somme: `+16 − 108,91 = −92,91` · `−68 − 24,91 = −92,91` · `−33 − 24,91 = −57,91`. Tornano
tutte e quattro.

**Lo stepper è esatto a tutte e quattro le bande**, margine compreso — ed è il secondo
stepper, costruito il 01/08 (atto 23). Una conferma indipendente che quel lavoro regge.

## Passo 1 chiuso — il padding era legato, e legato al token sbagliato

**Σ 301,63 → 213,63.** Tutte e 6 le varianti di `abstract/vol` (**2935:57382**) legavano
`paddingTop` **e** `paddingBottom` a **`spacing/padding/lg`**, cioè lo stesso **primitivo**
costante 24. Due difetti in uno:

1. un **salto di tier** — un componente non consuma primitivi;
2. il **valore sbagliato** a tre bande su quattro.

> «Legato» non vuol dire «giusto»: si guarda **quale** token, non **se** c'è un token. Un
> censimento dei letterali non trova niente qui, perché il letterale non c'è.

**Non c'era niente da progettare: i due portatori esistevano già**, e uno era stato creato
apposta per questo caso.

| | token | valori | regola kit |
|---|---|---|---|
| top | `component/abstract/padding-top` (11547:2796) | 24 · 40 · 40 · 40 | `core.css:8658` (`padding: 40px 0`, senza media query) + `:12882` (`24px 0 16px 0` sotto 768) |
| bottom | `component/abstract/concept/padding-bottom` (13426:38) | 16 · 40 · 40 · 40 | `:13746` cambia il bottom a 32 **solo** per `:not(.concept-a,.concept-b,.concept-app)`, e `vol-01` **è** `concept-app` |

Corretta anche la **descrizione** di `padding-top`, che diceva «senza concept-*»: il
`:not(concept-*)` distingue solo il **bottom**, il top vale per tutti. Una descrizione che
sbaglia il perimetro è il difetto che si propaga al prossimo lettore.

Raggio d'azione verificato prima di scrivere: **solo `vol-01`**, alle quattro bande.

> **La previsione dichiarata prima della scrittura è tornata al pixel** — `content-abstract`
> da `+16/−68/−33/−33` a `+8/−36/−1/−1`, pagina a `−100,91/−60,91/−25,91/−25,91`. Compreso
> il fatto che **a xs peggiora**: il padding sbagliato di 8 stava compensando un difetto di
> contenuto di 8. *Una correzione giusta che peggiora un numero non va annullata: va
> dichiarata.*

## Passo 2, misurato — le tre righe dell'abstract

Il kit costruisce `#content-abstract` con **tre righe**:

| riga | contenuto | xs | sm | md · lg |
|---|---|---|---|---|
| 1 | breadcrumb `col-sm-12 hidden-sm hidden-xs` | 0 | 0 | 33 |
| 2 | `abstract-wrap col-sm-7` (titolo) + `col-sm-5` (prezzo) | 160 (impilate 52+100) | 100 (affiancate 74\|100) | 160 (affiancate 148\|160) |
| 3 | `col-sm-12` → `.cart-detail` | 36 | 36 | 1 |

Contenuto: kit **196 · 136 · 194 · 194**, Figma **204 · 100 · 193 · 193**.

**Il −36 a sm è la terza riga che in Figma non c'è.** Nel markup il bottone «Mostra
dettaglio» compare **due volte**: `visible-md visible-lg` dentro la colonna del titolo, e
`hidden-md hidden-lg` dentro `.cart-detail` nella terza riga. È la coppia
`hidden-*`/`visible-*`, e Figma ne ha modellato **un ramo solo**.

Restano da spiegare il **+8 a xs** e il **−1 a md·lg**.

### Chiuso — il ramo `hidden-md hidden-lg` non era modellato (Σ 213,63 → 181,63)

In **tutte e tre** le varianti di `abstract/vol` il `link/default` «Mostra dettaglio» stava
dentro la colonna del titolo, cioè il ramo **`visible-md visible-lg`**. Il ramo gemello
`hidden-md hidden-lg` — la terza riga `.cart-detail` — non esisteva. Costruito a xs e sm
come frame `cart-detail` con `paddingTop 4` / `paddingBottom 8`, che è esattamente il kit:
`.cart-detail .btn-container` **36** = bottone 24 + `mt-1` 4 + `mb` 8.

Corretti nello stesso giro i due gap di xs, misurati e non dedotti:

| | Figma prima | kit | perché |
|---|---|---|---|
| gap titolo ⇄ sottotitolo | 8 | **0** | l'`h1` a xs ha `margin-bottom: 0` (a sm e md è 8) |
| gap intestazione ⇄ prezzo | 16 | **8** | è il `margin-bottom` del **`btn-container` vuoto** che esce dalla colonna: il bottone è nascosto, il margine no |

**Esito, a previsione dichiarata prima di scrivere e tornata al pixel**: `content-abstract`
da `+8/−36/−1/−1` a **`+4/0/−1/−1`** — **sm chiude esatto a 216**.

> **Un elemento invisibile può ancora occupare spazio.** Il `btn-container` della colonna
> titolo rende **0** a xs e sm — il bottone dentro è `visible-md visible-lg` — ma il suo
> `margin-bottom: 8` esce lo stesso e separa le due colonne. Cercare quel gap fra le due
> *colonne* non lo trova: appartiene a un terzo elemento, alto zero.

### Aperto — il blocco prezzo, e un componente che c'è e non è usato

Il **+4 residuo a xs** è il blocco prezzo: Figma lo rende **104**, il kit **100**. E a xs il
numero del kit non è naturale ma **stirato**: `.abstract-cart` usa `align-items-top`, che non
è un valore CSS valido, quindi vale `stretch` e il blocco si allunga fino ai 100
dell'immagine. Il suo contenuto naturale è **82** (74 + 8 di padding).

Il confronto voce per voce dice che non è una questione di 4px:

| | kit | Figma |
|---|---|---|
| `price-info` | 14/24 → 24 | 16/24 → 24 |
| `price-detail` | 16/24 → **26** (xs·sm), 34 (md) | un solo TEXT **28/42** → 42 |
| `previous-offer` | 14/20 → **20** | 16/24 → 24 |
| spaziature | margini **2 · 2** (xs·sm), 4 · 8 (md) | gap 4 (xs), 0 (sm) |
| contenuto | «250 ,99 €» · «invece di 8,99€ al mese» | «29,99€» · «Invece di 39,99€ al mese» |

⚠ E il fatto che conta più dei numeri: nel kit quel blocco è **`.advantage-detail-spec`**,
cioè la classe che ha già la sua famiglia Figma (`631:4648`, chiusa il 13/08) — qui è
modellato con **frame grezzi**. Va rifatto come **istanza**, non ritoccato: è il passo 4
della definizione di fatto.

## `content-abstract` — il padding non è responsive e nel kit lo è

Il kit dà **`24/0/16/0` a xs** e **`40/0/40/0` da sm**; Figma ha **`24/0/24/0` a tutte e
quattro le bande**. Scorporando il padding dal contenuto:

| | padding kit | padding Figma | Δ padding | contenuto kit | contenuto Figma | Δ contenuto |
|---|---|---|---|---|---|---|
| xs | 24+16 = 40 | 48 | **+8** | 196 | 204 | **+8** |
| sm | 40+40 = 80 | 48 | **−32** | 136 | 100 | **−36** |
| md · lg | 80 | 48 | **−32** | 194 | 193 | **−1** |

Due difetti indipendenti, quindi, e vanno corretti separatamente: il **padding**, che sbaglia
a tutte e quattro le bande nello stesso modo, e il **contenuto**, che sbaglia solo a xs (+8) e
a sm (−36) — a md e lg è a −1.

⚠ La classe è `content-cart concept-app display-pop`, cioè un **`concept-*`**: va letta
insieme alla voce aperta durante `form-privacy` — `component/abstract/concept/padding-bottom`,
dove la regola che porta 32 a sm è `:not(concept-*)`. Prima di creare un token nuovo, cercare
quello che esiste già.

## `content-main` scomposto e quasi chiuso (Σ 181,63 → 85,63)

`content-main` = `col-structure` + 40 di `padding-bottom`, e `col-structure` tiene tre
blocchi. **`box-advice` e `btn-container-flow` combaciano al pixel a tutte e quattro le
bande**: tutto il difetto stava nel `panel-group`, e dentro di esso nel **primo pannello**
(l'accordion aperto).

| | xs | sm | md · lg |
|---|---|---|---|
| pannello 1, kit | 1142,45 | 730,45 | 682,45 |
| pannello 1, Figma (prima) | 1014 | 706 | 658 |
| pannello 2, kit | 86,45 | 86,45 | 86,45 |
| pannello 2, Figma | 118 | 86 | 86 |

Il pannello è `intestazione + corpo + 2 di bordo` (`strokesIncludedInLayout`), e
l'intestazione è **84,45 a tutte e quattro le bande**.

### Due difetti di forma, condivisi da tutte le bande

Nessuno dei due è un valore sbagliato: sono **margini modellati come padding, o non
modellati affatto**.

| | kit | Figma prima |
|---|---|---|
| `btn-container` del form | bottone **36** + i suoi margini **8/8** (= `.btn-container` 52) + i margini del contenitore **8/8** → la riga occupa **68** | **52**, con l'8/8 messo come padding *dentro* |
| spazio dopo `context-abstract` | **8** — il `margin-bottom` del `<p>` che esce da `.box-editable-area`, che non dipinge | **0** |

> **Lo stesso numero, 8, due volte e in due ruoli diversi.** Nel kit il bottone porta 8/8 e
> il suo contenitore ne porta altri 8/8: Figma ne aveva modellata **una coppia sola**, e la
> differenza — 16 — è invisibile finché non si somma il blocco. *Quando due elementi
> annidati portano lo stesso margine, modellarne uno sembra averli modellati entrambi.*

Corretti con `paddingBottom: 8` sul frame `context-abstract` e `padding 16/16` sul
`btn-container` (8 del bottone + 8 del contenitore). **+24 per banda, come predetto.**

**Esito**: `content-main` da `−108,91 / −24,91 / −24,91 / −24,91` a
**`−84,91 / −0,91 / −0,91 / −0,91`**. Pagina: **`−80,91 / −0,91 / −1,91 / −1,91`**.

### Cosa resta

- **`−0,91` a tutte e quattro le bande**: le due intestazioni di pannello, **84,45 contro
  84**. È la scatola del testo (36,45 contro 36), cioè metrica di testo — candidato a
  residuo dichiarato, non a correzione.
- **`−1` sull'abstract a md·lg**: la terza riga, che nel kit rende 1 e in Figma 0.
- **`+4` sull'abstract a xs**: il blocco prezzo (v. sopra).
- **`−84` su `content-main` a xs**, l'unico blocco grosso rimasto. Cause già isolate:
  `context-abstract` **96 contro 168** e il secondo fieldset **470 contro 542** (−72
  ciascuno, e a xs il testo del kit va a capo di più), il pannello che a xs porta **32 di
  padding verticale che il kit non ha**, il `padding-bottom` del corpo a 24 invece di 16, e
  le spaziature di `col-structure` (il kit dà gap **20** fra `panel-group` e
  `btn-container-flow`, più una **coda di 8**; Figma ha 16 uniforme e nessuna coda).

> **Le spaziature di `col-structure` sbagliano solo a xs, e non per caso.** `.panel-group`
> ha `margin-bottom: 20` a tutte le bande, ma da sm collassa col margine dell'ultimo
> pannello (24 · 32 · 32), che è più grande e vince; a xs quel margine è **16**, e allora si
> vede il 20. Un gap uniforme in Figma dà la risposta giusta a tre bande su quattro **per
> coincidenza**.

## `content-main` — la scomposizione di partenza

Il **−24,91 comune alle quattro bande** è una causa sola; il **−84 in più a xs** è un'altra.
Non ancora scomposto.

> La frazione **`,91`** compare nel kit a tutte e quattro le bande e in Figma **mai**: è
> quasi certamente una metrica di testo (interlinea frazionaria), non una spaziatura. Da
> verificare prima di attribuirla, ma dice già dove non guardare.

`vol-01` usa `advantage-detail-spec`, chiusa il 13/08 nello stesso giro: quella correzione è
già dentro questi numeri.

---

## Chiusura (13/08) — il tier del blocco prezzo, e tre difetti che si nascondevano a vicenda

Punto 4 della definizione di fatto soddisfatto: il blocco prezzo del carrello non è più a
frame grezzi ma è **un'istanza di `.building-blocks/advantage-detail-spec/contenitore`**
(`type=value`), tre istanze autorate — xs `13638:38`, sm `13638:52`, md·lg `13636:57`.

**Esito: 2295 · 1671 · 1713 · 1713, cioè Σ|Δ| 3,63 (−0,91 ×4, causa già scritta), blocchi
8×8 `12,73 / 8,89 / 7,58 / 6,06 %`.** Le altre 199 bande della page non si sono mosse.

### `.text-emphasis` era già un asse, e i nomi dei nodi lo rendevano inutilizzabile

Il prezzo del carrello è **blu `#0047bb`** a tutte e quattro le bande, e in Figma rendeva
nero. Non era un difetto del main: `.text-emphasis` (`core.css:444`) è una utility
**opzionale** — nel kit 6 `.price-detail` la portano e **7 no** — e il set ha già l'asse
`color = default | accent`, con `accent` legato a `color/text/accent`. Bastava usarlo.

> **Due varianti dello stesso componente che chiamano i nodi in modo diverso rendono
> l'asse inservibile.** `type=value, color=accent` aveva `title`/`units`/`cents`/…
> minuscoli dove `default` ha `Info`/`Units`/`Cents`; `value small` e `word` avevano altre
> tre coppie disallineate. Gli override d'istanza sopravvivono al cambio di variante **per
> nome**: passare a `accent` avrebbe buttato via contenuto e stili di testo senza un
> errore. Allineati 11 nomi sulla `default`, lo switch conserva tutto — verificato campo
> per campo prima e dopo.

### Il gap del prezzo è il padding di un `<span>`, e sparisce a xs·sm

`.price-detail .price-supvalue` porta `padding: 0 .125rem !important` (`core.css:11731`) —
i 2px che in Figma sono `itemSpacing 2`. Ma `.abstract-cart` lo **azzera** a xs
(`core.css:6740`) e a sm (`:6763`), portando tutte le cifre a `1.25rem/1.625rem`. Gap **2 a
md·lg, 0 a xs·sm**. Corretto sulle due istanze xs·sm.

### `justify-content-between` a xs

Il kit dà `flex justify-content-between justify-content-sm-end`: a xs l'immagine si appoggia
al bordo destro (x302 = 414−12−100), da sm è `end`. Il `Price Container` della variante xs
era `MIN` → `SPACE_BETWEEN`. L'ellisse è passata da 192 a **302**, il numero del kit.

L'ellisse ora si dichiara segnaposto in tutte e 5 le varianti: `cart-promo.png` è un asset
di pagina che la library esterna non ha, quindi non si importa e non si ridisegna.

## Le colonne di `box-message`: Bootstrap divide la RIGA, non il contenuto

Il messaggio andava a capo in un punto diverso dal kit. La causa non era il testo: il
modello divideva `Txt + CTA` (= contenuto, 606 a sm) con `layoutGrow` 2:1 → **404/202**,
mentre Bootstrap divide la **riga** (630, cioè contenuto + i due margini negativi) → 420/210
e poi ogni colonna restituisce 12+12 di gutter → **396/186**.

**La ricetta, che non chiede nessun numero nuovo**: togliere il gutter al padding del `wrap`
(56 − 12 = **44**) perché `Txt + CTA` valga la riga, e restituirlo come padding **12/12 su
ogni colonna**. I bordi esterni tornano a 56 da soli ed è esatta a **qualunque** larghezza —
è la stessa ragione per cui esistono le due famiglie `tech/grid/width/{container,content}`.
Applicata a tutte e 16 le varianti; la ragione sta ora nella descrizione del set, perché un
44 senza spiegazione si legge come errore.

Verifica sui quattro frame: riga **300 · 630 · 850 · 856**, testo **276 · 396 · 613,5 · 618**
a x **69 · 81 · 99 · 251** — i numeri del kit, uno per uno. A xs nulla si muove (−12 per lato
sul wrap, +12 sulla riga: la somma è la stessa), quindi si spostano solo le varianti sm·md
con CTA.

> **Residuo dichiarato, non geometria**: a scatola identica (396 in entrambi) Chromium
> spezza `col-xs-12` dopo l'ultimo trattino che entra, Figma dopo il primo. È il
> line-breaking, e non si riproduce.

## Il difetto che si vedeva solo scrivendogli accanto

Correggendo `box-message` la pagina è **calata di 144 a xs** — e non per il box, alto 174
prima e dopo. I due `panel panel-pills` erano **`FIXED`**: 615 dentro un contenitore di 390
a xs, 596 e 779 a sm e md dove il kit dà 720 e 940. Il kit li vuole a larghezza piena della
colonna — **390 · 720 · 940 · 946** — e il primo alto **1142,45 · 730,45 · 682,45 · 682,45**.
Portati a `FILL`, l'altezza è tornata a 2295 e le tre bande hanno preso la larghezza giusta.

> **Una larghezza che torna indietro dopo ogni scrittura non è geometria stantia: è un
> legame.** La `width` dei due pannelli era legata a `tech/grid/width/content/col-10` —
> **615 · 596 · 779 · 946** per modo — residuo del modello vecchio, in cui era il pannello a
> portare la colonna. Oggi la colonna la porta `col-structure`, e il kit dà il pannello a
> larghezza **piena** della colonna: 390 · 720 · 940 · 946. Finché il legame c'è,
> `layoutSizingHorizontal = 'FILL'` **non regge**: al primo ricalcolo la variabile riscrive
> la width e il nodo torna `FIXED`. Tolto il legame con `setBoundVariable('width', null)`,
> il `FILL` tiene.

> **Il difetto era invisibile perché il ricalcolo non era mai stato forzato.** Il `FIXED 615`
> stava nel file da prima, ma sia il Plugin API sia il **rasterizzatore** rendevano 390: una
> scrittura in un ramo vicino (`box-message`) ha forzato il ricalcolo e il difetto è comparso
> tutto insieme, travestito da **regressione della correzione che l'aveva scoperto**. *Quando
> una correzione produce un calo che la sua aritmetica non spiega, il sospettato non è la
> correzione.*

> **E la prova che distingue le due diagnosi è a lg.** Lì il valore legato **coincide** con
> quello giusto (946), quindi lg è l'unica banda che non tornava mai indietro. Una causa
> «stantia» non avrebbe nessuna ragione di risparmiare una banda sola; un legame per modo sì.
> *Quando un difetto salta esattamente il caso in cui due spiegazioni danno lo stesso numero,
> quella giusta è l'altra.*

## L'icona dell'accordion — censita, corretta, e la prima diagnosi era sbagliata

Il censimento che avevo rimandato dice che `.atom/accordion-header/closed/lg` (**2448:21952**)
ha **18 istanze: 8 su `vol-01` e 10 fuori dalle pagine d'esempio**. `documentale` e
`form-privacy` **non lo usano**: la cautela con cui avevo lasciato aperta la voce era basata
su un'ipotesi, non su un conteggio.

Il modello di partenza era **coerente in sé**: icona `ABSOLUTE` a relX 16 **più
`paragraphIndent: 32`** sul titolo, cioè «icona fuori flusso e testo rientrato a mano».
Il kit invece la mette **in flusso** (`.icon { display: inline-block }`, core.css:7799, alta
**34** nell'accordion per `core.css:9759`).

> **Correggere metà di un modello coerente lo rompe più di quanto lo ripari.** Rimessa
> l'icona nel flusso ma lasciato il rientro, i due si sono **sommati**: il titolo è finito
> 34px più a destra e le regioni del cancello sono **peggiorate** (picco 122 → 181). Il
> segnale è arrivato dallo strumento, non dall'occhio.

Chiuso togliendo il `paragraphIndent` e portando il gap a **6** — la larghezza dello spazio
della stringa a Inter 24 (a 16 vale 4, precedente già scritto in `CLAUDE.md`).

**Prova al pixel**: campionando le colonne di inchiostro su «Dati personali» a lg, kit e
Figma danno **`[231, 258, 275, 289, 299, 311]`** — icona e ogni glifo sulle stesse colonne.

> **Un ritaglio ridotto mi aveva fatto vedere l'icona «dal lato sbagliato».** Era al posto
> giusto in entrambi (primo inchiostro a 231): a divergere era il *testo*. Il campionamento
> dei pixel ha nominato il difetto in una riga, dopo che l'occhio lo aveva attribuito
> all'elemento sbagliato.

## `col-structure`, sistemata

Il frame lg legava i token **piatti** `content/col-10` e `container/col-1` — che valgono a
ogni modo, e a lg risultavano giusti solo per l'accidente del modo di quel frame. La classe
è `col-xs-12 col-lg-10 col-lg-push-1`: sotto 1200 la colonna è piena e lo scostamento è zero.

Creati sul modello dei `col-md-*` già esistenti (precedente di `cerca`):

| token | valori | ruolo |
|---|---|---|
| `tech/grid/width/content/col-lg-10` | alias `col-12` a xs·sm·md, `col-10` a lg → 743·720·940·946 | **`maxWidth`** su una colonna `FILL` |
| `tech/grid/width/container/col-lg-push-1` | 0·0·0·alias `container/col-1` → 0·0·0·97 | `paddingLeft` della riga |

`col-structure` è passata da **`FIXED` con larghezza legata** a **`FILL` con `maxWidth`**, su
tutte e quattro le bande: nessun numero nuovo, quindi segue da sola le ribasature della
griglia. Larghezze e altezze invariate.

## La nota del titolo — lo stile era sparito, non sbagliato

`<span class="fs-extrasmall">` è **12px / ls 0,6 / lh 18** (`core.css:401-405`), e la sua
line box è **24** perché la detta lo strut del blocco genitore.

Avevo applicato `body/extrasmall/regular` e poi sovrascritto l'interlinea a 24 per tenere la
scatola. Esito: `textStyleId` **vuoto**.

> **Sovrascrivere una proprietà dopo `setTextStyleIdAsync` non scollega quella proprietà:
> butta via l'intero stile.** I valori restavano giusti — 12, ls 0,6, Regular — quindi
> nessuna misura di geometria poteva accorgersene, e infatti l'ha visto l'occhio di chi
> guardava lo screenshot. *Un censimento dei letterali non trova un testo che ha i valori
> giusti e nessun portatore.*

Creato **`component/abstract/heading-note`** (Inter Regular 12/24 ls 0,6) con l'ancora e la
ragione dei 24 in descrizione — esiste apposta perché `body/extrasmall/regular` porta
l'interlinea dell'**elemento** (18) e qui serve quella della **riga**.

---

# Diario della schermata

Scelta **con la misura**: `python3 tools/gate/classifica.py --form` la mette prima fra le
schermate davvero aperte della fascia «con form» (le quattro sopra di lei sono a Σ0, e
`glossario`·`documentale`·`login`·`cerca` sono chiuse con residuo dichiarato).

Delta di partenza: **−92,91 / −92,91 / −57,91 / −57,91** (xs · sm · md · lg).

> La firma è già un'informazione: il deficit è **identico dentro le due coppie di bande** e
> cambia di **35** fra loro. Non è rumore distribuito, sono poche cause con una soglia a md.

## Header e footer combaciano: tutto il difetto sta in `main`

| | xs | sm | md | lg |
|---|---|---|---|---|
| header + footer, kit | 316,996 | 240,996 | 240,996 | 240,996 |
| header + footer, Figma | 317 | 241 | 241 | 241 |
| **`main`, kit** | **1978,91** | **1430,91** | **1472,91** | **1472,91** |
| **`main`, Figma** | **1886** | **1338** | **1415** | **1415** |
| Δ `main` | −92,91 | −92,91 | −57,91 | −57,91 |

Il Δ di `main` **è** il Δ di pagina: non c'è niente da cercare fuori.

## I tre blocchi, misurati (`tools/gate/sonda_dom.mjs`, `scratchpad/vol-01-kit.json`)

| blocco | banda | kit | Figma | Δ |
|---|---|---|---|---|
| `content-abstract` | xs | 236 | 252 | **+16** |
| | sm | 216 | 148 | **−68** |
| | md · lg | 274 | 241 | **−33** |
| `content-stepper` (+ margine) | tutte | 112 · 120 · 128 · 128 | 112 · 120 · 128 · 128 | **0** |
| `content-main` | xs | 1630,91 | 1522 | **−108,91** |
| | sm · md · lg | 1094,91 · 1070,91 | 1070 · 1046 | **−24,91** |

Somme: `+16 − 108,91 = −92,91` · `−68 − 24,91 = −92,91` · `−33 − 24,91 = −57,91`. Tornano
tutte e quattro.

**Lo stepper è esatto a tutte e quattro le bande**, margine compreso — ed è il secondo
stepper, costruito il 01/08 (atto 23). Una conferma indipendente che quel lavoro regge.

## Passo 1 chiuso — il padding era legato, e legato al token sbagliato

**Σ 301,63 → 213,63.** Tutte e 6 le varianti di `abstract/vol` (**2935:57382**) legavano
`paddingTop` **e** `paddingBottom` a **`spacing/padding/lg`**, cioè lo stesso **primitivo**
costante 24. Due difetti in uno:

1. un **salto di tier** — un componente non consuma primitivi;
2. il **valore sbagliato** a tre bande su quattro.

> «Legato» non vuol dire «giusto»: si guarda **quale** token, non **se** c'è un token. Un
> censimento dei letterali non trova niente qui, perché il letterale non c'è.

**Non c'era niente da progettare: i due portatori esistevano già**, e uno era stato creato
apposta per questo caso.

| | token | valori | regola kit |
|---|---|---|---|
| top | `component/abstract/padding-top` (11547:2796) | 24 · 40 · 40 · 40 | `core.css:8658` (`padding: 40px 0`, senza media query) + `:12882` (`24px 0 16px 0` sotto 768) |
| bottom | `component/abstract/concept/padding-bottom` (13426:38) | 16 · 40 · 40 · 40 | `:13746` cambia il bottom a 32 **solo** per `:not(.concept-a,.concept-b,.concept-app)`, e `vol-01` **è** `concept-app` |

Corretta anche la **descrizione** di `padding-top`, che diceva «senza concept-*»: il
`:not(concept-*)` distingue solo il **bottom**, il top vale per tutti. Una descrizione che
sbaglia il perimetro è il difetto che si propaga al prossimo lettore.

Raggio d'azione verificato prima di scrivere: **solo `vol-01`**, alle quattro bande.

> **La previsione dichiarata prima della scrittura è tornata al pixel** — `content-abstract`
> da `+16/−68/−33/−33` a `+8/−36/−1/−1`, pagina a `−100,91/−60,91/−25,91/−25,91`. Compreso
> il fatto che **a xs peggiora**: il padding sbagliato di 8 stava compensando un difetto di
> contenuto di 8. *Una correzione giusta che peggiora un numero non va annullata: va
> dichiarata.*

## Passo 2, misurato — le tre righe dell'abstract

Il kit costruisce `#content-abstract` con **tre righe**:

| riga | contenuto | xs | sm | md · lg |
|---|---|---|---|---|
| 1 | breadcrumb `col-sm-12 hidden-sm hidden-xs` | 0 | 0 | 33 |
| 2 | `abstract-wrap col-sm-7` (titolo) + `col-sm-5` (prezzo) | 160 (impilate 52+100) | 100 (affiancate 74\|100) | 160 (affiancate 148\|160) |
| 3 | `col-sm-12` → `.cart-detail` | 36 | 36 | 1 |

Contenuto: kit **196 · 136 · 194 · 194**, Figma **204 · 100 · 193 · 193**.

**Il −36 a sm è la terza riga che in Figma non c'è.** Nel markup il bottone «Mostra
dettaglio» compare **due volte**: `visible-md visible-lg` dentro la colonna del titolo, e
`hidden-md hidden-lg` dentro `.cart-detail` nella terza riga. È la coppia
`hidden-*`/`visible-*`, e Figma ne ha modellato **un ramo solo**.

Restano da spiegare il **+8 a xs** e il **−1 a md·lg**.

### Chiuso — il ramo `hidden-md hidden-lg` non era modellato (Σ 213,63 → 181,63)

In **tutte e tre** le varianti di `abstract/vol` il `link/default` «Mostra dettaglio» stava
dentro la colonna del titolo, cioè il ramo **`visible-md visible-lg`**. Il ramo gemello
`hidden-md hidden-lg` — la terza riga `.cart-detail` — non esisteva. Costruito a xs e sm
come frame `cart-detail` con `paddingTop 4` / `paddingBottom 8`, che è esattamente il kit:
`.cart-detail .btn-container` **36** = bottone 24 + `mt-1` 4 + `mb` 8.

Corretti nello stesso giro i due gap di xs, misurati e non dedotti:

| | Figma prima | kit | perché |
|---|---|---|---|
| gap titolo ⇄ sottotitolo | 8 | **0** | l'`h1` a xs ha `margin-bottom: 0` (a sm e md è 8) |
| gap intestazione ⇄ prezzo | 16 | **8** | è il `margin-bottom` del **`btn-container` vuoto** che esce dalla colonna: il bottone è nascosto, il margine no |

**Esito, a previsione dichiarata prima di scrivere e tornata al pixel**: `content-abstract`
da `+8/−36/−1/−1` a **`+4/0/−1/−1`** — **sm chiude esatto a 216**.

> **Un elemento invisibile può ancora occupare spazio.** Il `btn-container` della colonna
> titolo rende **0** a xs e sm — il bottone dentro è `visible-md visible-lg` — ma il suo
> `margin-bottom: 8` esce lo stesso e separa le due colonne. Cercare quel gap fra le due
> *colonne* non lo trova: appartiene a un terzo elemento, alto zero.

### Aperto — il blocco prezzo, e un componente che c'è e non è usato

Il **+4 residuo a xs** è il blocco prezzo: Figma lo rende **104**, il kit **100**. E a xs il
numero del kit non è naturale ma **stirato**: `.abstract-cart` usa `align-items-top`, che non
è un valore CSS valido, quindi vale `stretch` e il blocco si allunga fino ai 100
dell'immagine. Il suo contenuto naturale è **82** (74 + 8 di padding).

Il confronto voce per voce dice che non è una questione di 4px:

| | kit | Figma |
|---|---|---|
| `price-info` | 14/24 → 24 | 16/24 → 24 |
| `price-detail` | 16/24 → **26** (xs·sm), 34 (md) | un solo TEXT **28/42** → 42 |
| `previous-offer` | 14/20 → **20** | 16/24 → 24 |
| spaziature | margini **2 · 2** (xs·sm), 4 · 8 (md) | gap 4 (xs), 0 (sm) |
| contenuto | «250 ,99 €» · «invece di 8,99€ al mese» | «29,99€» · «Invece di 39,99€ al mese» |

⚠ E il fatto che conta più dei numeri: nel kit quel blocco è **`.advantage-detail-spec`**,
cioè la classe che ha già la sua famiglia Figma (`631:4648`, chiusa il 13/08) — qui è
modellato con **frame grezzi**. Va rifatto come **istanza**, non ritoccato: è il passo 4
della definizione di fatto.

## `content-abstract` — il padding non è responsive e nel kit lo è

Il kit dà **`24/0/16/0` a xs** e **`40/0/40/0` da sm**; Figma ha **`24/0/24/0` a tutte e
quattro le bande**. Scorporando il padding dal contenuto:

| | padding kit | padding Figma | Δ padding | contenuto kit | contenuto Figma | Δ contenuto |
|---|---|---|---|---|---|---|
| xs | 24+16 = 40 | 48 | **+8** | 196 | 204 | **+8** |
| sm | 40+40 = 80 | 48 | **−32** | 136 | 100 | **−36** |
| md · lg | 80 | 48 | **−32** | 194 | 193 | **−1** |

Due difetti indipendenti, quindi, e vanno corretti separatamente: il **padding**, che sbaglia
a tutte e quattro le bande nello stesso modo, e il **contenuto**, che sbaglia solo a xs (+8) e
a sm (−36) — a md e lg è a −1.

⚠ La classe è `content-cart concept-app display-pop`, cioè un **`concept-*`**: va letta
insieme alla voce aperta durante `form-privacy` — `component/abstract/concept/padding-bottom`,
dove la regola che porta 32 a sm è `:not(concept-*)`. Prima di creare un token nuovo, cercare
quello che esiste già.

## `content-main` scomposto e quasi chiuso (Σ 181,63 → 85,63)

`content-main` = `col-structure` + 40 di `padding-bottom`, e `col-structure` tiene tre
blocchi. **`box-advice` e `btn-container-flow` combaciano al pixel a tutte e quattro le
bande**: tutto il difetto stava nel `panel-group`, e dentro di esso nel **primo pannello**
(l'accordion aperto).

| | xs | sm | md · lg |
|---|---|---|---|
| pannello 1, kit | 1142,45 | 730,45 | 682,45 |
| pannello 1, Figma (prima) | 1014 | 706 | 658 |
| pannello 2, kit | 86,45 | 86,45 | 86,45 |
| pannello 2, Figma | 118 | 86 | 86 |

Il pannello è `intestazione + corpo + 2 di bordo` (`strokesIncludedInLayout`), e
l'intestazione è **84,45 a tutte e quattro le bande**.

### Due difetti di forma, condivisi da tutte le bande

Nessuno dei due è un valore sbagliato: sono **margini modellati come padding, o non
modellati affatto**.

| | kit | Figma prima |
|---|---|---|
| `btn-container` del form | bottone **36** + i suoi margini **8/8** (= `.btn-container` 52) + i margini del contenitore **8/8** → la riga occupa **68** | **52**, con l'8/8 messo come padding *dentro* |
| spazio dopo `context-abstract` | **8** — il `margin-bottom` del `<p>` che esce da `.box-editable-area`, che non dipinge | **0** |

> **Lo stesso numero, 8, due volte e in due ruoli diversi.** Nel kit il bottone porta 8/8 e
> il suo contenitore ne porta altri 8/8: Figma ne aveva modellata **una coppia sola**, e la
> differenza — 16 — è invisibile finché non si somma il blocco. *Quando due elementi
> annidati portano lo stesso margine, modellarne uno sembra averli modellati entrambi.*

Corretti con `paddingBottom: 8` sul frame `context-abstract` e `padding 16/16` sul
`btn-container` (8 del bottone + 8 del contenitore). **+24 per banda, come predetto.**

**Esito**: `content-main` da `−108,91 / −24,91 / −24,91 / −24,91` a
**`−84,91 / −0,91 / −0,91 / −0,91`**. Pagina: **`−80,91 / −0,91 / −1,91 / −1,91`**.

### Cosa resta

- **`−0,91` a tutte e quattro le bande**: le due intestazioni di pannello, **84,45 contro
  84**. È la scatola del testo (36,45 contro 36), cioè metrica di testo — candidato a
  residuo dichiarato, non a correzione.
- **`−1` sull'abstract a md·lg**: la terza riga, che nel kit rende 1 e in Figma 0.
- **`+4` sull'abstract a xs**: il blocco prezzo (v. sopra).
- **`−84` su `content-main` a xs**, l'unico blocco grosso rimasto. Cause già isolate:
  `context-abstract` **96 contro 168** e il secondo fieldset **470 contro 542** (−72
  ciascuno, e a xs il testo del kit va a capo di più), il pannello che a xs porta **32 di
  padding verticale che il kit non ha**, il `padding-bottom` del corpo a 24 invece di 16, e
  le spaziature di `col-structure` (il kit dà gap **20** fra `panel-group` e
  `btn-container-flow`, più una **coda di 8**; Figma ha 16 uniforme e nessuna coda).

> **Le spaziature di `col-structure` sbagliano solo a xs, e non per caso.** `.panel-group`
> ha `margin-bottom: 20` a tutte le bande, ma da sm collassa col margine dell'ultimo
> pannello (24 · 32 · 32), che è più grande e vince; a xs quel margine è **16**, e allora si
> vede il 20. Un gap uniforme in Figma dà la risposta giusta a tre bande su quattro **per
> coincidenza**.

## `content-main` — la scomposizione di partenza

Il **−24,91 comune alle quattro bande** è una causa sola; il **−84 in più a xs** è un'altra.
Non ancora scomposto.

> La frazione **`,91`** compare nel kit a tutte e quattro le bande e in Figma **mai**: è
> quasi certamente una metrica di testo (interlinea frazionaria), non una spaziatura. Da
> verificare prima di attribuirla, ma dice già dove non guardare.

`vol-01` usa `advantage-detail-spec`, chiusa il 13/08 nello stesso giro: quella correzione è
già dentro questi numeri.

---

## Chiusura (13/08) — il tier del blocco prezzo, e tre difetti che si nascondevano a vicenda

Punto 4 della definizione di fatto soddisfatto: il blocco prezzo del carrello non è più a
frame grezzi ma è **un'istanza di `.building-blocks/advantage-detail-spec/contenitore`**
(`type=value`), tre istanze autorate — xs `13638:38`, sm `13638:52`, md·lg `13636:57`.

**Esito: 2295 · 1671 · 1713 · 1713, cioè Σ|Δ| 3,63 (−0,91 ×4, causa già scritta), blocchi
8×8 `12,73 / 8,89 / 7,58 / 6,06 %`.** Le altre 199 bande della page non si sono mosse.

### `.text-emphasis` era già un asse, e i nomi dei nodi lo rendevano inutilizzabile

Il prezzo del carrello è **blu `#0047bb`** a tutte e quattro le bande, e in Figma rendeva
nero. Non era un difetto del main: `.text-emphasis` (`core.css:444`) è una utility
**opzionale** — nel kit 6 `.price-detail` la portano e **7 no** — e il set ha già l'asse
`color = default | accent`, con `accent` legato a `color/text/accent`. Bastava usarlo.

> **Due varianti dello stesso componente che chiamano i nodi in modo diverso rendono
> l'asse inservibile.** `type=value, color=accent` aveva `title`/`units`/`cents`/…
> minuscoli dove `default` ha `Info`/`Units`/`Cents`; `value small` e `word` avevano altre
> tre coppie disallineate. Gli override d'istanza sopravvivono al cambio di variante **per
> nome**: passare a `accent` avrebbe buttato via contenuto e stili di testo senza un
> errore. Allineati 11 nomi sulla `default`, lo switch conserva tutto — verificato campo
> per campo prima e dopo.

### Il gap del prezzo è il padding di un `<span>`, e sparisce a xs·sm

`.price-detail .price-supvalue` porta `padding: 0 .125rem !important` (`core.css:11731`) —
i 2px che in Figma sono `itemSpacing 2`. Ma `.abstract-cart` lo **azzera** a xs
(`core.css:6740`) e a sm (`:6763`), portando tutte le cifre a `1.25rem/1.625rem`. Gap **2 a
md·lg, 0 a xs·sm**. Corretto sulle due istanze xs·sm.

### `justify-content-between` a xs

Il kit dà `flex justify-content-between justify-content-sm-end`: a xs l'immagine si appoggia
al bordo destro (x302 = 414−12−100), da sm è `end`. Il `Price Container` della variante xs
era `MIN` → `SPACE_BETWEEN`. L'ellisse è passata da 192 a **302**, il numero del kit.

L'ellisse ora si dichiara segnaposto in tutte e 5 le varianti: `cart-promo.png` è un asset
di pagina che la library esterna non ha, quindi non si importa e non si ridisegna.

## Le colonne di `box-message`: Bootstrap divide la RIGA, non il contenuto

Il messaggio andava a capo in un punto diverso dal kit. La causa non era il testo: il
modello divideva `Txt + CTA` (= contenuto, 606 a sm) con `layoutGrow` 2:1 → **404/202**,
mentre Bootstrap divide la **riga** (630, cioè contenuto + i due margini negativi) → 420/210
e poi ogni colonna restituisce 12+12 di gutter → **396/186**.

**La ricetta, che non chiede nessun numero nuovo**: togliere il gutter al padding del `wrap`
(56 − 12 = **44**) perché `Txt + CTA` valga la riga, e restituirlo come padding **12/12 su
ogni colonna**. I bordi esterni tornano a 56 da soli ed è esatta a **qualunque** larghezza —
è la stessa ragione per cui esistono le due famiglie `tech/grid/width/{container,content}`.
Applicata a tutte e 16 le varianti; la ragione sta ora nella descrizione del set, perché un
44 senza spiegazione si legge come errore.

Verifica sui quattro frame: riga **300 · 630 · 850 · 856**, testo **276 · 396 · 613,5 · 618**
a x **69 · 81 · 99 · 251** — i numeri del kit, uno per uno. A xs nulla si muove (−12 per lato
sul wrap, +12 sulla riga: la somma è la stessa), quindi si spostano solo le varianti sm·md
con CTA.

> **Residuo dichiarato, non geometria**: a scatola identica (396 in entrambi) Chromium
> spezza `col-xs-12` dopo l'ultimo trattino che entra, Figma dopo il primo. È il
> line-breaking, e non si riproduce.

## Il difetto che si vedeva solo scrivendogli accanto

Correggendo `box-message` la pagina è **calata di 144 a xs** — e non per il box, alto 174
prima e dopo. I due `panel panel-pills` erano **`FIXED`**: 615 dentro un contenitore di 390
a xs, 596 e 779 a sm e md dove il kit dà 720 e 940. Il kit li vuole a larghezza piena della
colonna — **390 · 720 · 940 · 946** — e il primo alto **1142,45 · 730,45 · 682,45 · 682,45**.
Portati a `FILL`, l'altezza è tornata a 2295 e le tre bande hanno preso la larghezza giusta.

> **La geometria stantia non si vede né misurando né guardando: si vede scrivendo.** Il
> `FIXED 615` era nel file da prima, ma sia il Plugin API sia il **rasterizzatore**
> rendevano 390. Una scrittura in un ramo vicino ha forzato il ricalcolo e il difetto è
> comparso tutto insieme, travestito da regressione della scrittura che l'aveva scoperto.
> *Quando una correzione produce un calo che la sua aritmetica non spiega, il sospettato non
> è la correzione.*

> **E il ricalcolo può disfare la correzione.** Rimesso il `FILL`, uno `swapComponent` su
> un'icona annidata ha riportato **la sola xs** a `FIXED 615` — sm, md e lg avevano tenuto.
> Serve la rilettura in call pulita *dopo l'ultima scrittura del giro*, non dopo la propria.

## L'icona dell'accordion

`.panel-group-pills .panel-heading .accordion-toggle::after` vale **`-`** quando il pannello
è aperto (40/36, peso 300) e **`+`** con `.collapsed` (30) — `core.css:9728` e `:9741`.
In Figma tutti e due i pannelli portavano `dettaglio/019a-plus-m`. Il pannello aperto ha ora
`dettaglio/020a-minus-m`, **importata dalla library esterna** (`wh4cIS4loTocyflgpCl1ce`,
key `5cfeb218…`) e verificata `remote: true` prima di scriverla; il chiuso resta col plus.

## Residui aperti su `vol-01`

- **−0,91 alle quattro bande**: le due intestazioni di pannello, 84,45 contro 84 — line box
  del testo, residuo dichiarato.
- Il break di `col-xs-12` nel `box-message` (sopra).
## I due campi del form, chiusi

- Il campo **in errore** portava `has-trailing-icon: true`: il kit non disegna nessuna icona
  dentro il controllo (nessun `.form-control-feedback` nel markup di `vol-01`). A `false`.
- Il **telefono**: nel kit la label ha `control-label stable`, cioè resta **in alto** anche a
  campo vuoto, perché sotto c'è il prefisso `+39` dell'`.input-group`. Con `content=none`
  Figma la lasciava in posizione placeholder, **affiancata** al prefisso. La variante che
  alza la label senza mostrare un valore è `content=placeholder`, con placeholder vuoto.

**Gate finale: `12,61 / 8,80 / 7,49 / 6,00 %`**, altezze 2295 · 1671 · 1713 · 1713.

---

## Il cancello visivo di `vol-01`, eseguito (28/08) — un asset, sei varianti, zero pixel

`vol-01` era chiusa sui numeri dal 13/08 (Σ 3,63, residuo argomentato) e riaperta per il solo
cancello visivo. Eseguito alle quattro bande: blocchi 8×8
**12,50 / 8,85 / 7,13 / 5,71 % → 12,37 / 8,74 / 6,93 / 5,58 %**, con le **200 altezze identiche
alla cifra** (167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**).

**Passo 0**: nessun commento aperto su questa schermata (le sole due radici ancorate a «Pagine
di esempio» sono quelle del 27/08, già lavorate).

### Il difetto: il disco promo era il grigio SBAGLIATO

L'hero del carrello ha `<img class="cart-promoimg" src=".../cart-promo.png" srcset=".../cart-promo@2x.png 2x">`
(`vol-01.shtml:97`). L'asset è un PNG **320×320** che contiene un disco pieno **`#D8D8D8`** su
fondo trasparente — cioè il segnaposto **del kit**, senza artwork. Reso: **100×100 a xs·sm e
160×160 a md·lg**, misurato dal DOM.

In Figma erano sei ELLISSI/VECTOR `#E2E2E6`, cioè il grigio di **Figma**, col nome
«segnaposto — cart-promo.png (asset di pagina, non in library)». Geometria giusta al pixel
(posizione e misura combaciano), **colore sbagliato di dieci livelli**.

Chiuso col **terzo gradino della cascata degli asset**: `cart-promo` non è in library e non
era nella page `Asset` → **aggiunto alla page `Asset`** (scheda clonata dalla convenzione,
COMPONENT 160×160 con fill IMAGE `FIT`, didascalia col reso e la misura nativa), e le sei
ellissi sostituite da istanze. Dopo: `(216,216,216)` su tutti e due i lati.

> **Il nome del nodo dichiarava un buco che si poteva chiudere.** «non in library» era vero e
> incompleto: l'asset **esiste nel kit**, e la cascata dice che quando non è in library e non
> è in catalogo lo si mette in catalogo. Il vocabolario del segnaposto va usato per ciò che
> non ha una sorgente, non per ciò che nessuno è ancora andato a prendere.

> **La sesta ellisse si chiamava `Ellipse 6`, e il censimento per nome non la vedeva.** Cinque
> nodi su sei portavano «segnaposto — cart-promo»; il sesto — nella variante
> `breakpoint=sm, accordion=open` — aveva il **nome di default di Figma**, stessa misura e
> stesso `#E2E2E6`. L'ha trovato il confronto **struttura contro struttura** fra le sei
> varianti del set, non un altro giro di `grep`. *Un censimento per nome non trova gli stessi
> oggetti neppure dentro un solo component set.*

⚠ Aggiornati i conteggi della page `Asset`, che si rigenerano dai nodi: la sezione
«Illustrazioni, mappe e UI» passa a **49 schede** e l'intestazione a **153**.

### Che cosa resta acceso, e perché non è un difetto

Le regioni in testa al diff minimizzano tutte a `dx`/`dy` fra −1 e +1 con diff 1÷17 — cioè
antialiasing sub-pixel su una pagina stretta — tranne quella del marchio «Crescere
sostenibili» del footer, dove nessuno scostamento aiuta: è il grigio **deliberato**.

Guardie di forma: kit **2 `<img>` e 3 blocchi costanti** alle quattro bande, Figma **1 immagine
e 6 blocchi costanti**. Nessuno dei due varia.
