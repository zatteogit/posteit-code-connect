# Stress test — ricomporre il funnel «Libretto Minori» (provamatteoVOL) con la UI Library (10/09)

File: `provamatteoVOL` (`ACiK7RvHunsoWjugIcG0Gu`), page **«🧪 Stress test — UI Library Poste.it»**
(`11014:2`). Ogni sezione affianca la ricomposizione, la nota gialla con le difficoltà e — dove
l'utente l'ha incollata — la copia della tavola originale.

## Il perimetro, misurato

- 17 page di funnel, **116 frame** di schermata (DP 1366 + SM 360), **zero istanze**: le tavole
  dei colleghi sono frame grezzi (`findAllWithCriteria({types:['INSTANCE']})` = 0 su ognuno,
  contro-prova su tre frame). Anche il `Modello` (funnel tipo) e i due «Carrello» locali.
- Library collegate al file: UI Library - Poste.it, Illustrazioni/icone/brand, Template documenti.
- Ground truth del kit, resa con Playwright (`tools/ssi_inline.py` + `http.server` + Chromium):
  `vol-01`, `form-01`, `form-esito-01` a 1200 e 360 (`kit-*.png` qui accanto).

| kit a 1200 | misura |
|---|---|
| `navbar-flow`: marchio | x 503, w 194 → **centrato** |
| `navbar-flow`: label «Assistenza» / «Chiudi» | **visibili** (93×32, 58×32); a 360 nascoste |
| `form-01` abstract (`abstract-registrazione-prelogin`) | banda azzurra piatta, breadcrumb + h1 |
| stepper | label «Creazione account: 1 di 5» + barra 946×12 |
| footer VOL | banda gialla 80 + extra 97 (con «Crescere sostenibili») |

## Le schermate scelte (8 su 116) e perché

| sezione | pattern che stressa | esito |
|---|---|---|
| 05.02 Dati del minore — DP **e** SM | il form più ricco: 2 colonne, radio in linea, select, data, valori di sola lettura + link, blocco PEP | ricomposta, 2 bande |
| 04.01.02 Password + consensi | password con icona, requisiti, misuratore, documento, checkbox con link, 4 coppie radio | ricomposta |
| 09.03 Codice SMS | prefisso +39, bottone adiacente disabilitato, OTP, link «Rinvia» | ricomposta |
| 10.02 Documento | 6 campi misti con supporting text, dropzone + lista file con cestino | ricomposta |
| 16.01.02 Manca poco · 08.01.01 Registrazione | `outcome` con contenuto extra (QR, paragrafo con link) | ricomposta, extra FUORI dal pannello |
| 17 Abbandona pratica | `modal` con illustrazione e 2 azioni | ricomposta |

Coprono: header, fascia titolo, stepper, pannello, tutti i controlli di form della library, i
messaggi, l'upload, l'esito, la modale, il footer. Restano fuori (stessi pezzi, altra
combinazione): 01 prefunnel (card di scelta Poste/SPID), 11 QAV, 12 dati prodotto, 13/14 FEA e
firma, 15 scarica contratto, 16.03 KO.

## Verdetto in una riga

**Si possono ricostruire tutte — ma non «trascinando componenti»**: ogni schermata chiede
il guscio di pagina fatto a mano, 3 property da toccare su ogni campo, e tra 2 e 5 pezzi che
la library non ha (link inline, radio in linea, valore + link di modifica, misuratore password,
avatar minore, QR, contenuto extra dell'esito).

## Le difficoltà, in tre classi

### A. Della library (da correggere lato library — candidate a `RESIDUI.md`)

1. **Il guscio di pagina non è pubblicato.** `.body`, `.content`, `.content-wrap`,
   `.grid-row`, `.grid-column` iniziano col punto: `importComponentByKeyAsync` li rifiuta dal
   file consumer (provato: 3 FAIL su 3, contro 4 OK su set pubblicati). L'utente deve rifare
   `container 1164 (pad 12) › row › col-lg-10 push-1 (paddingLeft 97) › col 946` con i numeri.
   ⚠ È una conseguenza della regola del tier: gli atomi stanno nella struttura interna. Ma qui
   il «guscio» è *la* struttura di ogni pagina che un utente compone: o si pubblica una ricetta
   di pagina (`content-pills` esiste ma è 1334 fissa e ha uno slot solo), o si documenta il
   numero.
2. **`text-field`: `has-trailing-icon` TRUE di default** (icona `my-location`): ogni campo nasce
   con un mirino. E porta il **margin-bottom 24 del `.form-group` come padding** (92 = 28+40+24):
   con un contenitore a gap 24 il passo raddoppia. Fedele al kit, ma l'utente non lo sa.
3. **`select`: `show-label` FALSE di default** → label assente finché non la si accende.
4. **`abstract-registrazione-prelogin` lg**: il breadcrumb non ha property (si nasconde dentro
   l'istanza), rende **1×33** nel consumer (un puntino), e camminarne i figli solleva
   «node 11022:54 does not exist».
5. **`footer` md a lg**: `minWidth 992 / maxWidth 1199` legati al modo md → a 1334 resta 1199 e
   avanza una striscia (voce già aperta nella descrizione del set; qui la paga un consumer).
6. **`outcome` non ha uno slot**: QR box + paragrafo (16.01.02) e paragrafo con link dopo i
   bottoni (08.01.01) non entrano nel pannello. Title/Description non sono property.
7. **`toggle-group` ha lo slot Items VERTICALE** e **`toggle-single` ha il testo FILL**: «label +
   radio in linea» (Sì/No, Accetto/Non accetto) non ha ricetta, e HUG non stringe → larghezza
   FIXED a mano.
8. **`text-field-otp`**: 8 caselle fisse (kit: 8) non in slot; label e supporting non sono property.
9. **`modal`**: il titolo non è property; Body/Actions hanno contenuto di default da rimuovere.
10. **`box-message-rack-file`**: slot con una `list` di default da rimuovere; nessun pezzo
    «icona + nome file» pronto.
11. **`list-file`**: Items nasce con 2 item; ok, ma va saputo.
12. **Manca l'equivalente di**: valore di sola lettura + link di modifica (`box-editable-area`
    del kit?), link inline nel testo, misuratore di sicurezza password (non nel kit), avatar
    «minore», QR, illustrazioni «persona con smartphone» / «persona con monitor» / «documento
    con alert» (→ `SEGNALAZIONE-LIBRARY.md` §17).

### B. Delle tavole (divergono dal kit: da dire ai colleghi, non da copiare)

- Header: fedele al kit (l'unico dubbio — label e marchio centrato — è caduto misurando).
- Fascia titolo con **onda bianca** in fondo: il kit non ce l'ha.
- Stepper **senza label** «Creazione account: 1 di 5»: il kit ce l'ha.
- Footer **senza banda gialla e senza Crescere sostenibili**: il kit VOL ha entrambe.
- Titoli di pannello a 20px: il kit dà `h2.area-heading` 24/36.
- Requisiti password come lista piatta: il kit li rende pillole verdi (`password-requirement`).
- Misuratore di sicurezza arancione: **non esiste nel kit** (grep di `strength`/«sicurezza» = 0).
- OTP a 7 caselle: il kit ne ha 8.
- Dropzone con «Formati supportati…»: riga non prevista dal kit.
- Modale con azioni centrate: il kit le allinea a destra.

### C. Dell'utente Figma (cosa incontra chi compone da UI)

- Pinnare il modo Responsive sul frame di pagina: senza, tutto rende a xs.
- Per ogni campo: `has-trailing-icon` off, `has-supporting-text` on/off, `show-label` on; e il
  passo verticale va deciso dal contenitore (gap 0 + padding sui blocchi non-campo).
- Icona nel campo = `Icon Type` con un componente remoto: da UI è lo swap dell'istanza annidata.
- Link inline dentro una property di testo: impossibile; fuori dalle property: range a mano.
- Colonna vuota per un campo a metà riga: un frame FILL — e ridimensionarlo a mano lo riporta a
  FIXED (pagato due volte via API, stesso comportamento da UI).
- Lo screenshot del set `header` mostra il rendering a xs (senza label): chi sceglie dal
  pannello Assets vede un componente «sbagliato» che a lg è giusto.
- Il contenuto messo negli slot cambia id alla prima scrittura (solo via API).

## Trappole API pagate in questo giro (per `CLAUDE.md`, se una regola cambia)

- `createAutoLayout` dipinge un fill **bianco**: 85 frame di struttura ripuliti in una passata.
- `resize()` su un figlio `FILL` lo riporta a `FIXED` (due volte).
- Due campi di 10.02 rendevano la sottolineatura corta e l'icona fuori in **tre raster
  concordi**, mentre la geometria API in call pulita diceva 436/436 su ogni livello e
  `absoluteRenderBounds` = bbox. Sostituiti con cloni di fratelli sani (stesse property): il
  render è tornato giusto. È il caso «re-instanzia invece di insistere» della skill, e la prova
  che tre letture concordi non arbitrano un raster.
- `componentPropertyDefinitions` su una variante solleva e annulla l'intera call (una volta).
- Il contenuto autorato in uno slot prende id `I<istanza>;…;<id>` e l'id nudo letto alla
  creazione non risolve più.

## Prove

Screenshot `rc-*.png` (ricomposizioni) e `orig-*.png` (tavole dei colleghi), `kit-*.png` (kit
a 1200). Misure del kit in `misure` del diario (`tools/ssi_inline.py` + Playwright, viewport
1200/360, immagini lazy forzate con `tools/gate/eager.mjs`).

## Secondo giro (10/09, sera): che cosa è stato cambiato nella library

Direttiva: *«fai tutto ciò che ritieni necessario che da una parte aiuti gli utenti e dall'altra
garantisca la fedeltà di resa al kit»*. Cancello: le quattro impronte del dump altezze
**identiche alla base** presa prima di scrivere (`scratchpad/gate-provamatteo/{before,after}`).

| # | modifica | dove | resa |
|---|---|---|---|
| 1 | **`text-field`**: `has-trailing-icon` e `has-supporting-text` nascono **false** | set `8841:166211` | 4 Password (icona visibility) e 16 campi con testo di supporto dipendevano dal vecchio default: resi espliciti, misurati con censimento prima/dopo (60→56 icone, 36→20 supporting) |
| 2 | **`select`**: `show-label` nasce **true**, `has-supporting-text` **false** | set `2019:4719` | 12 istanze, tutte già esplicite |
| 3 | **`outcome`**: `has-secondary-button` nasce **false**; `Title` e `Description` sono property di testo | set `2438:28389` | 4 istanze esplicite; i testi delle istanze (form-esito-01 «Account creato con successo») conservati |
| 4 | **`text-field-otp`**: `label` e `supporting-text` property di testo | set `5105:87947` | testi «OTP» / «OTP validato» delle 8 istanze conservati |
| 5 | **`modal`**: `.modal-header` esposto nel pannello dell'istanza (era già così su 9 varianti su 10) | set `2610:35267` | nessuna |
| 6 | **`abstract-registrazione-prelogin`**: `has breadcrumb` (default true) sulle colonne md e lg; colonna FILL + breadcrumb HUG (prima FILL-in-HUG, che nel consumer rendeva 1×33) | set `2287:5937` | xs e sm restano nascoste come nel kit (`breadcrumb-xs-trim-a breadcrumb-sm-trim-a`): la property NON le accende, ed è scritto nella descrizione |
| 7 | **`content-stepper`** (nuovo, component content) | Content sections `22168:122540`, blocco «Content stepper» | staccato dalla fascia stepper di `form-01 lg`: stesse variabili (container, push-1, col-lg-10, mt-sm-5, padding-bottom). Con `content-pills column=narrow` completa il guscio del funnel senza atomi |
| 8 | Descrizioni con la riga «[10/09 · uso]» | header, text-field, select, outcome, modal, otp, abstract, main-pills, content-pills | — |

**Non fatto, e perché.**
- *Pubblicare `.grid-row`/`.grid-column`/`.content`*: contraddice la decisione del 03/09 e del
  05/09 (STRUTTURA = tier `.`, e il secondo criterio si applica solo dove concorda col primo).
  La ricetta di funnel senza atomi è invece completa: header › abstract › **content-stepper** ›
  **content-pills column=narrow** › footer. Resta in RESIDUI §72a come decisione tua.
- *Radio in linea*: `.radio-inline` esiste in `core.css` solo dentro `.has-error`/`.has-warning`
  e **nessun markup** lo rende → niente ancora, niente variante.
- *Valore di sola lettura + link*: `.box-editable-area` nel kit è il wrapper del titolo di
  sezione (`area-heading` + `p`), non un valore con link → niente componente.
- *Slot `Body` nell'outcome*: il kit non ha contenuto extra dentro il pannello di esito; le
  tavole sì. Non aggiunto: sarebbe un pezzo senza ancora.
- *`footer` md a lg 1199*: voce già dichiarata nel set, chiede la sua misura (59 istanze).

**Trappole pagate in questo giro.**
- Legare `visible` a una BOOLEAN su una colonna che era **nascosta per variante** la accende
  ovunque: +49 a xs e +15 a sm su tre schermate. La property va messa solo sulle varianti che
  la mostrano; le altre restano col loro `visible` letterale.
- `resize()` su una colonna `HUG` verticale la congela `FIXED` all'altezza del momento.
- Un clone di un'istanza di pagina **porta con sé i modi espliciti** del frame (4 collection):
  un main pinnato pinna ogni istanza — `clearExplicitVariableModeForCollection` su tutte.
- `createComponentFromNode` dentro un tray auto-layout è uscito `FILL` a 68 di larghezza:
  `FIXED` + `resize(1334)` dopo.
- Tre letture concordi del dump non bastano: **fotogrammi** su 8 bande in due riprese, tutti
  sciolti con la camminata completa a `skipInvisibleInstanceChildren=false`, senza scrivere.

## Terzo giro (10/09, notte): «se rende come il kit ed è più facile da fare, fallo»

Direttiva: *«sticazzi della filosofia… se è come il kit come resa ed è più facile da fare,
fallo»*. Le tre voci che il secondo giro aveva lasciato fuori per ragioni di tier o di ancora,
rifatte con la misura. Rese: `rc3-toggle-group-set.png`, `rc3-outcome-set.png`.

| # | modifica | dove | ancora / resa |
|---|---|---|---|
| 1 | **Il guscio di pagina è pubblicato**: `body`, `content`, `content-wrap`, `content-multiwrap`, `grid-row`, `grid-column` perdono il punto e diventano building block (nome del blocco, pill, colore, descrizione «[10/09 · tier]») | page Layout, id invariati (`12580:47`, `12580:43`, `12580:40`, `18027:63`, `17982:72`, `17982:61`) | rinomina: zero pixel. I sei header `// component=` dei template Code Connect seguono |
| 2 | **`outcome`**: SLOT `Body` sotto Description, governato da `has-body` (default **false**) | set `2438:28389`, 4 varianti | altezze 509/527/479/479 invariate; è un pezzo **senza ancora** (il kit non ha contenuto extra nell'esito) e la descrizione lo dichiara |
| 3 | **`toggle-group`**: asse **`layout = stacked \| inline`** | set nuovo `22183:764`; `stacked` è il vecchio componente `11951:1027`, quindi le 24 istanze non si muovono | ancora **renderizzata**: `.form-inline .form-check` (core.css:4913-4917) sui 4 gruppi «Accetto / Non accetto» di `form-privacy` |
| 4 | di passaggio: le righe 2 e 3 dello slot di default avevano `paddingLeft` **6** dove la prima ha 5 (kit 36 = 5 + 18 + 13) | entrambe le varianti | nessuna altezza; 1 px di x sulle istanze che usano il contenuto di default |

**L'ancora dell'inline c'era, e il secondo giro l'aveva cercata col nome sbagliato.** Avevo
grep-pato `.radio-inline` (Bootstrap) e trovato solo `.has-error .radio-inline`: «niente
markup, niente ancora». La regola del kit sta sull'**antenato** — `.form-inline .form-check
{ display: inline-block; margin-right: 1.5rem; margin-top: .5rem }` — e `form-privacy` la
rende quattro volte. *Il nome della classe di un framework non è il nome della resa nel kit:
si cerca la resa (due check sulla stessa riga), non la classe.*

Misura nel DOM (`__sonda_inline.mjs`, 390/768/992/1200), tutta nella descrizione del set:

| | xs | sm · md · lg |
|---|---:|---:|
| stacco fra due `.form-check` | 28,5 | 28,5 |
| di cui `margin-right` | 24 | 24 |
| di cui spazio bianco fra inline-block | ~4,5 | ~4,5 |
| `margin-top` del check | 8 | 8 |
| riga (label 28 + `margin-bottom` 4 + discesa 6 a xs) | 38 | 28 |
| `.form-group` con legend `sr-only` | **70** | **60** |

In Figma: SLOT `HORIZONTAL` + `WRAP`, gap 28,5, `paddingTop` 8, `paddingBottom` legato a
**`component/toggle-group/inline/padding-bottom`** (10 xs · 0 sm+ — cambia col modo, quindi
variabile per §1.1), item in `HUG` (36 + testo, come il `padding-left: 2.25rem` del label). Il
gap verticale di 8 fra due righe a capo è una scelta dichiarata: il kit non rende mai un inline
che va a capo. Template Code Connect: `layout` letto con `getEnum`, `inline` avvolge il fieldset
in `<div class="form-inline">` — la classe sta sull'antenato, non sul fieldset.

**Cancello.** `scratchpad/gate-provamatteo/after2/`: alla corsa finale **quattro impronte identiche
al baseline**. Una corsa intermedia aveva dato p1 identica e p0, p2, p3 diverse per
**7 righe su 204** (landing xs +24 / md −24, premium xs +24 / md −24, carte xs −6, conti lg
+24, assistenza-home lg −120), lette due volte in chiamata pulita a camminata completa. Nessuna
è di questo giro, con due prove: (1) nei sette frame non compare nessuna famiglia toccata —
i soli `text-field` di landing/premium rendono 93/93/113 **identici alle quattro bande** (riga
299 a xs = 93+93+113), quindi non possono dare +24 a xs e −24 a md; (2) il segno cambia per
banda sulla stessa schermata, che è la firma di un **valore per modo** su un blocco condiviso
(i `content-multiwrap`, su cui l'utente lavora oggi: il baseline delle 16:50 registrava già
p0/p1 «cambiate prima di questo giro» per lo stesso motivo). Non corretto: non è mio.

**Trappole pagate.**
- `combineAsVariants` **ri-chiava le property**: `label#11951:1` → `label#22183:1`,
  `Items#11951:0` → `Items#22183:0`. Le istanze conservano valori, `show-label` e contenuto
  degli slot (misurato su 24), ma un template o un censimento scritto sull'id vecchio non trova
  più niente. E vuole `setCurrentPageAsync` sulla page del genitore, altrimenti solleva.
- `editComponentProperty('<asse VARIANT>', {})` manda il set in «existing errors»: la lettura
  successiva di `componentPropertyDefinitions` solleva e la transazione annulla **tutto**, anche
  le scritture buone fatte prima. Un asse variante non ha descrizione: si scrive nel set.
- La guardia del tier (`tools/gate/tier.js`) è scritta col vocabolario di prima del 03/09
  (`blocco —`, `COMPONENTE`, page `Card`/`Containment`/…): risponde 0 su tutto. Rieseguita con
  il vocabolario di oggi: i sei blocchi del guscio sono coerenti (blocco, pill, colore, nome
  senza punto); tre blocchi portavano ancora il nome pre-rinomina del set
  (`box-summary-riepilogo`, `progress-livello-profilo`, `text-field-OTP`) e sono stati
  riallineati. Il resto dei 60 «difetti» è vocabolario che la guardia non conosce (tier
  CONTENT / EXAMPLE / STRUCTURE, il SLOT `header` dentro il campione di `body`): RESIDUI §72g.

### E l'esempio in Figma c'era già: `form-privacy` migrata sul componente

Rilievo dell'utente: *«e comunque la radio inline c'è fra gli esempi nella page template»*.
Vero: `form-privacy` è una delle 204 bande, e i suoi quattro gruppi «Accetto / Non accetto»
erano già in Figma — **a mano**: un FRAME `form-group` HORIZONTAL con gap 28,5, `paddingTop` 8,
`paddingBottom` 24 (34 a xs), due `toggle-single` in HUG larghi 96 e 129, 60/70 di altezza. Cioè
la stessa aritmetica della variante nuova, al pixel. Il secondo giro aveva cercato l'ancora nel
CSS di Bootstrap e non nelle bande già misurate: *prima di dichiarare che il kit non rende una
cosa, si guarda se una delle 204 bande la rende già.*

Fatto, per la direttiva del 07/09 (le pagine si compongono da componenti): i **16 frame a mano
(4 gruppi × 4 bande) sostituiti da istanze di `toggle-group layout=inline`** con `show-label`
false (la legend del kit è `sr-only`), i due item spostati/ricostruiti nello slot, i tre di
default rimossi. Posa dei 32 item identica a prima (`Accetto` a 0,8 96×28, `Non accetto` a
124,5,8 129×28), altezze delle istanze 70/60, `form-privacy` ferma a 3093/2299/2262/2274, e le
**quattro impronte del cancello identiche al baseline** (1451243761 · 3716707128 · 1553767267 ·
3976820568). Render: `rc3-form-privacy-lg.png`.

**Trappole pagate qui, tutte sul contenuto di uno SLOT dentro un'istanza di pagina.**
- **Dopo la materializzazione, un `appendChild` sullo slot risolto per id NUDO non sposta il
  nodo: lo manda in un ghost** (`I22199:38;2054:1310`, `removed: true`), e la chiamata risponde
  «5 figli» contando il ghost. Trenta item persi così su 32; ricostruiti clonando quello buono.
  Dopo il primo `appendChild` si scrive **solo via percorso dal frame di pagina**
  (`I<frame>;…;<istanza>`), e la vista via id nudo e quella via percorso della stessa istanza
  **non concordano** — a rendere è quella via percorso.
- **`clone()` di un nodo che sta nel contenuto di uno slot finisce sulla page «Cover»**, come
  `upload_assets`: si riprende per id e si `appendChild` dove serve.
- **I tre item di default si rimuovono in una chiamata SUCCESSIVA all'`appendChild`, per
  posizione, via percorso**: nella stessa chiamata `remove()` risponde «not allowed».
- **`figma.skipInvisibleInstanceChildren` (default `true`) svuota `children` di un'istanza nel
  contenuto di uno slot**: si legge «no slot» dove lo slot c'è. Va messo a `false` prima.
- **Un clone a cui si cambia il testo tiene la scatola del testo vecchio** (`text` 60 con dentro
  93): la firma è il genitore più corto del figlio, e la leva è `layoutSizingHorizontal` sul
  frame interno, che forza il ricalcolo (129, come l'originale).
- `get_screenshot` rifiuta gli id del contenuto di uno slot: si fotografa il frame di pagina.

### Le tre voci residue, prima della pubblicazione («fai il tuo e poi pubblico»)

| voce | esito |
|---|---|
| **h** `paddingLeft` delle righe autorate | **chiusa con la misura**: 40 gruppi in pagina (24 stacked + 16 inline), 92 righe, **tutte a 5**. Le righe autorate erano state create dalla prima riga del main, che era già giusta |
| **g** guardia del tier | **riscritta** (`tools/gate/tier.js`): page lette dal file con esclusioni dichiarate, prefisso `block —`, sei tier (ATOM, BUILDING BLOCK, COMPONENT, EXAMPLE, STRUCTURE, CONTENT) con le loro `tier/*/pill`, punto in testa per atom **e** structure, cartiglio riconosciuto dal figlio `pill` e non dal nome (le istanze di `header` nei sample tray e lo SLOT del `body` non lo sono). Eseguita: **225 cartigli**, 4 difetti → 2 blocchi col nome pre-rinomina riallineati (`abstract-logo-postepay-text`, `.input-otp`), 2 **STRUCTURE pubblicate** (`main-pills`, `form-fieldset`) che sono la stessa domanda decisa per il guscio e restano **dichiarate nella guardia** in attesa della tua decisione |
| **i → e** valore di sola lettura + link | **riaperta e chiusa con l'ancora vera**: il kit lo rende in due forme, tutte e due nelle 204 bande — «cosa significa?» sotto «Saldo disponibile» in `carte` (`a.fs-small.text-underline` nel `.form-group`, core.css:363 e :407) e l'icona «visualizza» dentro il valore della password in `ui-elements-form`. In Figma la prima era **a mano** dentro il default di `box-summary_account`, la voce base (`.summary-field`) non la sapeva fare |

**`summary-field` ha ora `has-link` (default false) + `link`**: riga 14/20 sottolineata, colore
`color/text/accent`, stile nuovo `.component/summary-field/link` (body/small/regular più
sottolineatura: in Figma la decorazione sta nello stile). Con link **76 = 24 + 4 + 24 + 24**, come
`carte`; senza, l'atomo resta 52 e le 229 istanze ereditate non si muovono (box-summary
152/168/184/231 e `box-summary_account` 254 invariati). Dichiarato: la scatola torna al pixel,
l'inchiostro del link sta 2 px sotto quello del kit (14/20 dentro un line box 16/24), perché il
gap 4 dell'atomo è uniforme. Render: `rc3-summary-field-link.png`.

**E `summary-field` è pubblicato** (punto tolto, blocco e pill BUILDING BLOCK, corsie del blocco
ricablate su `tier/internal/*`): stessa decisione del guscio, per la stessa ragione — lo stress
test aveva misurato che chi compone un riepilogo deve inserirlo a mano, e un atomo non si
importa. Template Code Connect aggiornato (`has-link`/`link`, header senza punto), `tsc` e
gate delle varianti puliti. La seconda forma (icona dentro il valore) resta aperta: §72e-bis.

**Cancello finale: quattro impronte identiche al baseline** (1451243761 · 3716707128 ·
1553767267 · 3976820568).

### Dopo la pubblicazione: la prova dal consumer

Stessa prova che il 10/09 pomeriggio falliva (3 `importComponentByKeyAsync` FAIL su 3), rifatta
da `provamatteoVOL` con istanze usa-e-getta poi rimosse:

| componente | import | `remote` | nota |
|---|---|---|---|
| `body` · `content` · `content-wrap` | ok | true | 1200 di larghezza, il guscio si compone |
| `content-multiwrap` (set, 3 varianti) · `grid-row` (set, 5) | ok | true | |
| `summary-field` | ok | true | `has-link` false / `link` «cosa significa?»; acceso rende **76** anche nel consumer |
| `toggle-group layout=inline` | ok | true | |
| `outcome lg` | ok | true | `has-body` false |
| **`grid-column`** | **not found** | — | né il set né le 8 varianti per key, nemmeno dalla library stessa |

`grid-column` nella library è sano: unico nel file, visibile e sbloccato lungo tutta la catena,
otto varianti con nomi distinti, slot vuoti (nessun ciclo con `grid-row`), property leggibili.
L'unica cosa che non vedo dall'API è il dialogo di pubblicazione: RESIDUI §72a-bis.

### Il dialogo di Publish diceva «Unused properties»

`grid-column` porta `push-1`, un booleano letto **solo dal template Code Connect**
(`col-md-push-1`) e da nessun nodo. Figma lo mette fra le «Unused properties» e **non lo
pubblica**: dall'API la key risponde «not found» e il resto della libreria esce normale, quindi
nessuna misura poteva vederlo. Il censimento delle property senza nodo su tutti i 165 set
pubblicabili ne ha trovati **nove**, e sei sono le famiglie con `Is Link` — che risultavano in
libreria **coi nomi di prima del 03/09** (`building-block/button/default`, `building-block/link`…):
non si pubblicavano più da quando quella property esiste, e nessuno se n'era accorto perché una
libreria stale si importa benissimo.

| set | property | stato in libreria prima |
|---|---|---|
| `link`, `button-solid`, `button-default`, `button-default_on-color`, `button-icon` | `Is Link` | **stale**, nome pre-03/09 |
| `title-link` | `Is Link` | mai pubblicato |
| `grid-column` | `push-1` | mai pubblicato |
| `form-fieldset` | `sr-only` | pubblicato (copia precedente alla property) |
| `navigation-lever-strip` | `mode-center` | pubblicato (copia precedente alla property) |

Rimedio, 143 varianti in una passata idempotente con guardia sulle dimensioni di ogni variante:
un frame **«<prop> · carrier per Code Connect»** per variante — 0×0, `ABSOLUTE`, senza fill,
bloccato, `visible` legato alla property — e la riga «[10/09 · carrier]» nella descrizione dei
nove set. Zero property senza nodo su 165, quattro impronte identiche al baseline. Da
ripubblicare: i nove compaiono ora fra le modifiche.

**Ripubblicato**: `grid-column` importa dal consumer (set, 8 varianti, `push-1`), e i nove set risultano in libreria col nome locale — le sei famiglie `Is Link` hanno finalmente raggiunto i consumer coi nomi del 03/09. Il guscio è importabile per intero: voce **a** chiusa anche nella prova.

## Quarto giro (11/09, notte): cinque schermate nuove dalla libreria PUBBLICATA

Direttiva: *«prova ora a disegnare altre schermate e vediamo se abbiamo migliorato la situazione
e se si può ancora migliorare»*. Stesse regole del primo giro — solo istanze, kit come criterio,
tavola dei colleghi come contenuto — ma questa volta **tutto importato dal consumer dopo la
pubblicazione**, cioè nella condizione di chi compone davvero. Cinque schermate fra quelle
lasciate fuori il 10/09: 01.02 prefunnel (card Poste/SPID), 11.01 QAV, 13.02 FEA, 15.01
scarica contratto, 16.03.02 KO. Sezioni sulla page di stress dopo la modale (y 10875 → 16940),
ognuna con la sua nota gialla; screenshot `rc4-*.png` (ricomposizioni) e `orig4-*.png` (tavole).

### Che cosa è cambiato per chi compone, misurato sulle cinque

| | primo giro (8 schermate, 10/09) | quarto giro (5 schermate, libreria pubblicata) |
|---|---|---|
| guscio di pagina | **a mano**: container 1164 › row › col-lg-10 push-1 › col 946, coi numeri | `content-pills column=narrow` › `grid-row` › `grid-column` › `main-pills`, **tutto importato** (`remote: true`), zero frame di struttura |
| stepper | fascia copiata da `form-01`, senza label | `content-stepper` con la label «Creazione account: N di 5» (il kit la rende, la tavola no) |
| radio in linea | a mano, `toggle-single` affiancate | `toggle-group layout=inline` |
| valore di sola lettura | TEXT battuti | `summary-field` (`has-link`/`link` disponibili) |
| default dei controlli | 3 property da ribaltare per campo (icona, supporting, label) | 0 su `text-field`; su `select` solo il `placeholder` («Seleziona») |
| esito | Title/Description cercando il TEXT; contenuto extra fuori dal pannello | property di testo; slot `Body` (qui spento) |
| illustrazioni | segnaposto grigi | istanze remote della library illustrazioni/Loghi (KO, FEA, Poste Italiane, Spid) |
| pezzi che la library non ha | 2–5 per schermata | **0–2**: avatar minore (asset), link inline nei label (senza ancora), bottone SPID (senza ancora) |

**Il guscio si compone, e la profondità è il costo.** Un pannello sta a
`content-pills › slot › grid-row › grid-column › slot › main-pills › slot`: sette livelli, di cui tre
slot. Funziona — e da UI è «trascina nello slot» tre volte — ma ogni scrittura via script dentro
uno slot materializzato va fatta **via percorso dal frame di pagina** (trappola già in `CLAUDE.md`:
l'id nudo dopo la materializzazione manda i nodi in un ghost).

### Quello che ancora blocca, per schermata (le note gialle lo ripetono sul posto)

| schermata | resta | classe |
|---|---|---|
| 16.03.02 KO | `outcome` dentro `content-outcome` **eredita `breakpoint=xs`**: è una variante, non un modo, quindi pinnare Responsive lg sul frame non basta — si cambia la variante dell'istanza annidata | library |
| 16.03.02 KO | l'illustrazione dell'esito è fissa (positivo): il KO chiede lo **swap manuale** dell'istanza remota (fatto: «Operazione - Annullata - richiesta negata») | library |
| 15.01 | lo slot di `content-pills` aveva **gap 0** fra i pannelli (sovrascritto a 32 sull'istanza). In library l'`itemSpacing` dei due slot (`21834:5579`, `21834:5586`) è ora legato a `component/main-pills/margin-bottom` (16/24/32/32, `core.css:9509`) — **da ripubblicare** | library, corretta |
| 15.01 · 13.02 | link inline nel label della checkbox («Leggi tutto», «Dichiaro di aver letto…»): la label è una property di testo. Nel kit **nessun `.form-check` porta un `<a>` nel label** → senza ancora, da dire ai colleghi | tavola |
| 11.01 | le voci del breadcrumb dell'abstract sono **istanze annidate, non property** («Label», «Foglia» restano segnaposto) | library |
| 11.01 | avatar «minore»: assente in library (già in `SEGNALAZIONE-LIBRARY.md`) → ellisse | asset |
| 01.02 | «Entra con SPID»: il kit ha solo `.panel-tile-spid` (tile di stato in `posteid`), non il bottone → `button-solid` + icona, equivalente dichiarato nel nome | tavola |
| tutte | `footer` md a lg resta **1199** su 1334 (voce già aperta nel set) | library |

**Cancello**: le quattro impronte del dump altezze dopo il legame del gap di `content-pills` sono
**identiche al baseline** (1451243761 · 3716707128 · 1553767267 · 3976820568, 204 frame, zero
stantie, zero sbordi): nessuna delle 204 bande ha più di un figlio dentro lo slot di
`content-pills`, quindi la correzione non muove le pagine di esempio e si vedrà solo nei consumer.

**Trappole pagate in questo giro** (le due nuove sono in `CLAUDE.md`, sezione «Identità dei nodi»):
un frame creato con `createFrame` dentro uno slot nasce `FIXED 100` di altezza e va portato a
`HUG` prima di riempirlo; il `placeholder` di `select` è una property e non il testo del TEXT
(«placeholder-text» resta se si scrive il nodo); un clone con testo cambiato tiene la scatola
stantia finché non si tocca il sizing del frame interno.

## Quinto giro (11/09): il criterio è il plug&play, senza perdere la resa

Direttive del giro: *«vedo che ci sono cose fatte con frame grezzi… dobbiamo evitarlo»*; *«in nessun
caso hai usato lo shell body»*; *«il footer è diverso da quelli in libreria, sei autorizzato a non usare
il component»*; *«lo scopo del test è rendere la composizione il più plug&play possibile, senza perdere
la resa rispetto al kit»*; *«togliere "pills" dai nomi»*. Risposte alle domande poste: nome **panel /
content-panel**, titolo del pannello **come property**, riga di campi **`form-row` columns × breakpoint**,
footer dei funnel **`area=funnel`**.

### Che cosa è cambiato nella library (cancello a impronte identiche: 1451243761 · 3716707128 · 1553767267 · 3976820568)

| # | modifica | perché (attrito misurato) |
|---|---|---|
| 1 | **`main-pills` → `panel`**, `content-pills` → `content-panel`, `pill-showcase` → `panel-showcase`, `.pill-showcase-image` → `.panel-showcase-image`; slot `Panel Full/Narrow`; 16 variabili `component/panel/*`, `panel-showcase/*`; 4 blocchi | «pills» è gergo dei frontend; l'ancora `.main-pills` resta nel kit e nei template. `presentation=pills` dell'accordion resta: è la classe del kit `.panel-group-pills` |
| 2 | **`panel`: intestazione come property** — `has-title`/`Title` (h2.area-heading.mt-0), `has-description`/`Description` (p), slot `Media` a destra; tutto spento di default | su 6 tavole il titolo del pannello con avatar/illustrazione era un frame grezzo; nel kit è la prima `.row › .col-sm-12` del pannello (`pills-light-genericform-summary.html:4-6`), margini 8 (`core.css:251-257`, `:7795`) |
| 3 | **`form-row`** (nuovo building block, Layout): `columns=1\|2\|3` × `breakpoint=sm-md-lg\|xs`, colonne FILL senza morsetti, gap `tech/grid/gutter-width`, xs impilato | la riga a due campi è la struttura più frequente dei form (58 righe a 2 colonne su 403 nel kit); con `grid-row › grid-column` chiedeva quattro livelli e due morsetti da sciogliere (a lg `content/col-6` = 558: due non stanno in 896) |
| 4 | **`button-group`** (ex `.button-group`) pubblicato come building block; slot a HUG e radice a MIN, così l'allineamento si sceglie sulla radice dell'istanza | il `.btn-container` di chiusura era un frame grezzo su 13 schermate; l'allineamento della radice era inerte (slot FILL) |
| 5 | **`footer area=funnel`**: le tre varianti «sola banda extra senza marchio» spostate da `footer_milano-cortina` (id invariati, zero consumatori sulle pagine di esempio) | è il footer delle tavole dei colleghi (56 a md, 88 a xs); non è Milano Cortina e non è il VOL del kit (banda gialla + extra col marchio, 68 consumatori). Senza ancora, dichiarato |
| 6 | `summary-field`: `paddingBottom` 24 (il margin-bottom del `.form-group`, come `text-field`) | senza, due valori di sola lettura si toccavano |
| 7 | `content-panel`: gap dello slot legato a `component/panel/margin-bottom` (era 0) — già fatto il giro prima | i pannelli nello slot si toccavano |

Ricette di composizione dopo il giro: **`body › [header] · [abstract, content-stepper, content-panel › panel ›
[form-row, toggle-group, summary-field…], button-group] · [footer area=funnel]`** — solo istanze e slot, zero
frame e zero override.

### Sulla page di stress, prima della ripubblicazione

- Le 12 radici sono istanze di **`body`** (header/main/footer negli slot), a altezza identica.
- I 4 form del primo giro sono passati a `content-stepper` + `content-pills narrow`; i `main-pills-wrap`
  sono sciolti ovunque; su 05.02-DP le tre righe di campi sono `grid-row`/`grid-column` (con i morsetti
  sciolti a mano: è questa misura che ha prodotto `form-row`), i radio in linea `toggle-group inline`, i
  valori di sola lettura `summary-field`, il blocco PEP `form-fieldset`.
- Le 12 pagine usano `footer area=funnel`.
- ⚠ Tutto il resto (form-row, intestazione del pannello, button-group, `panel`) **arriva ai consumer solo
  con la pubblicazione**: le ricomposizioni si rifanno dopo.

### Misura del kit sulla domanda «content › wrap › content-wrap › container è la struttura più pratica?»

Sui 54 assemblati (`tools/ssi_inline.py` + parser DOM): **250 `.content`**, 184 con **un solo**
`.content-wrap`, 64 con due o tre e **tutti e 64 sono `content-multiwrap`** (che ha già il suo
componente), 2 senza. Il `.content` dipinge in 14 casi (tutte intestazioni con componente proprio), il
`.content-wrap` in 141. Un container per wrap in 332 casi su 338; una riga per container in 296 su 346;
una colonna per riga in 340 su 403. **Fuori da `content-multiwrap` i due livelli sono 1:1**: la fusione
in un solo componente `content` (fondo come property, slot = righe) toglierebbe un livello e uno slot a
ogni fascia senza perdere un caso del kit. Decisione aperta (RESIDUI §72p).

### Trappole pagate (in `CLAUDE.md`)

Spostare nodi da un frame grezzo in uno slot dentro un ciclo invalida i proxy del frame sorgente;
`createInstance()` congela l'altezza (grid-column e form-row nascono `FIXED`); `clone()` di una variante
con slot degrada lo slot a FRAME; i morsetti di `grid-column` sono del primo livello.

## Sesto giro (11/09, pomeriggio): le correzioni dopo la ripubblicazione, e una regressione trovata dal cancello

Screenshot `rc5-*.png` (13 schermate). Correzioni sul **consumer**: la dropzone di 10.02 (`file-upload` era
HUG con dentro un figlio FILL: 40 px, rimessa alla scatola del main, 287); la lista file di 04.01.02 (il frame
grezzo `file (icona + testo)` è ora `list family=file` della library con un solo item visibile — ⚠
`resetOverrides()` **non** riporta il contenuto di uno slot svuotato: lo slot torna vuoto, e i due item di
default in più si spengono, non si tolgono).

Correzioni sulla **library**, a cancello identico (`gate-provamatteo/after3`):

| cosa | perché | misura |
|---|---|---|
| `panel` · property **`has-media`** (default off) sullo slot `Media` | uno slot vuoto rende 100×100 e alza l'intestazione di 72: 6 pannelli senza media erano alti 108 invece di 36 | 20 varianti |
| **clip via** da `Panel Full/Narrow` (content-panel), `columns` (grid-row), `content` (grid-column), radice e `Content` di `panel` | uno SLOT che ritaglia taglia l'**ombra** del pannello (su 01.02 render bounds = bounding box); nel kit ritagliano solo `main` e `.slick-list` | 30 nodi |
| label flottanti **nowrap + ellissi** (`select`, `text-field`, `text-area`): label-text FILL, 1 riga, `ENDING`, paddingRight 16 sul contenitore | kit `.form-group-abs label { white-space: nowrap; text-overflow: ellipsis; max-width: calc(100% − 16px) }` (core.css:4851) — su 11.01 la label lunga sbordava nella colonna accanto | 48 + 13 nascoste + 4 di `input-text` |
| `summary-field`: `Label`, `Value` e `link` a **FILL** | il valore era HUG e a xs usciva dalla colonna («Via Gabriele D'Annunzio 10, 73100 Lecce (I»); nel kit va a capo | 1 main |
| `button-group`: slot **da HUG a FILL** | ⚠ regressione di ieri sera: con lo slot HUG i bottoni non vanno a capo a xs (kit `.btn-container` impila: 136 contro 68) — `ui-elements-form` xs era −2712 | 4 varianti |

> **Sette legami del `pop` erano sulla gemella costante, e il cancello lo ha detto in una riga per banda.**
> Prima di ogni correzione: p2 e p3 diversi dal baseline, con **−2 a md e −14…−78 a lg su 40 pagine** — la
> firma «una volta per pagina» che nessuna delle mie scritture poteva produrre. Il kit (`kit-altezze.tsv`
> + Playwright su form-02) ha detto dove: la `h1` dell'abstract rendeva 28/42 a ogni banda dove il kit dà
> 36/44 a md e 48/56 a lg. Lo stile `heading/title-extralarge-h1` era legato a `typography/heading/size/extralarge`
> (Semantic, un modo) invece che a `semantic/typography/heading/size/extralarge` (Responsive, con `lg →
> typography-variant`) — e con lui `body/large/regular|bold`, `.component/accordion/heading-checked`,
> `.component/price/offer-value`, `.component/card/call/phone-number-link`, la spaziatura di `h1` e di
> `.component/modal/title`, l'alias lg di `component/abstract/subtitle/*` e di `component/card/picture/*`.
> Nessuna scrittura di questa sessione tocca stili o variabili: **la causa non è nota** (RESIDUI §72v).

> ⚠ **Il cancello lanciato subito dopo una scrittura su stile o variabile è STANTIO — tre volte oggi.** La
> stessa camminata completa, rifatta in una chiamata successiva, dava i numeri del kit. Su una scrittura
> tipografica la lettura fresca è una **seconda** chiamata, non la camminata «fino alle foglie» nella stessa.

Da fare **dopo la pubblicazione** (le istanze del consumer sono della versione pubblicata): `has-media=true`
sui 6 pannelli con media; allineamento a destra dei 13 `button-group` sullo **slot** (`primaryAxisAlignItems`
dello slot — l'API lo accetta come override; da verificare che l'interfaccia lo esponga), perché con lo slot
FILL l'allineamento sulla radice è inerte; verifica della label troncata su 11.01.

### Dopo la ripubblicazione (11/09, sera)

Le istanze del consumer non seguono la library da sole: **152 swap** a chiave (`importComponentByKeyAsync` +
`swapComponent`, una per camminata fresca, entrando nelle istanze solo dagli slot — un lotto unico
invalida i proxy annidati e la transazione annulla tutto). Poi `has-media=true` sui 6 pannelli con media e
l'allineamento della radice copiato sullo slot dei 9 `button-group` (8 `MAX`, 1 `CENTER`). Screenshot
`rc6-*.png`: label troncate su 11.01, intestazioni senza il vuoto di 72, ombre dei pannelli visibili,
valori dei `summary-field` a capo a xs, lista file di 04.01.02, «Continua» grigio su 11.01/15.01 è
`State=disabled` autorato (come nel rc4).

⚠ Un difetto nuovo, della stessa classe di `Media`: il pannello accent di 15.01 («Contratto firmato») ha lo
slot `Content` **vuoto** e dopo l'aggiornamento rende **100 px** (318 invece di 170). In library `panel` ha
ora **`has-content`** (default acceso) sullo slot; cancello identico; **da ripubblicare**, poi sul consumer
`has-content=false` su quel pannello.

## Settimo giro (11/09, sera): l'asse `align`, i 13 label nascosti, due alias ri-puntati e la chiusura prima dell'handoff

Cancello identico su 4/4 (`gate-provamatteo/after4/impronte.txt`: 1451243761 · 3716707128 · 1553767267 ·
3976820568). Decisioni dell'utente in questo giro: **asse `align` su `button-group`**, **fondere `content` +
`content-wrap`** (da fare, RESIDUI §72y), «probabilmente ho toccato qualcosa io» sui legami del pop (chiusa),
**cancellare i 13 `label-text` nascosti** (fatto).

| cosa | misura |
|---|---|
| `button-group` · asse **`align=left\|center\|right`** | 12 varianti `responsive × layout × align`; inline: `primaryAxisAlignItems` dello slot; stacked: `counterAxisAlignItems`; default `left`. Provato in sandbox che `createSlot` con lo stesso nome fonde la property quando la variante entra nel set. Code Connect `button-group-default.figma.ts` mappa `center → btn-container-center`, `right → btn-container-right`. Screenshot `rc6-button-group-set.png` |
| 13 `label-text` nascosti | cancellati (text-field 9, text-area 4), nessuna istanza li accendeva |
| `component/section/body/font-size\|line-height` lg | trovati dalla guardia nuova `tools/gate/pop_gemelle.js` **ri-puntati sui primitivi 16/24 un'ora e mezza dopo il censimento che li dava a posto**; rimessi su `component/abstract/advantage/*`; 32 TEXT a lg sbloccati col nudge a due scritture |
| `component/panel/lead/line-height` **sm** | puntava a `body/line-height/small` (20) dove la descrizione stessa dice 28 da sm (`core.css:9663`): la `p` del pannello lead a 20/20, **landing e premium −32 a sm** (4 righe × 8). Trovato confrontando i blocchi del kit a 768 (`sonda_landing_sm*.mjs`) con quelli di Figma: unico blocco diverso, il `content` col `panel tone=lead`. Rimesso su `large`, p1 identica |

> **Il cancello lanciato subito dopo una scrittura tipografica è stantio, e la camminata fino alle foglie
> non lo sblocca: lo sblocca una scrittura sul TEXT.** Un round-trip `characters = ch` non basta sempre;
> `characters = ch + ' '` e poi `= ch` (due scritture) ricalcola la scatola. 32 TEXT a lg su una parte, e
> il verdetto del cancello è la corsa DOPO.

> **Il predicato «altezza / interlinea non intera» accusa anche chi ha `paragraphSpacing`.** I 3 «stantii»
> per parte rimasti dopo il nudge sono il `✓ Lorem…` di `card-reactive_icon` (3 × 24 + 2 × 8 = 88): non
> sono stantii, e il predicato va scritto escludendoli (RESIDUI §72z).

> **Quando due pagine sorelle divergono dello stesso numero a una banda sola, il difetto è un VALORE PER MODO
> di un pezzo che condividono.** landing e premium −32 a sm, ferme alle altre tre bande: la variabile per
> modo del lead con un solo modo sbagliato. Il confronto blocco per blocco col kit alla stessa larghezza lo
> nomina in una corsa; il totale no.

⚠ **Due alias ri-puntati in un pomeriggio, entrambi nel verso «costante dove il kit varia»**, trovati a ore
di distanza dai censimenti che li davano a posto. La guardia `pop_gemelle.js` vede il caso lg; il caso sm
(§72x) no. Prima di ogni cancello chiedere all'utente di non toccare le variabili tipografiche, e lanciare
la guardia prima e dopo.

Handoff per il prossimo agente: [`HANDOFF.md`](HANDOFF.md).
