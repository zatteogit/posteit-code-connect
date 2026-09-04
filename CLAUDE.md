# Memoria operativa — UI Library Poste.it ⇄ kit

Progetto: allineare la library Figma **UI Library - Poste.it**
(fileKey `h5vaYJomRGgEPKXR1LsfYu`) al kit HTML in `kit_posteit_current/`
(fonte di verità del rendering). Governo in `PIANO.md`; matrice di copertura
in `COPERTURA.md`; storia di eliminazioni/ricostruzioni con le prove in
`ELIMINAZIONI.md` (atti); metodo e trappole API nella skill
`.claude/skills/figma-code-sync/SKILL.md` (caricarla sempre, più `figma-use`).

## Regole non negoziabili (direttive utente)

- **Il criterio è sempre la fedeltà di resa rispetto al kit.** Quando una scelta mette
  la fedeltà contro qualcos'altro — praticità d'uso, costo di migrazione, raggio
  d'azione, numero di consumatori da verificare — **vince la fedeltà**. Il raggio
  d'azione non è una ragione per non correggere: è una ragione per correggere **con la
  firma geometrica e il cancello d'ordine**. La praticità resta un criterio solo dove
  la fedeltà non discrimina (es. a xs il container è fluido e *nessun* numero per modo
  è fedele: lì si sceglie con altri argomenti, e si dichiara che è una scelta).
- **Il kit è scritto in misure relative, Figma le esprime per forza in pixel: serve
  tolleranza** (direttiva utente, 08/08). La conversione perde qualcosa in **tre** punti
  diversi, e vanno tenuti distinti: (1) l'autore arrotonda il rem — `0.063rem` sta per
  `0.0625rem`, cioè 1px; (2) il browser aggancia il valore *usato* alla griglia di
  1/64 px — `0.2rem` dichiarato rende **3,1875**; (3) Figma tiene i FLOAT in **float32**
  e arrotonda a intero la scatola di un TEXT — interlinea 22,857 → box **23**.
  Ne discendono tre regole operative:
  - **Un residuo si chiude quando è *nominato*, non quando è piccolo.** La tolleranza
    autorizza a smettere di *correggere*, mai a smettere di *misurare*. Il
    contro-esempio sta in questo stesso file: le caselle OTP erano sbagliate **di 1px**
    (33 contro 32) ed era un difetto vero, rimasto invisibile per anni proprio perché
    piccolo. Un delta senza causa è aperto a qualunque dimensione; un delta con la causa
    scritta è chiuso anche a 1,16.
  - **Quando il rem è la codifica lossy di un'intenzione in pixel, si modella il valore
    USATO, non la conversione.** `0.063rem × 16 = 1,008`, ma il kit rende 1 e l'autore
    voleva 1: mettere 1,008 in un token copia nel design system l'errore di
    arrotondamento di chi ha scritto il CSS. Il discriminante è aritmetico — se il rem
    «esatto» per quel pixel (`1/16 = 0.0625`) è più semplice di quello scritto, il
    valore scritto è un arrotondamento.
  - **Dove invece il rem è intenzionale, si converte e basta**: `-.505rem` → −8,08 e
    `.85rem` → 13,6 rendono esatti, e non vanno «puliti» a −8 e 14.
- **Bidirezionale**: se è nel kit e non in Figma si crea; se è in Figma e non
  nel kit **si elimina** — ma prima la *regola dell'ancora* (SKILL §0): cercare
  l'ancora in core.css, CSS app, vendor, TUTTI i markup, JS, stringhe di
  contenuto **e stati dinamici** (scroll/JS: gli stati sticky esistono solo
  scrollando). La «spazzatura» può essere un pezzo vero del kit modellato male.
- **Icone E ILLUSTRAZIONI si prendono SEMPRE dalla library esterna**
  (`wh4cIS4loTocyflgpCl1ce`), mai importando asset nel file di libreria. Là stanno sia le
  icone (`Icone Web`, 146; `Icone App`) sia le illustrazioni (`Illustrazioni Web`,
  `Illustrazioni APP`, `Illustrazioni Cross`, `Assets`, `Loghi`). In questo file devono
  arrivare come **istanze di main remoti** (`remote: true`), mai ricostruite o incollate.
  Corollario per gli script: una guardia che scrive un'icona o un'illustrazione deve
  **rifiutarsi se il componente scelto non è `remote`**.
- **Quando l'asset esatto non c'è, si usa un'EQUIVALENTE della library, alla stessa
  dimensione** (direttiva utente, 16/08 — sostituisce il segnaposto come default). Il
  segnaposto dichiarato (`dettaglio/000a-placeholder-c`) resta solo per ciò che non ha
  nessuna equivalente ragionevole. Tre obblighi che restano:
  1. **la scatola è quella del kit**, non quella dell'asset — l'equivalente si ridimensiona,
     non si lascia alla sua misura naturale;
  2. **la scelta si scrive nel nome del nodo**, nella forma `<asset del kit> → <variante di
     library> (equivalente di libreria)`, così è auditabile e si cambia in un click;
  3. **la segnalazione resta aperta**: `SEGNALAZIONE-LIBRARY.md` continua a chiedere l'asset
     vero. *Un'equivalente rende la pagina leggibile, non colma il buco* — e senza la voce
     scritta il buco diventa invisibile, che è esattamente ciò che la regola del segnaposto
     evitava.
- **Niente pubblicazione in Figma**: decisione umana, sempre.
- **I tre tier si leggono dal NOME, e il criterio e' «lo usa l'utente?»** (direttiva utente,
  02/09: *«l'atom in pratica non viene usato dall'utente, ma e' un elemento
  ripetibile/variabile»*). In Figma un nome che comincia con `.` o `_` **non entra nella
  libreria pubblicata**, quindi il prefisso non e' una convenzione grafica: *e'* la
  classificazione, e ha un effetto tecnico.

  | tier | l'utente lo usa? | pubblicato | come si riconosce | n |
  |---|---|---|---|---:|
  | **componente** | si, lo compone in pagina | si | nessun marcatore | 117 |
  | **building block** | si, lo inserisce negli SLOT | si | `building-block-` in testa | 40 |
  | **atom** | no, vive nella struttura interna | **no** | **il PUNTO come primo carattere** | 52 |

  ⚠ **Il predicato legge il primo CARATTERE, non un prefisso** (02/09). L'atomo si chiamava
  `.atom/media/picture/image` e ora e `.media/picture/image`: il segmento era ridondante,
  perche' a escludere dalla pubblicazione basta il punto — e senza, l'atomo sta **sotto la
  propria famiglia**, come i building block. Il predicato `n.charAt(0) === '.'` e' la stessa
  condizione che il motore applica davvero; uno che riconosceva un prefisso col punto
  **opzionale** (`^\.?building-blocks/`) non poteva vedere quattro building block non
  pubblicati, ed e' esattamente il difetto che ha lasciato passare. ⚠ **L'eccezione
  `.layout/` non esiste piu'** (03/09): i sei pezzi del guscio di pagina si chiamano ora come
  la classe del kit che modellano — `.body`, `.content`, `.content-wrap`, `.content-multiwrap`,
  `.grid-row`, `.grid-column` — quindi il punto e' di nuovo il tier e nient'altro. Il segmento
  `layout` era un raggruppamento **inventato in Figma**, e il costo lo pagava chi parte dal
  markup: cercando `.content-wrap` non lo trovava. Con la rinomina il nome del componente **e'**
  il selettore, e nessuna traduzione sta in mezzo.

  **Il secondo segmento nomina la FAMIGLIA a cui il pezzo appartiene, non chi lo ospita in
  pagina.** `building-block/table/row-cap` vive dentro `main-pills` ed e' giusto cosi': e' una
  riga di tabella anche li'. Un censimento che confronta il segmento con l'ospite da' **otto
  falsi positivi su undici**; i casi veri sono i nomi **piatti** la cui madre e' una famiglia
  che esiste.

  **E «default» e' RISERVATO all'ancora**: lo porta solo chi nel kit ha davvero una classe che
  finisce in `-default` (`building-block/button/default` ← `.btn-default`, `bg/default` ←
  `.bg-config-default`). Il caso base di un ramo si chiama **`base`**. Prima la stessa parola
  diceva due cose e chi leggeva un nome non poteva sapere quale.

  Il predicato che decide si misura, non si giudica: **e' figlio diretto di uno SLOT, oppure
  e' composto direttamente in pagina?** Se si, l'utente lo usa. ⚠ Due trappole nel misurarlo,
  pagate tutte e due: si registra lo slot **genitore diretto** e non quello *attraversato*
  (altrimenti tutto cio' che sta dentro un'istanza messa in uno slot risulta «in uno slot», e
  la lista raddoppia); e si distingue l'istanza **autorata** da quella **ereditata** —
  camminando, dentro un'INSTANCE si entra solo per raggiungere i suoi SLOT.

  > **Non esiste un «usabile solo dentro i public component»**: o il componente e' pubblicato,
  > o lo slot del componente pubblico resta col solo contenuto di default. La condizione posta
  > dall'utente non si realizza, e la risposta e' quindi il primo ramo.

  > **La discordanza di prefisso dentro una famiglia e' un difetto solo fra fratelli con lo
  > STESSO ruolo.** `advantage-detail-spec` ha `contenitore` atom (struttura) e `riga`/`boxed`
  > building block (slot); `atom/tab` ha `line` atom e `tab-item`/`vertical-item` building
  > block. Avevo scritto il contrario — *«due fratelli della stessa famiglia non possono stare
  > uno dentro e uno fuori dalla pubblicazione»* — ed e' falso.
- Header distinti **per ambito** (pubblica / privata / VOL / …) — dove
  «distinti per ambito» vuol dire **un asse `area`, non un componente per
  ambito**: risolto dall'utente il 31/07 rifacendo l'header come famiglia unica.
  Riusando atomi e building block esistenti (es. famiglia button, icon button).
- Su lavori grossi usare agenti con modello/effort commisurati.
- **Auto-layout finché è possibile.** Un frame posizionato in assoluto è
  l'eccezione da giustificare, non il default: vale per i componenti *e* per i
  contenitori di composizione. Chi non lo usa lascia un layout che non regge il
  primo cambio di contenuto. Gli strati decorativi (sfondi, pattern, pulsanti
  flottanti) stanno in `layoutPositioning: 'ABSOLUTE'` **dentro** un genitore
  auto-layout, non in un genitore senza layout.
- **La superficie: una ricetta sola, e il `border-box` è una proprietà** (insegnata
  dall'utente, 08/08 — non ri-derivare). Ogni pannello del file — card, `main-pills`,
  `box-message`, `Tile`, banner — si stila **allo stesso modo**, sul nodo che dipinge:

  | proprietà | portatore |
  |---|---|
  | bordo | `strokeAlign` **`INSIDE`** + **`strokesIncludedInLayout: true`** |
  | spessore (4 lati) | `stroke/default` |
  | colore | `semantic/elevation/responsive/border-color` (xs `#e2e2e6`, sm+ `#f3f3f3`) |
  | fondo | `color/display/surface/default` |
  | raggio | `radius/default` |
  | ombra | stile d'effetto **`elevation/responsive`** (xs nessuna, sm+ `2,2 r8 s8` al 5%) |
  | padding | `component/card/default/panel-padding` (16 xs / 24 sm+) |

  Il **meccanismo** (perché `strokesIncludedInLayout` *è* il `border-box`, perché
  `OUTSIDE` non lo è, la coppia incoerente e la geometria stantia) sta nella skill —
  `figma-code-sync` §2 e `references/api-traps.md`: è metodo Figma, non una decisione di
  questo file. Qui restano solo i **portatori** di questo progetto.

  Stato: applicata a **88 pannelli su Containment**, **41 su Section** e alle 4 varianti
  `tone=default` di `main-pills`. Esclusi finché non sono misurati i **controlli**
  (`text-field/*`): in CSS sono border-box anche loro, ma non è noto con quale convenzione
  siano state calibrate le loro scatole. Non ancora censite: Action, Data display, Input,
  Navigation, Template. E due voci che chiedono una misura kit-side **per famiglia**, non
  una passata: i due token di bordo che convivono (`semantic/elevation/responsive/border-color`
  contro `color/display/border/default` costante — il kit dà `.panel-tile` costante, quindi
  possono essere giusti entrambi) e le ombre letterali di `outcome`, `pill-showcase` e
  `banner-campaign`, che ha i **suoi** `component/banner/campaign/elevation-*`.
- **Come si fa il responsive su una griglia Bootstrap** (ricetta dell'utente, 08/08 —
  non è un suggerimento, è il modo di lavorare di questo file):
  1. **Card ed elementi di fascia: `FILL` in larghezza, `HUG` in altezza.** È il default,
     e quasi sempre basta.
  2. **Il limite lo dà il contenitore**, cioè il `container` — non l'elemento. Si mettono
     limiti sull'elemento solo se servono davvero.
  3. **Se le colonne sono pari, l'auto-layout fa da sé**: due si prendono 6+6, tre 4+4+4.
     Lì non si tocca niente.
  4. **Quando non sono pari, o non arrivano a 12, si gioca su `minWidth` / `maxWidth`.**
  5. **Il `minWidth` è lo strumento del wrap**: stringendo il contenitore gli elementi si
     impilano — ma **solo se il contenitore ha `layoutWrap: 'WRAP'`**. Senza WRAP il
     `minWidth` non impila: sborda.

  > **Corollario, pagato il 08/08**: impilare cambiando `layoutMode` a `VERTICAL` *sembra*
  > funzionare — geometria identica, verifica verde — ma è un trucco **per banda**, che si
  > rompe al primo cambio di larghezza e non dice niente sul perché. `HORIZONTAL` + `WRAP`
  > + `minWidth` dà la stessa geometria **e** il comportamento. Sei righe convertite a
  > delta zero.

  **Quante variabili servono davvero** (censimento 08/08 su 202 file,
  `tools/gate/censimento_ricette.py`, dati in `scratchpad/censimento-ricette-colonne.md`
  — non ri-derivare): 380 righe con ≥2 colonne, **103 stabili** (nessuna variabile),
  **119 che cambiano numero di colonne** con figli uguali (soglia di wrap) e **158
  miste**, con figli di larghezza diversa, dove `FILL` è sbagliato per costruzione.
  Delle 119, **cinque transizioni coprono il 92%** (`1/2/2/2` da sola il 55%).
  Delle 158 miste, **122 a xs sono tutte `col-xs-12`**: le larghezze esplicite servono
  solo da sm.

  > **La soglia a xs non dipende dalla ricetta.** 118 righe su 119 impilano tutto a xs, e
  > non per contenuto ma per aritmetica di banda: due mezze colonne chiedono
  > `2×360+24 = 744` contro un tetto xs di **743**. Quindi il valore xs di ogni variabile
  > di wrap è `tech/grid/width/content/col-6`, sempre; cambia solo il valore da sm.

  > **Un censimento serve tanto a dire dove lavorare quanto a dire dove NON lavorare.**
  > Il numero che ha spostato la stima non è 380 ma **103**: più di una riga su quattro
  > non chiede niente, e senza censimento le avrei toccate tutte.
- **L'equalizzazione delle altezze del kit è JavaScript, e a xs è SPENTA** (misurato
  08/08, `utilita.js:315` `doEqualize`). Fatti da non ri-derivare:
  - pareggia **tutti gli elementi del selettore insieme**, non per riga visiva; lo
    scoping lo fanno le classi **numerate** (`equalize-group-1`, `-2`, … `equalize-wrap-N`),
    che `equalizeCycle(contenitore, figlio)` scorre una per una;
  - scrive **`min-height`**, non `height` — salvo `equalize-height`, che scrive anche
    l'altezza;
  - **a xs si disattiva**: `min-height: auto` a meno di `equalize-forced`,
    `equalize-height-forced` o di un antenato `content-overflow`.
  - Prova: a 414 il `min-height` calcolato è **`0px`** su tutti i gruppi, e su
    `scheda-default` `equalize-wrap-3` rende **684/330/328** — altezze diverse.
    A 768 e 1200 lo stesso gruppo porta `min-height` pari al massimo.

  **In Figma** si riproduce con `layoutSizingVertical: 'FILL'` **sui figli** —
  `counterAxisAlignItems` non accetta `STRETCH`, lo stiramento si chiede al figlio.

  > **Il conflitto con il `WRAP` è più stretto di quanto sembri**: a xs, cioè dove
  > serve il wrap, l'equalizzazione **non c'è**, quindi i figli vanno in `HUG` e i due
  > meccanismi non si incontrano. L'incompatibilità vera resta solo per un gruppo che
  > **va a capo da sm in su**: lì Figma pareggia **per riga**, il kit **per gruppo**.

  **Il limite resta, ma in questo kit non morde — misurato l'08/08, zero casi.** Il
  conto sta in `scratchpad/censimento-ricette-colonne.md`; qui la forma. Ci sono **due**
  famiglie di equalizzazione, e il sorgente lo dice (`utilita.js:358`:
  *«ciclo equalize su elementi di una stessa riga»*):
  - i **14 scope numerati** passati a `equalizeCycle` (`start-script.js:20-33`) sono
    **per riga per convenzione dell'autore** — e la convenzione regge: su tutto il kit,
    **zero** scope numerati hanno i membri su più di una linea visiva da sm in su. Lì il
    per-riga di Figma non è un'approssimazione, è la stessa cosa;
  - i **4 selettori globali** (`.equalize`, `-1`, `-2`, `-3`, `start-script.js:14-17`)
    non hanno scoping. Attraversano più di una `.row` in **2 file soli**, e uno dei due
    (`login`) le ha comunque **affiancate** (`col-sm-6` + `col-sm-6` = una linea).

  > **L'unico caso davvero non riproducibile non è un conflitto col wrap: è di
  > annidamento.** In `pills-light-posteid.html` `.equalize-1` sta su tre elementi, e il
  > terzo (`btn-container`) è **discendente** del secondo (`col-sm-9`). Pareggiare un
  > box con un proprio discendente non si fa con `FILL` a nessun breakpoint. È il blocco
  > extra-service, cioè la pillola aperta di `login`: da misurare lì.

  > **Un antenato può stare fuori dalla finestra che stai leggendo.** Avevo dedotto dal
  > selettore che le 11 card comparison di `scheda-default` non fossero un carosello
  > («manca l'antenato `.slick-h-scroll`») e ne avevo fatto l'unico conflitto rimasto:
  > il DOM dice `slick-initialized`, **una linea sola a tutte e quattro le larghezze**.
  > L'antenato era a riga 328 e la mia finestra partiva da 336.
- **Ordine della tavola, sempre, prima di chiudere un giro** (passo 4 del ciclo,
  ed è il passo che salto): se una scrittura cambia una dimensione, la fila sotto
  va ricollocata. Il controllo è a **due livelli — dentro la section e sulla
  page** — perché il secondo è quello che si dimentica. Cancello di accettazione,
  misurato e non guardato:
  1. la page **parte da `(0,0)`**;
  2. tutte le sezioni a `y=0`, fila unica, gutter **dichiarato dal file**
     (`.Documentation:section/gap` = **80**; Foundations lo rispetta, `Card` sta a 76 —
     la regola vecchia diceva 200 ed era stale), ordine alfabetico
     (eccezioni dichiarate: Foundations va in ordine di **lettura**; **«Deprecati» va
     in coda alla fila** — una sezione di scarto in mezzo si legge come materiale vivo);
  3. **zero materiale sciolto** al primo livello — tutto dentro una SECTION;
  4. **zero sovrapposizioni fra fratelli** e niente fuori dai bordi, a entrambi
     i livelli;
  5. **margine interno uniforme a 80** su tutti e quattro i lati (80 sta sulla
     scala 8 del file, 100 no). La misura `[minY, w−maxX, h−maxY, minX]` è anche
     il rilevatore di **sbordamenti**: un margine negativo *è* un componente che
     esce dalla sezione;
  6. **sfondi uniformi** — un fill mancante è sempre un difetto; due grigi a un
     valore di distanza (`#eeeeee` vs `#ededed`) pure. Il grigio resta solo dove
     porta informazione (componenti bianchi su fondo bianco);
  7. **niente sezioni vuote.**

  Procedura e ragioni per esteso: `references/board-hygiene.md` nella skill.
  Normalizzare **prima** le sezioni e **poi** rifilare la riga: normalizzare
  cambia le larghezze.
- **Non riesumare i ghost.** Se un main è stato cancellato c'è un motivo:
  ri-ancorarlo alla tela per lavorarci è sbagliato. Se serve, **ricostruirlo
  correttamente** oppure **ripuntare le istanze a un componente vivo**
  (`swapComponent`) e poi lasciarlo morire.

## Come si costruisce un asset complesso (lezione del 31/07)

Il modello giusto è **una famiglia sola con assi ortogonali**, non N famiglie
parallele tenute allineate a mano. Nell'ordine, per ogni differenza:

1. **domande indipendenti → assi variante**: `area` (public/my/vol) ×
   `logged-user` × `sticky-cta`. Si fattorizzano le domande, non si enumerano
   gli esiti;
2. **presenza → booleano**, quasi sempre per modo: `show-top-bar` ha fatto
   sparire un intero «ambito» (landing = public senza fedbar);
3. **misure → FLOAT per modo**: altezze 52/64, logo 150/194, container;
4. **cambia col breakpoint ma non è struttura → STRING per modo legata alla
   property** con `setProperties({ Prop: createVariableAlias(v) })`. Vale sulle
   VARIANT *e* sulle TEXT (etichetta CTA «Invia ora»/«Invia il tuo Pacco», che
   nel kit sono due bottoni `hidden-xs`/`visible-xs`);
5. **solo ciò che resta è variante**.

L'argomento è economico: con N famiglie ogni fix dal kit si paga N volte (è la
lezione di `button/href`, ripetuta). Con una famiglia, un solo
`setValueForMode` ha rimesso la lente su 5 varianti e 4 breakpoint insieme.

**Due trappole della forma**: un componente pilotato dai modi è **invisibile**
finché non si costruiscono le anteprime (un frame per breakpoint con
`setExplicitVariableModeForCollection`) — senza, rende al default della
collection e tutte le regole degli altri breakpoint non si vedono; e rifare in
famiglia unica lascia i vecchi main **ghost** (`parent: null`), da ri-ancorare
con descrizione, non da cancellare finché hanno istanze.

**La distinzione che mi era sfuggita**: la regola dell'ancora dice *se* una cosa
esiste nel kit, non *quanti componenti* debbano rappresentarla.

## Metodo (imparato a caro prezzo, 31/07)

1. **Verità = DOM renderizzato**, non lettura del CSS: `tools/ssi_inline.py`
   → `http.server` nel kit → Playwright (`/opt/pw-browsers/.../chrome`,
   `playwright-core` npm) → `getComputedStyle` + `getBoundingClientRect`
   sulle **pagine di produzione** (gli include veri: `includes-da/header/…`),
   non sulle demo ui-elements. Dettagli fini: screenshot d'elemento a
   `deviceScaleFactor: 4` e campionamento pixel. Stati scrolled: simulare lo
   scroll prima dello screenshot.
2. **Criterio di chiusura**: screenshot **a scala 1 della board vera** sul
   canvas, confrontato col kit renderizzato **alla stessa larghezza**
   (es. viewport 1200 per board 1200). Le sonde in sandbox non bastano; i
   main renderizzano al modo default della collection; aprire OGNI variante.
3. Due passaggi (collect → apply con `getNodeByIdAsync` freschi), guardie che
   risolvono i valori prima di scrivere, verifica in call separata. Se una
   proprietà non converge (es. FILL che resta stretto): riclonare, non
   insistere. `absoluteRenderBounds` è l'unico giudice del render.
3-bis. **Il confronto di altezze non è il cancello visivo, e non lo sostituisce.** Un
   delta di `main` è la *somma* di tutti i difetti della pagina, quindi non ne nomina
   nessuno: su `home` il +1974 a lg stava bene con «caroselli impilati», «metà testi
   segnaposto» e «blocco di ricerca sbagliato» — ed erano vere tutte e tre. Lo screenshot
   affiancato (kit alla stessa larghezza, stessa scala) le separa in due comandi. **Serve
   a decidere dove misurare, non a emettere il verdetto** — ma senza, il verdetto è cieco.
   Corollario: prima di ogni giro, i due invarianti di forma, che si calcolano **senza il
   kit** — stesso numero di blocchi `.content` e **stesso numero di immagini sulle quattro
   bande** (nel kit `<picture>` scambia la sorgente, non aggiunge elementi).
4. **Sotto la piega si misura solo dopo aver scrollato e atteso il caricamento.** Un
   `<img loading="lazy">` mai portato in viewport non ha altezza, e la sonda restituisce
   comunque un numero **dal DOM** — cioè nella forma di prova di cui questo progetto si
   fida di più. Costo reale (08/08): il footer di ogni pagina è stato misurato 25px corto
   a xs per giorni, e su quel numero erano state costruite due diagnosi «indipendenti».
   **Due misure che concordano non si validano a vicenda se condividono la sonda.**

## Fatti kit misurati (header, non ri-derivare)

- Breakpoint: xs<768, sm 768, md 992, lg 1200/1334. Container 1164 centrato,
  pad 12; wrap margin 0 −6; bottoni pad 6 → primo cerchio a **12px** dal
  container. Fedbar h44 `#F2F8FF` (item 16/26 semibold `#0047BB` attivo,
  underline 3px raggio 8/8/0/0); navbar `#EEDC00` h52 xs / h64 sm+.
- Menu: `icon-round-yellow` → cerchio **#FFF47E** 32 da sm, **trasparente a
  xs**; svg 24 `#1A1C1E`; label 16/32 semibold, gap ~6.
- Bollino utente (privata): `icon-round-white icon-circle-progress` → disco
  **bianco** 32, «P» **#1A1C1E** 16/32 semibold, anello blu `#0047BB`
  0→270° orario + traccia `#DAC900` su navbar (`#E2E2E6` altrove), spessore
  4 inside. Campanella 24 con badge `red` #FF0000 0.6rem bordo 1px #EEDC00,
  right 2 / top 6.
- Sticky: puro `translateY` (core.css 8391-8412, utilita.js 910-945) —
  scrolled = **solo navbar** (−44px). Nelle pagine scheda/landing c'è la
  barra extra CTA (`header-content-extra`: titolo 16/24 + btn-xs primary
  14/30 pad 2/20 raggio 30 `#0047BB`, h64 lg / h52 xs) che entra dopo
  header+500px di scroll → variante `state=scrolled-cta` di header/pubblica.

## Nodi Figma chiave

- **`header` set 2889:15493** — rifatto dall'utente il 31/07 come famiglia unica:
  `area` (public/my/vol) × `logged-user` × `sticky-cta` + booleani `show-top-bar`,
  `show-menu`, `show-search`, `show-assistance`
  (che copre l'ambito landing). 5 varianti; `header/pubblica`, `header/privata`,
  `header/VOL`, `header/landing` sono ora **ghost** (parent null) e
  `.building-blocks/header/notifications-alert` è cancellato.
  **Il set NON ha modo esplicito**: rende al default della collection, cioè `xs`.
  Per vedere gli altri breakpoint ci sono le **4 colonne di anteprima**
  (`anteprima — xs 375 / sm 768 / md 992 / lg 1200`) dentro la sezione Headers,
  ognuna con modo esplicito e le 5 varianti istanziate.
  Sezione Headers 11252:90884, 3595×1617 (pagina
  Navigation). Atomi: .atom/top-menu-item 2904:6468, .atom/top-menu-action
  3018:15119, .atom/main-menu-item 3018:12446, .atom/user 3018:16861,
  bb notifications-alert 11405:252. Token: `color/yellow/80` #DAC900
  (11423:38); `component/header/menu-icon/bg` (11025:40, **unica** dopo la
  cancellazione del gemello) → transparent xs / yellow/95 sm+;
  `component/header/logo/width` 11441:38 (150 xs / 194 sm+);
  `Component:header/search/padding-right` 11445:298 = 10;
  `component/header/main/show-left-group` 11508:1144 (false xs / true sm+);
  `component/header/cta/label` 11512:1146 (STRING per-modo legata alla property
  con `createVariableAlias` — stessa forma di `component/button/group/responsive-size`);
  `header/cart-bar` set **11465:333** coi 4 token `Component:cart/*` e i 2 stili
  `component/cart/title{,-strong}` (16/20, 400 e 700).
- Le BOOLEAN di componente e le BOOLEAN responsive hanno ruoli diversi e si
  compongono: le prime sono master switch d'istanza (`true` di default), le
  seconde governano i modi `xs/sm/md/lg` (`show-collapsed-menu`,
  `show-extended-menu`, `show-search`, `show-actions`, label help). Per un
  header senza azioni, come PosteID, si spengono i **contenuti** con le property
  e si lasciano vivi i frame laterali: nascondere `left`/`right` rompe la
  simmetria che centra il marchio. Non legare `show-assistance` alle notifiche:
  due istanze notification conservano «Assistenza» come vecchio label interno,
  ma l'icona remota è `notifications-m` e non sono assistenza.
- Il **modo esplicito sta sul SET**, non sulle varianti: un componente estratto
  o clonato fuori da un set perde il modo e rende al **default della
  collection, che è `xs`** — rimetterlo sempre a mano.
- Sandbox (pagina «sandbox», 6650:2723): sonde header e pop — materiale di
  lavoro, non user-facing.

## Aperture note (v. PIANO.md / HEADER-AMBITI.md / ELIMINAZIONI.md)

**Chiusi il 31/07** (dettaglio e prove in `HEADER-AMBITI.md`): i 3 pixel-diff
(logo → box 194/150 legato a token, lente → 16 col padding 10, CTA → il difetto
è della famiglia bottoni, non dell'header); il doppione `menu-icon-bg`;
gli ambiti **landing e iniziative** (un solo componente: gli include sono
byte-identici e `iniziative` non è incluso da nessuna pagina); l'ambito
**app/registrazione** (è la famiglia VOL: differisce in 3 righe, una sola
visiva).

Chiusa anche la **barra carrello**: `header/cart-bar` set 11465:333
(`state=closed|open`), con 4 token `Component:cart/*` e 2 stili
`component/cart/title{,-strong}` come fondamenta — **i 4 ambiti sono coperti.**

**Barra carrello chiusa il 01/08** (`HEADER-AMBITI.md` §4-bis e §9): non serviva
una variante xs — non esiste **nessuna** regola CSS per xs, e a 414 il kit fa 41
come a 768. Il titolo va a capo **sotto ~401px** perché chiede 325.45px e ne ha
`viewport − 76`. Reso col riflusso (`product` FILL+HEIGHT, `cart-prices` WRAP,
nodo `panel` col bordo 1px trasparente) e **tolto il pin `Responsive=lg`** dal
set, che faceva rendere lg ogni istanza ovunque. Delta zero su 24 confronti ai
4 breakpoint; anteprime nelle 4 colonne della sezione Headers.

**Vecchi header rimossi il 01/08**: sei main (`header/landing`, `header/privata`,
`header/VOL-dispositive-preventivi` + `/xs`, `header/privata/xs`, `header/parti`),
ghost compresi. Nessuna istanza stava su una page viva — 71 su Backup, 2 su
sandbox, roba da rifare. Con loro se ne va anche il «render 1192 di header/VOL».

**Ciclo Containment aperto il 01/08** (atto 11 di `ELIMINAZIONI.md`): famiglia
card misurata dal DOM su 14 pagine × 8 larghezze. `component/card/default/border-color`
**rimosso** — era letterale, sbagliato di un gradino da sm (`#F0F0F3` contro il
`#F3F3F3` del kit) e duplicava `semantic/elevation/responsive/border-color`, che
fa già la cosa giusta per alias. I 3 soli legami stavano su Backup, su frame
`Accordion example`: ricablati per **ruolo** su `color/display/border/default`
(il kit dà `.panel-tile` a `#E2E2E6` costante), non sul bordo responsive della card.
Misurato: il padding della card **non è responsive, è per variante** (16/24 vale
per 10 combinazioni su 32); **`gap` non esiste** nella famiglia; il raggio cambia
per variante (8, **12** su `-service`), mai col breakpoint.

**Classe di difetto chiusa in giornata — e il conto è impietoso**: i token
**«recuperati il 31/07 coi valori originali»** erano **sette, e sette erano
sbagliati**. Recuperare un cancellato ne ripristina i valori, non la loro verità.
La firma dell'errore vale più dei numeri: `inner-min-width` a xs dà 336−24 e
`inner-max-width` dà 743−24 — il gutter pair sottratto **due volte** in entrambi,
cioè un errore sistematico. E prima del numero, uno di forma: **a xs il container
del kit è fluido**, quindi non è un valore per modo ma un FILL. Regola che ne
discende e che vale oltre il container: **la griglia del kit a xs è fluida**, e
qualunque token che congeli `col-*` in un numero a xs è sbagliato per costruzione.

**Pin del modo: censimento completo, e due classi nuove.** Copertura estesa a
tutte le page. I difetti noti erano **inerti** (nessun token del sottoalbero
varia fra i modi) e sono stati tolti a resa invariata. Le classi nuove: pin a un
**modo che non esiste** (3 su Backup) e pin a una **collection non locale** —
che è `Theme` **cancellata ma ancora risolvibile per id**, con una `Theme` viva
omonima accanto. Erano **17 componenti**, non uno, e sono la famiglia bottoni.
Dentro quella collection morta vivono `banner/campaign/shadow` e
`component/action/button/icon/enabled`, cioè le due voci di backlog aperte: hanno
lo stesso indirizzo e vanno chiuse insieme.

**Due trappole da ricordare.** Una guardia che risolve i valori **prima** di
scrivere ha impedito un errore: le **variabili cancellate dentro una collection
cancellata risolvono ancora**, quindi «collection morta ⇒ non risolve niente» è
falso. E `skipInvisibleInstanceChildren` salta i figli invisibili **delle
istanze, non dei componenti**: sul main leggi il figlio nascosto, sull'istanza no,
e lo stesso indice ti dà due nodi diversi.

**Le due voci «alta» chiuse il 01/08 — e nessuna delle due era il difetto descritto**
(atto 14). Misura kit-side dal DOM, 2 pagine di produzione × 13 larghezze: `.container`
**fluido a xs**, poi **744·964·1164** esterni → **720·940·1140** di contenuto; **743
compare una volta sola** (contenuto a 767), **719 non compare mai**.

- `tech/container/inner-{min,max}-width` corretti al solo modo xs: **312 → 336**,
  **719 → 743**. Zero differenze di resa su 36 nodi (firma riletta in call separata):
  si sono mossi solo i clamp. Ma la diagnosi del 31/07 («gutter pair sottratto due
  volte») aveva **l'aritmetica giusta e il locus sbagliato**: 719 è il valore che porta
  **tutta la famiglia `tech/grid/width/*` a xs**, perché quella famiglia poggia su una
  **base sbagliata** — 743 a xs e a sm (colonna xs copiata) dove il vero è 767 e 744.
  24 token, decine di legami: nuova voce **alta** in PIANO.
- `button/default/height-md`: i 12 «legami» erano **override d'istanza che ripetevano
  un valore già portato dal main**, e **esistono due variabili con lo stesso nome**
  (`Responsive:356:1953` e `Component:11353:43`) — la collisione di vocabolario un
  piano più su. Rimossi tutti e 12 con guardia «istanza == main»: 0 differenze, 0
  residui. L'altezza vera è **24** (`.btn.btn-xs.btn-default.btn-link`, etichette
  verbatim), e il difetto residuo ha cambiato indirizzo: è del **set `CTA`
  (2870:9162), ghost con 57 varianti**, da migrare sulle famiglie bottoni del Ciclo
  Action — non da ri-ancorare.

**Regola che ne esce**: quando l'aritmetica di una diagnosi torna ma il difetto sembra
piccolo, **indicizza per valore, non per nome** — cercare *chi altro* porta 719 ha
trovato 47 legami e la vera causa. E **un numero che non compare mai nel DOM è una
prova più forte di uno che compare**.

## La griglia `tech`, dall'autore (01/08) — leggere prima di chiamarla difettosa

Verificata su `bootstrap.css`: `border-box` globale (:1070), `.container` pad 12+12 e
744/964/1164 da 768/992/1200 e **nessuna width sotto 768** (:1584-1604), `.row` margin
`0 -12` (:1611), `.col` pad `0 12` (:1623-1628), larghezze in **percentuale della riga**.

```
riga = box del .container   |   box col-N = (N/12)×riga (CON gutter)   |   contenuto = box−24 (SENZA)
```

- Le due famiglie `tech/grid/width/{container,content}/col-N` sono **la stessa colonna
  misurata due volte, con e senza gutter** — non due griglie. Esistono perché **Figma
  non sa fare margini negativi**. **La costante 24 fra le due famiglie è il gutter**,
  ed è voluta. È un compromesso, ed è quello giusto.
- **Il limite del compromesso: una base sola.** In Bootstrap qualunque colonna si
  ridivide in 12, e la riga annidata vale il **box** della colonna madre → **il box
  (con gutter) è la misura *componibile*, si moltiplica; il contenuto è *terminale*.**
  `col-6` dentro `col-10` a md fa 401,67 e **nella tabella non c'è**. Misurato:
  `.container 964 → col-md-10 803,33 → riga annidata 803,33 → col-xs-12 803,33 →
  contenuto 779,33`. Oltre il primo livello il numero **va calcolato, non cercato**.
- I viewport seguono i breakpoint, ma **quelli di default sono di prototipazione**
  (`tech/container/default-width` xs = 390 perché su 390 si prototipa).

**Ribasata il 01/08** (atto 15): `sm` 743 → **744** (Bootstrap), `xs` 743 → **767**
(Parcheggio 12, decisa sui criteri *fedeltà* + *praticità*). A xs il container è fluido,
quindi l'unico numero **intrinseco al breakpoint** è il tetto della banda; 390 è una
scelta di **dispositivo** e ha già il suo token — e 767 alza i valori, quindi i clamp
si allentano invece di stringere. 48 valori con guardia, **114 nodi** riletti in call
separata, **12 mossi, tutti in crescita**; poi 19 board riportate al clamp corretto e
6 clamp letterali sostituiti da legami. Le descrizioni dei 24 token, che dicevano
«gutter inclusi» su *entrambe* le famiglie, sono state riscritte: era la descrizione,
non il valore, il primo difetto.

> **Una previsione d'impatto sui soli legami diretti è un limite inferiore, non una
> previsione.** Predetti 9 nodi, mossi 12: i tre in più arrivavano da un **alias**
> (`stretch-max-width` → `content/col-12`). Il raggio d'azione di un token è la
> chiusura transitiva degli alias entranti, e va calcolata *dentro* lo script di
> previsione. Qui l'errore è caduto dal lato sicuro **per costruzione** — 767 fa
> allentare ogni clamp: **fra due valori ugualmente difendibili, scegli quello i cui
> errori sono recuperabili.**

> **Contro-regola all'«indicizza per valore»**: quella dice *dove* sta un numero, non
> *perché*. Una differenza costante fra due famiglie è tanto la firma di un errore
> sistematico quanto quella di un **meccanismo deliberato**. Prima di chiamare deriva
> una regolarità, **cerca il vincolo che la produrrebbe di proposito** — e se la
> descrizione del token non lo dice, il difetto da correggere per primo è quella.

**Ghost `CTA` migrato il 01/08** (atto 16): le 12 istanze vive su `link/default`,
etichette verbatim, icona solo dove il markup ce l'ha, **50 → 28**, zero istanze ghost
su page vive (80 restano su Backup, muore con quella). Il ghost sbagliava anche l'asse
— `size=md` dove il kit dice `.btn-xs` — quindi nessun token d'altezza l'avrebbe salvato.

> **La famiglia giusta la decide la cascata, non il nome.** «CTA» sembrava
> `button/text/*`: sbagliato. `.btn.btn-link` (`core.css:10322`) **azzera** il
> `padding: 2px 0` e il `border-radius: .625rem` che `.btn-xs.btn-default` (`:9967`)
> aveva appena messo, e fissa `height: 1.5rem` — ed è proprio quel paio a distinguere
> `button/text/*` (raggio 10, padding 2) da **`link/default`** (raggio 0, 16/24, gap 4).
> Quando due classi modellano lo stesso elemento, guarda la regola in cui una vince.

Ne esce una voce nuova: **`link/default` è 28 dove il kit rende 24** (padding 2+2 contro
`padding:0`), legato a variabili e con consumatori in tutto il file.

**Restano**: bottoni on-* (10 istanze `on-dark` vive, tutte su Containment); rename Code
Connect — che ora ha una lista: **19 template su 168 puntano a set fantasma**; rifacimento
Backup e di «Pagine di esempio» (svuotata dall'utente); conversione Pagine → frame
(PIANO.md cap. 5), che decide 9 di quei 19.

## Il tag è una property, non un asse (05/08, atto 42)

Il **Parcheggio 10 è chiuso**. La parte distruttiva era già stata fatta il 31/07 (`button/href`
sciolto); mancava la costruttiva: `Is Link`, BOOLEAN **non visiva** (default `true`) sugli 8 set
che emettono `.btn`, letta dagli 8 template Code Connect → `<a href>` oppure
`<button type="button">`. Nel kit entrambi i tag sono di produzione (199 `<a>` / 73 `<button>`;
su `btn-cta` il `<button>` è maggioranza). Misure in `scratchpad/kit-misure-tag-a-button.md`,
da non ri-derivare: **22 combinazioni di classe su 23 identiche** fra i due tag a 375·768·992·1200
su 49 proprietà; l'unica eccezione è `.btn-overlay`, che non dichiara `background` e quindi su
`<button>` lascia passare il `buttonface` dell'UA — classe che nel kit sta solo su `<a>`.

> **Un confronto fra due fratelli non isola niente in un kit che ha regole sui fratelli.**
> Misurando `<a>` e `<button>` affiancati, due combinazioni su ventuno davano 8px di padding in
> più al secondo: sembrava il tag, era `.btn + .btn-xs.btn-default:not(.btn-cta)`
> (`core.css:9974`). Il controllo costa una riga — invertire l'ordine — e la differenza segue
> la **posizione**. Misurare ogni elemento **da solo** è l'unica forma valida.

> **Un documento di consegne invecchia più in fretta del file che descrive.** La voce in cima a
> `HANDOFF.md` («approvato e mai eseguito, 597 istanze href») era falsa da quattro giorni, e il
> numero comprendeva 550 istanze su una page poi svuotata. **Ri-censisci la voce prima di
> eseguirla**, anche quando è la tua stessa lista.

> **Un gate citato non è un gate eseguito.** `npx tsc --noEmit` dava 10 errori mentre l'HANDOFF
> prometteva «nessun errore»; e un `node-id` che non risolve può essere semplicemente **di un
> altro file** (le 93 icone stanno su `wh4cIS4loTocyflgpCl1ce`): un censimento sui node-id va
> chiavato per **fileKey**.

**`findAll` non attraversa gli SLOT** (08/08). Sul frame `home · Homepage — lg`:
`findAllWithCriteria({types:['TEXT']})` → 0, `findAll` → 0, walk manuale su `.children`
→ **155**. Tutto il contenuto delle pagine d'esempio vive dentro lo slot `Contenuto` di
`layout/page-shell`: qualunque censimento fatto con `findAll` su quegli alberi **risponde
«niente» senza fallire**. Su alberi con SLOT si usa la ricorsione esplicita.

**Le immagini del kit cambiano file col breakpoint, non solo di densità** (08/08). `@2x` è
densità e non tocca l'impaginazione (368 scambi, scatola diversa in **2 casi, ≤0,5px**) —
ma è la versione da portare in Figma. Il fatto grosso è `<picture><source media>`: **82
immagini su 20 pagine** cambiano file col breakpoint con **rapporto d'aspetto diverso**
(`cards-detailed-bg-01`: 743×285 a xs, 310×500 da sm). Partizioni: `xs|sm-md-lg` ×41,
`xs|sm-md|lg` ×25, **`xs+lg|sm-md` ×8 (non contigua)**, `xs-sm|md-lg` ×6. Misure in
`scratchpad/kit-picture-bande.json`.

**E non è un effetto collaterale del CSS: è il modello.** La linea guida dell'agenzia
(`docs/Posteit_assetGrafici_agenzie_20072026.pdf`, consegnata dall'utente l'08/08) è
riassunta in **`ASSET-GRAFICI.md`** — leggerla prima di toccare qualunque immagine. In
sintesi: ogni componente dichiara **quanti asset servono** (Concept B 4, Card Picture 3,
Detailed BG · Pills Showcase · Trendy · Campaign Alfa · Concept A Promo 2, Concept A ·
Reactive · Comparison 1), ogni asset ha una **focus area** con origine X/Y che *è* il
crop, la consegna è **@2x sRGB**, e i componenti si dividono fra **quelli che scalano**
(Reactive, Campaign Alfa estesa — nessuna focus area, fill `FIT`) e **quelli che non
scalano** (Picture, Comparison, Detailed BG estesa, Pills Showcase orizzontale — fill
`CROP` ancorato al focus). Il cerchio `#F2F8FF` di Concept A e la sagoma ellittica xs di
A-Promo sono **del componente, non dell'asset**; il Banner Carousel **è** Concept B in
sequenza. La partizione di banda è del **contesto**, non del file: la stessa coppia
`cards-picture-01b→01a` scatta a 992 su `home` e a 768 su `index`.

**Trappola Figma nuova**: un TEXT che hugga **tronca lo spazio finale**. Dove il
kit ha lo spazio dentro la stringa, in Figma lo porta un `itemSpacing` di 4
legato a `spacing/gap/xs` (4px = larghezza dello spazio a Inter 16).

## Censimento kit ⇄ Figma (01/08) — `CENSIMENTO.md`

Fotografia completa dei due lati e loro differenza. **Il kit e' coperto: manca la
documentazione, non i componenti.** 201 famiglie Figma, di cui **113 non citano nessuna
classe del kit** e **68 non hanno descrizione**. Delle 88 «senza riscontro» nel join, 54
non hanno niente da leggere — `banner-campaign` *e'* `campaign-alfa`, `hero-homepage`
*e'* `#content-abstract-hero`.

- **La descrizione con l'ancora (classe + `core.css:riga`) e' il prerequisito di ogni
  censimento**, non igiene: e' cio' che rende il sistema misurabile. Il join si rifa' in
  un secondo e ogni descrizione scritta bene sposta una riga da «senza riscontro» ad
  «abbinata».
- **Quarto asse scoperto: la forza dell'ancora.** Il kit ha **21 include morti** e **24
  solo-demo**, e alcune famiglie Figma poggiano solo su quelli — `object-related` e'
  stato costruito il 30/07 da include che **nessuna pagina include**.
- **Limite del metodo, dichiarato**: i ghost **non sono rilevabili** per page
  (`findAllWithCriteria` non vede `parent: null`), quindi `ghost=no` non e' una prova.
- Difetti del kit da segnalare: `milano-cortina.shtml:49` include un file **inesistente**;
  `segments-*` morta per ammissione del CSS stesso; `ctrl-btn-*` e' un **handler JS senza
  bersaglio** (`utilita.js:866`).

## Il secondo stepper, e cosa fa davvero un margine negativo (01/08, atto 23)

`.steps` costruito: `.atom/steps/item` **11666:3035** (`state = default|active|passed` ×
`ultimo`) + contenitore `steps` **11668:221**, sezione Progress di Feedback. Era l'unica
lacuna vera del censimento. Fatti misurati dal DOM su **nove larghezze**, da non
ri-derivare: **nessuna regola responsive** tocca `.steps`; **`.steps-vertical` non ha
nessuna regola CSS** in tutto il kit (il verticale lo fa `flex-direction: column`);
pallino 20×20 con anello **4 inside** (scansione pixel `6|4|12|4|6`), tratto **4 a x=8**,
contenuto rientrato **40**, padding-bottom **8**, `min-height 70` → voce **78**; colori
grigio `#C6C6C9` / blu `#0047BB`, e l'ultimo tratto è **bianco, non nascosto**
(`li:last-child::before` vince su `.passed`) — per questo `ultimo` è un asse.

> **Un margine negativo in CSS non è mai solo posizione: sposta *e* accorcia.** Il
> `margin-top:-2px` di `.step-desc` centra otticamente la prima riga sul pallino **e**
> toglie 2px al contenuto — e il secondo effetto si vede **solo** quando il testo va a
> capo e supera la misura minima, cioè di rado, cioè quando non lo cerchi. Riprodotto con
> due meccanismi diversi (`itemSpacing` −2 fra desc e detail; pallino e tratto abbassati
> di 2), perché uno solo ne perde metà.

Tre cose del kit che **esistono nel markup e non nel render**, quindi non si modellano:
la cifra dentro il pallino (`text-indent:-9999px`, misurata a x≈−4965), il tratto blu di
`.steps::before` (coperto al pixel dai `li::before`), il lampeggio del pallino `active`
(`@keyframes blink`, `core.css:923` — al 50% è identico a `passed`).

E due trappole ripescate a caro prezzo: **`resize()` congela il modo** (`steps` è rimasto
`FIXED` a 10 con 468px di contenuto fuori dal box); e **una verifica che condivide la call
con la scrittura non è una prova** — la stessa riga letta in una call pulita dava un
numero diverso, ed era quella che mi ha fatto trovare il difetto dei 2px.

## Il conteggio delle istanze è una misura del componente che hai interrogato (01/08, atto 24)

`.btn-filter` è morta davvero — provato **per valore**: su 9 pagine × 2 larghezze × 2
stati, l'unico elemento che rende `#eef0ff` in tutto il kit è la pista di
`.progress.progress-rounded`, e la coppia `#eef0ff`+`#0047bb` non compare mai. Ma le
«**191 istanze da migrare**» erano del **figlio**, su Backup, e il figlio è ancorato bene:
il parent ne ha **5, una sola su una page viva**. Un difetto che sembrava grosso costa
**una istanza**.

> Prima di dimensionare un lavoro sul numero di consumatori, chiedi **di chi** sono — e
> con un metodo che veda i ghost: `ComponentNode.instances` li vede,
> `findAllWithCriteria` no, e **la differenza fra i due conteggi è essa stessa un dato**.

E l'unica istanza viva non è quello che dice il nome: è un **selettore di conto**
(`a.link-lever`, `conti.shtml`) dentro `abstract/myposte-conti`, su **una variante su
cinque** — un'incoerenza dentro il set, che è il segnale più forte perché non richiede
nessun riferimento esterno. Il parent **si ritira, non si ripara**: non è fedele nemmeno
alla classe morta (52/2-24/38/4 contro 48/12-16/20/8). Ne esce un buco di copertura nuovo:
**`.link-lever` non ha una famiglia Figma** (misure pronte nell'atto 25).

## Il perimetro di una rimozione lo decide chi ospita, non chi rimuovi (01/08, atto 25)

Ritiro eseguito. `xs-1` e `xs-2` di `abstract/myposte-conti` **non erano due breakpoint**:
erano due rese alternative dello stesso selettore di conto — pillole (kit) contro barra piena
col chevron (mai resa dal kit). Tolta l'istanza legacy, `xs-2` restava senza il suo unico
contenuto proprio, quindi è andata via la variante intera; `xs-1` è tornata `xs`. Il set
espone ora i 4 breakpoint del kit, e le 4 varianti superstiti hanno **checksum identico**.

> La domanda «quante istanze ha il componente da ritirare» aveva risposta 5 e sembrava tutto
> lì. Quella che contava era **perché quell'istanza sta lì**. E il costo si è letto sul nome
> del contenitore: l'unica istanza di `xs-2` stava dentro un frame chiamato
> **`breakpoint=breakpoint5`**, che non è un breakpoint — l'incoerenza era già scritta lì.

**Due fatti da non ri-scoprire.** Un set ritirato con istanze residue **non è cancellato: è
ghost** (`removed: false`, `parent: null`, 5 istanze) e muore con Backup — dirlo è diverso da
dire «cancellato». E un `absoluteRenderBounds === null` spiega le geometrie che non tornano:
il contenitore «Legacy» dava 100 con dentro un figlio da 172 e `AUTO` — tre valori
incompatibili — perché ha `visible: false`, e **Figma non impagina ciò che non renderizza**.
Non era uno sbordamento. Prima di correggere una geometria incoerente, chiedi se quel nodo
renderizza.

## Backup è dichiarata inesistente (01/08, atto 26)

Decisione dell'utente: la page **Backup** si cancella, e va trattata come se non ci fosse.
Verificato prima di approfittarne — **27 main risiedono su Backup e nessuno ha un consumatore
fuori da lì**: cancellarla non tocca niente di vivo. Da qui in avanti Backup e sandbox non
sono un argomento per non correggere, né per tenere in vita niente.

**Ma la lista degli orfani non è una lista di cancellazioni.** Sparita Backup, 35 main
restano senza consumatori — e dentro ci sono `pagination`, `select`, `Card/picture`, gli
`abstract/*`. Un componente di libreria è *fatto* per avere zero istanze: il criterio resta
**l'ancora nel kit**, mai il conteggio.

Ritirati i tre tenuti in vita da **una ragione scritta ora falsa**: `.atom/main-menu-item`,
`.atom/top-menu-action`, `.legacy/accordion-header/search/child` — tutti «resta perché ha
istanze vive», tutti a **zero** istanze vive.

> **64 binding di una variabile non sono 64 istanze di un componente.** È la lezione delle
> «191 istanze» in forma più pura: due popolazioni diverse, contate con strumenti diversi, e
> una frase che le equipara ha tenuto in vita un componente per settimane. Quando una
> descrizione giustifica una decisione con un numero, chiedi **di che cosa** è il numero.

> **Stessa ancora non vuol dire stessa copertura.** `.atom/accordion-header/VOL|closed`
> sembravano doppioni di `.building-blocks/accordion/item` — stessa classe, stesse righe
> (`core.css:9682-9765`), stesso markup. Il confronto **strutturale** li ha salvati: portano
> la `Check Icon` (`010a-check-m`) dello step wizard completato, che la famiglia viva **non
> ha**. L'ancora dice *quale* pezzo di kit modelli, non *quanto*. Ne esce un 📐: al building
> block manca l'asse di validazione.

## Il ciclo demo, e cosa insegna misurare senza rete (05/08, atto 31)

Direttiva del 04/08: **tutto ciò che il kit rende, demo comprese, va in Figma nella forma
corretta.** Le 24 famiglie solo-demo sono un perimetro di lavoro, non una domanda aperta.
Chiusi `Box-Rack` e la **famiglia toggle** (6 set, page Input); restano `Modal`,
`file-upload`, `.pattern/card/wizard`, `.atom/slider-item`, `.atom/table/caption`.

Fatti kit misurati (`scratchpad/kit-misure-toggle.md`, 31 esemplari × 8 larghezze —
**non ri-derivare**): il kit ha **cinque** forme di toggle, e `.lever` ne indica due diverse
(pista dello switch / corpo della pillola) — **il discriminante è l'antenato, non la classe**;
**niente varia col breakpoint** (l'unica regola di modo è di Bootstrap e riguarda
`.form-inline`); **hover e active non esistono** su radio, checkbox, boxed e switch; segno
18×18 a (5,0/7,1), pallino Ø5,4, spunta 10,5×7,75, casella raggio 4; i 36px a sinistra del
testo sono `padding-left` del **label**, quindi il testo a capo rientra; il passo di 38 fra
due `.form-check` è 28 + 4 di margin + **6 di discesa della riga inline**.

- **Prima di cancellare, chiedi cosa renderizza.** `warning` era in backlog come variante
  senza classe «da implementare o rimuovere»: era **l'errore chiamato con un altro nome**.
  Una lista costruita sui **nomi** propone cancellazioni, la stessa costruita sulla **resa**
  propone rinomine — e sono conclusioni opposte sullo stesso dato.
- **Quattro valori sbagliati tutti di un gradino sono un errore solo.** La palette disabled
  (`#F0F0F3/#E2E2E6` contro `#E2E2E6/#C6C6C9`) era una correzione, non quattro.
- **Un'incoerenza fra fratelli batte qualunque valore assoluto**: due pomelli identici per
  contratto, uno stroke `OUTSIDE` (22px) e uno `INSIDE` (20) — e il `border-box` del CSS dice
  anche quale dei due era giusto.
- **Le regole commentate nel CSS descrivono stati che il kit non rende.** Lo switch spento e
  disabilitato è **pixel-identico** a spento: l'`opacity: 0.30` di Figma era uno stato
  inventato, non un valore sbagliato.
- **Il contenitore di riferimento di un `::before` assoluto non è il genitore** ma il primo
  antenato posizionato: il bordo del boxed è largo quanto il padding-box del `.box-rack`, e
  su `.box-recommended` è inset di 1px perché la card tiene un bordo **trasparente**.
- **Alcuni difetti si vedono solo dal lato codice**: `toggle/group` aveva cinque righe fisse
  e il template ne risolveva quattro — la quinta non veniva emessa e nessuna verifica
  Figma-side poteva accorgersene. **Le divergenze scritte nei template sono un backlog vero.**
- Misura: **una transizione fa misurare un fotogramma** (valori intermedi tutti plausibili);
  e **un «non esiste» ottenuto con uno strumento che non ha attivato nulla non è una prova**
  (`forcePseudoState` basta per `:focus`, non per `:hover` — serve un caso positivo di
  controllo).
- API: **`createSlot` è un metodo del `COMPONENT`**, non del global `figma`. E `isMask: true`
  spiega un rettangolo grigio che «dipingeva» dentro un pomello blu: non dipinge.

## Quante varianti responsive servono (06/08, atto 99)

Direttiva: **seguire il kit, crearne il meno possibile.** Misura di base su **83 famiglie
ancorate × 4 larghezze**, da non ri-derivare: **41 non rifluiscono affatto**; delle 42 che
rifluiscono, **sei** hanno bisogno di quattro bande. Le forme frequenti sono `xs | sm-md-lg`
e `xs | sm | md-lg`. Chiusa la metà sottrattiva: **−38 varianti su 14 famiglie**, 8 istanze
migrate con `swapComponent`, zero orfane. Aperta la metà additiva: **14 famiglie a cui
l'asse manca** (elenco in `PIANO.md`, sezione «Ciclo Assi responsive»).

**Servono due sonde, non una.** `tools/gate/scatti.mjs` misura proprietà e scatola
dell'elemento ancorato; `tools/gate/riflusso.mjs` misura l'impaginazione dei discendenti.
Una composizione cambia forma senza che una proprietà della radice si muova — **`Footer`
rifluisce al settimo livello e ha 169 istanze vive**, ed era in cima ai «di troppo». La
**profondità della sonda è un parametro del risultato**: converge a 7, default 12.
`tools/gate/sonda_asse.mjs` serve a smentire a mano una riga di rapporto prima di eseguirla.

- **Escludere una proprietà dal confronto è cieco solo in un regime.** La firma teneva
  fuori la scatola con una ragione giusta per una card e falsa per un pallino di carosello,
  dove la scatola *è* il rendering. Dichiarare l'esclusione in un commento non basta.
- **Confronta i tagli, non le etichette**: con la cascata Bootstrap una variante `md` copre
  md *e* lg, quindi Figma `xs | sm | md` **è** kit `xs | sm | md-lg`. Solo questo ha tolto
  4 falsi disallineamenti.
- **Un'ancora può puntare alla cosa giusta in uno stato solo**: a xs il kit toglie
  `mode-ctaset` via JS. Le classi che il JS muove col breakpoint non stanno nell'ancora, e
  una famiglia misurabile a meno di quattro larghezze è **non giudicata**.
- **Una guardia che ricalcola ciò che hai già contato non è ridondanza**: su `tab/tab` avevo
  scritto «4 varianti da tenere», erano 2, e lo script si è rifiutato.

**Rimisurato il 06/08 con le ancore nuove** (atto 115): **MANCA 20 → 6**, e delle 17 accusate
**10 rispondevano già per modo**. Il difetto era il test: `scatti.mjs` cercava un asse
*variante* (`breakpoint=…` nei nomi) e chiamava «non risponde» chi rispondeva col carrier
**preferito**. Ora legge `scratchpad/gate/permodo.tsv` (`tools/gate/dump_permodo.js`) e ha una
classe **PER MODO**. Delle 6 rimaste, due sono artefatti (`progress-bar/item` = larghezza JS in
percentuale; `Embed/Video` = `padding-bottom: 56,25%`, la scatola travestita da proprietà), una
non è giudicabile (`breadcrumbs`, resa a due sole larghezze), tre sono lavoro vero — elenco e
prove in `PIANO.md`.

> **Un censimento che guarda un carrier solo accusa chi usa quello migliore.** Gli alias sulle
> property — `setProperties({ Size: createVariableAlias(v) })`, la forma raccomandata per «cambia
> col breakpoint ma non è struttura» — **non stanno nei `boundVariables` del nodo**: si leggono
> in `instance.componentProperties[k].boundVariables.value`. Senza quel secondo passaggio
> `button-group/default` risultava muto e risponde invece con
> `component/button/group/responsive-size`. Il costo dell'errore non è simmetrico: un falso «non
> risponde» ordina di **costruire varianti dove il lavoro è già fatto**.

**Le sei chiuse una per una il 06/08** (atto 116): **MANCA 5, zero aperte.** `slider` è il terzo
artefatto (il «riflusso» è `.form-range-track`, 25% di 301/654/874/1074 scritto dal JS);
`breadcrumbs` non rende mai `trim-a` (i 17 `span[data-trim]` stanno tutti in contenitori
`hidden-sm hidden-xs`, le 5 visibili a xs non ne hanno nessuno) e il modello era già completo.
Costruiti: `component/table/viewport/border-width` (1 xs / 0 sm+) col nodo `viewport-frame` su
`table/responsive-viewport`, e `component/input/otp/gap` (alias a `spacing/gap/xs`·`sm`) su
`text-field/OTP` — le caselle OTP sono passate da FILL a **fisse 32**.

> **Legare un valore può rompere ciò che il valore teneva insieme per caso.** Le 8 caselle OTP
> erano `FILL` in un `wrap` fisso: col gap 8 uscivano **33** (il kit dice 32 — errore mai visto
> perché di 1px), col gap 4 sono andate a **36,63**. Il legame non ha creato il difetto, **lo ha
> moltiplicato**. Quando una misura tornava col valore vecchio e non torna col nuovo, il
> sospettato non è il valore nuovo.

> **Il riflusso salva il verdetto solo finché misura una forma.** Su un elemento **fluido** i
> discendenti scalano col contenitore per costruzione, e `riflusso`, non trovando righe diverse,
> ripiega sulle dimensioni assolute dei figli — che si muovono sempre. `scatti.mjs` ora dichiara
> il sospetto anche per fluido + nessuna proprietà CSS che cambia.

> **Un token semantico è quasi sempre un alias**: `Object.values(v.valuesByMode)[0]` dà un
> riferimento, non un numero. Una guardia che cerca «il token che vale 4» non trova nulla e
> ripiega sui letterali **senza fallire**.

> **Un difetto attribuito a una famiglia può essere una proprietà della coppia.**
> `.table-bordered` perde il bordo sotto 768 (`.table-responsive > .table-bordered { border: 0 }`)
> e nella stessa media query il wrapper lo acquista (`.table-responsive { border: 1px solid #ddd }`):
> la cornice non compare e non sparisce, **passa dalla tabella al contenitore**. Quando una
> proprietà è *conservata* fra due elementi, il modello giusto non sta in nessuno dei due presi da
> solo. (Chiusa di conseguenza la voce sul filetto di scorrimento: `table-overflow-{start,end}`,
> 2px `#E47701`, core.css 11796-11802 — **stato JS, non breakpoint**.)

⚠ **I dump `scratchpad/gate/*.json` sono vecchi** per le 14 famiglie collassate e per
l'ancora corretta: rifarli è il primo passo del prossimo giro. ✅ **fatti il 06/08.**

## Il dump che si tronca in silenzio (06/08, atto 100)

Giro di manutenzione: dei tre difetti trovati, due erano negli strumenti e uno aveva già
prodotto un verdetto sbagliato. **Non si è arrivati alla metà additiva** — la lista MANCA
va riletta sui dump nuovi.

- **`playwright-core` non era in `package.json`**: in un container fresco tutta la catena
  di misura del kit muore prima di misurare. Aggiunto. *Uno strumento che non si rialza da
  un clone pulito non è rieseguibile* — ed è la rieseguibilità l'unica cosa che il cancello
  vende.
- **`dump_geometria.js` sfonda i 20 kb su Containment e Section** e i due dump erano
  rimasti a una sessione prima. Sette famiglie risultavano «non collassate» dall'atto 99:
  interrogato il **file vivo**, tutte e quattordici avevano il numero atteso. Le sette
  stanno tutte e sette sulle due page col dump vecchio — la partizione del difetto coincide
  con quella dei dump riusciti. **Un dump vecchio è JSON valido**: si apre, risponde a
  tutto, coi numeri di ieri, ed è indistinguibile da quello giusto finché non lo confronti
  con la sorgente. Rimedio in codice: `PARTE = [quale, quante]` (taglio interlacciato,
  `parte`/`parti`/`attesi` dentro il risultato) + `tools/gate/unisci_geometria.mjs`, che si
  **rifiuta** se manca una parte o se il totale non torna. Spezzare la chiamata è
  legittimo, **ricucire due risposte a mano no**: un taglio dichiarato si ricontrolla, un
  copia-incolla no.
- **Un censimento su una cartella che un agente sta scrivendo non è un censimento.** Due
  letture dello stesso file a minuti di distanza hanno dato due numeri, e ci ho costruito
  sopra una diagnosi sbagliata prima di quella giusta.
- **`scatti.mjs` sapeva esprimere solo partizioni contigue**, e la ragione scritta in cima
  («Bootstrap fa scattare le regole dal minore in su») vale per `bootstrap.css` e **non per
  `core.css`**, che scrive quasi tutto in **bande chiuse** `(min-width … and max-width …)`.
  Una banda chiusa non cascata: il puntino hero è `0.5rem` a sm (`core.css:7356`),
  `0.375rem` a md (`:7394`), `0.5rem` a lg (`:7456`) → partizione **`xs | sm+lg | md`**, non
  contigua. Ora lo strumento riporta anche le **classi di valore** e la sezione PARTIZIONI
  NON CONTIGUE. Raggio d'azione onesto: **1 famiglia su 79** — il fenomeno è largo nel CSS,
  l'effetto sull'elemento ancorato è piccolo, e vanno detti tutti e due.
- **`.atoms/carousel-b-item`: ancora sbagliata**, `.slick-dots li` prendeva i puntini di
  *tutti* i caroselli della home (17 a 375) e misurava il `<li>` mentre le regole stanno sul
  `<button>`. Corretta in `#content-abstract-hero .slick-dots li button`. Aveva superato sia
  `--proponi` sia `--discrimina`: quest'ultimo aveva annotato «10 resi, 2 firme» leggendolo
  come *attivo/non-attivo*, ed erano **due caroselli**. *Un discriminatore che conta le
  firme non distingue due stati di un componente da due componenti che condividono una
  classe.*
- **Dipendenza d'ordine da non ri-scoprire**: l'ancora vive nella descrizione Figma, ma
  `misura_kit.mjs` la legge dai dump. La catena è
  `descrizione → figma-<page>.json → misura_kit → scatti`, e cambiare la descrizione senza
  rifare il dump di quella page non muove niente.
- **La fluidità è un'euristica su quattro campioni.** `progress-bar/item` ha dato due
  verdetti opposti in un giorno, stesso kit e stessa ancora: firma CSS identica alle
  quattro larghezze, ma la larghezza la scrive il JS in percentuale e in un'esecuzione xs e
  sm sono venute uguali **per caso** — la fluidità si spegne, la scatola entra nella firma,
  e ne esce uno scatto che nel CSS non c'è. *Una scatola che cambia fra due esecuzioni non
  è una proprietà del breakpoint.* `scatti.mjs` ora dichiara il sospetto (solo dove nemmeno
  il riflusso discrimina): **2 su 20**.

**Conto del giro**: MANCA 14 → **20**, DI TROPPO 4 → **2**, DIVERSO 14 → **5**. I due cali
sono l'artefatto dei dump troncati che se ne va; la crescita di MANCA è sana — i dump
freschi portano il kit da 66 a **83 famiglie misurabili**, perché nel frattempo erano state
scritte le ancore. Pronte da costruire, due varianti `xs | sm-md-lg` ciascuna:
`.atom/divider/separator`, `.atom/level-range/value`, e `Table/Default` **dopo** aver
spiegato il bordo 0 a xs (`.table-bordered` dichiara 1px senza media query: o la sonda
pesca un'altra tabella, o lo spegne un antenato — `CSS.getMatchedStylesForNode` prima di
costruire).

## I commenti Figma si leggono (aggiornato 18/08, atto 117)

Non dal Plugin API: stanno solo nella **REST** (`GET /v1/files/:key/comments`) e nessuno
strumento MCP li espone. Stato al 18/08: **337 commenti totali**, composti da **284 radici**
(**181 risolte**, **103 aperte**) e **53 risposte**. Le 12 radici del 18/08 sono state
proiettate sui nodi; diario: `scratchpad/commenti-figma-2026-08-18.md`.

> **Aperto non vuol dire ancora azionabile.** Nel file convivono thread correnti e thread
> storici rimasti tecnicamente aperti dopo che il design e' cambiato. Non si cancella e non
> si marca risolto in massa: prima si verifica il nodo corrente e si conserva la distinzione
> fra «da fare», «gia' corretto» e «richiesta smentita dal kit».

> **Il pin non è ancorato al componente**: `client_meta` dà `node_id` (di solito un frame di
> board) più `node_offset`. Per sapere di *cosa* parla, proietta il punto e prendi il nodo più
> piccolo che lo contiene.

> **Una variabile per modo è inerte dentro una famiglia che partiziona per variante.**
> `Card/detailed/bg` ha `breakpoint` come asse variante: tutte le varianti rendono al modo del
> contenitore, quindi rientro e filetto sono per forza override a mano — e uno dei quattro era
> sbagliato. Il kit ha **due forme** dello stesso blocco: `.panel-cards-detailed`
> (`border-sm-left`, rientro 0/24/32/32) e `.panel-cards-detailed-bg` (`border-md-left`,
> **0/0/32/32**), e il nome dell'include lo dice. Quando due carrier convivono, quello che perde
> non è ridondante: è inerte.

> **`sonda_asse.mjs` guardava il bordo su due lati** (`borderTopWidth || borderLeftWidth`): un
> bordo **solo sotto** usciva `null`. In questo kit la sottolineatura *è* la forma dell'input —
> ogni `.form-control` è `border-bottom: 1px #909194` — quindi la sonda che serve a smentire a
> mano una riga di rapporto rispondeva «nessun bordo» su tutta la famiglia dei campi. Corretta:
> quattro lati, colore per lato. Trovati così `.atom/input/OTP` **32×40** (stava 42) e il suo
> `disabled` a **2px tratteggiato #C6C6C9** (stava 1px pieno #E2E2E6).

## `hero/intro`, e cosa una variabile per modo non sa portare (06/08, atto 127)

Famiglia **12357:2958** (page Section, sezione Abstract, colonna `intro-concept`
12359:16698 con le 4 anteprime per modo): `concept` (a · a-promo · b) × `breakpoint`
(**xs | sm-md-lg**) = 6 varianti, `contenuto` come **SLOT `Advantage`** (come asse
costerebbe 30 varianti). Misure in `scratchpad/kit-misure-concept.md`, 11 pagine × 5
larghezze — **non ri-derivare**.

- **In Concept A l'immagine non occupa spazio**: da sm la sua colonna è alta **1px** e la
  sezione ha `overflow:visible`. In **Concept B** la colonna è alta davvero (`min-height`
  290/356), la riga è `align-items:stretch`, la sezione ha `overflow:hidden`. È la
  differenza strutturale fra i due concept, e **non si vede guardando l'immagine: si vede
  guardando la colonna.** A `xs` in A l'immagine sta **sopra** il testo, in B **sotto** —
  nel kit è l'ordine nel DOM (A usa `push`/`pull`), e nessuna proprietà CSS lo dice.
- **`mode-promo` non è di Concept A**: il kit lo mette su `a06` (A) *e* su `b05` (B).
- Concept A: pallone quadrato 340/375/500/526 + cerchio `bg-circle-source.png`
  (340/375/500/**530**), che è **del componente, non dell'asset**. Concept B: vincolata in
  **altezza** (270/370/470), larghezza in proporzione all'asset, ancorata in basso a −40.

> **Figma non lega `x` e `y` a una variabile.** Dove col breakpoint cambia una *posizione*
> — il pallone a −75,6/−50/−100/−100, il cerchio a +20/+40/+40/−10 — la scelta non è fra
> due carrier ma fra **6 varianti con una conversione** e **12 senza**. La conversione:
> ancorare il portatore a una `y` costante negativa (`pic-holder` −120, `circle-holder`
> −60) e far scendere il contenuto con un **padding-top per modo**, scegliendo la costante
> perché nessun offset risulti negativo. Va documentata sul componente: chi tocca quelle
> due `y` sposta l'immagine a tutti i breakpoint insieme.

> **Quello che si vede non è l'elemento: è la sua ombra.** La sagoma ellittica a xs è fatta
> di due pseudo-elementi **trasparenti** la cui unica resa è una `box-shadow` senza
> sfocatura, cioè una copia solida bianca spostata di (−90,+56) e (+180,+56). Leggendo i
> numeri dell'elemento si descrive con precisione **una figura che non c'è**, e ogni
> aritmetica costruita sopra torna e sbaglia. L'hanno chiusa lo screenshot e il
> **campionamento pixel** (`scratchpad/campiona-ellissi.mjs`): la curva è entrata in Figma
> **come vettore dai numeri misurati**, non come forma dedotta.

> **`x` e `y` del DOM valgono solo se la pagina non scorre.** Le pagine concept a xs
> rendono un'immagine larga 767 e la pagina **scorre in orizzontale**: `row.x` esce −17,
> −71, −332. Ci avevo costruito sopra «l'immagine di B è ancorata al bordo destro del
> viewport», che è falsa (è `left:12` sulla colonna). Le **larghezze** restano vere.

Corretta per strada `component/abstract/hero-heading/line-height`: **42** a xs e sm, non
36 (`28px/42px` su tre pagine, `#content-abstract h1`). Zero consumatori — ed è anche il
motivo per cui nessuno se n'era accorto.

**Chiuso il 06/08 (atto 128)**: i cinque riempimenti dello slot **esistevano già**
(`List/Default` family=check, `.building-blocks/advantage-detail-spec/{contenitore,riga,boxed}`)
— le quattro famiglie li *istanziavano*, non li contenevano. Trovati invece due difetti miei:
`.abstract-advantage` **non ha padding proprio** (0 su 11 pagine; lo porta l'utility per pagina —
`pt-3`=16, `pt-2 pt-sm-3`=8/16, `base`=niente), e **la CTA sta dentro `.abstract-advantage`**,
come cella della stessa `.row` del contenuto (`elenco`: `col-xs-12 col-md-8` lista +
`col-xs-6 col-md-4` prezzo + `col-xs-6 col-md-12` bottone).

> **Uno SLOT appena creato nasce con un fill BIANCO** — invisibile su board bianca, si vede
> solo su una sezione colorata. E **`findOne(n => n.type === 'SLOT')` trova il primo slot
> dell'albero**, che dentro una variante è `Items` del breadcrumb: lo slot si prende dal suo
> genitore. Terza, già nota e rifatta: **`resize()` congela il modo**, quindi `AUTO` va rimesso
> *dopo* la resize, mai prima.

> **Uno screenshot ridotto non è una misura di colore.** Le voci della lista sembravano blu nel
> PNG downscalato; al pixel sono `#1a1c1e`, cioè esattamente il kit. Stavo per aprire una voce
> su una famiglia sana.

**Blocco di testo allineato il 06/08 (atto 129)**: delta **±1,19 ai quattro modi, 0 a lg**.
Spaziature del kit da non ri-derivare: `h1` ha `margin-top` **24 da md** e 0 sotto; `h1` e
`.abstract-subtitle` hanno `margin-bottom` 8; `.btn-container` ha margin `16/0/8/0` a xs e
`16/0/0/0` da sm; il `.btn` porta 8/8 di margine ed è alto **36 a xs·sm, 52 da md**
(`component/button/group/responsive-size`).

> **In un contenitore `block` i margini collassano, in auto-layout no.** Il `margin-top: 24`
> dell'`h1` **esce da `.abstract`** (che non ha né padding né bordo) e sposta in giù l'intero
> blocco: nelle altezze non compare da nessuna parte. In Figma è un **padding-top sul
> contenitore** (`component/hero/heading/margin-top`, 0·0·24·24).

> **Un'anteprima per modo copre la collection che hai pinnato e mente su tutte le altre.**
> `component/abstract/subtitle/*` è letterale a xs·sm·md e a lg diventa **alias** verso
> `Typography Variant`: pinnando solo `Responsive`, a lg rendeva `default` (20/28) dove il kit
> rende `pop` (24/36). La firma dell'errore è che il delta **compare a un modo solo** — quando
> un token cambia carrier a un breakpoint, la collection di destinazione entra nel rendering
> solo lì. Tutte e 11 le pagine concept sono `display-pop`, quindi «pop» è pinnato sul **set**.

**Ritiro, non cancellazione (06/08, atto 130)**: le quattro `hero/scheda-prodotto/*` stanno
ora nella sezione **«Deprecati»** (12373:4211, page Section, in coda). Zero istanze verificate
con `getInstancesAsync` per variante — che vede i ghost — e niente di unico dentro. Un main
cancellato non si può ri-ancorare, e la library è pubblicata: «Deprecati» è la forma
reversibile della stessa decisione, e la sezione porta in testa la nota che dice perché.

> **La regola dell'ancora vale anche quando si è tentati di COSTRUIRE.** I cinque
> «riempimenti» dello slot sembrano cinque componenti; cercandone l'ancora si trova `.row` +
> `col-xs-12 col-md-8`, cioè **griglia Bootstrap**, che l'estrattore scarta apposta. Letto per
> intero dal markup: **solo due dei cinque rifluiscono** (`elenco` e `boxed`), tutti e due a md.

> **Le chiamate al Plugin API sono transazionali.** Una riga sbagliata in fondo
> (`setSectionContentsHidden`, che non esiste) ha annullato la sezione creata, il frame, la
> nota e quattro spostamenti; il rapporto dopo diceva «sezione non trovata», identico a un
> no-op. **Dopo un errore, rileggere lo stato prima di ri-eseguire.**

**Sfondi di Concept B chiusi il 07/08 (atto 132)**: `bg-color-custom-0N` **non è un colore**,
è un `background-image` SVG **4096×470** con un gradiente **verticale a due stop** (01
`#4F806B`@0→`#1479BE`@82%, 02 `#EFB936`→`#EFD601`@67%, 03 `#F4DEC7`@41%→`#F3EBEA`, 04
`#53BDEC`@10%→`#74D3F3`@52%, 05 `#E2EBEE`→`#81BBE0`, 06 `#C90E69`@38%→`#B42752`).
`background-size: cover` **mappa gli offset sull'altezza della sezione** — verificato
campionando il reso a 375 e 1200. Portati da **sei stili di paint** (i primi del file: una
variabile non sa portare un gradiente), applicabili all'istanza perché il fondo è editoriale
per pagina. `mode-light`/`mode-dark` è la collection **`Theme`**, non un asse.

> **Un alias su una property VARIANTE rende dipendente dal modo il valore di TUTTE le altre
> property di quell'istanza.** Impostata `Label Text` mentre `Size` (legato a
> `component/button/group/responsive-size`) risolve a `xs`, a md e lg la property torna al
> **default del set**: il valore è memorizzato per la variante risolta, non per l'istanza.
> Provate tre forme — `characters` sul nodo, `setProperties` dopo l'alias, alias ed etichetta
> nella stessa chiamata: tutte perdono il valore agli altri modi. Per questo `hero/intro` ha
> **tre** bande di breakpoint (`xs | sm | md-lg`, 9 varianti) con `Size` letterale: la
> struttura cambia a sm, il bottone a md, e con un carrier solo se ne perde uno.

> **I legami sui `fills` si mettono sul PAINT**, non sul nodo:
> `figma.variables.setBoundVariableForPaint(paint, 'color', v)` e poi si riassegna l'array.

> **Due asset con lo stesso ruolo apparente si distinguono per le misure, non per il nome.**
> Avevo scritto che «il background svg di Concept B è commentato via»: falso, confondevo
> `bg-color-custom-0N` (**4096×470**, usato da tutte e cinque le pagine b) con
> `.picture-pattern` (**940×470**, quello davvero commentato via).

## I template dell'intro, e cosa tiene un override (07/08, atto 134)

Direttiva dell'utente: **su CMS le casistiche di intro sono template**, quindi si
**scambiano**, non si compongono a mano; e **switchando breakpoint non si deve perdere
niente, immagini comprese**. Costruito `.building-blocks/abstract-advantage` **12415:18271**
— `template` (base · elenco · elenco-np · tabella · boxed) × `breakpoint` (xs · sm · md-lg),
15 varianti, colonna `template-advantage` **12413:40** con le 4 anteprime per modo. Nello
slot `Advantage` delle 9 varianti di `hero/intro` c'è ora un'**istanza**; il `btn-container`
fratello è sparito perché nel kit il bottone è una **cella della stessa `.row`**.

Misure dal DOM (8 pagine × 4 larghezze, `scratchpad/allineamento.json`) — non ri-derivare:
**solo `elenco` rifluisce**, a md (`col-xs-12 col-md-8` lista + `col-xs-6 col-md-4` prezzo +
`col-xs-6 col-md-12` bottone); `boxed` cambia solo la larghezza della prima cella
(`col-sm-12 col-md-10`); `base`, `elenco-np`, `tabella` sono a colonna piena. `h1` e
sottotitolo sono **`center` a xs** su tutte e undici le pagine e `start` da 768. Due
variabili nuove, **al netto del gutter** perché le celle Bootstrap misurano 12+12 in più:
`component/abstract/advantage/price-width` (163,5 · 193 · 163,4 · 202,3) e
`.../specs-max-width` (351 · 410 · 444,6 · 541,8) — frazioni di una riga **annidata** dentro
`col-sm-7`, quindi fuori da `tech/grid/width/*`.

> **La property è la garanzia, il nome è la rete.** L'esposizione di una proprietà
> **annidata** non è scriptabile (`componentPropertyReferences` accetta solo `visible`,
> `characters`, `mainComponent`). Ma un esperimento — override, scambio di variante,
> rilettura — mostra che gli override su istanze annidate **sopravvivono** al cambio di
> `breakpoint` *e* di `template` anche quando il percorso cambia: Figma li ritrova **per
> nome**. L'immagine invece si perdeva, perché `photo` stava a tre profondità diverse.
> Normalizzata a **`col-picture > pic-holder > picture > photo`** in tutte e nove (e
> `picture > circle-holder > circle` dove l'alone c'è), l'override tiene. Il modo di saperlo
> non è leggere la documentazione: è scrivere un override e scambiare la variante.

> **Un vincolo `MAX` conserva l'offset dal fondo mentre il genitore si ridimensiona, non
> mentre cresce l'ALTEZZA del nodo.** Con l'altezza legata a una variabile per modo la foto
> di Concept B cresceva verso il basso da una `y` fissa e finiva 240px sotto la colonna.
> Rimedio generale: un contenitore ad **altezza costante** (il massimo) ancorato in basso,
> con auto-layout allineato a `MAX` — il contenuto cresce verso l'alto e il fondo non si
> muove a nessun modo.

> **Il blu che nessuna proprietà del nodo dichiara è un LEGAME, non una vernice.**
> `boundVariables` di un TEXT può portare **sia** `fills` **sia** `textRangeFills`, e vince
> il secondo. Nessuna API di scrittura lo nomina: `setRangeBoundVariable` non accetta
> `fills`, `setBoundVariable('textRangeFills', …)` risponde *Unknown field*, e `setRangeFills`
> con una vernice ri-legata (costruita a mano, non `t.fills` che è un proxy in sola lettura)
> **tiene sulle istanze e viene annullata sulle main dentro un COMPONENT_SET**. Una scrittura
> che torna indietro non è un no-op: è un'altra scrittura che vince.

> **`scrollIntoView()` scorre OGNI antenato scrollabile, e `overflow:hidden` è scrollabile
> per programma.** Portare in viewport un'immagine `loading=lazy` lasciava la sezione di
> Concept B scorsa di (89, 87), e ogni offset del contenuto usciva spostato di altrettanto —
> `.container` a `dx=−71`, cioè fuori dal suo genitore. `window.scrollTo(0,0)` non basta: va
> azzerato `scrollLeft`/`scrollTop` di **ogni** nodo. Ci avevo costruito sopra una diagnosi
> da 89px inesistente.

> **Uno scarto misurato batte uno scarto visto, anche quando è l'occhio a chiedere il
> confronto.** Delle cinque differenze elencate guardando due PNG ridotti, **tre non
> esistevano**: la foto di Concept A era esatta al pixel e le altezze diverse erano contenuto
> diverso. Il controllo visivo serve a **scegliere dove misurare**, non a emettere il
> verdetto.

**Trappola nota**: clonare una variante che contiene uno **SLOT** produce un **FRAME** — le
tre `sm` di `hero/intro` avevano perso il punto d'innesto in silenzio. `createSlot()` è un
metodo del COMPONENT e restituisce un nodo **senza auto-layout e con un fill bianco**.

## Il cancello visivo eseguito (08/08) — `GATE-VISIVO.md`

Le 50 pagine × 4 bande confrontate **a scala 1** col kit renderizzato alla stessa
larghezza: 210 PNG del kit, 200 frame Figma, **575 riquadri letti su 575, 167 righe di
difetto**. Rapporti per sezione in `scratchpad/gate-visivo/`. Strumenti:
`tools/gate/scatta_pagine.mjs` (kit), `tools/gate/affianca.py` (affiancamento e taglio),
`tools/gate/misura_forma.mjs` (guardie di forma). **Gli scatti del kit non si rifanno**:
stanno in `scratchpad/kit-render/` (gitignored), lo script salta i già presenti se non gli
si passa `--rifai`, e le larghezze sono quelle di `tech/viewport/default-width`.

- **Un delta di altezza è un alibi; uno screenshot affiancato è un'accusa.** Il +1974 di
  `home` stava bene con tre cause; l'affiancamento ne ha nominate nove, fra cui due che
  nessun numero poteva suggerire (un'intestazione stampata due volte, un **pannello di
  login al posto del riepilogo conto** su `conti` e `carte`).
- **Le due guardie di forma vanno misurate su ENTRAMBI i lati, e il kit va misurato per
  primo.** Il kit le passa **50 su 50** (numero di `<img>` e di blocchi `main > .content`
  costante sulle quattro bande): è questo che rende ogni varianza in Figma **un difetto per
  costruzione**, senza sapere quale immagine sia quella giusta. Figma: 15 pagine variano di
  immagini, 1 di blocchi. ⚠ Il confronto **assoluto** kit-contro-Figma invece non vale (le
  `ico-*.png` sono `<img>` di qua e istanze vettoriali di là).
- **Sette pagine su quindici sbagliano di esattamente 1 a xs**: è una firma, non sette
  casi, e prima di chiamarla deriva va cercato il vincolo che la produrrebbe di proposito
  (la sagoma di Concept A a xs è un vettore, da sm un asset). Aperta, non decisa.
- **`get_screenshot` restituisce un URL**, quindi il frame Figma si porta su disco e si
  affianca al kit **in locale, a scala 1**. Un `maxDimension` più grande del naturale **non
  ingrandisce**. E `original_height` **non** è l'altezza del frame: su `a01 lg` la metadata
  dice 2013 e il render 2157 — la prima misura la scatola, il secondo ciò che si vede.
- **`get_metadata` su una page grande sfonda il limite di token** e viene salvato su file:
  si legge da lì con un parser, non si ri-chiede più piccolo.
- **Sei agenti in parallelo saturano il rate limit di `get_screenshot`**: 107 file su 200 e
  poi tutti morti insieme. Il resto è arrivato in lotti da 8 serializzati. *Il parallelismo
  su un'API con quota è una scelta di throughput, non un'ottimizzazione gratuita.*
- **Divisione del lavoro fra modelli, per conseguenza dell'errore e non per difficoltà
  percepita**: lo scarico dei PNG è meccanico e uno sbaglio si vede subito (il file manca)
  → Haiku; il confronto visivo entra nel rapporto e ci resta → Sonnet.
- **Il cancello dice dove misurare, non che cosa correggere.** Ogni rapporto tiene una
  sezione «da verificare misurando», e due voci restano ambigue *per lo strumento*: il
  «torna su» (`position: fixed`, in uno screenshot a pagina intera compare una volta sola)
  e l'embed YouTube (senza rete non disegna nulla). Si guardano sul nodo, non sul PNG.

## `boundVariables` non ha i nomi aggregati (08/08) — `TOKEN-LAYOUT.md`

Figma memorizza il legame sotto **`topLeftRadius`…`bottomRightRadius`** e
**`strokeTopWeight`…`strokeRightWeight`**, mai sotto `cornerRadius`/`strokeWeight`.
`setBoundVariable('cornerRadius', v)` **scrive** (tutti e quattro gli angoli) ma il nome
aggregato **non esiste in lettura**. Costo reale: un censimento ha contato come
«letterale» ogni nodo già legato (21.390 invece di ~420), e la guardia «salta se già
legato» non è mai scattata → **2.072 nodi ri-legati**, alcuni sopra un token diverso.

> **Una verifica che confronta la quantità che il metodo conserva non può fallire, quindi
> non è una verifica.** Controllavo `n[prop] === atteso`, cioè il **valore** — ma i
> bersagli erano scelti *per valore* e legati a un token che vale lo stesso numero: quel
> confronto tornava identico sia col legame sia col no-op. Quella giusta era contare
> `boundVariables[campo]`, e in chiamata pulita ha detto **zero**.

> **«Stampa lo stato di partenza» non è igiene, è l'undo.** L'unico nodo ripristinabile in
> una riga è stato quello della prova chirurgica, perché aveva stampato il suo
> `boundVariables` *prima* di scrivere. Gli altri 2.072 no.

- **Due terzi dei «letterali» non disegnano niente**: Figma mette `strokeWeight = 1` di
  default su ogni frame, `strokes` vuoto compreso (6.607 su Containment, 3.940 su Section).
  Si misura l'effettivo, non il dichiarato.
- **La regola che disambigua un valore con più token candidati è il TIER, non il numero**:
  fra i candidati vince il **semantico** — mai un primitivo, mai il token di un *altro*
  componente. Dove il semantico non esiste (`radius 32·5·30·3`, `stroke 1.5·3`) **non si
  lega niente**: è un buco da colmare, e un legame inventato lo nasconde.
- **Un token responsive si è salvato da solo, per accidente**: `component/main/radius` vale
  `xs=0`, e i main rendono al modo di default della collection (`xs`), quindi il filtro
  «valore ≠ 0» l'ha escluso. Vale come meccanismo, non come merito.
- **Le spaziature (padding/gap) sì che sono letterali davvero** — 2.162 su Section, 1.558 su
  Containment, e lì `boundVariables` usa il nome proprio, quindi il conteggio regge. Ma
  **non sono automatizzabili**: `itemSpacing=16` ha quattro candidati e la scelta dipende
  dal **ruolo**. Si fa per famiglia, misurando il kit.
- **Le pagine d'esempio sono pulite**: 272 letterali su 222 frame grezzi (gutter della
  tavola) e **zero override numerici sulle istanze**. Ogni letterale che si vede reso su una
  pagina viene dal main: si corregge un tier più giù, e vale per tutte le 200 bande insieme.

## Il censimento sulla composizione non è quello sui componenti (08/08)

Direttiva dell'utente: **è facendo la verifica visiva accurata sulle pagine d'esempio
che si trovano gli errori sia nei template sia nei pezzetti che li compongono.**
Confermata in numeri nello stesso giro: il censimento delle ombre tagliate dal
`clipsContent` dà **5 casi sui set** e **783 su 942 sulle pagine composte**. Stessa
libreria, stessa sonda: cambia l'albero. Nel set il contesto di ritaglio è la
variante, nella pagina è il contenitore di composizione.

- **`clipsContent` ritaglia anche l'OMBRA**; in CSS righe e colonne non hanno
  `overflow`. Misurato dal DOM su 3 pagine: `.row` `visible` **282/282**, `col-*`
  **403/403**, `.container` · `.panel` · `.main-pills-wrap` · `main > .content`
  sempre visible. Nel kit ritagliano **solo** `<main>` e `.slick-list` — *non*
  `.slick-track`. Corretti **1.384** frame, **783 → 732**, verificato sul render.
- **Il locus sbagliato si riconosce da un delta nullo.** Corretti prima i 21 frame di
  griglia sui *main*: le pagine sono rimaste **783 → 783**. Non un no-op — la prova
  che quei frame non erano quelli.
- **Il contenuto di uno SLOT autorato sulla page si indirizza col percorso
  dell'istanza (`I…;…`).** Un censimento che ragiona «sta dentro un'istanza ⇒ viene
  dal main» lo attribuisce al tier sbagliato: il mio diceva «1703 dentro istanze, 0
  grezzi» ed erano tutti di pagina.
- **Il ritaglio cascata**: tolto dai `row`/`col-`, il taglio sale al primo antenato
  che ritaglia (`Contenuto` da 60 a **587**). Non è un difetto nuovo, è lo stesso che
  diventa visibile — e lì *non* va tolto, perché nel kit `<main>` ritaglia davvero.
- **La guardia «non ogni ritaglio è un difetto» ha lavorato**: 78 nodi lasciati stare
  perché a sbordare è un **figlio**, non l'ombra — e sono le piste dei caroselli, dove
  i vetrini sbordano per contratto.

## La riconciliazione delle 50 pagine, eseguita (08/08) — `scratchpad/riconciliazione/`

Chiuso il passo 1 lasciato dalla sessione `login` («le mains sono cresciute di 2 con la
ricetta della superficie, ho riconciliato solo `login`»). Giro `FIXED → AUTO` dal basso
verso l'alto su **~18.800 frame** auto-layout, su tutti i **164 frame di pagina**.
Esito: **148 fermi, 16 mossi, tutti in accorciamento, tutti multipli di 24** (somma
−3048), concentrati su **cinque pagine**: `brand` (−912 a sm e md), `gamma`,
`cerca-risultati`, `menu`, `scheda-default`. Tabella, prove e comandi nel
[`RAPPORTO.md`](scratchpad/riconciliazione/RAPPORTO.md); baseline e stato finale nei due
TSV accanto — **il baseline è l'undo**.

> **Il rilevatore che ha funzionato non misura niente: scrive e guarda se qualcosa si
> muove.** Tre censimenti di «geometria stantia» sono falliti prima, e tutti e tre perché
> misuravano una quantità che dipende da altro: l'altezza naturale contro la dichiarata
> (un figlio `FILL` o `SPACE_BETWEEN` la rende priva di senso), la stessa sul solo asse
> verticale (una cella Bootstrap **fissa per scelta** non è stantia), l'istanza contro il
> main (**i main rendono al modo di default della collection**, quindi metà delle
> differenze sono responsive). Ogni volta il controllo — `login`, già riconciliata — ha
> smentito il rilevatore prima che producesse una lista di lavori.

> **Due pagine su cinquanta non sono un campione, sono un aneddoto.** Le prime due
> provate (259 frame) non si sono mosse di un pixel e stavo per dichiarare l'intero passo
> un no-op: le cinque con gioco vero erano altre. *Quando eseguire è meccanico e sbagliare
> la dichiarazione lascia una voce falsa nelle consegne, si esegue tutto e si riporta il
> delta.*

> **Scrivere dentro un'istanza annidata rigenera gli id dei fratelli.** Una lista di
> riferimenti raccolta in anticipo fa fallire la chiamata a metà (e `use_figma` è
> transazionale: non applica nulla). Si risolve l'id **a ogni passo** con
> `getNodeByIdAsync` e si contano i mancanti: ~530 su 18.800.

> **Il residuo di coerenza dopo il giro è esattamente 2, sempre su nodi `wrap`**: è il
> bordo 1+1 di `strokesIncludedInLayout`, non un difetto. Una formula di «altezza
> naturale» che non somma lo stroke lo segnala per sempre.

Voce nuova aperta di passaggio: **`.atom/top-menu-item` sborda di 7,5px sul main**
(Navigation, `label-wrap` 3076:9578, alto **31** dove il kit dà `16/32`), su tutte le
varianti e quindi su tutte e 50 le pagine. Rilievo, non ancora diagnosi: manca la misura
kit-side.

## Schermata `banner` — altezze a delta 0 alle quattro bande (08/08)

Secondo giro del ciclo per schermata, dopo `login`. Scelta **con la misura**: fra le
pagine piccole aperte era la più vicina al kit. Dettaglio in
[`scratchpad/schermata-banner.md`](scratchpad/schermata-banner.md).

Fatti del kit da non ri-derivare: `banner` ha **due soli blocchi** `main > .content`;
**header e footer combaciano al pixel** alle quattro bande, quindi tutto il difetto sta in
`main`; documento 1008 · 793 · 866 · 866. Il secondo blocco è
`.row-space margin-top + .main-pills`, perché il `margin-bottom` delle pillole
(16·24·32·32) e quello negativo di `.row-fix` **si annullano esattamente** → 74 · 90 · 98
· 98. `.row-space` è `margin-top` **16 · 16 · 24 · 24** (`core.css:7791`, `:12709`,
`:13600`) ed è **un'utility di 53 file**, non un fatto di questa pagina.

Corretto legando `paddingTop` a **`component/main/row-space/margin-top`** (esisteva già,
25 consumatori, tutti sullo stesso tipo di nodo): blocco 2 a **delta 0 su quattro bande**.

**Secondo giro, l'hero: `banner` è a 793 · 866 · 866 esatti come il kit a sm · md · lg, e a
−50 a xs.** L'hero del kit, con la slide fissata: `.content-wrap` **628 · 405 · 470 · 470**,
`+6` slide `+30` margine carosello `+1` controls = **665 · 442 · 507 · 507**. La costante
**37** era già modellata in Figma; sbagliata era solo la scatola, letterale `FIXED` e
**uguale a sm, md e lg**. Il main `hero-homepage` è condiviso da **cinque pagine** — `home`,
`banner`, `landing`, `premium`, `milano-cortina` — e **tutte e cinque hanno lo stesso hero
nel kit** (`hero-h-scroll` + `#content-abstract-hero`), quindi la correzione va lì: `home` a
xs è cresciuta di +49, nella stessa direzione. Il residuo di xs è **un nodo solo**, la
colonna di testo (Figma 260, kit **310** = blocco 215 + margini auto 47,5×2).

> **Prima di modellare una spaziatura, chiedi chi la porta già.** Non c'era niente da
> progettare: il token esisteva, e 25 nodi lo usavano nella stessa identica forma. Il
> lavoro era **trovare il precedente**, non inventare il modello.

> **L'hero di `banner` è un carosello in autoplay, e la slide attiva cambia fra una misura
> e l'altra.** A 414 esce `mode-light` con `.container`, a 768 `mode-dark` con
> `.container-fluid`: **sono slide diverse, non una risposta al breakpoint**. Fissandola con
> `slick('slickPause')` + `slick('slickGoTo', 0, true)`, la slide 0 è `mode-dark` a tutte e
> quattro le larghezze. Sonda: `scratchpad/riconciliazione/hero-kit.mjs`.

> **Il valore giusto e il token giusto sono due domande diverse.** Il margine fra hero e
> blocco successivo è **16 costante**, non il ritmo `.content` di
> `component/main/section/margin-bottom` (16/24/32/32): a vincere per specificità è la
> regola **ID** `#content-abstract-hero { margin-bottom: 16px }`, senza media query —
> trovata con `CSS.getMatchedStylesForNode`, perché nessun grep su `.content-multiwrap` la
> mostrava. A xs i due token danno **lo stesso 16**: verificare a una banda sola avrebbe
> confermato quello sbagliato. Creato `Component:abstract/hero/margin-bottom` = 16.

> **Un cappio `FILL` dentro `HUG` congela l'altezza e assorbe le scritture in silenzio.**
> A xs il `container` dell'hero era `V:FILL` dentro una radice `V:HUG`: padding e gap nuovi
> arrivavano all'istanza senza muovere un pixel. Messo il `container` a `HUG`, l'altezza si
> è sbloccata. *Se una scrittura arriva e la geometria non si muove, guarda la coppia di
> sizing prima di sospettare la propagazione.*

> **Tre misure concordi non si validano a vicenda se condividono il PROTOCOLLO.** Il blocco
> di testo dell'hero dava 274 senza scroll e 215 con scroll; ripetuto tre volte con lo
> stesso protocollo dava 215 tre volte, e sembrava stabilità. **Lo scroll collassa la CTA**
> (`.btn-container` e `.btn` a 0, `opacity: 1`, nessun transform, nessuno stile inline): uno
> stato transitorio, non la resa. Il controllo non è ripetere, è **cambiare una variabile
> alla volta**. Protocollo giusto per questo kit: `loading = eager` via `addInitScript`
> **prima del parse** (le pigre caricano senza entrare in viewport) e **niente scroll**.

> **A xs l'altezza della colonna di testo dell'hero è DICHIARATA, non derivata**:
> `#content-abstract-hero .hero-h-scroll .abstract-wrap:first-of-type { display:flex;
> height:310px }` sotto `@media (max-width:767px)`; da sm la stessa regola vale `height:auto`
> e la colonna è content-driven (302 · 334 · 358). Nessuna aritmetica poteva trovarlo — il
> blocco interno è 274 e i margini `auto` valgono 18+18. Modellato con
> `Component:abstract/hero/text-column-height` = 310 + `primaryAxisAlignItems: CENTER`.

> **La stessa proprietà va allineata due volte, sul main e sull'istanza** — successo tre
> volte in questa sola schermata (altezza hero, sizing xs, altezza colonna). *Quando una
> scrittura sul main non muove la pagina, il nodo che comanda è l'istanza.*

> **Un blocco può chiudere in altezza ed essere sbagliato in larghezza.** Nel blocco 2 le
> pillole sono **più larghe del loro contenitore** (1164 dentro 946 a lg), `col-md-10` è
> applicato già a sm dove il kit lo fa partire da 992, e `content-wrap (wizard)` è FIXED
> 1200 a ogni banda. Nessuno di questi cambia l'altezza — *un'incoerenza fra genitore e
> figlio non ha bisogno del kit per essere un difetto.*

**Esito: altezze 1008 · 793 · 866 · 866 (il kit al pixel), larghezze delle pillole
390 · 720 · 779 · 946 e push 0 · 0 · 80 · 97, conteggio immagini 2 · 2 · 2 · 2.**

> **Una classe Bootstrap con l'infisso di breakpoint è un alias per modo, non una serie di
> numeri.** `col-md-10 col-md-push-1` era modellata come se si applicasse a tutte le bande:
> larghezza su `tech/grid/width/content/col-10` (615/596/**779**/**946**) e scostamento su
> `container/col-1` (62/62/**80**/**97**). **A md e lg erano già giusti** — il difetto era
> solo *dove* si applicavano, e un controllo fatto a lg li avrebbe promossi entrambi. Create
> `tech/grid/width/content/col-md-10` (alias `col-12` a xs·sm, `col-10` da md) e
> `tech/grid/width/container/col-md-push-1` (0 a xs·sm, `col-1` da md): **nessun numero
> nuovo**, quindi seguono da sole le ribasature della griglia. `col-md-10` va usata come
> **`maxWidth` su una colonna `FILL`**, mai come larghezza fissa.

> **La regola dell'ancora vale anche sui nodi, non solo sulle famiglie.** I due riempimenti
> immagine in più a xs erano frame `controls` con dentro un `RECTANGLE " 2024"` 68×52 in
> `CROP` (più grande del contenitore, stesso `imageHash`, solo nella variante xs, duplicati
> di `.atoms/carousel-arrows`). Nel kit le frecce **non si rendono affatto**:
> `.hero-h-scroll-controls` misura **0 e 1** a tutte e quattro le larghezze, e l'unico
> controllo reso è `button.slick-autoplay-toggle-button`.

⚠ **`banner` non è ancora chiusa** — il cancello per schermata ha sei controlli. Restano:
`bg-pattern-abstract-04`, che Figma dipinge **940×470** (la misura di `.picture-pattern`,
che `ASSET-GRAFICI.md` dà per **commentato via**) mentre nel kit l'`<img>` rende **0×0**;
il contenuto della colonna di testo a xs (Figma 260 contro 274, invisibile all'altezza
perché la colonna è fissa a 310); e l'**affiancamento a scala 1**.

## Le ombre: un frame che non ritaglia indebolisce la propria (08/08) — `scratchpad/ombre-censimento.md`

Rilievo dell'utente su `login` («il pannello di destra ha un'ombra più vistosa»). Il
confronto da fare non era Figma-contro-kit ma **i due pannelli fra loro**: sul bordo destro
il sinistro dava **1px** di ombra piena, il destro **5**, e il kit **5** su entrambi. Non era
il destro a essere troppo forte, era il sinistro a essere spento.

> **In Figma un frame con `clipsContent: false` rende la PROPRIA ombra come se lo `spread`
> fosse 0.** Le due pillole erano identiche campo per campo — stesso stile, stessi valori
> risolti, stessi `fills`/`strokes`/`strokeAlign`/raggio/`opacity`, stesso
> `showShadowBehindNode: false` — e differivano **solo** per `clipsContent`. Esperimento
> controllato, una variabile alla volta: messo `true` il profilo diventa identico al kit,
> rimesso `false` torna spento.

> **`showShadowBehindNode` non c'entra**: provato a metterlo `true` sullo stile, il render è
> **identico al byte**. Ipotesi smentita dalla misura e annullata. ⚠ Scrivendo
> `style.effects = …` i **legami a variabile sopravvivono** (`color`, `spread`, `radius`,
> `offsetX`, `offsetY`) — ma `style.effects` legge i valori **grezzi** (spread 0!), non quelli
> risolti: non usarli per giudicare.

> **Un censimento delle ombre fatto sui VALORI non trova questa classe.** Tutti i nodi hanno
> lo stile giusto e i numeri giusti: la differenza è in una proprietà del **frame**. È il
> gemello del `clipsContent` che tagliava le ombre *altrui* (atto delle 1.384 griglie) — qui
> il frame indebolisce **la propria**, e per questo il giro precedente l'aveva mancata.

**Chiuso**: ritaglio attivato con la guardia *«solo dove nessun discendente sborda davvero»* —
**68 nodi**, Pagine di esempio **88 → 12** e Containment **20 → 3**; i 15 rimasti sono `wrap`
con un'`image` che sborda, e vanno lasciati. Correggere i **main** su Containment ha propagato
alle istanze: il calo è più grande dei nodi toccati a mano. Su `login` lo scarto contro il kit
sulle fasce d'ombra passa da **48.439 a 3.322**.

**Il colore**: `color/transparent/dark/1` è ora **`rgba(0,0,0,.05)`**, come il kit dichiara
(decisione dell'utente: *conta il kit*). Residuo dichiarato: la banda piena rende **242 in
Figma contro 243 nel kit**, perché `255 × 0,95 = 242,25` e i due rasterizzatori arrotondano il
5% diversamente — il vecchio `rgba(26,28,30,.05)` rendeva 243 e combaciava col pixel ma non
con la dichiarazione. La ragione sta nella **descrizione del token**, così non si riapre.

> **Quando resa e dichiarazione divergono, nessuna misura può decidere: è una scelta.** Il
> compito della misura è rendere visibile il costo (qui: 1 livello su 255, e lo scarto che
> passa da 3.322 a 9.465), non prendere la decisione al posto di chi possiede il sistema.

## `banner` affiancata alle quattro bande (09/08) — `scratchpad/schermata-banner.md`

Blocchi 8x8 diversi (`tools/gate/blocchi.py`): **31,8 / 29,7 / 28,8 / 21,3 % → 9,62 / 6,85 /
4,96 / 4,92 %**, altezze 1008 · 793 · 866 · 866 e immagini 2 · 2 · 2 · 2.

> **Uno scatto del kit che non è riproducibile non è una misura.** Le bollicine di
> `.animation-objgroup` girano `infinite` e l'hero è uno slick in autoplay: confrontare quel
> PNG con un file di design statico misura il caso. `scatta_pagine.mjs --fermo` spegne
> animazioni e transizioni e fissa il carosello sulla slide 0 **verificandolo** (a riposo le
> bollicine stanno a `bottom: -180px`, fuori dalla banda). Due trappole d'ordine: slick torna
> alla slide 0 ascoltando la fine della transizione, quindi **prima il carosello e poi
> `transition: none`**; e lo **scroll muove `hero-h-scroll`**, quindi `loading = eager` via
> `addInitScript` e niente scroll.

Fatti dell'hero da non ri-derivare: `.content-wrap` ha `p 16/32` (senza, la colonna di testo
si centra nella banda intera e scende di `(32−16)/2` = 8 a ogni banda); il `.btn` è **52 da
md**; `picture` e `.picture-pattern` sono assoluti **sulla banda**, non sulla colonna (a xs
ancorati al fondo), col pattern al bordo esterno della colonna e la foto a quello interno
(+12); la partizione della foto è **`xs | sm-md | lg`**.

> **Un `background-size: auto <altezza>` disegna meno del suo box.** `.picture-pattern` è
> 940×470 in un box 940: a sm l'altezza scende a 405 e l'inchiostro diventa **810×405**
> ancorato a sinistra. Modellarlo come un rettangolo 940 pieno riempie 130px che nel kit sono
> vuoti.

**Header, per conseguenza** (il cancello non conosce confini di famiglia, e queste valgono per
tutte e 50 le pagine): i padding delle due righe erano **scambiati** — il kit dà alla fedbar
12 a sinistra e 6 a destra, alla navbar 6/6; il gutter fra le voci è **8**, non 4; la voce di
fedbar usava lo stile **dei bottoni** (interlinea 46 contro `16/26`), ed è quello il difetto
dietro i **7,5px di sbordamento** di `.atom/top-menu-item` rilevati il 08/08 e rimasti senza
diagnosi; il bottone Menu passa alla forma estesa **a sm** e non a md, quindi gli servono
token propri (`component/header/main/show-{collapsed,extended}-menu`) invece di condividere
quelli della fedbar; a xs l'icona del menu è **24×32 senza padding**; il token
`header/search/padding-right` = 10 esisteva **e non era applicato al main**.

> **Un giro `FIXED → AUTO → FIXED` è sicuro su un asse solo.** Aggiungendo
> `counterAxisSizingMode` alla ricetta di riconciliazione ho cancellato l'altezza dei container:
> su un frame orizzontale il counter axis **è** l'altezza, passare per `AUTO` perde il valore
> memorizzato e il ritorno a `FIXED` congela quello huggato. Cinque varianti d'header e quattro
> pagine scese di 8 e 20 pixel. *Il round-trip ricalcola l'asse che stai sbloccando e cancella
> quello che non stai guardando.*

Residui dichiarati: il logo «Crescere sostenibili» del footer è un **segnaposto già dichiarato
nel nome del nodo**; l'**icona pausa** del carosello è piena nel kit e la library ne ha una
sola, contornata (`dettaglio/057a-pause-m`) — buco di library da segnalare, non da ridisegnare;
il titolo dell'hero accende blocchi per **hinting**, non per geometria.

## Chiaro e scuro dell'hero, e gli asset dal documento (09/08)

Le slide del carosello sono `mode-light` o `mode-dark` **a seconda dello sfondo** (direttiva
utente). In Figma **non è un asse**: è il modo della collection `Theme`, e i token combaciano
col kit — `text` `#1A1C1E`/`#FFFFFF`, `display/border-translucent` nero/bianco al 50 %,
`interaction/background` + `interaction/label-on-fill` per la CTA. Nel kit di `banner` le
cinque slide sono **dark · light · dark · light · light**. Anteprima dei due modi:
`anteprima — chiaro e scuro` **12982:38** (page Section, sezione Abstract).

> **Un legame sbagliato che rende giusto è invisibile finché non cambi il modo.** Titolo e nota
> erano legati a `color/text/inverted` (bianco fisso in `Semantic`) invece che a `Theme/text`:
> siccome tutte e 24 le istanze vive sono `dark` — tutte e cinque le pagine mostrano la slide 0
> — il difetto non produceva **nessuna** differenza di pixel. Si vede solo chiedendo al
> componente una cosa che nessun consumatore gli chiedeva ancora.

> **Il nome del file dichiara il gradiente**: `bg-gradient-<stop1>-<stop2>.svg`, e i due stop
> del fondo della slide 0 in Figma sono esattamente `#7f00d9@14%` → `#580097@91%`. Conferma
> indipendente che i sei stili `component/hero/concept-b/bg-0N` e i `bg-color-custom-0N` sono
> la stessa famiglia.

Per **dimensioni e posizionamento delle immagini la fonte è `ASSET-GRAFICI.md`**, non il DOM
(direttiva utente). Concept B — e il Banner Carousel *è* Concept B in sequenza — dichiara
quattro asset: soggetto XS `767×270` focus alto-centro `345×243` a X 204 Y 0; MD `580×470`
focus alto-sinistra `394×435` a X 0 Y 0; LG `580 (min) – 940 (max) × 470` focus alto-sinistra
`404×448` a X 0 Y 0; background `4096×470` svg. Le misure di Figma coincidono con documento e
DOM; la specifica ora sta **nella descrizione dei quattro main**, dove prima non c'era.

## Le due sonde mentivano, e il ciclo per schermata riparte da qui (12/08)

Base di misura e classifica in **`scratchpad/ciclo-schermate/`**; `tools/gate/classifica.py`
ordina le 50 schermate per distanza dal kit ed e' il modo di **sceglierne** una. Chiuse:
`login`, `banner`, **`form-02`** (tutte e tre a delta 0 o 1). Aperta e documentata:
`form-01` (`scratchpad/schermata-form-01.md`).

**Tre difetti erano negli strumenti, e tutti e tre producevano numeri plausibili.**

- **`scrollHeight` si aggancia all'altezza del viewport.** Con la finestra a 1000, ogni
  pagina piu' corta di 1000 misurava **1000**: `banner` dava `1008·1000·1000·1000` dove il
  kit rende `1008·793·866·866`. Costante fra le bande, cioe' indistinguibile da una pagina
  che non rifluisce. Il fondo vero e' il bordo inferiore piu' basso fra i figli del `body`.
- **`loading="lazy"` non si forza ridefinendo la proprieta'.** Il browser legge
  l'**attributo**; `Object.defineProperty(HTMLImageElement.prototype,'loading',…)` fa solo
  mentire chi lo interroga. Prova: stesso include di footer, `form-02` (alta 1161) rende il
  logo e misura **265**, `form-01` (alta 2598) lo rende **0x0** e misura **240**. Rimedio in
  `tools/gate/eager.mjs` (MutationObserver a document_start + `attendiImmagini()` che si
  **rifiuta** se resta un `naturalWidth === 0`). Rifatta la base: `home` 6203 → **6683**,
  `scheda-default` 15470 → **16254**.
- **`blocchi.py` faceva `convert('RGB')`, e la trasparenza diventa NERA.** Chromium
  appiattisce gia' su bianco, quindi il difetto e' **asimmetrico** e mente da un lato solo.

> **Un protocollo che non puo' fallire non e' un protocollo.** Tutte e tre le sonde
> «verificavano» qualcosa che non poteva contraddirle. Ogni misura del kit ora porta una
> guardia che restituisce l'elenco di cio' che ha saltato.

**Fatti del kit da non ri-derivare.**

- **Il fondo della pagina e' `#FDFDFD`** (`core.css:7544`, `body`, senza media query), non
  bianco. In Figma 148 frame erano bianchi legati a `color/display/surface/default`, 44
  senza fondo (tutta Form e tutta MyPoste, dove passava la tela scura) e 8 corretti — ed
  erano `banner` e `login`, le uniche due gia' passate dal cancello. Creato
  **`color/display/surface/page`** (`13209:38`, alias di `color/gray/99`), legato sui 200.
  *`surface/default` sul corpo del documento e' un errore di RUOLO, non di valore: nessun
  censimento sui letterali lo trova, perche' il legame c'era ed era sbagliato.*
- **`main-pills` ha TRE forme, e Figma ne modella due** (rimisurato il 15/08 dal DOM su
  `menu`, `banner` e `ui-elements-applicative-components`, 4 larghezze, contenitore e wrap
  separatamente — questa tabella sostituisce la versione precedente, che era sbagliata):

  | forma | fondo/bordo | padding del **wrap** | raggio |
  |---|---|---|---|
  | `.main-pills` | da sm bianco + 1px `#f3f3f3`; a xs bordo `#e2e2e6` senza ombra (`:13349`) | 16 xs / 24 sm+ | 8 |
  | `.main-pills-xs-basic` (`:13360`) | **niente a xs**, da sm come sopra | **16/0** a xs, 24 da sm | 8 |
  | `.main-pills-basic` (`:9529`) | **niente, a tutte le bande** | **0, a tutte** | 8 |

  Il padding sta sul **wrap**, il raggio e il fondo sul **contenitore**: Figma li fonde in
  un nodo solo, ed e' corretto. `tone=default` ha fondo bianco gia' a xs, quindi e'
  `.main-pills` semplice — **non** `xs-basic`, come diceva la nota vecchia.
- ~~`tone=basic` ha padding 0 e raggio 0 mentre il kit tiene padding e raggio 8~~
  **CHIUSA il 15/08, e diceva due cose di cui una sola vera.** Il padding 0 di `basic` e'
  **giusto** — `.main-pills-basic` azzera davvero il padding del wrap a tutte le bande. Il
  raggio no: il kit lo tiene a **8** su tutte e tre le forme, perche' sta sul contenitore
  esterno che `basic` non tocca. Corretto sulle 4 varianti, legato a `radius/default`.
- ~~`.main-pills-xs-basic` non ha rappresentazione~~ **COSTRUITA il 15/08**: `tone` ha ora
  quattro valori (`default · accent · basic · xs-basic`), 16 varianti. La riga di mezzo a
  xs ha padding `16/0` e niente fondo, da sm e' identica a `default`. Col separatore
  spostato sopra: nel markup del kit `separator` compare **due volte in tutto e sempre su
  `.main-pills-xs-basic`**, mai su `.main-pills-basic`, mentre in Figma il nodo stava sulla
  seconda. *Leggere il CSS dice cosa e' POSSIBILE, non cosa il kit RENDE: la regola
  dell'ancora vale sulle combinazioni di classe come sulle famiglie.*
- ⚠ **Debito introdotto costruendola, e va saputo prima di ripetere l'operazione**: il set
  dichiara ora **otto** property `Content` invece di quattro. `clone()` su una variante
  **degrada lo SLOT a FRAME** — provato in chiamata controllata: il COMPONENT sopravvive, lo
  slot no, e il clone perde anche i `componentPropertyReferences` dei figli — quindi ogni
  variante nuova ha bisogno di `createSlot()`, e ogni slot creato porta un id di property
  nuovo. **Dal Plugin API non c'e' modo di far condividere una property SLOT fra varianti
  costruite a mano.** Costo a runtime: nessuno (un'istanza risolve una variante sola, quindi
  `getSlot` non e' mai ambiguo); costo di lettura: il pannello mostra `Content` quattro
  volte. **E' cosi' che nasce il difetto gia' segnalato su `hero-homepage`** (`Pillole` x4,
  `Slide` x3): non da disattenzione, ma dall'unico modo che l'API offre.
- **`hero-homepage`**: i quattro main avevano quattro ricette di layout. Unificata —
  `Slide` nel flusso + `paddingBottom: 37` (la costante del kit) + carosello **`ABSOLUTE`**
  ancorato `MIN/MAX` — e le altezze sono uscite da se' a `665·442·507·507`. La pausa sta a
  `x = 12·20·42·91` (`core.css:7302`, poi `calc(50% - 364|470|576px)`), i puntini a
  `bordo del contenuto + 38`.

**Tre trappole API nuove.**

- **`layoutPositioning` non e' sovrascrivibile su un'istanza** (*«cannot be overridden in an
  instance: stack-positioning»*). Un figlio che resta `AUTO` dopo che il main e' passato ad
  `ABSOLUTE` non e' un override da togliere: **e' un altro main**.
- **`getInstancesAsync()` conta due volte lo stesso nodo** quando vive nello slot di
  un'istanza: lo elenca col suo id proprio *e* col percorso `I…;…`. «Otto istanze» erano
  quattro pagine.
- **`setProperties({tone:…})` non perde il contenuto dello SLOT**: verificato prima e dopo
  su quattro pillole con contenuto autorato.

> **Un censimento che accusa un terzo della popolazione sta descrivendo il suo predicato,
> non il file.** «Il primo figlio dell'header e' la fedbar» dava 62 anomali sui 200 frame:
> **61 erano falsi positivi** (meta' delle pagine la fedbar non ce l'ha). Il valore del
> censimento non e' stato trovare i 62, e' stato ridurli a 1.

> **Un delta piccolo non e' una schermata quasi giusta: e' una schermata di cui non sai
> niente.** `form-01` a xs stava a **+4** e sembrava chiusa; tolte due cose che il CSS
> dichiara, e' andata a **−80**. Il +4 era la somma di +32 di margine, +4 di bordi, +50 di
> testo che andava a capo per 32px di larghezza mancanti e −80 di contenuto assente. Il
> controllo che li separa e' il confronto **blocco per blocco**, non quello di pagina.

## Schermata `approfondimento` chiusa (12/08) — e la tabella che non si lascia misurare

Quinta schermata chiusa: Σ|Δ| **1** (il breadcrumb a md, causa gia' scritta), blocchi 8x8
**14,3 / 9,7 / 14,9 / 7,9 %**, passo 5 letto regione per regione alle quattro bande — ogni
residuo e' antialiasing di testo o il marchio remoto. Dettaglio in
`scratchpad/schermata-approfondimento.md`.

**Tre fatti API da non ri-scoprire.**

- **La larghezza di un FRAME che appartiene alla struttura interna di un'istanza non e'
  sovrascrivibile.** `resize()` e `resizeWithoutConstraints()` sono **no-op silenziosi** —
  la rilettura immediata restituisce il valore del main, senza errore — e
  `minWidth`/`maxWidth` rispondono *«This property cannot be overridden in an instance:
  min-size»*. L'unica leva e' `layoutSizingHorizontal` (cioe' `layoutGrow`/`layoutAlign`).
  Le **istanze** invece si ridimensionano: la differenza e' il tipo di nodo, non la
  profondita'.
- **Figma divide lo spazio libero fra i figli `FILL` in parti UGUALI, e butta via le basi.**
  Provato: due celle portate a 370,2 e 429,8 e poi a `FILL` escono **400,5 e 400,5**. Una
  proporzione — che e' cio' che fa `table-layout: auto` — non e' esprimibile con
  l'auto-layout. Il carrier che resta e' una **variabile per modo** legata alla `width`.
- **Dopo una scrittura la camminata dell'albero e' stantia, ma gli id sono buoni.** Leggere
  `componentProperties` o `mainComponent` su un nodo trovato camminando *prima* della
  scrittura fallisce con «Node with id … not found»; ricamminare da una radice appena
  ri-fetchata e **ri-risolvere con `getNodeByIdAsync(nodo.id)`** funziona. Eccezione:
  `setProperties` che cambia una **variante** cambia l'id del nodo — quello non si rilegge,
  si ricammina. Ricamminare serve a *trovare* l'id, ri-risolverlo serve a *usarlo*.

**E due fatti di modello.**

> **La ricetta della superficie non e' universale: vale per `border-collapse: separate`.**
> Una tabella collassa, e collassare e' **asimmetrico** — il bordo aggiunge all'ALTEZZA
> della riga (73, non 72) e non toglie nulla alla LARGHEZZA della cella, perche' i filetti
> verticali sono condivisi col vicino. Con `strokesIncludedInLayout: true` su entrambi gli
> assi la cella perdeva **mezzo pixel** (231,17 disponibili contro 231,67 di inchiostro) e
> l'intestazione andava a capo. La coppia giusta e' `strokesIncludedInLayout: false` +
> **1px di `paddingBottom`**. *Mezzo pixel costa una riga di testo.*

> **`getInstancesAsync()` non vede le istanze dentro uno SLOT.** Su
> `abstract/default-12col` diceva 11, e tutte e undici erano fuori dalle pagine d'esempio;
> le **24 vere** (6 pagine x 4 bande) si trovano solo camminando i 200 frame e confrontando
> `mainComponent.parent.id`. Insieme al gia' noto «conta due volte lo stesso nodo», la
> conclusione e' che su alberi con slot **lo strumento sbaglia in entrambe le direzioni**.

Corretto per strada un difetto che valeva 6 pagine: `abstract/default-12col` aveva il nodo
`container` **`FIXED 336` a xs** (il kit lo da' **fluido**, 414−24 = 390) e
**`paddingRight: 0` a tutte e quattro le bande** (il kit da' 12+12), quindi il contenuto
usciva `336 · 732 · 952 · 1152` contro `390 · 720 · 940 · 1140`. Padding legato a
**`tech/grid/margin`**. Σ delle sei pagine **20.597 → 20.496**, tre migliorate, nessuna
peggiorata. *Il difetto piu' grosso della schermata non era la tabella su cui stavo
lavorando: era la scatola che conteneva tutto, e l'ha nominata il passo 5 mettendola al
primo posto con distacco.*

Fatti del kit da non ri-derivare: `.main-pills h2` e' **`text-align: center` a xs**
(`core.css:13375`, eccezione `.area-heading`); i `<td>` dei valori portano
`class="text-right"`; `table-overflow-end` (`poste-it.js:615`, `core.css:11800`) e'
`border-right: 2px #E47701` ed e' la variante **`position=start`** del viewport.

## Il morsetto che nessun censimento degli override vede (13/08)

Chiuso lo spec prezzo di `a01`: **102 a tutte e quattro le bande**, l'invariante del kit.
Dettaglio in `scratchpad/schermata-a01.md`. Tre fatti da non ri-pagare.

> **Una larghezza che non si lascia scrivere non è sempre geometria stantia: può essere un
> morsetto.** Il nodo `border` restava 32 dopo `resize()` (no-op noto), dopo
> `layoutSizingHorizontal` `FIXED` e `HUG`, e dopo il round-trip di `counterAxisSizingMode`.
> **Ogni campo dell'istanza coincideva con la main** e il nodo *renderizzava* comunque 32.
> Era `minWidth = maxWidth = 32` — e **`overriddenFields` non li elenca**, quindi il
> censimento degli override giurava che le uniche differenze fossero `counterAxisSizingMode`
> e `layoutGrow`. Si vedono **solo interrogandoli per nome**: quando una geometria non si
> muove e i campi tornano, chiedi `minWidth`/`maxWidth` prima di dare la colpa al ricalcolo.

> **`minWidth`/`maxWidth` non si scrivono da NESSUN punto dentro un'istanza** — né sul nodo
> di pagina né sull'istanza autorata dentro il componente (*«cannot be overridden in an
> instance: min-size»*). Un morsetto messo dall'interfaccia è **irraggiungibile via script**:
> l'unica uscita è **cambiare portatore**. Non è una scelta di eleganza, è che l'altra strada
> non esiste.

> **Un bordo non è un fratello: è una proprietà del box che porta il padding.** In CSS
> `border-left` e `padding-left` stanno sullo stesso elemento; modellare il bordo come un
> frame accanto è un'emulazione che regge finché nessuno tocca la sua larghezza. La forma
> giusta è la ricetta già scritta qui sopra — `stroke` sul lato, `INSIDE`,
> `strokesIncludedInLayout: true` — **sul nodo che porta il padding**.

> **Il contenuto segnaposto non si vede dove non va a capo.** Lo stesso testo sbagliato stava
> su **tre** bande e produceva un numero su **una**: quella dove la colonna era abbastanza
> stretta da mandarlo a capo. Un censimento del contenuto fatto sulle altezze ne trova un
> terzo.

**E una regola di governo, pagata nello stesso giro.** `figma-altezze.json` era compilato a
mano ed era **stale su quattro pagine**, `figma-altezze.tsv` **vuoto**: `classifica.py`
ordinava le 50 schermate su numeri vecchi senza che niente fallisse. Ora la base si rigenera
(`tools/gate/dump_altezze.js` → `tools/gate/monta_altezze.py`) con guardie che si rifiutano.
Due conseguenze:

- **I frame di pagina non stanno tutti alla stessa profondità** (3 livelli, ma **4** per Form
  e MyPoste): una camminata a profondità fissa ne trovava **170 su 200** *senza fallire*. Si
  cercano **per nome**, non per livello.
- **Un segnalibro non è una priorità.** HANDOFF diceva «in corso: `a01`», la tavola STATO
  diceva «la prossima è `form-privacy`»: erano vecchie tutte e due — `form-privacy` è a Σ0 e
  `a01` sta in **terza** fascia. Il prossimo lavoro lo decide `classifica.py --form`, **a
  patto che la base sia fresca**; ed è la freschezza, non l'ordinamento, la parte che marcisce.

## Tre correzioni a me stesso, dal giro su `vol-01` (13/08)

> **`counterAxisAlignItems` accetta `BASELINE`.** Avevo scritto «Figma non ha allineamento a
> baseline» e ci avevo costruito sopra la causa di un residuo: è **falso**. L'opzione c'è, e
> va provata prima di dichiarare non riproducibile una metrica di riga. (Qui poi non serviva:
> otto combinazioni danno lo stesso numero, perché la scatola di un auto-layout è
> **`max(altezza dei figli)`** mentre la line box del CSS è **ascendente + discendente attorno
> alla baseline** — un `inline-block` più basso del testo la allunga lo stesso. *La causa
> giusta non era l'allineamento, era l'aritmetica della riga.*)

> **Sovrascrivere una proprietà dopo `setTextStyleIdAsync` non scollega quella proprietà:
> butta via l'INTERO stile.** `textStyleId` torna vuoto e restano i soli valori. È la
> peggiore delle firme: i **valori restano giusti**, quindi nessuna misura di geometria e
> nessun censimento dei letterali se ne accorge — se ne accorge chi guarda, e dice «è scritto
> con lo stile sbagliato». Quando servono valori che uno stile non porta, si crea uno stile,
> non si sovrascrive.

> **Correggere metà di un modello coerente lo rompe più di quanto lo ripari.** Un'icona
> `ABSOLUTE` **più** un `paragraphIndent` sul testo è un modello sensato — «fuori flusso e
> testo rientrato». Rimettendo l'icona nel flusso senza togliere il rientro i due si sommano,
> e il risultato è **peggiore del difetto di partenza** (picco di regione 122 → 181). Prima di
> spostare un pezzo, chiedi **quale altro pezzo lo stava compensando**: `paragraphIndent` è il
> compensatore che nessuno cerca, perché non si vede nell'albero.

E una regola di metodo, pagata nello stesso giro: **un ritaglio ridotto mi ha fatto attribuire
il difetto all'elemento sbagliato.** Vedevo «l'icona dal lato sbagliato»; l'icona era al posto
giusto in entrambi (primo inchiostro a 231) e a divergere era il *testo*. Il campionamento
delle colonne di inchiostro (`PIL`, prime transizioni chiaro→scuro sulla banda del titolo) lo
ha nominato in una riga — ed è la stessa lezione già scritta per i colori, in forma di
posizione.

## PR e routine

> ⛔ **Niente check-in periodici sui PR di questo repo** (direttiva utente, 27/08).
> Non programmare `send_later` né altre Routine per ricontrollare un PR, e non ri-armarne
> uno che trovi vivo: cancellalo. La regola generale — «i webhook non coprono tutto, quindi
> programma un auto-richiamo» — qui **non paga**: il repo non ha CI configurata
> (`get_check_runs` risponde 0 e non è un difetto), il revisore è uno solo, e in due mesi
> nessun check-in ha mai trovato qualcosa di azionabile. Se un PR va seguito, lo dirà
> l'utente.
>
> ⚠ **Cancellare un trigger non basta se la sessione che lo ha creato è ancora viva**: al
> risveglio se ne arma un altro, e il ciclo riparte con un id nuovo. Il 27/08 ne sono stati
> cancellati due della stessa sessione a poche ore di distanza. La catena si spezza solo
> togliendo quello **con `next_run_at` nel futuro** — e questa riga è ciò che impedisce alla
> sessione successiva di ricrearlo.
>
> Le Routine di sessioni finite muoiono da sole (`ended_reason: auto_disabled_session_gone`),
> quindi non serve ripulire la coda: si guarda solo chi ha `enabled: true` e una prossima
> corsa.

Storia (non più attiva). PR #7 su `claude/resume-work-agents-3q32so`: check-in orario via
`send_later` (silenzioso se nulla cambia; body solo ai traguardi; stop a
merge/close). File temporanei `__render_*.html` mai committati (gitignore);
lo stop hook impone l'albero pulito.

> **`list_pull_requests` risponde `merged: false` anche su un PR gia' MERGED.**
> Il campo non e' popolato dall'endpoint di lista, e con `state=all` un PR merged
> risulta semplicemente `closed`: la lettura ovvia — «chiuso senza merge» — e'
> sbagliata, e il check-in orario ci si e' fermato sopra. Le due conclusioni portano
> ad azioni opposte — riaprire un PR contro ribasare il ramo sulla main — quindi
> vale la pena avere una prova che tenga.

> **E la prova che avevo scritto qui non teneva.** Avevo messo
> `git merge-base --is-ancestor <head> origin/main`: vale solo se il merge e' un
> **merge commit**. Su un **squash merge** l'SHA cambia — PR #29 e' su main come
> `5ceafb6 … (#29)`, non come il mio `8d722e4` — e l'antenato risponde «non merged»
> su un PR merged. Il segnale che regge e' il **numero del PR nel log di main**
> (`git log origin/main --oneline | grep '(#29)'`) oppure l'evento webhook
> `pull_request.closed` con `outcome: merged`. *Una prova scritta contro un solo
> modo di mergiare e' una prova che vale finche' non cambia la strategia di merge —
> e il giro dopo mi ha smentito.*

## Una direttiva SSI cancellata come «innocua» (12/08)

`tools/ssi_inline.py` risolveva gli include e poi buttava **tutte** le altre direttive con
una riga sola (`re.sub(r'<!--#[^>]*-->', '', txt)`), commentata «anche le direttive
echo/config innocue via». Non lo erano: `pills-campaign-alfa-*.html` emette il proprio
titolo come `<!--#echo var="h-opn" -->Testo<!--#echo var="h-cls" -->`, e **la pagina che
include decide se è un `<h2>` o un `<h3>`**. Senza risoluzione il titolo perde il tag e
rende come testo corrente **16/24 invece di 24/36**.

- Costo: `cerca` a xs risultava **+45** e metà era la sonda. La classe è la peggiore —
  **la pagina resta valida**: il render riesce, le altezze sono plausibili, e la
  differenza si attribuisce a Figma.
- 11 pagine del kit usano `#set` (`h-opn`/`h-cls`, `id`, `st-var`); rifatti gli scatti,
  **tre altezze si sono mosse**: `brand` +20 e `cerca` +20 a xs, `home` **−24** a xs.
- La scansione va fatta **in ordine di documento sul testo già assemblato**, come
  `mod_include`: la pagina fa `#set` e subito dopo `#include`, e lo stesso include può
  essere usato due volte con valori diversi.

> **La classe negata `[^>]*?` non basta a leggere una direttiva SSI**: il valore che serve
> è proprio `value="<h2>"`, cioè contiene un `>`. Col primo tentativo la direttiva non
> combaciava e `#echo` rispondeva «var mai impostata» — che sembra un difetto del kit.

## Il difetto che si vede solo scrivendogli accanto (13/08, chiusura `vol-01`)

Σ|Δ| **3,63** (−0,91 ×4, causa scritta), blocchi **12,7 / 8,9 / 7,6 / 6,1 %**, e le altre
**199 bande della page ferme**. Dettaglio in `scratchpad/schermata-vol-01.md`.

> **Una larghezza che torna indietro dopo ogni scrittura non è geometria stantia: è un
> legame.** I due `panel panel-pills` avevano la `width` legata a
> `tech/grid/width/content/col-10` (615 · 596 · 779 · 946 per modo), residuo del modello
> vecchio in cui era il pannello a portare la colonna; il kit lo vuole a larghezza **piena**
> (390 · 720 · 940 · 946). Finché il legame c'è, `layoutSizingHorizontal = 'FILL'` **non
> regge**: al primo ricalcolo la variabile riscrive la width e il nodo torna `FIXED`. Va
> tolto con `setBoundVariable('width', null)`.

> **Il difetto era invisibile perché nessuno aveva forzato il ricalcolo**: il `FIXED 615`
> stava nel file da prima, ma sia il Plugin API sia il **rasterizzatore** rendevano 390. Una
> scrittura in un ramo vicino l'ha fatto emergere tutto insieme, travestito da **regressione
> della correzione che l'aveva scoperto**. *Quando una correzione produce un calo che la sua
> aritmetica non spiega, il sospettato non è la correzione.*

> **La prova che distingue le due diagnosi è la banda che il difetto risparmia.** A lg il
> valore legato **coincide** con quello giusto (946), e lg è l'unica che non tornava mai
> indietro. Una geometria stantia non ha ragione di risparmiare una banda sola; un legame per
> modo sì. *Quando un difetto salta esattamente il caso in cui due spiegazioni danno lo stesso
> numero, quella giusta è l'altra.*

> **Due varianti dello stesso componente che chiamano i nodi in modo diverso rendono l'asse
> inservibile.** `advantage-detail-spec` aveva già `color = default | accent` (cioè
> `.text-emphasis`, `core.css:444`, utility **opzionale**: 6 `.price-detail` la portano e 7
> no), ma nelle varianti `accent` i nodi erano `title`/`units`/`cents` contro
> `Info`/`Units`/`Cents`. Gli override d'istanza sopravvivono al cambio di variante **per
> nome**: usare l'asse avrebbe buttato via contenuto e stili **senza un errore**. Allineati
> 11 nomi, lo switch conserva tutto — verificato campo per campo prima e dopo.

**Bootstrap divide la RIGA, non il contenuto — e la ricetta non chiede numeri nuovi.**
`box-message` divideva `Txt + CTA` (= contenuto, 606 a sm) con `layoutGrow` 2:1 → 404/202;
Bootstrap divide la **riga** (630 = contenuto + i due margini negativi) → 420/210, e ogni
colonna restituisce 12+12 di gutter → **396/186**. Si toglie il gutter al padding del `wrap`
(56 − 12 = **44**) perché `Txt + CTA` valga la riga, e lo si restituisce come **12/12 su ogni
colonna**: i bordi esterni tornano a 56 da soli, è esatta a **qualunque** larghezza, e a xs
la somma non cambia (−12 per lato, +12 sulla riga). È la stessa ragione per cui esistono le
due famiglie `tech/grid/width/{container,content}`. Applicata alle 16 varianti, con la
ragione **nella descrizione del set** — un 44 senza spiegazione si legge come errore.

Altri fatti kit di `vol-01`, da non ri-derivare: i 2px fra le cifre del prezzo sono il
`padding: 0 .125rem` di `.price-supvalue` (`core.css:11731`), che `.abstract-cart` **azzera
a xs e sm** (`:6740`, `:6763`) portando tutto a 20/26 → **gap 2 a md·lg, 0 sotto**; il
carrello è `justify-content-between` a xs e `end` da sm (l'ellisse a **302** = 414−12−100);
`.panel-group-pills .accordion-toggle::after` è **`-` aperto** (40/36, peso 300) e **`+`
chiuso** (30), `core.css:9728` e `:9741`.

> **A scatola identica, il line-breaking non si riproduce.** Con 396 di larghezza in
> entrambi, Chromium spezza `col-xs-12` dopo l'ultimo trattino che entra e Figma dopo il
> primo. Residuo dichiarato, non geometria — e la geometria si verifica sui **numeri della
> scatola**, non sul punto in cui il testo va a capo.

## L'icona X dell'header, e le due versioni nella library (13/08)

Rilievo dell'utente. Nella library esterna la X esiste in **due** forme, e l'header usava
quella sbagliata:

| | forma | stato |
|---|---|---|
| usata prima | **`base/009a-close-small`** | componente standalone, e per giunta **`parent: null`** |
| corretta | **`Property 1=009a-close-m`**, variante del set **`dettaglio`** (`9466:453`, 97 varianti) | la famiglia da cui il bottone prende già `Icon Type` |

Il kit non lascia margine: `includes-da/header/navbar-content-app.html:34` (e
`-app-flusso.html:34`) dichiarano `sprite.svg#**009a-close-m**`, e il DOM la rende **24×24 a
tutte e quattro le bande** (`.navbar-object .icon` su `form-02`). Il nome dello sprite *è* il
nome della variante.

> **Il nodo aveva DUE portatori dell'icona, e quello inerte diceva un'altra cosa.** La
> property `Icon Type` dell'istanza `button/text/on-light` valeva `019a-plus-m` — il default
> del set — mentre il nodo interno portava uno **`swapComponent` diretto** su
> `close-small`, che vince. Impostare la sola property non basta e non fallisce: va scritta
> la property (perché è lì che il componente si aspetta di leggerla) **e** rifatto lo swap
> sul nodo. Una guardia ha verificato dopo la scrittura se il nodo aveva davvero seguito.

Sorgente unica: l'icona è autorata in **un punto solo** (`11496:5739`, dentro la variante
`area=vol` del set header); le altre cinque istanze sono le anteprime per modo, che la
ereditano. Dopo la correzione: 6 su 6 su `009a-close-m`, remote, non ghost, 24×24, e le
**200 altezze invariate** — un'icona che cambia glifo a scatola uguale non muove niente, ed
è la ragione per cui il difetto era sopravvissuto al cancello visivo di agosto.

### E il resto della barra slim, che il glifo giusto ha reso visibile

Cambiata l'icona restava lo scarto vero, e l'ha nominato il **campionamento delle colonne
di inchiostro** (non l'occhio): i quattro gruppi della barra partivano a **+24 · +21 · +10 ·
+6** e le due etichette erano **più strette di 12 e 6**. Il rapporto delle larghezze — 72/84
e 41/47, cioè 0,857 — puntava a un corpo di testo sbagliato, e infatti:

| | kit `.navbar-object` | Figma |
|---|---|---|
| corpo/interlinea | **16/32 peso 600** (`core.css:8523` e `:8541`) | 14/30 |
| gap icona ⇄ testo | **8** (`margin-left`, `:8546`) | 4 |
| padding | 6/10 (`:8533`) | 9+1 di bordo — **già giusto** |

L'aritmetica chiude al centesimo: `10 + 24 + 8 + 85,38 + 10 = 137,38`, la larghezza del kit.
Creato **`component/header/slim/label`** (16/32 Semi Bold) e messo il gap a 8 sui 4 bottoni
del set. Dopo: scostamenti **−1 · 0 · 0 · 0**, larghezze a ≤1, 200 altezze invariate.

> **Non riusa `component/header/top-menu-action`**, che ha gli stessi identici valori: quello
> è ancorato alla **fedbar**, e applicarlo a `.navbar-object` renderebbe falsa la sua
> descrizione. Due ancore diverse che convergono sugli stessi numeri restano due token.

> **Il difetto è il gemello di quello della fedbar** («la voce usava lo stile dei bottoni»,
> 09/08): la barra slim è composta con `button/text/on-light` per comodità, ma nel kit non è
> un `.btn` — e l'etichetta si porta dietro `component/button/label/xs`. *Comporre con la
> famiglia sbagliata non si vede nella struttura: si vede nel corpo del testo.*

> **Due trappole nel trovare i nodi.** Il TEXT `label` è **invisibile nel main** (lo accende
> un token per modo), quindi con `skipInvisibleInstanceChildren` la ricerca torna a mani
> vuote **senza fallire**. E filtrare per etichetta è sbagliato: «Assistenza» è il **valore
> di default** della property su più bottoni dell'header — uno porta l'icona delle notifiche.
> Il discriminante che tiene è l'**icona**.

## `assistenza-home` chiusa a Σ 22,28 (13/08) — e i titoli che avevano già il loro modello

Dettaglio in `scratchpad/schermata-assistenza-home.md`. Fatti da non ri-derivare.

- **`.content-heading` è `heading/medium`, non `heading/large`.** Il kit: `h2` base 24/36
  ls 0,16 (`core.css:301`), **28/42 ls 0,19 da 1200** (`:14377`, blocco Pop). E
  `heading/medium` risolve **già** quella rampa: 24/36 a xs·sm·md e, a lg, alias verso
  `Typography Variant` che in modo **`pop`** — quello pinnato su tutti i frame di pagina —
  vale 28/42. Stessa storia per la `h2` delle `main-pills`, che ha
  `component/main-pills/heading`. *Prima di costruire una rampa responsive, risolvi i
  candidati **nel contesto del nodo che li consuma**: un token può cambiare collection a un
  breakpoint solo, e chi legge `valuesByMode` e si ferma lì vede una rampa piatta che non
  esiste.*
- **I due 8 del bottone stanno su elementi diversi e non si applicano insieme.**
  `.btn-container{margin-bottom:8}` **solo a xs** (`core.css:12744`, universale) è
  `component/button/group/margin` = 8/0/0/0, che esisteva e non era applicato. Il
  `margin-bottom: 8` del **`.btn`** invece vale ovunque *tranne* dentro `.panel-cards`, che
  lo azzera (`:9112`): su `home` 20 bottoni su 29 hanno 0. Il `margin-top: 8` del `.btn`
  (`:9118`) si somma sempre all'utility `mt-*` del container.
- **`.list-arrow.list-bordered li`** = padding 12/12/12/**21,6**, `margin-top: 0`, bordo
  superiore 1px, freccia `::before` **assoluta** (non occupa spazio) — `core.css:10913`.
  `.list-arrow li` senza bordo è 4/0/4/**24**; `.list-tailback` è 4/12/4/**36→40**.
- **In `List/Default` il `family` enumera composizioni di classi, non classi.** `arrow-large`
  *è* `.list-arrow` + `.list-arrow-large`: per questo aggiungere `arrow-bordered` segue la
  convenzione del set. Ma l'asse non sa esprimere una composizione arbitraria, ed è il
  motivo per cui `.list-arrow.list-bordered` non esisteva.

> **Il giro di riconciliazione dell'08/08 ha ricalcolato solo le LARGHEZZE.** Forzava
> `primaryAxisSizingMode`, che su un auto-layout **`HORIZONTAL`** è la larghezza: l'altezza
> di quei frame non è mai stata sbloccata. `counterAxisSizingMode` `FIXED → AUTO` — sicuro,
> perché si torna al valore di partenza — ha mosso **147 button-group su 592**. *Su un frame
> orizzontale l'asse da sbloccare è il counter.*

> **Un cambiamento sulla main non arriva all'istanza per due ragioni diverse, e si
> distinguono con `instance.overrides`.** Geometria **stantia**: il campo è già giusto
> sull'istanza e solo la scatola è vecchia → si scioglie col giro di ricalcolo. **Override**:
> `overrides` elenca il nodo con `textStyleId` fra i campi → nessun ricalcolo lo tocca, va
> riscritto su ogni istanza. Contarle è parte del preventivo: qui erano **~290**, e la
> correzione della main da sola non ne muoveva nessuna.

> **`clone()` di una variante perde i `componentPropertyReferences` dei discendenti.** La
> property risulta impostata col valore giusto e il TEXT continua a rendere il default:
> nessuna delle due letture, presa da sola, dice che il legame property⇄nodo non c'è più.

> **L'incoerenza fra fratelli dentro un set ha trovato tre difetti in una sessione**, e ogni
> volta senza bisogno del kit: `Card/simple/icon` (le varianti `CTA-on-title=false` usano
> `heading/small`, quelle `=true` `body/medium/semibold`), `.building-blocks/abstract-advantage`
> (`boxed` ha il padding giusto, gli altri template no), `List/Default` (`bordered` lega il
> filetto a un **primitivo** dove il semantico esiste).

> **La stessa main può servire due consumatori con utility diverse.** `abstract-advantage`
> `template=base`: le pagine concept scrivono `mt-3`, `assistenza-home` `mt-3 mt-md-4`. Si
> corregge il valore **comune** sulla main e si lascia la differenza come override d'istanza
> — non si sceglie uno dei due consumatori.

> **Camminare tutta la page «Pagine di esempio» in una chiamata va in timeout**, mentre una
> camminata che **si ferma ai frame di pagina** (200) è leggera. Si prendono gli id una volta
> e si lavora per frame. E una `use_figma` andata in timeout **non ha applicato niente**:
> rileggere lo stato prima di ri-eseguire.

> **Un totale che sale non è una regressione se le pagine chiuse non si muovono.** Σ sulle 50
> pagine 83.787 → 84.008 (+220), con **19 ferme, fra cui tutte e 11 quelle a Σ≈0**. Le
> peggiorate sono pagine già molto *sopra* il kit a xs, dove un `+8` corretto allontana il
> numero, e pagine in cui il ricalcolo ha sciolto geometria stantia che le teneva alte. *Il
> cancello non è il totale: è l'insieme delle pagine che non devono muoversi.*

> **E l'avvertimento più caro di questo giro: un delta di blocco è la somma di difetti che si
> annullano.** Corretto il titolo (+6 di troppo a tre bande su quattro), Σ è **salita** da
> 160 a 208 — perché quel +6 mascherava altrettanto negativo altrove. Poi, scomponendo ogni
> blocco finché l'aritmetica tornava **a tutte e quattro le bande insieme**, è scesa a 22.
> *La misura che autorizza una correzione non è il delta del blocco: è la somma delle cause.*

## Il cancello visivo trova ciò che nessun numero muove (13/08, `assistenza-home`)

> **Due portatori della stessa presenza, e solo uno è cablato.** Nella variante
> `Icon Position=trailing` di **`link/default`** il wrapper `icon-wrap` è acceso e legato
> alla property (`componentPropertyReferences.visible = "Has Icon"`), ma l'**istanza del
> glifo dentro il wrapper** era `visible: false` **a mano, senza riferimento**: chi chiedeva
> l'icona in coda riceveva una scatola 24×24 vuota. Nella variante `leading` il glifo è
> acceso, quindi il difetto è invisibile finché non si usa `trailing`. Corretto sulle 4
> varianti. Effetto sulle altezze: **zero**; sul diff a blocchi: **+0,02 %**.

> **Un difetto che non muove nessun numero non è un difetto piccolo: è un difetto che nessuna
> misura poteva trovare.** Stessa cosa per la numerazione `_01…_05` delle card (SSI
> `#set var="id"`): contenuto sbagliato che non cambia l'impaginazione, quindi invisibile
> sia alle altezze sia alla percentuale di blocchi (18,80 → 18,69). Si vede solo guardando.

> **La percentuale di blocchi accesi non è confrontabile fra pagine di densità diversa.**
> `assistenza-home` chiude a 18,7 % a xs contro il 14,3 % di `approfondimento` ed è più
> vicina al kit: il diff a blocchi accende ogni glifo antialiasato, e questa pagina è quasi
> tutta testo. Serve a dire **dove** guardare, non a dare un voto.

> **Il selettore per nome non trova gli stessi oggetti su pagine diverse.** Le card icona si
> chiamano `cards-default-icon-NN` dove qualcuno le ha rinominate come l'include e
> `Card/simple/icon` (il nome del componente) altrove: un giro su 120 frame ha risposto
> «zero card» ed era il selettore, non il file. Corollario già noto ma ripagato: una voce di
> backlog con un numero dentro (**«~290 istanze da riscrivere»**) va **ri-censita prima di
> eseguirla** — erano 176, e già tutte corrette.

## La catena è TEXT → stile → variabili, e `boundVariables` non lo dice (13/08)

Regola dell'utente, da tenere davanti: **i testi devono essere associati a uno stile, e da lì
alle variabili**; e **la variante `pop` scatta solo su alcune variabili e solo nel modo `lg`
di `Responsive`**.

> **`node.boundVariables` di un TEXT elenca anche i legami che gli arrivano DALLO STILE**, in
> forma di array per segmento, e sembrano suoi. Il test che discrimina è confrontare gli
> **id** con quelli dello stile: se coincidono non c'è nessun override. Leggendo solo il nodo
> avevo concluso che 101 TEXT avessero legami propri che scavalcavano lo stile — falso, e la
> conclusione avrebbe prodotto una passata di «pulizia» su 101 nodi sani.

> **Il difetto stava una variabile più in là, e la sua descrizione lo diceva.**
> `typography/body/{size,line-height}/large` aliasava **direttamente** `variant/body/…` in
> `Typography Variant`, che vale 24/36 in `pop` a **tutte e quattro** le bande; il gemello in
> `Responsive` — `semantic/typography/body/…/large`, con la rampa **20·20·20·24** e
> **28·28·28·36** — esisteva già e non lo consumava nessuno. La descrizione della variabile
> prometteva esattamente il comportamento mancante («alias al gemello in Responsive: default
> 20; **pop a lg → 24**»). *Quando una descrizione promette una rampa che il valore non ha,
> il gemello di solito esiste: cercalo prima di crearne uno.*

> **Cambiare un token aggiorna i TEXT e lascia stantie le scatole sopra.** La pagina non si
> muoveva di un pixel col testo già corretto. La forma economica è raccogliere le **catene di
> antenati dei soli nodi legati** e fare il round-trip su quelle — 2 chiamate per 200 frame —
> non ricalcolare gli alberi interi, che va in timeout.

### La forma canonica del `pop`, e il censimento che la verifica (13/08)

Regola dell'utente: **nelle variabili tipografiche toccate dal `pop`, l'alias alla collection
dedicata (`Typography Variant`, che ha i suoi due modi) deve stare SOLO nella colonna del
modo `lg` di `Responsive`.** Le altre tre colonne portano il primitivo.

Il censimento che la verifica è di due righe e va rifatto dopo ogni tocco tipografico:

1. per ogni variabile di `Responsive`, un alias verso `Typography Variant` in una colonna
   diversa da `lg` è un difetto → **0 casi**;
2. per ogni variabile **fuori** da `Responsive` e da `Typography Variant`, un alias
   **diretto** verso `variant/…` è un difetto: sta scavalcando il gemello responsive → erano
   **4** (`typography/body/{size,line-height}/large` e `typography/heading/{size,line-height,
   letter-spacing}/medium`), ora **0**.

Il secondo è il difetto vero e rende il `pop` **costante su tutte e quattro le bande**: chi
lo consuma vede il valore `pop` anche a xs. I gemelli in `Responsive`
(`semantic/typography/…`) **esistevano già tutti**, con la rampa giusta, e non li consumava
nessuno.

> **Un difetto tipografico può non muovere nessuna altezza.** `component/pricing/offer-value`
> ha l'interlinea propria (30) e prende dal token solo il corpo: correggerlo lo porta da 28
> fisso a 24·24·24·28 — cioè finalmente coerente col 24 che lo stile stesso dichiara — con
> **zero pixel di differenza in altezza** su 44 nodi. Il cancello delle 200 altezze non può
> vederlo, e nemmeno accorgersi che era sbagliato.

> **Tre degli stili consumatori non hanno descrizione**, quindi la loro rampa **non è
> verificabile** contro il kit: `component/data/title`, `component/pricing/offer-value`,
> `component/accordion/heading-checked`. Annotati come tali sullo stile stesso. *La
> descrizione con l'ancora non è igiene: senza, una correzione al tier giusto resta non
> falsificabile.*

## Il riquadro di `cerca-risultati-luoghi`, e il perimetro che si conta sbagliato (13/08)

Blocco 2 a **delta 0 alle quattro bande** (793·585·373·373, il kit al pixel), celle entro
**0,04px**; la schermata scende da Σ490 a **Σ206** ed è ridotta a una causa sola. Dettaglio
in `scratchpad/schermata-cerca-risultati-luoghi.md`.

> **Contare i consumatori di un'ancora non è contare i consumatori della FORMA che vuoi
> costruire.** `.panel-tile` sta su 5 pagine, e da lì avevo concluso «il componente dedicato
> si ripaga». Falso: le cinque condividono solo il **guscio** — `.panel-tile` →
> `.panel-heading` → `.tile-row` → `.tile-col` → `.row.gx-3` — che in Figma **esiste già**
> (`Tile/Default`); le colonne dentro sono diverse pagina per pagina, e il riquadro-risultato
> con le sue tre celle sta su **una pagina sola**. Il primo conto avrebbe fatto costruire un
> componente per un consumatore.

**Fatti del kit da non ri-derivare.** `.panel-tile .panel-heading` è `16px 24px !important`
(`core.css:5747`) e a xs `8px 16px` (`:6713`) — **asimmetrico**, quindi una variabile sola per
i quattro lati non può essere fedele: `component/tile/padding` è diventata
**`component/tile/padding-x`** (16·24·24·24, i suoi valori erano già quelli giusti) ed è nata
**`component/tile/padding-y`** (8·16·16·16). Il `.panel-heading` porta anche
`border-bottom: 1px solid transparent` e `border-top: 0` (Bootstrap): **è il pixel che manca
sempre** — il riquadro è `1+8+180+8+1+1 = 199`, non 198 — reso come stroke a **opacity 0**,
`INSIDE`, `strokesIncludedInLayout: true` **sullo slot che porta il padding**. E
`.panel-tile + .panel-tile { border-top: none }` (`:5753`): dal secondo riquadro in poi sono
198, non 199.

> **Il gutter di una `.row` non chiede sempre la ricetta del margine negativo.** Su `vol-01`
> serviva sottrarre il gutter dal padding del wrap perché a essere in gioco erano le
> **proporzioni** delle colonne. Qui il risultato osservabile è solo «le celle stanno a filo
> del contenuto e distano 16»: si modella con `itemSpacing: 16` su celle a larghezza di
> **contenuto**, e i bordi esterni tornano da soli. *Prima di riusare una ricetta, chiedi
> quale vincolo la rendeva necessaria.*

> **Un `<span>` inline alza la line box più del proprio font.** `.form-group` misura **49**
> dove due righe da 24 farebbero 48: il `.label-like` è 14/24 dentro un blocco 16/24, e la
> line box prende l'**ascendente del 16** (17,9) col **discendente del 14** (6,85) = **24,75**.
> Un `paddingBottom: 1` con la causa scritta nel nome del nodo, non un numero misterioso.

> **`getInstancesAsync` sbaglia in entrambe le direzioni, e la camminata no.** Su
> `Tile/Default` diceva **68 istanze, 64 ghost e 4 vive**; camminando i 200 frame di pagina
> sono **64 vive su 5 slug** — esattamente le pagine che nel kit hanno `.panel-tile`. Il
> «112 istanze» che avevo scritto in diagnosi non era di nessuna popolazione reale.

> **Una correzione giusta può allontanare il numero di pagina.** `bacheca`, `conti` e `carte`
> sono scese di 15 per riquadro e il loro Σ è **peggiorato** — ma il riquadro si è
> **avvicinato**: su `conti` a lg il kit dà `104/103/103/103/103` e Figma era **116**, ora è
> **101**. Quelle pagine sono scheletri, e il totale calava perché non le tiene più su una
> geometria stantia. *Il cancello non è il totale: è l'insieme delle pagine che non devono
> muoversi* — le 11 chiuse, tutte ferme, e 45 su 50 invariate.

**Aperta e nominata: `.building-blocks/table/row` modella `table-layout: fixed`, il kit è
`auto`.** Le celle sono tutte `FILL`, cioè **colonne uguali**; nel kit nessuna tabella ha
colonne uguali, perché `table-layout` non è dichiarato e le larghezze sono **proporzionali al
contenuto** (sulla tabella CAP: 27,42 / 33,52 / 19,05 / 20,00 %, **costanti alle quattro
bande**, cioè le larghezze intrinseche `contenuto + 48` di padding). Figma divide lo spazio
libero in parti **uguali** e `width`/`minWidth`/`maxWidth` **non si scrivono dentro
un'istanza**: l'unico carrier è una variabile per modo su una **main**, e la main generica ha
44 istanze su altre tabelle. Il precedente di `approfondimento` (legare le larghezze sulla
main di `row-bordered`) **non è ripetibile qui**. Le tre variabili sono pronte:
`component/table/cap/col-{1,2,3}-width`.

## `cerca-risultati-luoghi` chiusa a Σ 0 (13/08): la tabella, e tre correzioni all'API

Sesta schermata chiusa — **2131 · 1887 · 1855 · 1889**, tre blocchi a delta zero, cancello
visivo passato. Dettaglio in `scratchpad/schermata-cerca-risultati-luoghi.md`.

> **`layoutSizingHorizontal = 'FIXED'` su una cella dentro un'istanza NON congela un
> letterale: congela il valore RISOLTO, e se sulla main quella `width` è legata a una
> variabile per modo, l'istanza segue il modo.** Correzione a quanto avevo scritto io stesso
> su `approfondimento` («l'unica leva è `layoutSizingHorizontal`» era vero, «`FIXED` congela
> il valore del componente» era fuorviante). Le celle uscivano tutte uguali per un **override
> `FILL` sopravvissuto allo `swapComponent`**, non perché il legame non arrivasse.

> **`.building-blocks/table/row` modella `table-layout: fixed`, e il kit è `auto`.** Nessuna
> tabella del kit ha colonne uguali: `table-layout` non è dichiarato, quindi le larghezze
> sono **proporzionali alle intrinseche** (`contenuto + 48` di padding). Le percentuali
> «costanti alle quattro bande» non erano una regolarità da spiegare — sono l'aritmetica di
> `auto`. Figma divide lo spazio libero in parti **uguali** e `width`/`minWidth`/`maxWidth`
> non si scrivono dentro un'istanza: **ogni tabella con colonne non uguali chiede il proprio
> set di riga**, finché non si trova di meglio. Aperta come voce di sistema.

> **`clone()` di una variante perde i `componentPropertyReferences` *e* il set nuovo nasce
> senza le property di testo.** Un ciclo che scrive «solo le chiavi che trova» costruisce un
> oggetto vuoto e **non fallisce**: le 16 righe rendevano i default e le due letture
> disponibili (variante giusta, property assenti) non lo dicevano. La guardia che serve è sul
> **numero atteso** — `if (Object.keys(pd).length !== 4) throw` — e la differenza si vede solo
> nel **render**.

> **In auto-layout non si sommano due padding per emulare due margini che collassano: si
> calcola il massimo.** `.main-pills` ha `margin-bottom` 16·24·32·32 e la `.table-wrap` dentro
> ne ha uno costante di 24 che **esce** e si fonde col primo: il distacco reale è
> `max(16,24)`. Modellare il 24 come padding interno avrebbe dato 371 dove il kit dà 355.

> **Una frazione di pixel non è sempre un residuo da nominare e basta.** «Provincia» andava a
> capo perché Figma la misura **0,26px** più larga di Chromium e la colonna a xs è dimensionata
> *esattamente* sul suo testo: costo **+24px**. *La tolleranza vale sulle misure, non sulle
> soglie di riflusso* — dove una scatola è dimensionata sul proprio testo, si arrotonda in su e
> si dichiara.

> **Il cancello visivo serve a scegliere dove misurare anche quando È il cancello.** Delle tre
> differenze «viste» affiancando i PNG, due erano vere (contenuto segnaposto, grassetto
> mancante) e una **non esisteva**: la sottolineatura blu della fedbar è `(0,71,187)` a y
> 41·42·43 **in entrambi**. Tre pixel non si vedono in un ritaglio a scala 1 rimpicciolito.

## Il marchio dell'header a xs, e il token azzerato da una misura che si autoconfermava (13/08)

Chiusa la voce 4 di HANDOFF: **50 pagine su 50 a delta 0** sulla posizione del marchio a 414,
**200 altezze ferme**. Dettaglio in `scratchpad/header-marchio-xs.md`.

Fatto del kit da non ri-derivare: `.navbar-brand` ha **`margin: 0 12px` a xs**
(`core.css:12786-12790`) e logo `max-width: 150`; da sm nessun margine e larghezza 194. Il
margine c'è su **tutte e 50 le pagine** — cambia solo se si *vede*, e lo decide la presenza del
gruppo di sinistra: dove c'è (header pubblico) il marchio è **centrato** fra due wrap uguali e i
due 12 si annullano (rende 132); dove non c'è (my, VOL, slim delle `form`) il 12 di sinistra si
vede e rende **18**, non 6. ⚠ Il discriminante **non è il numero di wrap**: `profilo` ne ha tre
e rende 18, perché il primo è largo 0.

> **Una misura fatta dove due errori si annullano non è una misura debole: è una misura che
> conferma qualunque cosa.** `component/header/brand/margin-left` era stata azzerata a tutti i
> modi, e la sua descrizione dichiarava la prova — «a 414 il kit rende `a.navbar-brand` a
> `132..282`, cioè senza rientro». Vero, e su **una** famiglia d'header. Il controllo che
> discrimina non è ripetere su un'altra pagina a caso: è chiedersi *quale meccanismo* rende
> invisibile il valore, e cercare il caso in cui quel meccanismo non c'è.

> **Corollario sul verso dell'errore.** Un token messo a 0 «perché non si vedeva» è la forma
> peggiore: rende giusto dove è stato misurato, sbagliato altrove, e **nessun censimento sui
> valori lo trova** — il legame c'è, il numero è coerente con sé stesso. È il gemello di
> `surface/default` sul corpo del documento e del `color/text/inverted` dell'hero.

**La leva minima per la geometria stantia non sblocca l'antenato: sblocca il nodo che è
cambiato.** Le anteprime (istanze dirette del set) hanno seguito da sole; le 200 bande no — a xs
il fratello `right` **si sovrapponeva** al marchio, a sm il logo teneva un offset interno di 12
con `paddingLeft: 0`. Provate due leve su due frame di controllo: `layoutSizingHorizontal`
`FIXED → HUG` **sul `navbar-brand` stesso** risolve **entrambi i difetti**; il round-trip di
`primaryAxisSizingMode` sul `container` non aggiunge **niente**. Il giro dell'08/08 forzava
l'antenato perché lì a muoversi era lui. E un round-trip su un nodo `HUG` è più sicuro per
costruzione: si torna al valore di partenza, e non c'è nessun asse «che non stai guardando» da
cancellare. 200 toccati, **186 mossi**.

> **Un confronto kit ⇄ Figma esteso a tutte le pagine verifica anche ciò che non stavi
> misurando.** Le 50 righe non dicono solo che il marchio è al posto giusto: dicono che
> **l'assegnazione della famiglia d'header pagina per pagina** in Figma coincide con quella del
> kit su tutte e 50 — un'ipotesi su cui il file poggiava da settimane e che nessuno aveva
> controllato.

## Un'ombra esterna è ritagliata fuori da chi la getta (13/08) — `mode-reverse` a xs

Chiusa la voce 2 di HANDOFF. Dettaglio in `scratchpad/mode-reverse-xs.md`.

> **«Visibile solo come `box-shadow`» non vuol dire «è la figura, spostata».** Una `box-shadow`
> esterna è ritagliata **fuori** dal border-box dell'elemento che la getta, e qui la figura è
> trasparente: il bianco visibile è `(P traslata) \ P`, cioè una **mezzaluna**. La firma
> dell'errore è precisa — il bordo superiore del bianco non è la cima dell'ombra (piatta) ma
> **l'arco inferiore della figura**: a x=0 il kit stacca a 292,7 e non a 284. Chi modella «la
> forma spostata» disegna una cosa che nel kit non c'è, con numeri tutti giusti.

> **Quando il reso è sporco, il modello si CALCOLA e si valida sulle colonne pulite.** Sotto la
> fascia di `index` c'è contenuto di pagina (testi e bottoni blu): una regola «ultimo pixel
> bianco» dava un bordo inferiore fra 363 e 383, cioè rumore, e ci si poteva costruire sopra
> una curva plausibile. Calcolato dai valori *usati* del DOM e verificato dove i pixel sono
> puliti (x = 0, 127, 413), il modello combacia **al centesimo**. È il complemento della regola
> della sagoma di Concept A, non la sua smentita: lì il campionamento era l'unica via perché la
> forma non era derivabile; qui è derivabile e il campionamento è il controllo.

> **Uno script che porta la FORMULA invece dei vertici è documentazione che non marcisce.** Il
> vettore ha 706 punti; il codice che lo crea ha sei righe di geometria e i valori del kit. Chi
> lo rilegge vede il modello e può ricalcolarlo su un'altra banda — cosa che **serve davvero**,
> perché gli offset delle due ombre sono assoluti (−90 e +180) mentre larghezza e raggi sono al
> 110 % e al 50 %: a xs il blocco è fluido, quindi la sagoma è fedele alla banda per cui è
> calcolata e su un'altra va **ricalcolata, non stirata**.

Fatti del kit da non ri-derivare: `.mode-xs-basic` **spegne** i due pseudo (`display: none`,
`core.css:12926`) — quindi `profilo` non li rende e l'unico consumatore è `index`; scatola
`110% × 100` con `bottom: 0` e raggi `0 0 50% 50%` (mezza ellisse 227,7 × 50 a 414); ombre
`#fff -90px 56px` e `#fff 180px 56px`, senza sfocatura né spread.

> **Verificare in coordinate relative separa due difetti invece di sommarli.** Il blocco di
> `index` a xs è **292 in Figma e 276 nel kit**, quindi in pagina la sagoma sta 16px più in
> basso. Misurando la curva rispetto al **fondo del blocco** il confronto dà 21 colonne su 23
> esatte e il difetto del blocco resta dov'è, visibile e non confuso con quello della sagoma.

## Il censimento degli sfondi: 14 pagine su 50 senza lo sfondo di pagina (13/08)

Voce 3 di HANDOFF. Dettaglio in `scratchpad/censimento-sfondi.md`; strumento
`tools/gate/fasce_kit.mjs`.

Fatto del kit da non ri-derivare: **16 pagine su 50** portano una classe `pattern-*` sul
**`<body>`** (`core.css:7564-7610`) che carica un SVG **2300×6000** — un rettangolo **bianco**
più cerchi `#F4F8FF` — `background-position: center top`, `no-repeat`, `size: auto`.
`simple-01` ×13, `full-01` su `brand`, `bottom-02` su `home` e `milano-cortina`. In Figma ce
l'avevano **2**: 56 frame senza. Corretto, e ora 0 difetti su 50 pagine.

> **Un censimento fatto solo lato Figma non può trovare una fascia ASSENTE**: non c'è un nodo da
> interrogare. E fra i due lati non esiste una corrispondenza nodo⇄elemento. L'invariante che li
> confronta senza join è la lista delle **fasce dipinte a tutta larghezza** — `(y0, y1, colore,
> immagine)` di ogni elemento che tocca entrambi i bordi. Una firma 1-D che dice «fin dove
> dipinge chi dipinge», che i due lati producono con definizioni indipendenti.

> **`skipInvisibleInstanceChildren` fa sparire il NODO, non solo il suo contenuto.** La prima
> lettura dava `layout/page-shell` con **5 figli nella main e 3 nelle istanze**, e la
> conclusione ovvia era «lo sfondo è incollato a mano su 8 pagine». Falso: il nodo c'è su tutte
> e 200 ed è `visible: false` su 192, con un BOOLEAN `show-bg` già cablato. Con la lettura
> sbagliata avrei costruito 56 nodi a mano — cioè esattamente il difetto che stavo correggendo
> altrove. *Prima di concludere che un nodo manca, metti `figma.skipInvisibleInstanceChildren =
> false`.*

> **Una estensione sorprendente è un'ipotesi sul selettore finché non hai letto l'ancora.** Il
> primo «difetto» del censimento era un rettangolo bianco **6000 alto a tutta banda** su
> `banner` e `login` — per giunta le due pagine dichiarate chiuse. Era il kit: l'SVG *è* un
> rettangolo bianco 2300×6000, e la descrizione del set lo diceva già.

> **La scelta sta sull'istanza quando il kit la mette sul `<body>`.** Il carrier è sulla main
> (nodo + booleano dentro `layout/page-shell`), ma *quale* pattern è per pagina, e 34 pagine su
> 50 non ne hanno nessuno: un valore costante sulla main sarebbe sbagliato per la maggioranza.
> È la stessa forma di `content-pattern` — main per il meccanismo, istanza per la scelta.

⚠ **Resta aperta la PILA.** L'invariante delle fasce misura l'estensione, non l'ordine di
disegno fra due fasce che si sovrappongono — che è l'altra metà della richiesta dell'utente.

## La pila: il pattern dell'hero stava davanti alla foto (13/08)

Seconda metà della voce 3, chiusa. Dettaglio in `scratchpad/censimento-pila.md`; sonda
`scratchpad/sonda-pila-hero.mjs`.

> **La pila non ha un invariante confrontabile senza join come le fasce.** In CSS l'ordine di
> disegno **non è** l'ordine del DOM — un elemento posizionato dipinge sopra il contenuto in
> flusso anche se lo precede, e lo `z-index` riordina ancora — mentre in Figma l'ordine dei figli
> **è** l'ordine di disegno. Non si deduce leggendo il markup: si interroga
> (`elementsFromPoint` nel punto di sovrapposizione). Quello che si censisce lato Figma è la
> **firma del difetto già visto**: nodo `ABSOLUTE` che dipinge e si sovrappone a un fratello di
> indice minore. Su 200 frame: **179 strati assoluti, 5 casi**, tutti lo stesso oggetto.

> **Un elemento che non compare in `elementsFromPoint` non è un elemento che non si rende.**
> `.picture-pattern` ha `z-index: -1`, quindi sta sotto lo sfondo del genitore e la funzione non
> lo restituisce. Leggere quell'assenza come «non c'è» è l'errore opposto e altrettanto facile —
> la lettura giusta è «è dietro».

> **Una banda su quattro con l'ordine invertito è il segnale, e non richiede il kit.** A sm·md·lg
> il genitore è `img` e l'ordine è `[pattern, foto]`; a xs il genitore è `graphic` e l'ordine è
> `[foto, pattern]`. L'incoerenza fra bande della stessa famiglia basta ad aprire il caso; il kit
> è servito solo a dire **quale** dei due ordini è giusto.

> **Tre nodi, non cinque.** `landing`, `premium` e `milano-cortina` usano la slide di default del
> main; `home` e `banner` autorano la propria **nello SLOT `Slide`** — e non è un difetto, la
> slide è contenuto editoriale della pagina. *Prima di contare quanti nodi correggere, chiedi
> quanti vengono dal main e quanti dallo slot.*

> **Una voce di backlog scritta su un'osservazione e non su una misura punta all'oggetto giusto e
> dice la cosa sbagliata.** Il diario di `banner` lasciava aperto «Figma dipinge 940×470 mentre
> nel kit l'`<img>` rende 0×0»: misurato, il kit rende **880×270** a xs e **940×470** a lg, e
> Figma **combacia a tutte le bande**. Le dimensioni erano già giuste; il difetto vero — l'ordine
> — non era nella voce. È la terza volta in questa sessione che una voce ri-misurata cambia causa
> e raggio d'azione (le altre: il marchio dell'header e le forme di `mode-reverse`).

## Le bolle: come si ferma un fotogramma, e cinque fatti che avevamo sbagliati (13/08)

Decisione dell'utente: **un fotogramma dichiarato**, t = 12,5 s. Misura completa in
`scratchpad/bolle-fotogramma.md` + `bolle-spec.json`; sonda `scratchpad/sonda-bolle.mjs`.
⛔ La **posa** è bloccata, per una ragione che vale la pena leggere (in fondo).

> **`animation-delay` negativo non ferma un fotogramma quando ogni pezzo ha il suo ciclo.** Gli
> span hanno durate diverse (25, 12, 20, 18, 12, 15 s) e ritardi diversi: non esiste un «mezzo
> ciclo» comune, e ogni span andrebbe sfasato di un valore proprio. Un fotogramma dichiarato è un
> **tempo di orologio**: si porta ogni animazione a `currentTime = t` sulla **propria** linea
> temporale con la Web Animations API, che il ritardo lo tiene dentro da sé.

Fatti del kit da non ri-derivare, e cinque correggono quel che c'era scritto: sono **5 pagine,
non 6** (`b05` non ha nessun `.animation-objgroup`); `animation-02` sta **solo su `b02`**; gli
span sono **10 e non 6** (il CSS ne stila `nth-child(1..6)`, i quattro in più cadono sulla regola
base e nel gruppo 01 finiscono **sovrapposti nello stesso punto**); il n. 4 **non è una bolla, è
un triangolo** (`width:0;height:0` + border-left/right trasparenti e border-bottom solido);
`nth-child(6)` è **dichiarato due volte** e vince il secondo, quindi la prima regola è **CSS
morto**. `mode-dark` è vero su b01/b02/menu e falso su b03/b04: l'asse serve **in entrambi i
versi**.

> **Due invarianti misurati su 5 pagine × 4 bande rendono il modello semplice.** Forma,
> rotazione, opacità, raggio, bordo e colore sono **costanti** — sono guidati dal tempo, non
> dalla dimensione (0 span su 20 variano). E la **distanza dal fondo del contenitore è
> costante**, quindi il verticale in Figma si esprime **esattamente** con un vincolo `MAX`, a
> ogni banda, **senza un solo numero per modo**. Varia solo `left`, che è una percentuale — e
> Figma non ha un vincolo «x proporzionale a forma fissa» (`SCALE` scalerebbe anche la forma).

> **Una misura completa non è un lavoro completabile, e dirlo è il risultato.** Tutto il
> difficile è fatto; il passo che resta è meccanico *a condizione che il contenitore esista*. In
> Figma **non esiste un nodo con le misure del contenitore** su nessuna delle 5 pagine (cercato
> con tolleranza ±2/±3 su tutte le bande: zero candidati), perché la colonna immagine di Concept
> B è modellata con un'altra geometria. Posare le bolle su una scatola di misura diversa le
> sposta tutte e dieci — `left` è una percentuale di quella larghezza e il `MAX` misura da quel
> fondo. *Cercare il contenitore e non trovarlo dice che il prossimo lavoro non è «disegnare le
> bolle» ma «riconciliare la colonna».*

### Correzione, stesso giorno: la posa delle bolle non era bloccata — cercavo una scatola che non è un nodo

> **«Non esiste un nodo con quelle misure» può essere vero e voler dire l'opposto di quel che
> sembra.** Il contenitore delle bolle è la **colonna** `.col-sm-5.abstract-wrap`
> (`position: relative`; `.animation-objgroup` è assoluto al 100%×100%, quindi il suo blocco
> contenitore è il **padding box** di quella colonna, cioè la colonna **con i gutter**);
> `.picture-wrap` e `.animation-area` sono alti **0** da sm in su. In Figma la colonna c'è, si
> chiama `col-picture`, e misura 461 anziché 485 perché la `width` è legata a
> `tech/grid/width/**content**/col-5` — senza gutter, che è la convenzione dichiarata del file.
> Cercando 485×444 cercavo una scatola che **per costruzione non è un nodo**. Verifica:
> `Δw − 24 = 0` su 5 casi su 6. *Quando una ricerca dimensionale non trova nulla in un file che
> misura le colonne in due modi, il primo sospettato è quale dei due stai usando.*

> **E il modello della colonna era già quello giusto**, non un ripiego di Figma:
> `layoutSizingVertical: 'FILL'` è `align-items: stretch`, e `minHeight` legata a
> `component/hero/picture/b-column-min-height` è il `min-height: 290/356` del kit. Le differenze
> di **altezza** (−32 su b01 lg, −55 su b03) non sono della colonna: è `FILL`, quindi eredita
> l'altezza della riga, che dipende dal contenuto della colonna di **testo**. Sono difetti di
> pagina, e per le bolle sono innocui — l'ancoraggio è al fondo della colonna.

**Difetto vero che ne esce, da decidere**: il kit dà alla colonna di **`b03`** la classe
`col-sm-5 **col-lg-6**` (le altre quattro Concept B hanno solo `col-sm-5`), quindi a lg vale
582 col gutter / 558 di contenuto; Figma lega `content/col-5` sul main **condiviso** e la lascia
stretta di **97px**. Stessa classe di `col-md-10` — *una classe Bootstrap con l'infisso di
breakpoint è un alias per modo* — ma qui la differenza è **per pagina**, e la `width` di un FRAME
dentro un'istanza non è sovrascrivibile: chiede un asse variante o un main dedicato.

## L'asse `colonne` su `hero/intro`, e la property che `createSlot()` lascia orfana (13/08)

Decisione dell'utente: un asse variante per la colonna di `b03`. Eseguito, e la misura ha
allargato la voce prima di eseguirla. Dettaglio in `scratchpad/hero-asse-colonne.md`.

Fatti del kit da non ri-derivare, misurati su **12 pagine concept × 3 larghezze**: a **sm e md
tutte e dodici sono identiche** (310/434 e 401,66/562,33) — **l'asse morde solo a lg**, dove ci
sono **tre** ripartizioni: `5+7` (default, 8 pagine), `5+6` (**a03, a04** — cambia solo la
colonna di testo) e `6+6` (**b03, b05** — entrambe). `a05` dichiara `col-lg-7`, che è una
**ripetizione** del valore di sm, non un cambio.

> **Una riga Bootstrap non deve chiudersi.** Su `a03`/`a04` le colonne fanno 485+582 = 1067 su
> 1164: restano **97px vuoti**, e non è un errore di misura — le colonne flottano. Un modello che
> le forzasse a sommare 12 sarebbe più «pulito» e sbagliato.

> **`createSlot()` crea anche una PROPERTY nuova sul set**, e ripuntare poi
> `componentPropertyReferences` allo slot originale **non la rimuove**: resta orfana. Dopo due
> riparazioni di clone il set aveva **tre** property `Advantage`, e un consumatore avrebbe visto
> tre slot. Si trova solo rileggendo `componentPropertyDefinitions` **dopo** aver scritto — non
> c'è errore, e la resa è identica. Si toglie con `deleteComponentProperty`, previa guardia che
> nessuno SLOT la citi. (E `slotSettings` **non è una proprietà del nodo SLOT**: sta sulla
> definizione della property, quindi non va copiata quando si ricostruisce uno slot.)

> **Una guardia su un totale assoluto genera falsi allarmi; quella sulla forma no.**
> `getInstancesAsync()` ha dato **98** prima di una rinomina e **170** subito dopo, sullo stesso
> file: il totale dipende da quali page sono caricate, e raddoppia i nodi che vivono nello slot
> di un'istanza. La guardia `!== 98` ha bloccato la scrittura — giustamente, perché non sapevo
> perché — ma il controllo che decide è **per variante**, e lì era 98 identico voce per voce.
> *Quando un totale salta e la ripartizione no, a essere cambiato è il contatore.*

## Le bolle, posate: il «binario» che rende una posizione percentuale (13/08)

Chiusa la voce 5. Dettaglio in `scratchpad/bolle-fotogramma.md`; componente `.atom/animation-objgroup`
(`13835:5270`), colore in `Theme` (`component/hero/bubble/fill`).

> **`relative-transform` non è sovrascrivibile su un'istanza** — verificato con un esperimento,
> non dedotto (si aggiunge a `min-size`, `stack-positioning`, `vertical-constraint`). Quindi la
> `x` di una forma dentro un'istanza **non si scrive**, e una posizione che è una **percentuale**
> del contenitore non si può baccare per istanza.

> **Il binario è il modo di esprimere una percentuale in Figma.** Ogni forma sta dentro un frame
> largo **0,01** con vincolo `SCALE` — che scala la `x` col contenitore e lascia 0,01 a 0,01 — e
> la forma dentro porta l'offset costante con `MIN`. In verticale `MAX`, che *è* il `bottom`
> costante del CSS. Così **un solo componente serve tutte e cinque le larghezze**, xs fluido
> compreso: Δy **0,01 su tutte e 20 le bande**, Δx max **0,29** (l'arrotondamento del gutter a md).

> **`offsetWidth`/`offsetHeight` SONO il border box; sommare i bordi a mano no.** La prima sonda
> faceva `width + borderTop + borderRight`, giusto solo a bordi uguali — e lo span-triangolo li ha
> **0/50/100/50**. Con quella formula la ricostruzione sbagliava di **98 px**; con `offsetWidth`
> va a **0,019 px** su 200 span.

> **Ho ri-digitato a mano un TSV prodotto dalla macchina e ci ho messo dentro un errore.** Il
> confronto accusava 23 px su una banda; riletto dal file, Figma dava il valore giusto — avevo
> copiato la riga di md dentro quella di sm. *Spezzare la chiamata è legittimo, ricucire due
> risposte a mano no*, e vale anche quando la risposta è un numero solo.

## Il dump che legge la scatola vecchia, e i difetti che una pagina maschera per le altre (13/08)

`cerca` chiusa a **+0 / −8 / −8 / +0** (il residuo di sm·md e' quello dei float, gia'
argomentato); blocchi 8×8 a xs **29,2 % → 20,55 %**. Dettaglio in
`scratchpad/schermata-cerca.md`. Ne escono quattro cose che valgono oltre la schermata.

> **`n.height` puo' essere stantio, e il dump delle 200 altezze lo leggeva.** Dopo una
> scrittura su una main condivisa, Figma non ricalcola le scatole degli antenati finche'
> qualcuno non chiede il layout — e `dump_altezze.js` si ferma **al** frame di pagina senza
> mai scendere. Sette pagine sono state riportate ferme mentre erano cresciute di 12
> ciascuna, e il TSV era valido: si apre, risponde a tutto, coi numeri di prima. Rimedio in
> codice: si legge `absoluteBoundingBox.height` (che **forza** il ricalcolo) e si dichiara
> l'elenco delle righe stantie. *Il rilevatore di geometria stantia non e' una misura: e' la
> differenza fra due modi di leggere la stessa quantita'.*

> **Una pagina che corregge i propri difetti per override li nasconde a tutte le altre.**
> `banner-campaign` e' condivisa da 8 pagine; `cerca` aveva gli override che la rendevano
> giusta, e la main sbagliava **tre** cose che nessuna misura su `cerca` poteva vedere: il
> bottone a `Size=default` (52) con icona dove il kit da' `.btn-xs` (36) senza, un **secondo
> bottone acceso** che il kit non ha, e `p-small` senza il `margin-bottom: 8` dei fratelli.
> Si vedono solo misurando una **seconda** consumatrice: il difetto e' emerso perche' la
> correzione su `cerca` ha mosso sette pagine e ho chiesto perche' non si muovessero.

> **In un gruppo, l'altezza la detta il figlio piu' alto, non la property che stai
> guardando.** Il gruppo restava 52 anche dopo aver portato il bottone a `Size=xs`: a
> comandare era il **secondo** bottone (`button/text/on-white`, 52), acceso e mai usato.
> Avevo attribuito il residuo alla propagazione dell'istanza, e la lettura per nome del
> singolo bottone confermava la diagnosi sbagliata perche' quel bottone *era* gia' a 36.

> **Un margine di vendor non e' un fatto della pagina su cui lo trovi.**
> `.slick-slider .slick-list { margin-bottom: 4px }` (`accessible-slick-theme.css:129`) vale
> per **ogni** carosello del kit. Morde solo dove l'altezza e' guidata dal contenuto: su
> `.campaign-alfa` a xs si vede, da sm il `max-height: 362px` (`core.css:6801`) lo mangia. E
> il gemello di segno opposto: **`my-3` sostituisce il `margin-bottom: 8` di `.btn-container`**
> (`core.css:12744`), quindi dove l'utility c'e' il token `component/button/group/margin` va
> **scollegato**, non sommato — altrimenti lo stesso margine si conta due volte, una per
> portatore.

## Il gutter non appartiene alla colonna (13/08, chiusura del blocco 6 di `assistenza-home`)

`assistenza-home` chiusa a **−2,28 / −10 / −9 / −1** (Σ 22,28), blocchi 8×8
**18,56 / 17,22 / 14,04 / 11,50 %**. Dettaglio in `scratchpad/schermata-assistenza-home.md`.
La voce di backlog diceva tre cose e **nessuna reggeva** alla rimisura; sotto ce ne sono
quattro che valgono oltre la schermata.

> **Σ che smette di scendere non vuol dire schermata finita.** Il blocco 6 non aveva difetti
> di altezza oltre al residuo dichiarato, e aveva **148px di larghezza sbagliata a sm**, 4px
> di indentazione a tutte le bande e i **testi nelle colonne sbagliate**. Σ è identico prima e
> dopo. Un ciclo per schermata che si ferma quando il numero smette di muoversi chiude sul
> difetto piu' visibile che gli resta.

> **Il gutter non appartiene alla colonna, appartiene alla riga.**
> `component/main-pills/collection-link/item-min-width` includeva i 12 di `padding-right` del
> `li`, e le voci uscivano 12 troppo larghe **senza che la scatola totale sbagliasse**: la
> somma torna lo stesso, perche' il gutter mancante e' esattamente il di piu' delle due
> colonne. E' la stessa aritmetica delle due famiglie `tech/grid/width/{container,content}`,
> vista dal lato di un `min-width`.

> **Una composizione di classi puo' cambiare un valore che la classe base dichiara.**
> `.list-arrow-large li` indenta 30 (icona 24 + gap 6); `.list-arrow-large.list-tailback li`
> indenta 40 con `::before` a left 12, cioe' gap **4** — e la `ul` sborda di 12 per lato. Chi
> modella la classe base e poi «aggiunge il modificatore» sbaglia il gap di 2 e la larghezza
> di 12. La composizione compare **una volta sola in tutto il kit**: non paga una famiglia
> Figma, paga l'override — il criterio di `cerca-risultati-luoghi` applicato al contrario.

> **L'impacchettamento dei float non e' pari/dispari.** Con una voce alta il doppio, la
> colonna sinistra prende `0,3,5,7,9` e la destra `1,2,4,6,8`; solo quando le voci sono tutte
> uguali le colonne alternano. Figma metteva pari/dispari a tutte e quattro le bande — giusto
> a lg **per coincidenza**, e a xs, dove le due colonne si impilano, produceva
> `0,2,4,6,8,1,3,5,7,9` invece dell'ordine del DOM. *La ripartizione si misura leggendo la `x`
> delle voci, non si deduce dall'algoritmo.*

E, terza volta in due giorni: **il selettore per nome non trova gli stessi oggetti su pagine
diverse.** Un censimento su `tailback` ha risposto «il blocco non c'e'» su `gamma` e
`scheda-default`, dove si chiama `content (Link utili)` e `Link utili` — e dove ci sono due
difetti veri (`col-sm-*` al posto di `col-md-*`, e la lista che manca del tutto).

## Due regole gemelle sono una decisione sola (13/08, `a01` chiusa a Σ0)

`a01` a **2323 · 1853 · 2025,19 · 2080**, il kit al pixel, blocchi 8×8
**11,96 / 8,85 / 8,68 / 8,53 %**. Dettaglio in `scratchpad/schermata-a01.md`. Il blocco aperto
portava l'ipotesi «probabilmente una griglia che non riflusce»: erano **quattro difetti
indipendenti**, nessuno di riflusso, e tutti e quattro **identici sulle 44 bande delle 11
concept** — che sono scese tutte insieme.

> **Due regole CSS gemelle, stesso scope e stessi valori, sono UNA decisione scritta due
> volte.** Il kit dichiara il `pop` della pillola in due righe —
> `.display-pop .main-pills:not(...) .box-editable-area p` (`core.css:14419`) e
> `… .list-check li` (`:14425`) — separate solo perche' ognuna porta altri selettori compagni.
> Qui la regola «due ancore diverse restano due token» **non si applica**: non sono due ancore,
> e' la stessa. Un solo stile, con la descrizione che nomina entrambe le righe **e il
> `:not(...)`** — perche' l'esclusione di `main-pills-collection-link`, `main-pills-lead` e
> delle pillole con accordion e' parte dell'ancora, non un dettaglio.

> **Lo stesso stile e' giusto in un punto e sbagliato dieci centimetri piu' sotto, e a
> discriminare e' il SELETTORE, non il componente.** Nella stessa pagina il `pop` vale per il
> `<p>` dentro `.box-editable-area` e **non** per il testo NUDO dentro `.main-pills-wrap` (la
> pillola wizard, dove il kit ha letteralmente `...` come nodo di testo): 18/26 il primo, 16/24
> il secondo. Una passata «uniformiamo la tipografia della pillola» avrebbe sbagliato di 2px a
> lg su undici pagine.

> **La utility che decide una spaziatura puo' essere per pagina anche dentro una famiglia
> omogenea** — e la nota che avevo scritto qui era sbagliata. Il `.btn-container`
> dell'advantage: **sei** concept scrivono `mt-3` (24 costante), **cinque** scrivono `mt-md-3`
> (8 · 8 · 24 · 24). Quindi il `paddingTop` resta override d'istanza e sulla main sale solo il
> `paddingBottom`, che invece e' comune a tutti: **16 a xs, 8 da sm** — gli 8 del `margin-bottom`
> del `.btn` piu', a xs, gli 8 di `.btn-container` (`core.css:12744`).

> **Il conto di un difetto tipografico non e' il delta di interlinea.** Le voci di `.list-check`
> rese 16/24 invece di 18/26 costavano −4 sulla prima lista e **−30 sulla seconda**: a 16px una
> voce non va a capo dove il kit la manda a capo a 18px. *Un corpo sbagliato si paga in righe,
> non in pixel di interlinea.*

## Concept B: quattro difetti della famiglia, non della pagina (14/08)

Aperta `b03` (Σ218) e chiusa **tutta la fascia**: le cinque Concept B da **Σ1340 a Σ260**,
180 frame su 200 fermi. Dettaglio in [`scratchpad/schermata-b03.md`](scratchpad/schermata-b03.md).
Fatti del kit da non ri-derivare.

- **`.content-multiwrap-pattern` e' solo di Concept A**, e vale **+78 esatti**: `padding: 1px 0`
  sul blocco (`core.css:8144`), `margin-top: 28` + `padding-top: 16` sul primo wrap (`:8148`),
  `margin-bottom: 32` sull'ultimo (`:8153`). Il kit lo da' a **10 pagine su 50** (`home` con
  `pattern-02`, `scheda-default` ×2, `a01`–`a06`, `myposte-index`, `bacheca-messaggio`).
- **`.bg-white` non dipinge bianco: rende `rgba(0,0,0,0)`.** Il fondo che si vede e' il
  `#FDFDFD` della pagina. `.bg-cyan` invece e' `#f2f8ff`.
- **`.content-heading` e' identica su Concept A e B**: `text-left text-sm-center` →
  **`left` a xs, `center` da sm** (l'utility batte il `text-align: center` del pattern),
  **24/36** a xs·sm·md e **28/42** a lg, `margin-bottom: 8`. Cioe' `heading/medium`, che la
  rampa la risolve da se'.
- **`.col-sm-12` galleggia da sm e non a xs, e questo cambia chi possiede i margini.** Floated
  = BFC, i margini dei figli restano dentro la cella (la nota dell'advantage misura 52); a xs
  e' un blocco normale, i margini escono e collassano (la cella misura 36 e i 4/16/8 vivono
  nella riga). E il `margin-bottom` finale **conta**, perche' `.row` ha il clearfix di Bootstrap.

E quattro regole di metodo, tutte pagate qui.

> **Un token giusto sulla pagina sbagliata e' invisibile a ogni censimento di valore.** I
> quattro `component/main/multiwrap/*` esistevano, avevano l'ancora `core.css:8144-8156` in
> descrizione e i numeri esatti del kit. Il difetto era **chi li consuma**. Nessuna passata sui
> letterali, sulle geometrie stantie o sugli override poteva trovarlo: il legame c'era ed era
> ben fatto. Lo trova **solo** un invariante calcolato sui due lati — «quali pagine il kit
> mette in questa classe» contro «quali pagine in Figma portano questa firma».

> **Un difetto che a xs allunga e a lg accorcia e' una larghezza, mai un valore.** La pillola
> dell'offerta era `FIXED` a **336·744·964·1164**, cioe' le larghezze del **`.container` di
> pagina**, dentro colonne da 390·596·779,33·946: a xs il testo andava a capo di piu' (+126), a
> lg di meno (−78). Messa a `FILL` e' uscita **658·514·466·488**, il kit al pixel, senza
> inventare un numero. *Che le righe di testo tornino da sole e' una prova piu' forte
> dell'altezza: un'altezza si azzecca col numero sbagliato, un punto di andata a capo no.*

> **Il margine di un blocco che DIPINGE non puo' stare come suo padding.** La convenzione del
> file (`component/main/utility/margin-bottom-4-sm-5` e gemelle) mette il margine come
> `paddingBottom` del blocco stesso, ed e' lecita finche' il blocco non dipinge. `#content-abstract`
> di Concept B ha `bg-color-custom-0N`: li' il padding cadrebbe **dentro la vernice** e
> allungherebbe il fondo colorato di 32px. Creata `component/main/utility/margin-bottom-2-sm-5`
> (8·32·32·32) e messa come `paddingTop` del blocco **successivo**, con una guardia nello script
> che si rifiuta se il ricevente ha un fill.

> **Quando una correzione vale per N pagine identiche, il delta per banda e' una verifica
> gratuita.** Le cinque Concept B condividono lo stesso `#content-main` nel kit (750·606·566·594):
> quindi la stessa correzione **deve** produrre lo stesso numero su tutte e cinque. Ha prodotto
> **−194 / +4 / +28 / +40** su cinque pagine su cinque — e se una avesse preso la correzione a
> meta', si sarebbe vista senza aprire nulla.

## Lo spec `tabella`, e quattro no-op che non falliscono (14/08)

Secondo tempo del giro Concept B: `.building-blocks/advantage-detail-spec/riga` portato al
kit (**46 · 59 · 46**), `b03` a **−56 / −4 / +2 / +2**, blocco di `a03` a **−48 / −4 / −4 / +2**,
**192 frame su 200 fermi**. Fatti del kit da non ri-derivare: `.advantage-detail-spec` ha
`py-2 px-1` (8/4/8/4) e **`min-height: 46px`** (`core.css:8822`) — e' quel minimo, non il
contenuto, a fare i 46 della riga a una riga sola; il filetto e' `.border-xs-bottom` 1px
**`#c6c6c9`** (`core.css:2575`) sulle prime due righe e **non** sulla `price`; la cella prezzo
e' un `table-row` con `price-value` 36px/**34** (40 a lg) e supvalue/currency 20/26, quindi
**34**; i due bottoni si impilano a xs per `.block-xs`, 8+36+8 due volte = **104**.

> **Prima di uno swap «ovvio», campiona la vernice.** Un `button/text/on-white` accanto a un
> `button/default/on-light` grida incoerenza fra fratelli, ed ero pronto a scambiarlo. Ma
> `.btn-default` nel kit rende **fondo trasparente, bordo trasparente, raggio 10 a xs**: e'
> esattamente `button/text/*`. Il set `button/default/on-light` non ha nemmeno un
> `Type=default` — avrei messo `secondary`, cioe' un bottone contornato. *L'incoerenza fra
> fratelli e' un ottimo rilevatore e un pessimo giudice.*

> **`layoutMode` non e' sovrascrivibile su un figlio d'istanza, e non lo dice.** La scrittura
> passa senza errore e il frame resta com'era. Si aggiunge a `min-size`, `stack-positioning`
> e `relative-transform`, ma e' peggiore delle altre tre: quelle **sollevano**, questa no.

> **Un asse puo' esistere e non fare niente.** `button-group/default` ha `responsive=true|false`,
> e a xs le due varianti sono **identiche**. Provato e revocato: una property che dichiara una
> responsivita' che il componente non ha e' peggio della sua assenza.

> **La geometria di un'istanza dentro uno slot resta stantia anche in call pulita.** Tre righe
> dichiaravano `AUTO` + `HUG` + `minHeight 46` + padding 8/8 e misuravano 48 tutte e tre, cioe'
> il valore di prima. Le ha sbloccate il round-trip `AUTO → FIXED → AUTO` **sul solo asse
> counter**. *Una scatola che contraddice i propri campi non e' un difetto di modello: e' una
> scatola che nessuno ha ricalcolato.*

> **Azzerare il padding di un'istanza non toglie l'override: lo crea.** Volevo riportare le
> righe al padding della main e ho scritto `0`: si sono schiacciate tutte sul `min-height`.
> Per tornare alla main si scrive **il valore della main**, letto da `mainComponent`.

> **Il contenuto di uno SLOT autorato per pagina non segue la main.** Tolta la quarta riga
> dalle quattro varianti `tabella`, sulle otto bande di pagina c'era ancora: lo slot `Righe` e'
> autorato li'. La nota **aggiunta** alla main invece e' arrivata — *si eredita cio' che il
> main aggiunge fuori dallo slot, non cio' che toglie dentro.*

## `b04` e `b05` chiuse, e il compensatore che era un clamp (14/08)

Sedicesima e diciassettesima schermata a Σ0, il kit al pixel alle quattro bande
(`b04` 2135 · 1743 · 1919,1875 · 1960; `b05` 2039 · 1697 · 1919,1875 · 1946). Cancello:
**193 frame fermi, 3 mossi**. Fatti del kit da non ri-derivare: `.abstract-wrap` ha
**`min-height` 290 a sm·md e 356 a lg**, e `auto` a xs; `.advantage-detail-spec-boxed` misura
**78** e porta un **`margin-bottom: 8`** che esce, quindi la cella `.advantage-spec` misura
**86**; `template=base` del kit e' **76 · 68 · 84 · 84** (quello di `a04`), e la nota di `b05`
e' un `<p class="fs-extrasmall … mt-1 mt-sm-2">` alto 18, con margini 4/8 a xs e 8/8 da sm.

> **Un difetto assorbito da un clamp non ha bisogno di un secondo difetto per sparire.** Avevo
> scritto in consegna «la pagina e' a delta zero e l'advantage sbaglia di −34: da qualche parte
> c'e' un +34 esatto che lo maschera», ed era la spiegazione giusta per la forma sbagliata. Non
> c'era nessun +34: c'era un `min-height` che domina il contenuto. La differenza e' pratica —
> cercare un secondo difetto fa scavare dove non c'e' niente, riconoscere un clamp dice subito
> che **la correzione e' sicura e a costo zero** sulle bande clampate.

> **La scatola giusta e il totale sbagliato dicono che il difetto sta FUORI dalla scatola.**
> Il box boxed misura 78 su tutti e due i lati: confrontare lui avrebbe chiuso l'indagine con
> un «tutto a posto». E' il confronto della **cella che lo contiene** (86 contro 78) a nominare
> il margine.

> **Prima di costruire un pezzo mancante, chiedi se il template e' gia' giusto per l'ALTRO
> consumatore.** `template=base` rendeva 76 · 68 · 84 · 84, cioe' **esattamente il kit di
> `a04`**: il modello non era incompleto, era `b05` ad aggiungere un `<p>`. Modellato come
> BOOLEAN di default `false` — la forma di `content-pattern` — cosi' `a04` non si muove di un
> pixel.

> **Una camminata che perde frame non fallisce, e il colpevole puo' essere il file che
> cambia.** Un cancello ha riportato 192 frame su 200 senza errore: non era la sonda ne' una
> regressione, era l'utente che stava lavorando nella page. *Un censimento su un file che
> qualcun altro sta scrivendo non e' un censimento* — vale per Figma come per una cartella.
> Rimedio: la guardia sul **totale atteso**, che si rifiuta invece di riportare un numero
> plausibile.

## La tavola di stato si rigenera, e il conteggio delle righe non la verifica (14/08)

Direttiva dell'utente: **la tavola Figma `STATO — ciclo per schermata` va aggiornata sempre.**
`PIANO-SCHERMATE.md` lo diceva gia' («lo stato vive in due posti che devono coincidere, e se
divergono ha ragione la tavola: e' quella che si vede aprendo il file») ed era rimasta ferma
di due giri, con i Sigma di schermate nel frattempo chiuse. Ora la si rigenera con
`tools/gate/tavola_stato.py`, che prende i numeri da `classifica.py` e tiene a mano **solo lo
stato**, che e' un giudizio.

> **Contare i `\n` di una colonna e' la quantita' che la scrittura conserva per costruzione:
> non puo' fallire.** La prima scrittura aveva 50 righe in tutte e quattro le colonne e la
> tavola era comunque sbagliata — i delta lunghi **andavano a capo** dentro una colonna larga
> 220, quindi le righe *rese* non erano piu' 50 e da `cerca-spedizioni` in giu' nome, delta e
> Sigma appartenevano a schermate diverse. La verifica che serviva era **lo screenshot**, e
> l'ha trovato in un colpo. *Quando una guardia confronta il prima e il dopo di una quantita'
> che il metodo non puo' cambiare, non e' una guardia.*

> **Un testo che va a capo non e' un difetto di testo: e' una colonna troppo stretta.** Il
> rimedio e' `textAutoResize = 'WIDTH_AND_HEIGHT'` sulla colonna e la stessa larghezza
> sull'intestazione — non accorciare i numeri, che sono il dato.

> E dopo ogni scrittura sulla tavola, il **gate di igiene della sezione**: `[minY, w−maxX,
> h−maxY, minX]` tutti a 80. Qui il margine inferiore era sceso a 60 perche' il cappello e'
> cresciuto di una riga.

## L'ordine e' a fasce, e senza `--form` lo strumento sceglie la schermata sbagliata (14/08)

Richiamo dell'utente: **prima le schermate con un form, poi le attivita' post login, poi il
resto** — e la distanza dal kit vale **dentro** la fascia. E' la direttiva del 12/08, scritta
sia in `classifica.py` sia nel cappello della tavola Figma; il 14/08 l'ho disattesa due volte
di fila, e per la stessa ragione: ho eseguito `classifica.py` **senza `--form`**.

> **Uno strumento con la priorita' dentro, invocato senza l'opzione che la accende, non e' un
> ordine sbagliato: e' un ordine diverso che sembra quello giusto.** Senza il flag la testa
> della lista era `b04`, `b05`, `b01`, `b03` — tutte della **terza** fascia — mentre la prima
> aperta della fascia col form era `cerca-risultati`. Rimedio in codice:
> `tools/gate/tavola_stato.py` passa `--form` sempre e si **rifiuta** se non trova le tre
> bande.

> **E la tavola contraddiceva la propria legenda.** Il cappello dice «Tre fasce, da direttiva
> … dentro ogni fascia, la distanza dal kit», e la tabella sotto era ordinata per Sigma
> globale. *Una legenda che descrive un ordine che i dati non hanno e' peggio di nessuna
> legenda: rende l'errore illeggibile.*

## Le utility Bootstrap: una scala `tech` e 33 rampe, tutte ad alias (14/08)

Direttiva dell'utente: **usare alias, sia sulla scala semantica sia su una scala «tech», per
gestire tutte le casistiche.** Censite le utility `m*`/`p*` sulle **50 pagine assemblate**:
**51 rampe distinte**, di cui **18 costanti** (1752 occorrenze, l'80 %) e **33 responsive**
(429). Costruito: `tech/spacing/step-0..6` + `component/main/utility/spacing/<rampa>` × 33.

- **Il LATO non va nel nome.** In Figma la variabile non ha lato: lo sceglie il *binding*
  (`paddingTop` contro `paddingBottom`). `mt-2` e `mb-2` sono **la stessa variabile** usata due
  volte — e infatti i sei token preesistenti, che il lato ce l'avevano nel nome
  (`margin-bottom-4-sm-5`, `padding-top-2-sm-3`, …), erano cinque rampe delle 33 scritte due
  volte con nomi diversi.
- **Le costanti non meritano un token proprio.** `mt-3` = 16 a tutte le bande **e'** il passo
  della scala: un `padding-top-3` valorizzato 16·16·16·16 e' il **passaggio puro 1:1** che il
  giro del 30/07 aveva cancellato 19 volte, e che stavamo ricreando.
- **Le rampe si', e sono 33.** Una variabile per modo *e'* la rampa: e' l'unica informazione
  che la scala non puo' portare.

> **La scala `tech` non e' un livello di comodo: e' una tabella di traduzione, e serve perche'
> le due numerazioni NON coincidono.** Il primitivo `spacing/1` vale **8** (passo **2** delle
> utility) e `spacing/2` vale **16** (passo **3**): la scala del design system e' un
> moltiplicatore di 8, quella delle utility e' `0 · .25 · .5 · 1 · 1.5 · 2 · 2.5 rem`. Senza
> `tech/spacing/step-N` chi legge il markup deve ricordarsi lo scarto a memoria.

⚠ **E quella scala NON e' «di Bootstrap»** — correzione del 14/08, e vale la pena essere
precisi perche' il nome sbagliato manda chi verifica a cercare la corrispondenza dalla parte
sbagliata. **Bootstrap 3 non ha nessuna utility di spaziatura**: niente `m-*`/`p-*`, niente
`$spacer`, niente mappa numerata — la spaziatura vive dentro i componenti e nel gutter
(`$grid-gutter-width`). `$spacer` e i `$spacers` nascono in **Bootstrap 4**. Le `.mt-N`/`.pt-N`
di questo kit (`core.css:1886` e `:2256`) sono un'**invenzione dell'autore** che ne prende in
prestito la *sintassi di classe* e **diverge dai valori** proprio dove conta:

| passo | kit | Bootstrap 4/5 |
|---|---|---|
| 1 · 2 · 3 · 4 | .25 · .5 · 1 · 1.5 rem | uguali |
| **5** | **2rem = 32** | **3rem = 48** |
| **6** | **2.5rem = 40** | non esiste |

Quindi `tech/spacing/step-N` e' ancorata al **kit**, non a Bootstrap, e la sua descrizione deve
dirlo: chi la verifica contro la doc di Bootstrap trova `-5` sbagliato di 16px e apre una voce
che non esiste.

> **Un cambio di vocabolario si verifica dal fatto che NON muove niente.** Rinominati sei
> token e ri-valorizzati ad alias, create 35 variabili: **196 frame su 196 fermi, zero mossi.**
> E' il cancello piu' forte disponibile — se un valore fosse sbagliato, una pagina si
> muoverebbe.

⚠ Nella descrizione di ogni rampa sta anche la regola pagata lo stesso giorno: **se l'utility
e' un margine e il nodo che la emette dipinge, il portatore non e' il suo padding** — cadrebbe
dentro la vernice; si mette come padding del nodo adiacente, che non dipinge.


## Correzione: il contratto della scala primitiva regge 13 volte e si rompe 4 (14/08)

Avevo scritto qui sopra che «`spacing/N = 8×N` si autodescrive ed e' coerente con le
frazioni». **Meta' vera.** Misurata la scala per intero:

| nome | px | nome × 8 | |
|---|---|---|---|
| `0` `1-4` `3-8` `1-2` `1` `5-4` `11-8` `3-2` `2` `3` `4` `5` `6` | 0 · 2 · 3 · 4 · 8 · 10 · 11 · 12 · 16 · 24 · 32 · 40 · 48 | uguale | ✅ **13 su 17** |
| `7` | **64** | 56 | ✗ |
| `8` | **80** | 64 | ✗ |
| `9` | **96** | 72 | ✗ |
| `10` | **112** | 80 | ✗ |

Da `spacing/7` la scala **passa in silenzio al passo 16** tenendo un nome che promette il
passo 8. Le frazioni invece sono esatte tutte e sei (`1-4` = 2, `3-8` = 3, `1-2` = 4,
`5-4` = 10, `11-8` = 11, `3-2` = 12).

> **Un contratto che regge 13 volte su 17 e' peggio di nessun contratto**, perche' chi lo
> verifica su un campione lo scrive come fatto — che e' esattamente quello che ho fatto io
> stamattina, in questo file, senza guardare la coda.

> **Le frazioni sono un sintomo da leggere, non solo una notazione.** `1-2` = 4 e' il passo 1
> di Bootstrap e ricorre ovunque: si e' guadagnata il posto. Ma `3-8` = 3, `5-4` = 10 e
> `11-8` = 11 non sono «mezzo gradino»: sono **misure una-tantum** del CSS travestite da
> gradini. Un valore misurato che prende un nome di scala fa sembrare la scala piu' fitta di
> quanto sia, e invita a scegliere 11 quando si intende «poco piu' di 8».

**La base 8 pero' e' quella giusta, e la prova e' la distribuzione**: i valori che ricorrono
davvero sono 8 · 16 · 24 · 32 · 40, che su base 4 sarebbero 2 · 4 · 6 · 8 · 10 — **tutti
pari**, cioe' una scala che spreca meta' dei suoi interi. Il 4 e' correttamente «mezzo passo».

## La scala riparata, e il nome che mentiva su una catena sana (14/08)

Eseguito tutto quello che il paragrafo qui sopra lasciava «da fare, se si tocca». Cancello:
**196 frame, 196 fermi, 0 mossi** — `{"frame":196,"ferme":196,"mosse":0,"dettaglio":[]}`.
E' la forma di verifica gia' scritta per il giro sulle utility: *un cambio di vocabolario si
verifica dal fatto che NON muove niente.*

- **Coda riparata**, rinominando **in ordine decrescente** perche' i nomi di arrivo sono
  ancora occupati da quelli di partenza: `10`(112)→`14`, `9`(96)→`12`, `8`(80)→`10`,
  `7`(64)→`8`. La scala ora e' `0 · 1-4=2 · 1-2=4 · 1=8 · 3-2=12 · 2=16 · 3=24 · 4=32 ·
  5=40 · 6=48 · 8=64 · 10=80 · 12=96 · 14=112`, con **`contrattoRotto: 0`**.
- **Le tre una-tantum fuori dalla notazione frazionaria**: `3-8`→**`measure/3`**,
  `5-4`→**`measure/10`**, `11-8`→**`measure/11`**, ognuna con in descrizione il ruolo
  semantico che la consuma (`spacing/padding/compact-block`, `spacing/padding/compact-inline`,
  `spacing/gap/media`) e la ragione per cui le tre frazioni rimaste (`1-4`, `1-2`, `3-2`) sono
  invece suddivisioni vere.
- **Token costante ritirato**: i 28 legami di nodo su `component/main/utility/spacing/3`
  migrati a `tech/spacing/step-3` — con la guardia che risolve **entrambi** lungo la catena di
  alias ai quattro modi *prima* di scrivere — poi zero consumatori sui tre portatori
  (`daVar: []`, `daStile: []`, `daNodo: 0`) e cancellazione.

> **Correzione a me stesso, nello stesso giorno in cui l'avevo scritto.** Avevo chiamato
> `3-8`, `5-4` e `11-8` «misure una-tantum travestite da gradini», ed era vero a meta': il
> censimento dice che ognuna ha **esattamente un alias entrante da un ruolo semantico**, cioe'
> la catena `primitivo → semantico → componente` era **gia' quella giusta**. A mentire era
> solo il **nome**, che le faceva sedere sulla scala. La differenza non e' accademica: la mia
> descrizione suggeriva di ricablarne i consumatori, e non c'era niente da ricablare — bastava
> spostarle in un altro spazio di nomi. *Prima di dire che un valore e' fuori posto, guarda
> chi lo consuma: un nome sbagliato su una catena sana si ripara rinominando.*

> **Una rinomina in blocco su una scala numerica va fatta in ordine decrescente**, altrimenti
> il primo passo (`7`→`8`) collide con un nome vivo. Non da' errore di Figma: darebbe due
> variabili omonime, cioe' esattamente la collisione di vocabolario gia' pagata con
> `button/default/height-md`.

## Il pin del modo che contraddice la propria pagina (14/08)

**57 pin `Responsive` tolti, 193 bande su 196 ferme, 3 mosse.** Dettaglio e tabelle in
[`scratchpad/pin-modo/RAPPORTO.md`](scratchpad/pin-modo/RAPPORTO.md).

L'invariante non ha bisogno del kit: un frame di pagina dichiara la sua banda con
`explicitVariableModes[Responsive]`, e **un discendente che ne dichiara un'altra contraddice
la pagina che lo contiene**. Censimento su 196 frame su 196: **1213 pin concordi, 57
discordi**, in otto famiglie (puntini di carosello 30, `media-wizard` 9, `abstract-advantage`
5, `box-advice` 4, `.pattern/card/wizard` 3, le card di `cerca-risultati` 3, `box-message` 2,
`Footer` 1). **53 su 57 puntano a `sm`**: la firma di istanze duplicate da una banda all'altra
col pin che si porta dietro il modo di partenza.

> **54 su 57 erano inerti — e «inerte» non vuol dire «piccolo».** Nessuna variabile del
> sottoalbero cambiava fra le due bande, quindi il pin sbagliato rendeva la cosa giusta: per
> questo la classe è sopravvissuta a ogni cancello di geometria. **Non si trova misurando, si
> trova interrogando la coerenza.** Dei tre vivi, uno valeva 24px di altezza e uno **420px di
> larghezza** (le card di `cerca-risultati` a lg erano larghe 720 in un container da 1140,
> perché `tech/grid/width/content/col-12` risolveva al modo `sm`).

> **La ridondanza è ciò che ha reso possibile l'errore.** 1213 pin su 1270 ripetevano il modo
> che il frame già dichiara: inutili, e proprio per questo invisibili — duplicando un'istanza
> da sm a lg il pin *doveva* esserci, era solo sbagliato. Tolti tutti e 57 invece di
> correggerli: **un pin che ripete l'antenato non ha ragione di esistere**, e finché esiste la
> classe può ricomparire.

> **Il pin sbagliato di `b03` mascherava un difetto vero**: a md la pagina era a +2 e ora è a
> −4. La prova che la correzione è giusta non è il suo numero, è la **gemella**: `b01`, con la
> stessa identica correzione, è andata a **delta 0 esatto** contro il kit. *Quando una
> correzione peggiora una pagina e ne chiude un'altra al pixel, a essere sbagliato non è la
> correzione.*

**E la base era stale su `a05`** (+8 a sm·md·lg): non per i pin, ma per il lavoro del giorno
prima su `advantage-detail-spec/riga`, che tocca `template=boxed`. Il diario di `b04`/`b05`
dichiarava «`a05` non si è mossa», ed era vero quel giorno. *Una base non marcisce quando la
si scrive: marcisce quando si scrive altrove.*

## `utility/` non è `tech/`: la scala di spaziatura cambia casa (14/08)

Domanda dell'utente: *«utility» non è un nome migliore di «tech»?* La risposta è **sì per la
scala di spaziatura e no per il resto**, e il conto lo decide un censimento, non il gusto:
in `tech/` vivono **49 variabili** e sono tutte **griglia, container, viewport, breakpoint** —
`tech/grid/width/content/col-6`, `tech/container/max-width`, `tech/viewport/default-width`.
**Nessuna di quelle è una classe di utilità**: sono la geometria del framework. Rinominare
`tech/` in blocco avrebbe messo la parola sbagliata su 49 variabili per farne guadagnare 7.

Fatto invece lo **split**, 40 variabili rinominate e zero create:

| prima | dopo | |
|---|---|---|
| `tech/spacing/step-3` | **`utility/spacing/3`** | 7 costanti |
| `component/main/utility/spacing/2-sm-3` | **`utility/spacing/2-sm-3`** | 33 rampe |

Cancello: **196 frame, checksum identico alla cifra** — *un cambio di vocabolario si verifica
dal fatto che NON muove niente.*

> **Il vecchio nome delle rampe conteneva una bugia di tier.** `component/main/utility/…` dice
> «di `main`», e non c'era niente di `main`: sono rampe di utility usabili ovunque, e infatti
> le consumano card, hero e pillole. Il nome sbagliato non produce nessun difetto di resa —
> produce un difetto di *ricerca*: chi cerca la rampa per una card non guarda sotto `main`.

> **Ora il nome È il suffisso della classe.** Dal markup alla variabile senza pensare:
> `mt-3` → `utility/spacing/3`, `mt-2 mt-sm-3` → `utility/spacing/2-sm-3`. Il lato resta fuori
> dal nome — lo sceglie il binding — ed è scritto in ogni descrizione, perché è la domanda che
> ogni lettore si fa per prima.

**Le 40 descrizioni riscritte** portano l'ancora (`core.css` `.m-0` :1778, `.p-0` :2158,
`.gap-0` :1693), la regola del lato, l'avvertimento sul margine di un nodo che dipinge, e la
nota che **non è la scala di Bootstrap** (§ sopra).

### `.gap-*` condivide la scala solo fino al passo 4

Stavo per scrivere «una scala sola serve `m*`, `p*` e `gap-*`»: vero da 0 a 4, **falso a 5**.
`.gap-5` vale **1rem** dove `.mt-5` vale 2rem (`core.css:1713`), e `.gap-6` non esiste. È un
difetto del kit, **oggi inerte** — nelle 50 pagine si usa solo `gap-3` (26 volte). Scritto
nella descrizione di `utility/spacing/3`, non asserito via. *Una regolarità che regge su cinque
casi su sei non è una regola: è cinque casi.*

### Le altre utility, censite sulle 50 pagine assemblate

| famiglia | classi · usi | portatore |
|---|---|---|
| `m*`/`p*` | 101 · 2799 | ✅ `utility/spacing/*` |
| `text-*` (allineamento) | 21 · 923 | struttura, nessun token |
| `hidden-*`/`visible-*` | 8 · 494 | struttura (varianti/booleani) |
| **`fs-*`** | 4 · 404 | ✅ **`body/*`, e combaciano tutte** |
| `flex-*`/`align-*`/`justify-*` | 37 · 518 | auto-layout, nessun token |
| `bg-*` | 9 · 102 | ⚠ due candidati per `bg-cyan` |
| `border-*` | 10 · 72 | stroke per lato, per banda |
| `w-100` | 1 · 100 (50 pagine) | `FILL`, nessun token |
| `block-xs` | 1 · 26 (21 pagine) | ⚠ è l'impilamento a xs — voce di backlog aperta |

- **`fs-*` non chiedeva niente di nuovo**: `fs-extrasmall|small|medium|large|extralarge` sono
  esattamente `body/extrasmall|small|medium|large|extralarge`, **compresa la rampa** —
  `fs-large` è l'unica che sale (20/28 → 24/36 sotto `.display-pop` a lg, `core.css:14403`) ed
  è l'unica `body/*` con l'alias a `Typography Variant`. Mancava **solo l'ancora**: 9 stili su
  10 erano **senza descrizione**, quindi la loro rampa non era falsificabile contro il kit.
  Scritte tutte e 10.
- **`bg-cyan` `#f2f8ff` ha DUE portatori** — `color/ice-blue/97` (primitivo) e
  `color/feedback/surface/info-light` (semantico). La regola del tier direbbe «vince il
  semantico», ma qui il semantico è un **ruolo falso**: `bg-cyan` è un fondo editoriale, non un
  messaggio informativo. Voce aperta: serve un semantico di superficie, non il riuso di quello
  di feedback. *Legare al token che ha il valore giusto e il ruolo sbagliato è il difetto che
  nessun censimento sui valori trova.*

## `.block-xs`: un asse, e la discriminante è QUANTI span ci sono (14/08)

Chiusa la voce di backlog «impilare i due bottoni a xs». Il kit non lo fa col bottone: mette
uno **`<span class="block-xs">` attorno a OGNI bottone**, e a xs quello span diventa
`display: block` (`core.css:2449`, dentro `@media (max-width: 767px)`), quindi i bottoni vanno
uno per riga. Misure su `b03` a 414, da non ri-derivare: ogni `.btn` ha `margin` **8 sopra e 8
sotto**, lo span misura **52**, il `.btn-container` **104**.

Costruito l'asse **`layout = inline | stacked`** su `button-group/default` (2 varianti nuove,
4 in tutto). In `stacked` i margini stanno **sulla riga** (`padding 8/8` + `itemSpacing 16`,
`counterAxisAlignItems: CENTER`) e il gruppo va a **padding 0**: `responsive=true, layout=stacked`
misura **104**, il kit al pixel.

> **Un asse e non un comportamento del componente, perché nel kit non è universale.** In
> `cerca-risultati` lo stesso `.btn-container` con due bottoni **non ha nessuno span** e a xs
> i due restano affiancati, perché ci stanno (144,69 + 121,97 in 356). È la pagina a scegliere,
> quindi è la pagina a montare `stacked` sulla banda xs e `inline` sulle altre.

> **La discriminante non è «la pagina usa `block-xs`»: è QUANTI span ha.** Delle 21 pagine che
> lo usano, **16 ne hanno uno solo** — un unico bottone avvolto, che diventa a tutta larghezza
> e centrato ma **non impila niente**, perché non ha con chi. I consumatori veri sono le **5
> con due span**: `a03`, `b01`, `b03`, `gamma` (+ `menu`, fuori dalla page). *Contare le pagine
> che portano una classe non è contare i casi in cui quella classe fa qualcosa* — ed è il
> motivo per cui `a01`, `banner` e `assistenza-home` stanno a Σ≈0 pur avendo `block-xs`.

Applicato a **`b03` xs**: il gruppo era `responsive=false, layout=inline` a 76 — sbagliato due
volte, perché il kit dà `.btn-responsive` (36 a xs) e lo span. Portato a
`responsive=true, layout=stacked` → **104**, e la pagina da **−56 a −28** a xs. Cancello: 196
frame, checksum `532224,4015` contro `532196,4015 + 28` — **solo b03 xs si è mossa**.

Restano da montare `stacked` a xs su **`a03`, `b01`, `gamma`**, ognuna nel proprio giro (va
verificata la banda contro il kit, non applicata al buio).

### Le `border-*`, misurate e non modellate

Famiglia completa: `border-{xs|sm|md|lg}-{top|right|bottom|left}` = **`1px solid #c6c6c9`**, più
il gemello `-not` che azzera; sotto `.mode-light` il colore diventa **`#1a1c1e`**. I suffissi
di banda **non sono simmetrici**: `-xs` è `@media (max-width: 767px)` — solo xs — mentre
`-sm`/`-md`/`-lg` sono `min-width`, quindi cascatano. Nelle 50 pagine: 72 usi, e **35 su 72 sono
`-not`**, cioè assenza. In Figma sono stroke per lato con presenza per banda: nessun valore
nuovo da creare, solo da applicare quando tocca alle famiglie che li usano.

## Un pezzo mancante può essere una variante sbagliata (14/08, `cerca-risultati`)

Σ **703 → 202**, blocco 3 a **delta 0 a xs, sm e md**. Diario in
`scratchpad/schermata-cerca-risultati.md`. Delle quattro voci di backlog aperte, **tre
descrivevano il difetto sbagliato**.

> **Prima di costruire un pezzo che «manca», guarda se la famiglia ce l'ha già in un'altra
> variante.** Il backlog chiedeva un booleano `CTA` nuovo su `Card/simple/icon` perché la
> card era −36 su quattro bande. La CTA c'era: stava sulle varianti `CTA-on-title=false`, e
> la pagina era montata su `true` — dove nel kit il titolo *è* il link e il bottone non
> esiste. Costruire il booleano avrebbe aggiunto un **secondo portatore della stessa
> presenza**, che è la firma già pagata su `Icon Type`.

> **Un `−6` che compare a una banda sola e sparisce a quella dopo è un clamp, non un
> valore.** `.panel-cards-detailed-bg.mode-stretch { min-height: 200px }` (`core.css:9236`,
> **senza media query**) porta a 200 un contenuto che a md e lg ne chiede 194; a sm il
> contenuto ne chiede 218 e il clamp non morde. Quindi il difetto era invisibile proprio
> dove si guarda per primo — e a **lg** era invisibile due volte, perché il `+6` del titolo
> `display-pop` lo compensava al centesimo. *Un clamp mancante e una coppia che si annulla
> producono insieme un residuo che cambia segno senza cambiare causa.*

> **Spegnere un nodo non è togliere l'elemento: in CSS lo spazio può restare.**
> `.panel-cards-detailed-bg.mode-stretch .panel-wrap-right` è `calc(100% − 200px)` **anche
> nelle card senza `<picture>`** — misurato: `panel-wrap` 518 a 768 e 938 a 1200, identico
> con e senza immagine. In un auto-layout orizzontale un figlio invisibile non occupa
> spazio, quindi il booleano ha portato la riga a **218 contro i 242 del kit**: giusta a xs,
> sbagliata a sm. Il portatore va su un **figlio** di un contenitore a larghezza fissa che
> resta. A xs, dove l'immagine è in flusso *sopra* il testo, va invece tolta davvero: le due
> varianti portano il riferimento a **due profondità diverse**, e la ragione sta scritta
> nella descrizione del set.

> **Il contenuto di uno SLOT chiede le due trappole insieme.** `componentProperties` su una
> voce raggiunta camminando fallisce con «Node not found»; ri-risolvendo con
> `getNodeByIdAsync(nodo.id)` si scrive la **prima** e le altre smettono di risolvere —
> perché una scrittura dentro un'istanza annidata **rigenera gli id dei fratelli**. Si
> ricammina da capo *per ogni voce*: *ricamminare per trovare, ri-risolvere per usare*, e
> tutte e due a ogni giro.

Fatti del kit da non ri-derivare: a xs **non c'è spazio** fra `<picture>` e `.panel-wrap`
(275 + 324 + 2 di bordo = 601, il pannello misurato) — il gap 16 di Figma valeva **+16 su
ogni card della famiglia**; `.panel-cards .btn` azzera solo il `margin-bottom`
(`core.css:9112`) e il `margin-top: 8` viene **unicamente** da `.btn-container .btn`
(`:9118`), quindi una card senza `.btn-container` ha il bottone a margine **zero**;
`.content-heading` è **28/42 a lg incondizionatamente** (`:14377`, selettore *non* scopato a
`.display-pop`) mentre il titolo della card lo è **solo sotto `display-pop`** (`:14393`) — e
in Figma le due usano lo stesso stile `heading/medium`, quindi nessun pin di modo le separa.

### Due strumenti che perdevano un dato senza fallire

- **`dump_altezze.js` ha perso `menu` per intero senza che `monche` se ne accorgesse**: una
  schermata che sparisce tutta non è *monca*, è *assente*, e la guardia guardava solo le
  bande incomplete. Aggiunta la guardia sul **totale atteso** (196 finché `menu` sta fuori
  dalla page) e la somma delle altezze nel risultato. *Una guardia sulla forma non copre
  l'assenza: serve anche il conto.*
- **`monta_altezze.py` ora dichiara i valori riportati.** Le schermate fuori dalla page
  tengono i numeri dell'ultima base e lo **stampano**; se non sono recuperabili, si rifiuta.
  Un numero riportato senza dire da dove viene è peggio di un numero mancante.
- **E una sonda scopata alla pagina invece che al blocco misura l'oggetto sbagliato senza
  errore**: `querySelector('.panel-cards-detailed-bg')` pescava la card del **blocco 2**, che
  è `display-pop`, e restituiva 28/42 e voci 18/26 — cioè proprio il difetto in esame, letto
  su un altro oggetto. Il segnale che l'ha smascherata è stato un'**altezza incoerente col
  totale** (352 dove la riga misura 318), non il colore del numero.

## `display-pop` sta sul BLOCCO, non sulla pagina (15/08) — `scratchpad/display-pop/RAPPORTO.md`

Giro di sistema, non di schermata. **Cancello: 17 chiuse su 17 ferme**; `cerca-risultati`
Σ 14 → **4**, cioè −1 alle quattro bande, un residuo solo.

Fatti del kit da non ri-derivare. `display-pop` è una classe del **blocco** `main > .content`
e non compare mai sul `<body>`: **213 blocchi, 122 pop**, 18 pagine tutte-pop, 4 nessuna,
**28 miste**. E il pop porta **due** regole vicine che non sono la stessa cosa
(`core.css:14374-14400`): `/* Pop - cross */` dà `.content-heading` 28/42/0,19 a lg **senza
`.display-pop` davanti**, cioè incondizionata; `/* Pop generic */` dà gli stessi 28/42 alle
`h2`/`.h2` dentro `.panel-cards-*` e `.main-pills` **solo** sotto `.display-pop`. Misurato a
1200: `.content-heading` 28/42 in entrambi i tipi di blocco, `.h2.cards-text-heading` 28/42
nel pop e **24/36** fuori. Rampe di `.content-heading`: **24·24·24·28**; con `.h1` diventa
28·28·36·**48**; con `.h4` (solo `profilo`) **20·20·20·28** — tre rampe, non una.

Fatto: creata la rampa cross (`component/section/heading/{font-size,line-height,letter-spacing}`
+ stile **`component/section/heading`**, 192 TEXT), accesi 200 pin di blocco e spenti 4,
**tolti tutti e 152 i pin di pagina** (i 196 frame rendono ora al modo `default` della
collection, che è quello giusto).

> **Un pin che non ha corrispettivo nel kit non si corregge: si toglie.** I 120 `pop` di
> pagina non erano «giusti per 122 blocchi e sbagliati per 91»: erano un carrier che nel kit
> non esiste. Finché c'era, ogni blocco nuovo nasceva pop per eredità — ed è per questo che i
> pin **sui blocchi** erano già quasi tutti giusti (28 pagine su 49 coincidevano voce per
> voce) senza che nessuno se ne fosse accorto.

> **Il nome di un nodo non è un'ancora.** Su `cerca-risultati` il TEXT si chiama
> `h2.content-heading` e nel kit quell'`h2` **non ha nessuna classe**: era il +6 a lg che
> teneva aperta la schermata. Nessun censimento sui valori poteva vederlo — il nome
> *dichiarava* l'ancora sbagliata, e chi legge i nomi eredita l'errore di chi li ha scritti.

> **Il join per NOME e quello per TESTO sbagliano in direzioni opposte: serve l'unione.**
> Cercando i nodi chiamati `content-heading` ne ho trovati 192 e ho mancato tutti quelli che
> altrove si chiamano diversamente — `assistenza-home` ne dichiarava **zero** e ne ha
> quattro, e la prova è arrivata dalla misura (la schermata **chiusa** è scesa di 18px a lg,
> cioè esattamente le sue quattro intestazioni). Cercandoli per testo si prendono quelli, ma
> si demoliscono i tre che portano **contenuto segnaposto divergente** dal kit (`a02`,
> `landing`, `premium`).

> **Un movimento a lg dove nessun valore è cambiato è geometria stantia, per costruzione.**
> A lg `heading/large` e la rampa cross danno lo stesso 28/42/0,19: i −68 di `brand` e i −24
> di `gamma` a lg **non possono** essere la correzione. Il conto torna alla cifra: atteso
> 36 intestazioni × 3 bande × −6 = −648, osservato −320, residuo **+328**, tutto su `brand`
> (+376) e `gamma` (−48). *Quando una parte del movimento è aritmeticamente impossibile,
> quella parte ha un'altra causa e va nominata, non arrotondata.*

> **Un `use_figma` andato in timeout PUÒ aver applicato tutto** — due volte in questo giro,
> con la scrittura completa e solo la risposta persa. Il rimedio non è indovinare: è scrivere
> passate **idempotenti** e rileggere. La seconda corsa che risponde `0 messi, 0 tolti` è il
> modo in cui una passata dichiara di aver già finito.

> **Tre stili vicini e nessuno giusto.** `heading/medium` è pop-condizionato, `heading/large`
> è 28/42 **costante**, e nello stesso file convivevano su nodi identici — `a01 lg` con
> `large` e `a01 sm` con `medium`, stessa intestazione, stessa pagina. *L'incoerenza fra bande
> della stessa pagina è un rilevatore che non chiede il kit.*

Aperte e nominate: `.h4.content-heading` di `profilo` (4 nodi su `heading/large`, sbagliati di
8/14 a xs·sm·md — saltati apposta); `landing` e `premium` hanno **10 blocchi in Figma contro
11** del kit (la mappa dei pin è stata ricostruita per nome e risultava già corretta);
`cerca` ne ha 3 contro 4, ma il mancante è `content mb-3 sr-only`, invisibile, e **non è un
difetto**.

## La quarta rampa di `.content-heading`, e un peso che non si presta (16/08)

`.h4.content-heading` (solo `profilo`) è la **quarta** rampa della stessa classe, e sono tutte
diverse: sola `.content-heading` **24·24·24·28**; con `.h1` **28·28·36·48**; con `.h4`
**20·20·20·28** / interlinea **28·28·28·42** / spaziatura `normal` → **0,19**, peso **600**.
Misurata dal DOM su `profilo` alle quattro bande. A lg vince `/* Pop - cross */`
(`core.css:14377`) su `.h4` per **ordine di sorgente a pari specificità** (entrambe 0,1,0).

Costruite `component/section/heading-h4/{font-size,line-height,letter-spacing}` + lo stile
**`component/section/heading-h4`**. Cancello: **−18 esatti**, tutti su `profilo`
(−8 a xs·sm·md, **+6 a lg**), nessun'altra pagina si muove.

> **Un token di peso che ha il valore giusto può avere il ruolo sbagliato.**
> `typography/heading/weight/extrasmall` è semibold come serve qui, ma **descrive la fascia
> 16/20**: riusarlo rende falsa la sua descrizione. Creato `typography/heading/weight/h4`, che
> aliasa lo stesso primitivo. È la regola già scritta per `component/header/slim/label` — due
> ancore diverse che convergono sullo stesso numero restano due token.

> **E la voce di backlog diceva il difetto sbagliato**: avevo scritto «quei 4 nodi portano
> `heading/large`, sbagliati di 8/14 a xs·sm·md». Portavano **`heading/medium`** (24/36), quindi
> l'errore era 4/8 sotto lg **e anche 4/6 a lg**, dove il pop non arriva perché il blocco di
> `profilo` non è pop. *Terza volta in questa sessione che una voce ri-misurata cambia causa: la
> lista si scrive per ricordare dove guardare, non cosa è vero.*

⚠ **I sei stili `heading/*` sono tutti senza descrizione**, quindi nessuna delle loro rampe è
falsificabile contro il kit. `heading/small` è 20/**30** e non copre `.h4` (20/28).

## `cerca-mappa-risultati` chiusa a Σ 0,06 (16/08) — e la cascata che salva un componente

Diciannovesima schermata: **1948 · 1470 · 1650 · 1670**, delta −0,0156 alle quattro bande (il
solo 0,02 della riga inline del track slick). Cancello: **187 bande su 196 ferme**. Dettaglio in
[`scratchpad/schermata-cerca-mappa-risultati.md`](scratchpad/schermata-cerca-mappa-risultati.md).

> **Prima di costruire una famiglia per una classe che «non c'è», leggi la cascata.** Le card
> sono `class="panel panel-cards"` **nuda** — 4 istanze, una pagina sola — mentre la famiglia
> Figma ha per ancora `.panel-cards-default:not(…)`. Sembrava un componente nuovo, e il conto
> dei consumatori (uno) diceva pure di non farlo: stallo. Lo scioglie la cascata —
> `.panel-cards .panel-footer` (`core.css:9057`) fa **esattamente** ciò che fa
> `.panel-cards-default .panel-footer` (`:9402`), e ogni altra regola `-default` chiede una
> classe in più. **Le due forme rendono identiche**, quindi la famiglia giusta era quella che
> c'era già, e il `:not()` dell'ancora esclude i **fratelli**, non la forma base. *È il gemello
> della regola «la famiglia giusta la decide la cascata, non il nome», applicata al caso in cui
> la cascata dice che non c'è nessuna differenza da modellare.*

> **In una riga `WRAP`, se OGNI figlio è `FILL` sul counter axis, niente definisce l'altezza
> della linea e la riga collassa.** Messo il `FILL` su tutte e quattro le card per riprodurre
> l'equalizzazione JS, la riga è passata da 568 a **109,5**. Va solo sulle **corte**: la più
> alta resta `HUG` perché è lei a dettare la misura — ed è anche il modello **fedele**, perché
> `doEqualize` scrive `min-height` pari al massimo delle altezze **naturali**, cioè deriva il
> numero dall'elemento che non tocca. La catena è `istanza → wrap → panel → contenuto`, così lo
> slack finisce nel blocco di testo e il footer resta in basso, come nel kit. È il gemello
> esatto della regola del giro prima («un `FILL` senza `minWidth` non impila, distribuisce»):
> **il `FILL` in un wrap ha bisogno di qualcuno che non sia `FILL`.**

> **Il `pop generic` non tocca `.panel-cards`, e la nota che avevo scritto qui era troppo
> larga.** La regola (`core.css:14393`) elenca cinque contenitori e basta —
> `.panel-cards-detailed`, `.panel-cards-detailed-bg`, `.panel-cards-default-call`,
> `.panel-cards-trendy`, `.main-pills` — non «`.panel-cards-*`». Conseguenza di sistema: **il
> pin `Typography Variant = pop` sta sul blocco, quindi è più largo del selettore del kit**, e
> ogni `heading/medium` dentro un blocco pop rampa a lg anche dove il kit non lo fa. Il rimedio
> non è uno stile piatto nuovo: è pinnare `default` sul sottoalbero che il kit esclude, che è
> l'informazione vera, con la ragione nel nome del nodo.

> **Un difetto di 42px può avere la causa scritta nel markup.** Le consegne dicevano «due card
> su quattro hanno 40 in più di contenuto»: sono **42**, ed è un `<p class="mb-3">` con dentro
> `<span class="tag tag-info distance">` — **26** di line box (il chip è 24 dentro una riga
> 16/24) **+ 16** di margine. *Un numero arrotondato in una consegna è un numero di cui nessuno
> ha ancora trovato la causa.*

**Fatti del kit da non ri-derivare.** `.panel-cards` ha `margin-bottom` **32 di base**
(`core.css:8999`, quindi md e lg), **24 a sm in banda chiusa** (`:13596`+`:13787`) e **16 a xs**
(`:12703`+`:13157`) — la rampa **non cascata**. In Figma il portatore è il `counterAxisSpacing`
della riga **più il suo `paddingBottom`**: il margine dell'ultima riga conta, perché `.row` ha
il clearfix di Bootstrap. La barra filtri è `3 + 35 + 3` — `.btn-filter-search { height:
2.1875rem }` e `padding: .1875rem 0` su bottone e pista, entrambe in **`assets-da/app/cerca/
css/cerca.css`** e per banda chiusa; la stessa regola dichiara un `margin-top: .375rem` che il
kit **non rende**. La pista chip è **fissa e ritaglia** (515 · 680 · 850 da sm, fluida a xs).

> **Il cancello visivo ha trovato tre residui a delta di altezza ZERO** — frecce slick assenti,
> spunta della chip dal lato sbagliato, 24px di gutter sulla colonna `p-0` — cioè tre cose che
> nessuna misura di altezza poteva vedere e che il confronto affiancato nomina in un colpo. E
> la terza porta una regola sua: **legare il clamp non è cambiare la larghezza**. Il `maxWidth`
> non decide niente se a monte c'è un `padding 12/12` che stringe; il carrier di `p-0` è quel
> padding, non il token della colonna.

## `bacheca` aperta: Σ 1014 → 743, e la causa residua è di COMPONENTE (16/08)

Chiusi i tre pezzi di **pagina**, tutti al pixel; il resto è un asse responsive che manca a una
famiglia con 64 istanze vive. Dettaglio in
[`scratchpad/schermata-bacheca.md`](scratchpad/schermata-bacheca.md). Cancello: **192 bande su
196 ferme**.

> **La scomposizione a due livelli costa due sonde e nomina la causa da sola.** Il delta di
> pagina (−303 · −373 · −169 · −169) si è diviso in tre blocchi, e il terzo — il 90 % — si è
> diviso in cinque pezzi: l'aritmetica torna a tutte e quattro le bande **due volte**, e il
> pezzo grosso salta fuori senza doverlo cercare. *Un blocco che spiega il 90 % del delta non è
> una diagnosi finché non lo scomponi anche lui.*

> **`counterAxisAlignItems: 'BASELINE'` esiste e qui dà il numero sbagliato.** Allineando a
> baseline una casella da 28 e un bottone da 24 la colonna usciva **32** invece di 28. Il
> modello che torna è quello *misurato* — allineamento `MIN` più uno scostamento di 2px, che è
> ciò che il DOM dice (`y=442` contro `y=444`). *Correzione alla correzione del 13/08: l'opzione
> va provata prima di dichiarare non riproducibile una metrica di riga, ma provarla non vuol
> dire adottarla.*

> **Un atomo condiviso non si corregge per 2,84px senza misurarne gli altri consumatori.** La
> voce di paginazione del kit è 34,84 e quella Figma 32. I tre scarti (2,84 di voce + 8 di
> `margin-bottom` della `ul` + 6 di line box) stanno in un `paddingBottom` del **wrap di
> pagina**, col nome del nodo che li elenca — non nella main.

**Fatti del kit da non ri-derivare.** `.form-inline .form-group` ha `padding-bottom: 24`; la
casella «Seleziona tutti» e il bottone «Segna come letto» sono `hidden-xs hidden-sm`, quindi
sotto 992 resta un solo `.btn-xs` alto 24 in una line box da **25,64**, e da md comanda la
casella (**28**). `.pagination-wrap` è `mt-5` + `hide-xs`: a xs la colonna rende **1**, che è il
`min-height: 1px` di ogni `.col-*` di Bootstrap. Il pannello del tile si ricostruisce dalla riga:
`1 + padding-y del .panel-heading (8 a xs, 16 da sm) ×2 + riga + 1 (border-bottom trasparente
del heading) + 1 (bordo del pannello)`.

> ⚠ **Difetto del kit, da segnalare e non da modellare**: il primo tile porta
> `bordeer-sm-bottom-not` — classe **scritta male**. La conseguenza si misura: a xs, md e lg il
> primo tile è 1px più basso del secondo (208/209, 102/103); a **sm sono identici** (225/225),
> perché lì la classe non esiste. *Una regolarità che salta esattamente una banda ha una causa,
> e qui la causa è un refuso.*

## Tre partizioni su quattro consumatori non sono un asse (16/08, censimento del tile)

Correzione a una voce che avevo scritto io stesso poche ore prima. Avevo chiuso il giro
`bacheca` dicendo «a `Tile/Default` manca un asse di breakpoint, e la famiglia ha 64 istanze
vive su 5 slug: il giro va aperto misurando quei consumatori». Misurati — kit renderizzato,
5 pagine × 4 larghezze, altezza di `.tile-row`: `bacheca` **190 · 190 · 68 · 68** (riflette a
**992**), `cerca-risultati-luoghi` **180 · 112 · 59 · 59**, `conti` e `carte`
**231 · 138 · 69 · 69** (a **768**), `posteid` **0** — la classe c'è nel markup e non rende.

> **Tre partizioni diverse su quattro consumatori vivi non sono un asse del componente: sono
> quattro contenuti diversi.** Un asse su `Tile/Default` costringerebbe consumatori con soglie
> diverse a condividerne una. Il riflusso è aritmetica Bootstrap sulle celle di una `.row.gx-3`
> **annidata** dentro `.tile-col`, cioè **contenuto dello slot `Fields`, autorato in pagina** —
> e a sm le celle valgono 12/12, 10/12 e 8/12 della colonna, quindi la seconda e la terza non
> stanno sulla stessa linea e si impilano tutte e tre. *La domanda «manca un asse?» ha senso
> solo dopo aver chiesto «a chi, e con quale soglia?».*

> **Il `minWidth` non è sempre il carrier del riflusso: lo è solo se le celle sono uguali.**
> Qui le quattro hanno larghezze diverse, e l'intervallo richiesto è **vuoto** — a xs servirebbe
> `m > 153`, a md `m ≤ 190`, a sm `m > 287`. È il caso, già censito su 158 righe del kit, in cui
> «`FILL` è sbagliato per costruzione»: si va di larghezze **fisse per banda**.

> **La prova di fattibilità costa una chiamata e decide il piano.** Lo slot `Fields` è dentro
> un'istanza, e la documentazione dice che il contenuto di uno slot in un'istanza è in sola
> lettura. Per il contenuto **autorato in pagina** non è vero: creato un frame, spostatoci
> dentro un figlio, ripristinato lo stato — riuscito, con le quattro altezze invariate. *Prima
> di progettare attorno a un limite documentato, verifica che il limite valga nel tuo caso.*

⚠ Trappola di sonda: su `bacheca` i `.panel-tile` **renderizzati sono quattro, non due** — il
terzo e il quarto stanno nell'offcanvas e a md/lg misurano 224/225 perché il pannello è stretto.
Una sonda non scopata a `main` li conta e fa sembrare che il tile non rifluisca affatto.

## `bacheca` chiusa a Σ 0 (16/08) — i margini che attraversano tre wrapper

Ventesima schermata: **1163,91 · 1177,48 · 984,84 · 996,84**, residui sotto il centesimo di
float. Cancello: **192 bande su 196 ferme**; blocchi 8×8 **11,48 / 8,76 / 8,09 / 6,49 %**.
Dettaglio in [`scratchpad/schermata-bacheca.md`](scratchpad/schermata-bacheca.md).

> **Un margine attraversa tutti i wrapper che non hanno né padding né bordo, e dove si ferma
> cambia col breakpoint.** I margini dell'`h1` passano per `.abstract-heading > .abstract >
> .abstract-wrap` senza incontrare niente: il `margin-top` (0·0·24·24) cade **fra le due
> `.row`** — in Figma è quindi il **gap**, non un padding — e il `margin-bottom` (8) cade sotto
> il titolo. Da sm si fermano sulla `.col-sm-12`, che galleggia ed è un BFC; **a xs la colonna
> non galleggia e escono fino alla `.row`**. Un solo meccanismo spiega due scarti che sembravano
> indipendenti (+8 sulla riga a xs, +32 sulla colonna da md).

> **Un residuo che si vede a una banda sola non è piccolo: è nascosto.** I 6,02 della line box
> degli `<li>` inline nella pista chip esistono a tutte e quattro le bande, ma da sm quella
> colonna non è la più alta (comanda la searchbar) e non si vedono. A xs le colonne si impilano
> e saltano fuori interi. *Chi avesse chiuso solo sm·md·lg avrebbe dichiarato il blocco a posto.*

> **`Icon Type` vuole l'id del NODO, non la key del componente** — con la key `setProperties`
> risponde *«Property value is incompatible with component property type»*. E i
> `preferredValues` della property **non sono l'icona giusta**: ci ho preso dentro la key del
> **più** credendola la freccia, e per tre giri lo swap «non attecchiva» mentre invece
> attecchiva sull'icona sbagliata. *Quando una scrittura sembra non andare a segno, controlla
> prima cosa stai scrivendo.*

> **Quale dei due portatori dell'icona vince dipende da chi c'è.** Sul bottone della searchbar
> vinceva lo **swap sul nodo**; sul bottone d'azione del tile vinceva la **property**. È la
> lezione della X dell'header vista dai due lati: si scrivono tutti e due e si rilegge **in
> chiamata pulita**, perché la rilettura nella stessa call della scrittura è stantia.

**Fatti del kit da non ri-derivare.** `.scroll-content-x` **scorre e ritaglia**, non va a capo.
Il `.collapse` chiuso rende **1** (il `min-height` della `.col-*`). Il bottone «Applica e cerca»
è `btn-responsive` con `mt-3 mb-3` solo a xs. Le icone del blocco 2 sono `042a-panorama-m` nella
searchbar (sì, un panorama) e `025a-search-m` sul bottone; quella d'azione del tile è
`001b-arrow-forward-m`. Gli addon del tile sono `align-content-start align-content-md-center`:
in alto sotto 992, centrati da md.

## `col-xs-*` galleggia sempre, `col-sm-*` no — e da lì dipende quanto vale un margine (16/08)

`cerca-spedizioni` da Σ 2265 a **Σ 54,81**: blocchi 1, 3 e 4 a delta zero (residuo di float),
blocco 2 ricostruito. Cancello: **192 bande su 196 ferme**, e la variazione del totale
coincide alla cifra con quella della sola schermata. Dettaglio in
[`scratchpad/schermata-cerca-spedizioni.md`](scratchpad/schermata-cerca-spedizioni.md).

Fatti del kit da non ri-derivare. `.row-fix` porta un `margin-bottom` **negativo** pari al
`margin-bottom` del blocco che lo contiene (−16 · −24 · −32 · −32): **si annullano**, e il
contributo del blocco al flusso è la pura altezza della riga — quindi in Figma quel blocco
**non ha padding proprio**. `.row-space` ha `margin-top` 16 · 16 · 24 · 24
(`component/main/row-space/margin-top`). `.panel-group` ha il `margin-bottom: 20` di
Bootstrap. `.fw-semibold` è `font-weight: 600 !important` (`core.css:392`).

> **`col-xs-*` galleggia a TUTTE le larghezze, `col-sm-*` solo da 768 — e lo stesso paio di
> margini collassa o si somma a seconda di quale prefisso ha la cella.** Nella stessa pagina,
> a un centimetro di distanza: la cella `col-sm-12` del `p.fs-large` rende **56 a xs** (il
> `margin-bottom: 8` del `<p>` esce e collassa col `mb-3` della cella, max = 16) e **36 da
> sm** (galleggia, l'8 resta dentro, 8 + 16 = 24); la cella `col-xs-12` dell'`h2` del wizard
> rende **44 a tutte e quattro** le bande, e i suoi 8 si sommano sempre all'`mt-4`. Chi guarda
> il *valore* non può distinguere i due casi: lo dice **il prefisso della classe**.

> **Un `gap` piatto non è un'approssimazione di un margine: è un modello diverso, e si paga
> in metà della spaziatura del blocco.** I 16 di Figma erano giusti dopo il `p.fs-large`
> (`mb-3`) e sbagliati fra le otto pillole, dove il kit dà il `margin-bottom` di `.main-pills`
> (16 · 24 · 32 · 32): 168 pixel su 320 a lg. *Un `itemSpacing` regge una sola ancora; quando
> in un contenitore ne convivono due, il portatore è la cella.*

> **Un peso sbagliato non si vede dove non fa andare a capo.** Le 120 voci di lista del blocco
> 4 erano `body/medium/regular` sotto una `ul` che si chiama `ul.list-arrow.fw-semibold`. A xs
> e a lg il testo ha 342 e 314 pixel e **nessuna voce cambia riga**: il difetto non produce un
> solo pixel su tre bande su quattro. A sm ne ha 150, «Promozioni e sconti» va a capo nel kit
> e non in Figma, e due voci × 24 fanno esattamente il residuo della banda. *L'ancora era nel
> nome del nodo e il testo non la seguiva: l'incoerenza era leggibile senza il kit.*

> **`layoutMode`, `minWidth` e `maxWidth` SI SCRIVONO sul contenuto autorato di uno slot di
> pagina.** La nota «non sovrascrivibile su un figlio d'istanza» vale per la *struttura
> interna* di un'istanza; i frame di pagina sono istanze di `layout/page-shell`, quindi il
> loro contenuto ha un percorso `I…;…` **e resta di pagina**. Verificato con un esperimento —
> scrivere, rileggere in chiamata pulita, ripristinare — non dedotto dal percorso.

> **Il conteggio delle righe di una colonna non verifica la tavola: la verifica è che le
> QUATTRO colonne siano alte uguale.** Un delta che va a capo allunga una colonna sola, e
> `1484 = 53 × 28` su tutte e quattro è la prova che nessuna è andata a capo — a differenza
> del conteggio dei `\n`, che il metodo conserva per costruzione.

## Il cancello visivo trova la famiglia sbagliata, non solo il pixel (16/08)

Secondo giro su `cerca-spedizioni`: Σ 54,81 → **40,28**, blocchi 8×8
**28,15 / 21,88 / 16,01 / 13,67 % → 27,21 / 21,70 / 11,64 / 10,26 %**, **192 bande su 196
ferme**. Le tre cose che ha trovato non erano nella lista dei residui, ed è questo il punto.

> **Un componente può essere sbagliato pur rendendo un contenuto plausibile — e la regola
> dell'ancora vale sul NODO come sulla famiglia.** La pillola «Aiutaci a migliorare» rendeva
> il **contenuto di default** di `media-wizard` (illustrazione a destra, link, testo di
> un'altra pagina) dove il kit ha una `.row` Bootstrap con `col-sm-3` immagine a sinistra e
> `col-sm-9` testo con un `.btn-xs`. La prova che decide non è il confronto visivo: è che
> **`media-wizard` non compare nel markup della pagina**, e che l'ancora del set
> (`.media.media-wizard`, `media-body` + `media-right`) è lo **specchio** di questa riga. Il
> conto delle istanze non lo trova (istanza sana di un main vivo), il cancello delle altezze
> nemmeno (sbagliava di 10 su 248).

> **Il caso peggiore della regola del segnaposto non è un buco lasciato aperto: è un buco
> tappato con un'illustrazione VERA ma di un altro asset.** Lì stava `Risparmia tempo Copy`,
> cioè `ico-cloud-risparmia-tempo` — remota, pubblicata, non ghost, non ricostruita: passa
> ogni censimento sui legami. `ico-cloud-online` non è in libreria (cercata due volte, e la
> ricerca risponde di nuovo con un **badge di servizio quadrato**): ora c'è il segnaposto
> dichiarato. `SEGNALAZIONE-LIBRARY.md` §7-bis.

> **Un errore e una compensazione danno il numero giusto su un elemento e sbagliato
> sull'altro.** I due `.panel` dell'accordion avevano entrambi padding 2/2, cioè esattamente
> `.panel + .panel` — giusto sul secondo, sbagliato di 3 sul primo. Il kit dichiara **solo
> `border-bottom`** (`core.css:10670`) e il pixel in più è il **bordo superiore trasparente**
> di Bootstrap, lo stesso già trovato su `.panel-heading`: modellato come 1px di `paddingTop`
> (2 sul secondo = 1 di bordo + 1,008 di padding). *Prima di correggere un padding uguale su
> due fratelli, chiedi se il kit li tratta uguale: qui il selettore lo dice già.*

> **Le 196 altezze sono rimaste identiche ALLA CIFRA mentre due difetti veri si chiudevano.**
> La `progress-bar` rendeva **gialla** (prendeva `color/feedback/background/accent` dal
> componente) dove il kit la colora **inline** — `style="background-color: #0047bb"` su tutti
> e cinque i `<div class="progress-bar">`, quindi **editoriale per istanza**: ri-legate le 20
> istanze a `color/feedback/background/info`. E la riga dei risultati è
> `text-center text-md-left` col codice dentro uno `<strong>`, in Figma allineata a sinistra
> ovunque e tutta regolare. *Un colore sbagliato e un grassetto mancante non muovono un pixel:
> il cancello che li trova è uno solo, ed è quello che si salta perché costa.*

> **La percentuale di blocchi non è un voto, e su questa pagina lo dimostra il segnaposto.**
> A xs resta al 27 % con la schermata quasi chiusa in altezza: cinque riquadri 193×125 con
> picco 229 dove il kit disegna un'illustrazione piena. Sono **sei** buchi di libreria su
> questa pagina sola — finché non arrivano, quel numero non scende, e non è un difetto del
> file.

## `cerca-spedizioni` chiusa a Σ 8,28 (16/08) — la larghezza, e i residui che non erano contenuto

Ventunesima schermata: **6427 · 4458 · 4422 · 4424**, delta −3,64 / −1,55 ×3, blocchi 8×8
**19,64 / 13,61 / 11,15 / 9,87 %**, 192 bande su 196 ferme. Blocchi 1 e 4 a delta zero; i due
residui sono il `text-field` (92 contro i 93 del `.form-group`) e il float della card
(208,55 contro 208). Dettaglio in
[`scratchpad/schermata-cerca-spedizioni.md`](scratchpad/schermata-cerca-spedizioni.md).

> **Il `mb-3` di una colonna non si può mettere sulla riga — e si vede solo quando l'ALTRA
> colonna è più alta.** In CSS l'altezza della riga è `max(colonne)` e il margine sta *dentro*
> il confronto: `max(128+16, 130) = 144`. Come `paddingBottom` della riga si somma *dopo*:
> `max(128,130)+16 = 146`. Con l'illustrazione a 125 le due formule danno lo stesso numero, e
> il difetto è invisibile su quattro pillole su cinque — salta fuori solo su quella la cui
> immagine (130) supera la colonna di testo (128).

> **Un residuo spiegato con «è contenuto» è un residuo di cui non ho ancora trovato la
> causa.** Avevo chiuso gli −8 a xs come «stringhe diverse dal kit»: erano le **altezze
> naturali delle cinque illustrazioni** (125 · 125 · 124 · 129 · 130), che a xs — impilate
> sotto il testo — guidano la riga. Stessa forma dell'errore già pagato su `cerca-mappa-risultati`
> («40 in più di contenuto» che erano 42 con una causa precisa).

> **Il difetto grosso era una larghezza, e il diff a blocchi lo diceva mentre le altezze no.**
> La colonna dell'illustrazione era **193 fissi** a tutte le bande dove il kit le dà il **25 %**
> della riga (173,5 · 228,5 · 278,5): a sm la colonna di testo usciva 453 invece di 496,5 e
> tutto ciò che sta a destra era spostato. Corretto: **−7,5 punti** di blocchi accesi a sm, e
> l'altezza si è mossa solo dove il testo cambiava riga.

> **Tre volte nella stessa schermata un difetto esiste a TUTTE le bande e produce un numero a
> UNA sola** — il peso `fw-semibold` delle liste, il `text-align` della riga risultati, il
> pezzo di testo mancante nella quinta pillola. La banda dove si vede è quella dove la
> larghezza è al limite, cioè **sm quasi sempre**. Corollario operativo: quando un difetto si
> chiude a una banda, controllare le altre tre *prima* di dichiararlo risolto — e quando una
> banda sola è fuori, sospettare un difetto che c'è ovunque.

## Il `WRAP` non sa fare l'impacchettamento dei float (16/08, `cerca` chiusa a Σ 0)

Ventiduesima schermata: **1871,99 · 1542 · 1730 · 1718**, delta +0 su tutte e quattro, 195
bande su 196 ferme. Dettaglio in
[`scratchpad/schermata-cerca.md`](scratchpad/schermata-cerca.md).

> **Un residuo con un nome sbagliato è peggio di un residuo senza nome, perché nessuno lo
> riapre.** I −8 di `cerca` erano archiviati in consegna come «quello già argomentato dei
> float» ed erano lì da tre giri. Un residuo di float è una **frazione** (0,55 · 0,0156 ·
> 0,91): **−8 tondi su due bande e zero sulle altre due** non lo è mai stato, e bastava
> guardare la forma del numero.

> **Con voci di altezze diverse, `HORIZONTAL + WRAP` e i float divergono — e non di un
> arrotondamento: sono due modelli.** Il wrap impagina **per righe** (riga 1 alta
> `max(56,32)` = 56, poi quattro da 32 → 184); i float riempiono lo **slot libero**, quindi
> la terza voce finisce a destra dentro la prima «riga» e il fondo esce **192**. Si modella a
> **due colonne**, con la ripartizione **misurata leggendo la `x`** — su `cerca` a sm·md la
> sinistra prende `0,3,5,7,9`. *A lg, dove tutte le voci sono alte uguale, le due formule
> danno lo stesso numero: la banda su cui verresti a controllare dà ragione al modello
> sbagliato.*

> **Un float scende sotto l'ULTIMO piazzato, non sotto il precedente della sua colonna.** La
> seconda voce di sinistra parte da **64** e non da 56, perché la voce 2 (a destra) finisce
> lì. Sono 8px che nessuna delle due colonne spiega da sola, e vanno modellati dove stanno.
> ⚠ La voce ha già `padding: 4px 12px 4px 36px`: il `paddingBottom` da scrivere è **4 + 8**,
> non 8.

> **Un `FILL` cambia significato quando il nodo cambia genitore.** Le dieci voci erano `FILL`
> sul counter axis di una riga orizzontale (= stirate in altezza); spostate in una colonna
> verticale, `FILL` è diventato «dividetevi l'altezza» e sono collassate a 20 ciascuna. Si
> rimettono a `HUG` **dopo** lo spostamento — e il sintomo (lista a 100 invece di 184) è
> abbastanza grosso da non sfuggire, il che è una fortuna, non un merito.

## `landing` chiusa a Σ 8 (19/08) — e la misura di partenza era stale

Ventitreesima schermata: **11536,98 · 7520 · 6341 · 6245**, sm·md·lg al pixel. `premium`, che
condivide otto blocchi su dieci, è scesa da Σ 2772 a 574 senza un intervento suo. Dettaglio in
[`scratchpad/schermata-landing.md`](scratchpad/schermata-landing.md).

> **Un delta per blocco letto su geometria stantia non è una misura imprecisa: è una lista di
> lavori che non esistono.** Il primo censimento dei dieci blocchi dava `cards-picture` **5151**
> contro i 3659 del kit e `accordion` 486 contro 970; la seconda lettura, sugli stessi nodi,
> dice **−16** e **0**. Nessuno dei tre lavori che avevo in testa era reale.
> `absoluteBoundingBox` sul frame di pagina **non** ricalcola i discendenti, e la camminata si
> ferma lì: il rilevatore che serve non è leggere meglio, è **scrivere e rileggere**.

**Il difetto dominante era uno solo, ripetuto sei volte**: sei blocchi su dieci non portavano
il proprio `margin-bottom` — hero (16 costante), `mb-4 mb-sm-5` (`utility/spacing/4-sm-5`), le
tre `campaign-alfa` e `cards-picture` (`component/main/section/margin-bottom`).

**`tone=lead` costruito su `main-pills`** (quinto valore, 20 varianti): `.main-pills-lead` è
fondo `#F2F8FF`, raggio **8rem = 128** da sm e 8 a xs (`core.css:9652`, `:13451`), padding del
wrap **56/96** da sm e 16 a xs (`:9659`, `:13456`), bordo **1px trasparente** (`-clear` azzera
l'ombra e mette `border-color: transparent`, `:9541`: il bordo resta e vale 2px di scatola).

> **Il `<p>` di `.main-pills-lead` non può aliasare `typography/body/size/large`.** Quella
> rampa a lg va a 24/36 sotto `pop`, e il kit **esclude esplicitamente** `.main-pills-lead` dal
> pop (`core.css:14419`). Il solo portatore piatto a 20 è il **primitivo**: è un caso in cui la
> regola «fra i candidati vince il semantico» va disattesa, e la ragione va nella descrizione.

> ⚠ **`setProperties({tone: …})` PERDE il contenuto dello SLOT quando la variante di arrivo ha
> una property SLOT diversa.** La nota vecchia («non perde il contenuto») valeva fra toni che
> condividono la property; le varianti costruite con `createSlot()` hanno un id di property
> nuovo, e otto pillole si sono svuotate **senza errore**. Va salvato prima e riappeso dopo.

> ⚠ **Il round-trip `primaryAxisSizingMode` FIXED→AUTO su un'ISTANZA cancella i suoi
> `boundVariables` di padding.** Serve a sciogliere la geometria stantia, non dà errore, e la
> rilettura subito dopo mostra l'altezza giusta: il legame sparisce in silenzio. Su `landing`
> ha tolto `component/main/section/margin-bottom` da due blocchi; su `premium`, che non era
> nella passata, i legami sono intatti — ed è la **differenza fra i due** che l'ha nominato.

> **Un'istanza con `primaryAxisSizingMode: FIXED` non segue il main.** I quattro hero di
> `banner`, `landing`, `premium` e `milano-cortina` avevano l'altezza congelata: il padding
> nuovo sul main è arrivato come **campo** (53) e non come **scatola** (507). `home`, che non
> era congelata, è cresciuta subito. *Quando una scrittura sul main arriva all'istanza come
> campo ma non come scatola, il sospettato è il sizing.*

> **Il kit ha DUE pattern di campo, e distano un pixel.** `text-field/text-field` modella
> `.form-group.form-group-abs` (label flottante, fuori flusso): `28 + 40 + 24 = 92`. Il
> `.form-group` **semplice** ha la label in flusso e `display: inline-block`, quindi in una
> line box da **25**, e misura **93** (113 con la nota). Avevo messo il +1 sul set: ha **rotto
> tre schermate chiuse** (`form-01`, `form-02`, `vol-01`) e migliorato `cerca-spedizioni`.
> Revocato, e messo come override d'istanza dove il kit ha la label in flusso. *Un +1 che
> migliora una schermata e ne peggiora tre non è un valore sbagliato: è un pattern non
> distinto.*

> **Due margini adiacenti che si fondono con segno opposto possono dare una somma NEGATIVA, e
> allora il kit fa SOVRAPPORRE i due blocchi.** `.content-multiwrap` ha `margin-top: -32`: col
> `margin-bottom` del blocco precedente (16·24·32·32) la somma è −16 · −8 · 0 · 0, e a xs il
> secondo blocco comincia 16px prima che il primo finisca. Non si vede — quei 16px cadono nel
> padding inferiore del primo, che è vuoto — ma nel flusso contano. L'auto-layout non
> sovrappone: l'unico posto dove metterlo è il padding del blocco che precede, che si accorcia
> di altrettanto (`component/main/multiwrap/padding-bottom-prima-di-multiwrap`).

⚠ **Aperto, e nominato dal cancello visivo**: le tre card del blocco 2 hanno l'illustrazione
**sopra il titolo**. Il kit dà `.picture-wrap` alto **160** con `margin-bottom: 24` e immagine
160×160; la card Figma riserva **80** (un `Badge-80x80` invisibile) e l'illustrazione è un
**vettore incollato** fratello della card, quindi la copre per 56px. Sono due difetti in uno —
la scatola sbagliata e la violazione della regola «le illustrazioni sono istanze di main
remoti» — e chiedono un giro loro, perché la scatola sta dentro un'istanza.

## `premium` chiusa a Σ 8 (19/08) — e il censimento della struttura dei frame

Ventiquattresima schermata: **11812,98 · 7786 · 6761 · 6659**, sm·md·lg al pixel, stesso
residuo dichiarato di `landing` a xs. **192 bande su 196 ferme**, le quattro mosse sono
`premium` sola. Dettaglio in [`scratchpad/schermata-premium.md`](scratchpad/schermata-premium.md).

Rilievo dell'utente: *«c'è molto da sistemare anche nella struttura dei frame»*. Misurato su
tutti i 196 frame, contando **solo il contenuto autorato in pagina** — regola: *entrando in uno
SLOT il contenuto è di pagina, entrando in un'ISTANZA torna a essere del main finché non si
incontra un altro SLOT*. Su ~710 frame auto-layout per banda: **28 con l'altezza congelata**,
10–13 con `layoutMode: NONE` e più di un figlio. **Dodici dei 28 su `premium` sola.**

> **L'asse che porta l'altezza dipende dal `layoutMode`, e un censimento che guarda solo
> `primaryAxisSizingMode` conta le larghezze.** Su un frame `VERTICAL` l'altezza è il primario,
> su uno `HORIZONTAL` è il counter. Contando l'asse sbagliato uscivano **~145 frame per banda**
> «congelati» su 710 — il 20 %, cioè un giro di sistema che non esiste. Contando quello giusto
> sono 28, e la larghezza fissa (679 su 710) **è il modello del file**: le celle di griglia
> hanno una larghezza per banda, per costruzione.

> **Un'altezza fissa non è sempre un congelamento.** `slide-current`, `container`, `content` e
> `graphic` dentro l'hero portano altezze che **il kit dichiara** (`.abstract-wrap` è
> `height: 310` a xs, `min-height` 290/356 da sm): lì il `FIXED` è il modello. Le `col-*`
> invece emulavano l'**equalizzazione** con lo stesso numero su tutte le celle — il «trucco per
> banda» che il progetto scarta — e nascondevano **92px di contenuto per cella**: sciolte a
> `HUG`, il naturale è saltato da 439 a 531. *Un totale che sale quando si toglie un
> congelamento non è una regressione: è la misura che ricomincia a dire la verità.*

> **Riportare blocchi da un'altra pagina è fedele solo se lo dice il markup, non le altezze.**
> I dieci contributi di `landing` e `premium` coincidono a tutte e quattro le bande, il che è
> già un indizio forte; la prova è il **diff degli include**, che differiscono in due righe sole
> — `header-content-extra` e il footer — e in nessuna del `main`. Quattro blocchi riportati con
> un clone, e le altezze escono esatte al primo colpo.

**Il difetto che valeva sei pixel stava in una variabile.**
`component/main-pills/heading/{font-size,line-height}` a lg aliasava
`typography/heading/size/**large**`, che è **28 costante**; il kit dà 28/42 alla `h2` della
pillola **solo sotto `.display-pop`** (`core.css:14393`). Ora aliasa il gemello
pop-condizionato (`semantic/typography/heading/size/medium`).

> **La correzione è mirata per costruzione**: dove il blocco è `pop` — quasi ovunque — il valore
> reso non cambia di un pixel; cambia solo dove il kit il pop non ce l'ha. È il motivo per cui
> 192 bande su 196 restano ferme mentre si tocca un token condiviso da tutte le pillole.

> **Un pin che ripete il default della collection non fa niente, e sembra la correzione.** Avevo
> messo `Typography Variant = default` sui quattro `content-main` di `premium` per chiudere i
> −6: il default della collection *è* `default`. A spostare il numero è stata la variabile; i
> quattro pin sono stati tolti.

## Due direttive dell'utente (19/08): il cancello visivo, e l'auto-layout contro gli stratagemmi del kit

> **1. Attenzione alle cose che sfuggono alle misure ma non a una comparazione visiva
> accurata.**
> **2. Attenzione alle strutture che non implementano l'auto-layout come si dovrebbe su Figma,
> per seguire troppo pedissequamente il kit HTML — che però ha i suoi stratagemmi.**

Applicate subito al blocco 2 di `landing`/`premium`, e il conto è la prova migliore delle due
regole messe insieme: **tre difetti corretti, 196 altezze ferme alla cifra** (539.659,4715
prima e dopo) e il diff a blocchi da **27,12 % a 27,06 %**. Nessuno dei due cancelli numerici
li vedeva; l'affiancamento a scala 1 li ha nominati tutti e tre in un colpo.

- **L'illustrazione stava sopra il titolo.** Il vettore era fratello della card dentro un
  `col-sm-4` **senza auto-layout**, sovrapposto per 56px. Ora la colonna è `VERTICAL` con
  `itemSpacing 24` (`.panel-wrap-pre { margin-bottom: 1.5rem }`) e l'ordine [fascia, card].
- **E il vettore era DEFORMATO.** L'SVG del kit è `160×160` (lo dichiara il suo `viewBox`); in
  Figma il gruppo misurava **346,84 × 147,4** a lg, **283 × 147,4** a md, **213,44 × 147,4** a
  sm — cioè era stato stirato alla larghezza della colonna, banda per banda. La fascia restava
  160 comunque, quindi **nessuna altezza poteva accorgersene**, e a scala ridotta sembra solo
  «un'illustrazione un po' più grande». *La prova non è l'occhio: è il `viewBox` del file.*
- **La CTA era un bottone contornato con l'icona `+`.** Il kit dà `.btn.btn-xs.btn-default` con
  `001b-arrow-forward-m` in testa — cioè `button/text/*`, fondo e bordo trasparenti (la regola
  della cascata già scritta per il ghost `CTA`). Il `+` era il **default della property**, la
  trappola già pagata su `bacheca`.

> **Uno stratagemma del kit non va tradotto, va tradotto il suo RISULTATO.** `.picture-wrap` in
> Figma era un `80×80` fisso con dentro un `Badge-80x80` — un numero al posto di un meccanismo.
> Nel kit non c'è nessuna regola che fissi quella misura: l'`<img class="img-responsive">`
> prende la dimensione naturale dell'asset e `margin: 0 auto` lo centra. La traduzione giusta è
> **fascia a larghezza piena, altezza HUG, contenuto centrato** — che rende 160 con l'asset da
> 160 e resterebbe giusta con un asset diverso.

> **E il verso opposto: si può copiare uno stratagemma anche dal lato Figma.** Il corpo di
> `Card/reactive/icon` è esposto come property **TEXT**, quindi una `ul.list-check` non è
> rappresentabile — e su sei card qualcuno ha battuto i **«✓» come caratteri** dentro il testo.
> Nel kit la spunta è un disco `#EEDC00` di 16px con sopra `010a-check-m.svg`
> (`core.css:10833-10856`), e la famiglia `List/Default family=check` **la modella già bene**
> (voce 32 = 4+24+4, rientro 16 di icona + 8 di gap). Per usarla serve uno SLOT al posto della
> property: intervento di famiglia, 2 varianti e 10 istanze vive. Aperto e scritto nella
> descrizione del set.

**Censimento che le due regole si portano dietro** (v. anche il giro `premium`): su ~710 frame
auto-layout di pagina per banda, **28 hanno l'altezza congelata** e **10–13 sono `layoutMode:
NONE` con più di un figlio**. Quest'ultima classe è quasi tutta legittima (gli strati assoluti
dell'hero); le eccezioni erano proprio i `col-sm-4` del blocco 2 e la `row-group` del blocco 8.

## La cascata degli asset (direttiva utente, 19/08) — e le fasce lette dal PNG

> **Se è nel kit ed è nella library illustrazioni → usa la library. Se non è in library ma
> è nella page `Asset` → usa quella. Se non è nemmeno nella page `Asset` → aggiungilo alla
> page `Asset`.**

Sostituisce il vecchio binomio «library o segnaposto»: il segnaposto dichiarato resta solo
per ciò che non si può nemmeno ricavare dal kit. La page **`Asset`** (`13026:42229`) è un
catalogo di 109 schede in 6 sezioni; le schede nuove si aggiungono nella forma delle altre —
FRAME verticale, padding 12, gap 12, l'asset e una didascalia `nome / W×H`.

Applicata subito a `ico-cloud-lettera` e `ico-cloud-raccomandata`, che il censimento del 16/08
aveva già trovato **assenti in library** e che non erano nella page Asset: creati lì come
**COMPONENT 160×160** (la scatola del `viewBox`), e le 24 illustrazioni di `landing`/`premium`
sono ora **istanze**, non più vettori incollati.

### Le fasce si leggono dai due PNG, con la stessa definizione

`tools/gate/fasce_png.py`: per ogni riga `y` si guarda se la striscia orizzontale è di **una
sola tinta**; le transizioni sono i bordi delle fasce, le righe non uniformi sono inchiostro.
È una firma 1-D che i due lati producono in modo indipendente, e vede ciò che le altezze non
vedono: **una fascia alta uguale col contenuto spostato dentro**.

> **Un livello di scarto non è un difetto, e va dichiarato nello strumento.** Il fondo pagina
> è `#FDFDFD` — 253/255 **esatti** nel token, verificato sul float — e l'export di Figma lo
> rende **252**. È la stessa classe già decisa per l'ombra al 5 % («conta il kit»): il token
> resta, e a divergere è il rasterizzatore. Senza la tolleranza di 1 livello, ogni corsa
> riporterebbe l'intero fondo come difetto e **nasconderebbe quelli veri**.

Trovati così, su `landing`, due difetti che nessun cancello numerico vedeva:

- **i puntini del carosello 14px più in basso**, identici a lg e a sm — `.atoms/carousel-b` è
  `ABSOLUTE` con vincolo `MAX` **dentro i sei main dell'hero**, quindi una correzione sola
  vale per le cinque pagine che lo condividono. Dopo: `534..546 / 546..562 / 562..611 /
  611..867 / 867..937` **identici al kit**;
- **l'illustrazione delle card larga 139 dove il kit ne dà 146.**

> **Il bounding box di un gruppo vettoriale non è il suo inchiostro, e la relazione fra i due
> non è quella che sembra.** Portare il gruppo a 146 di larghezza rendeva **139**; a 153,35
> rendeva 142; a 163,2 rendeva 150. La pendenza cambia (0,41 poi 0,81), quindi non si calcola:
> si **interpola su misure del render**, ed è servito arrivare a 158,3 per ottenere i 146 del
> kit. *Quando si scala un vettore per farne combaciare l'inchiostro, il valore da scrivere non
> si deriva dalla scatola: si trova misurando ciò che esce.*

> **E la correzione precedente aveva peggiorato ciò che stava correggendo.** Il gruppo era
> `346,84 × 147,4`: stirato **solo in orizzontale**, con l'altezza già giusta. Forzarlo a
> `160×160` — la scatola dichiarata dal `viewBox` — ha raddrizzato la larghezza e **deformato
> il verticale**. È stata la firma delle fasce a dirlo, nello stesso giro in cui l'avevo
> introdotto: *la scatola dell'SVG e l'inchiostro dell'SVG sono due cose diverse, e il kit
> misura il secondo.*

### Lo SLOT nelle card, e la lista che torna a essere una lista

`Card/reactive/icon` ha ora lo SLOT **`Corpo`**, spento di default accanto alla property `p`.
Chi ha bisogno di una lista accende lo slot, spegne il `p` e ci mette `List/Default
family=check` — che era già fedele al kit (voce 32 = 4+24+4, rientro 16 di icona + 8 di gap,
disco `#EEDC00` con sopra `010a-check-m.svg`, `core.css:10833-10856`). Le sei card di
`landing`/`premium` non hanno più i «✓» battuti a mano.

> **Il default spento è ciò che rende sicuro aggiungere uno slot a una famiglia viva.** Le
> 196 altezze non si sono mosse di un pixel — né le due pagine toccate né le dieci istanze
> della famiglia — perché un consumatore che non accende lo slot non vede nessuna differenza.

> **Una scrittura dentro un'istanza annidata invalida anche la CAMMINATA, non solo gli id
> raccolti prima.** Scrivere le tre voci in un ciclo falliva alla seconda con «Node not
> found» *anche ricamminando dalla radice ri-fetchata a ogni giro*: il nodo trovato in quella
> stessa call non è più risolvibile. La forma che funziona è **una chiamata per voce** — e
> siccome `use_figma` è transazionale, i tentativi falliti non lasciano scritture a metà.

> **Le voci di `List/Default` non si scrivono camminando fino al TEXT**: espongono `label` e
> `show-meta` come property dell'istanza. Il kit non ha il meta, quindi va spento — e cercare
> il TEXT invece della property è la ragione per cui i primi due tentativi sono falliti.

Verifica della fedeltà, alla fine del giro: da sm in su le tre colonne rendono **594/594/594**
(equalizzate) e a xs **522/578/522** (diverse) — che è esattamente il comportamento del kit,
dove `doEqualize` **a xs è spenta**. Il modello non è stato imposto: è uscito da solo.

### Le spaziature fra le fasce si misurano contando i pixel, non guardando

Rilievo dell'utente: *«sistema le spaziature fra le fasce prima di chiudere»*. Le altezze dei
blocchi erano già a delta 0, quindi il difetto era **dentro**: stessa scatola, contenuto
distribuito diversamente. La firma delle fasce riga-per-riga non lo trova nel blocco
`content-multiwrap mode-dark`, perché le card lo rendono **non uniforme** su tutta l'altezza.

> **Quando la firma delle tinte non discrimina, si cambia il predicato, non lo strumento.** Al
> posto di «questa riga è di una sola tinta» si conta **quanti pixel quasi-bianchi** ci sono
> nella striscia: le righe sopra il 15 % sono card, e le transizioni danno i bordi orizzontali.
> Con quel predicato il difetto è uscito in una riga: **le tre righe di card 40px più in alto**,
> con 40 di avanzo in fondo.

I 40 erano due errori sommati, entrambi di distribuzione:

| | kit | Figma prima |
|---|---|---|
| sopra la `h2` del blocco | **32** (`.content-wrap` padding-top) | 24 |
| sotto la `h2` | **8** (margin-bottom) | 0 |
| sopra le righe di card | **24** (`.row-space` margin-top) | 0 |
| footer del blocco | 8 | 48 |

Rimessi a posto i primi tre, il footer si ricalcola come **residuo** — e il residuo dice una cosa
vera: `component/main/multiwrap/padding-bottom-prima-di-multiwrap` va a **0 · 0 · 8 · 8**, cioè
a xs e sm il blocco dark finisce **esattamente dove comincia il successivo**, che è la
sovrapposizione già documentata. Dopo: **delta 0 su tutte le transizioni** del blocco.

> **E un difetto trovato guardando era mio.** I due bottoni del form che avevo costruito
> portavano le etichette di default (`+ Button`, `→ Button`) dove il kit dà «Annulla»
> (`.btn-secondary`) e «Conferma i tuoi dati» (`.btn-primary`), senza icona. Costruire un pezzo
> nuovo e non guardarlo è lo stesso errore di non guardare un pezzo vecchio.

⚠ **Aperta, con la misura**: nell'accordion del blocco 9 la `ul.list-check` è resa con **due
TEXT che hanno il «•» battuto nel testo**, alti 24 dove il kit dà 32 a voce (4+24+4) — quindi
**−16**. Il blocco però è a delta 0, il che significa che c'è **un +16 compensativo** dentro lo
stesso blocco: chiuderla vuol dire trovarlo. È la stessa classe della `list-check` delle card,
e ora ha il numero.

## Un contenitore congelato al valore giusto è un alibi perfetto (19/08, blocco 2 di `landing`)

Rilievo dell'utente su uno screenshot: le card del blocco 2 **sbordavano** e la fascia del
blocco successivo cominciava sopra la lista. Le 196 altezze dicevano delta 0, e continuano a
dirlo **anche dopo la correzione** — checksum `539.659,4715` identico alla cifra prima e dopo.
Dettaglio in [`scratchpad/schermata-landing.md`](scratchpad/schermata-landing.md).

La riga era `layoutMode: 'NONE'` con **altezza FIXED pari a quella del kit** e le tre colonne
posate in assoluto, alte **634 dentro una riga da 458**. Ricostruita in `HORIZONTAL` + `WRAP`,
colonne `FILL` + `minWidth 248` + padding `12/12` + `paddingBottom 32`, illustrazione **dentro**
la card via `Image Type`, `container` a padding 0 (il gutter torna sulle colonne), blocco a
`paddingBottom 8`: riga · colonne · card · `panel-wrap` **combaciano col kit alle quattro
bande**, su `landing` e su `premium`.

> **La misura di pagina è la somma di ciò che i contenitori DICHIARANO, non di ciò che
> contengono.** Un frame senza auto-layout, congelato al numero giusto, rende ogni cancello di
> altezza cieco per costruzione: il difetto esce dal fondo e si somma al blocco dopo, dove
> nessuna aritmetica lo cerca. È la forma estrema della direttiva dell'utente — *attenzione
> alle cose che sfuggono alle misure ma non a una comparazione visiva accurata* — ed è anche il
> motivo per cui «segue troppo pedissequamente il kit» e «non usa l'auto-layout» sono lo stesso
> difetto: la riga era stata modellata copiando i numeri del kit invece del suo meccanismo.

> **Tre numeri uguali fra loro non sono una verifica.** Avevo chiuso il giro precedente
> scrivendo «le tre colonne rendono 594/594/594, cioè l'equalizzazione del kit»: l'uguaglianza
> era vera e il **valore** sbagliato di 152 (il kit dà 482). Una proprietà interna dice che il
> meccanismo c'è, mai che il numero è giusto — il confronto col kit non era stato fatto.

**Tre fatti API nuovi, tutti pagati qui.**

> **`resize()` su un'ISTANZA annidata nella struttura interna di un'altra istanza è un no-op
> silenzioso.** Correzione a quanto avevo scritto su `approfondimento` («le istanze invece si
> ridimensionano»): il discriminante non è il **tipo** di nodo ma se il nodo è **autorato di
> pagina** oppure parte della struttura interna di un'istanza. L'illustrazione scambiata restava
> 80×80 e la rilettura in call pulita lo confermava; l'unica uscita è cambiare la misura **sulla
> main**.

> **La scatola stantia dentro un'istanza si sblocca dal FIGLIO, non dal frame.** Tre leve
> provate su tre gemelle nella stessa call: `layoutSizingVertical` `FIXED→HUG` **no**,
> `visible` off/on **sul frame** **no**, `visible` off/on **sul figlio** + `counterAxisSizingMode
> = 'AUTO'` **sì** (224 → 160). Il round-trip sul frame ricalcola il frame; a essere stantio era
> il contributo del figlio.

> **Uno swap si porta dietro gli override del nodo che sostituisce.** Messa l'illustrazione al
> posto del `Badge-80x80`, la macchia di fondo — `#F2F8FF` sulla main — rendeva **`#EEDC00`**,
> cioè il giallo dell'`Oval` del badge, rimappato **per nome**. Geometria perfetta, valori della
> main perfetti, `boundVariables` puliti: il difetto sta solo negli `overrides` dell'istanza
> foglia, e si toglie con `resetOverrides()` su quella (mai sul genitore). *Dopo ogni
> `setProperties` di un INSTANCE_SWAP, guarda la vernice.*

**Fatti del kit da non ri-derivare.** `.panel-cards.panel-cards-basic .panel-wrap` ha
**`padding: 0`** (`core.css:9048`) e la card non ha né bordo né fondo né ombra (`:9038`), con
`overflow: visible` — la main Figma aveva `16/16`. `.panel-wrap-pre` ha `margin-bottom` **24**
(`:9200`) e **16 nella banda chiusa sm** (`:13794`): partizione **non contigua** `24·16·24·24`,
portata da `component/card/reactive/basic/pre-gap`. Il `margin-bottom: 32` del `.panel-wrap`
**esce** dal pannello e collassa con quello del `.panel` (16/24): il netto è 32, ed è il
`paddingBottom` della colonna. `.row-fix` vale **−16 a xs, −24 da sm**, che col `mb-4 mb-sm-5`
del blocco (24/32) dà **8 a tutte e quattro le bande**.

## La campagna: puntini, frecce e slide (19/08) — e perché la superficie ha dovuto cambiare nodo

Rilievi dell'utente, tre in fila: *«quando presente il carousel, siano presenti anche i dot di
scorrimento, come da kit»*, *«se non è presente il carosello, non ci sono nemmeno le frecce»*,
*«le slide vanno previste con gli slot come fatto per la hero»*. Tutte e tre chiuse sul set
`banner-campaign` (3416:10480), **196 altezze ferme alla cifra**.

Fatti del kit da non ri-derivare (`scratchpad/sonda-campaign.mjs`, landing × 4 bande): è la
classe **`campaign-scroll`** a produrre **frecce e puntini insieme** — `pills-campaign-alfa-00`
e `-02` non la portano e non hanno né gli uni né gli altri. `ul.slick-dots` è **assoluta**, larga
quanto il pannello, alta **24**, con top = **fondo del pannello + 15**; `li` margine `0 8` (gap
**16**); il `button` è una pillola alta **13,19** di raggio **13,2**, larga **28** per la slide
corrente (fondo e bordo `#0047BB`) e **16** per le altre (fondo bianco, bordo `#909194`). Escono
dal pannello perché `.campaign-alfa.campaign-scroll` ha `overflow: initial` (`core.css:6801`).

> **Quando un pezzo deve uscire da un contenitore che DEVE ritagliare, non si toglie il ritaglio:
> si sposta la superficie.** Il pannello ritaglia per gli angoli tondi dell'immagine e porta
> l'ombra — e `clipsContent: false` renderebbe la propria ombra come se lo spread fosse 0 (difetto
> già pagato su `login`). La variante è quindi diventata un **guscio** che non dipinge e non
> ritaglia, con la ricetta della superficie spostata su un nodo `panel` interno e i puntini
> `ABSOLUTE` con vincolo `MAX` fuori dal pannello. Scatola invariata su tutte e otto le varianti.
> ⚠ Nello spostare la superficie va spostato anche il **padding**: lasciarlo sul guscio conserva
> il totale e sposta di 4px il bordo dipinto — cioè un difetto che nessuna altezza vede.

> **Sei varianti su otto avevano le frecce legate al booleano e due no.** L'incoerenza fra
> fratelli, di nuovo, e senza bisogno del kit: erano proprio le due `md`, cioè la banda in cui le
> frecce comparivano dove il kit non le ha.

> **`createSlot()` va bene anche su un nodo annidato**: lo slot nasce come figlio del COMPONENT e
> si sposta dentro il nodo che serve, poi gli si copiano layout e sizing del frame che sostituisce
> e ci si travasano i figli — i `componentPropertyReferences` dei discendenti sopravvivono al
> cambio di genitore. Resta il debito noto: una property `Slide` per variante, **otto** in tutto.

## L'incoerenza fra fratelli, tre volte in un giro (19/08)

Il rilevatore che non chiede il kit ha trovato, nello stesso giro, tre difetti indipendenti:

- **`Card/simple/icon`**: dieci varianti su dodici hanno il frame `heading` in `HUG`, **due in
  `FIXED`** — ed erano le due che il blocco «Domande frequenti» usa. Un wrapper ad altezza fissa
  attorno a un TEXT ad altezza automatica è un difetto per costruzione: a md il titolo va su due
  righe e **si sovrappone al paragrafo**, mentre il totale del blocco torna.
- **`banner-campaign`**: sei varianti su otto legano le frecce a `has carousel`, due no.
- **`Card/reactive/icon`**: la variante `basic` aveva `padding 16/16` dove il kit dichiara
  `padding: 0` (`core.css:9048`).

> **La ricetta di larghezza e la soglia di wrap sono due variabili, non una.**
> `tech/grid/width/content/recipe/*` dice **quanto una cella può essere larga** (si lega a
> `maxWidth`); `tech/grid/wrap/*` dice **quando la riga va a capo** (si lega a `minWidth`).
> Coincidono da sm in su e divergono a xs: la ricetta lì vale `content/col-12` = 743, cioè il
> tetto della banda, e come `minWidth` sfonderebbe il container fluido; la soglia vale
> `content/col-6`, che impila lo stesso senza sbordare. È la regola del censimento delle ricette
> («il valore xs di una variabile di wrap è sempre `content/col-6`») messa in forma di token.

> **Un `col-*-push-N` su una riga simmetrica non chiede un offset: è un centraggio.** La terza
> cella di una riga `col-sm-6` × 3, sola sulla sua linea, con `primaryAxisAlignItems: CENTER` e
> `maxWidth` alla ricetta esce a `x = (720−348)/2 = 186`, che è il valore del kit al pixel.

## I puntini sono due famiglie, non una (19/08)

Richiesta dell'utente: *«conviene componentizzare anche i dots (sia quelli campaign che quelli
hero banner) e farli con gli slot»*. Fatto, e la prima cosa che il lavoro ha chiarito è che
**non sono lo stesso oggetto**:

| | `.atom/carousel-dot` + `.atoms/carousel-dots` | `.atoms/carousel-b-item` + `.atoms/carousel-b` |
|---|---|---|
| ancora | tema slick di **default** (`accessible-slick-theme.css`) | `#content-abstract-hero .slick-dots-hero-progressive` |
| forma | pillola 28/16 × **13,19**, raggio 13,2 | barra con **riempimento di avanzamento** |
| responsive | **no**: identica alle quattro bande | 13,2 a xs, 8 a sm-lg, 6 a md |
| stato | `state = current \| other` | `state` × `completion` × `breakpoint` |

A xs le due geometrie **coincidono** (16/28 × 13,2) — ed è il motivo per cui la tentazione di
riusare la famiglia della hero è forte e sbagliata: coincidono a una banda su quattro, e solo
perché lì il kit non ha ancora sovrascritto il tema del vendor.

Entrambi i contenitori portano ora uno **SLOT `Dots`**: quanti puntini ci sono lo decide la
pagina, non il componente. Sul contenitore della campagna lo slot è nato col componente; su
`.atoms/carousel-b` il frame `wrap` è stato **convertito** in slot travasandogli i figli, con
layout e sizing copiati prima — le cinque istanze dei puntini hanno cambiato genitore senza
perdere nulla, e le 196 altezze sono rimaste a `539.659,4715`.

> **Prima di riusare una famiglia, chiedi quale REGOLA CSS la produce.** Le due famiglie di
> puntini nascono da due fogli diversi: una dal tema del vendor, l'altra da una regola del kit
> che lo sovrascrive per il solo hero. Un asse `tipo` dentro una sola famiglia le avrebbe legate
> a un'ancora falsa — e la responsività dell'una sarebbe diventata una property inerte
> dell'altra.

> **`combineAsVariants` vuole i nodi sulla STESSA PAGE del genitore**, quindi i componenti vanno
> creati sulla page di destinazione (`setCurrentPageAsync` + `appendChild` alla page) e solo
> dopo combinati e spostati nel contenitore. L'errore è esplicito e la chiamata è transazionale:
> non lascia componenti orfani in giro.

## Le slide raggruppate: `campaign-slide` e `hero-slide` (19/08)

Richiesta dell'utente: *«le slide dovrebbero essere gruppate, per slide appunto — building block o
atoms da mettere nello slot»*, e *«stessa cosa per hero banner»*. Fatto: lo SLOT non contiene più
i **pezzi** di una slide (colonna immagine + colonna testo), ma **una slide**.

- **`.building-blocks/campaign-slide`** — `position` × `breakpoint`, 8 varianti, con le sue
  property `title · lead · p · note · show-spec`. Dentro lo SLOT `Slide` di
  `banner-campaign` ci va **un'istanza**.
- **`.building-blocks/hero-slide`** — `breakpoint` (xs · sm · sm-wide · md · md-wide · lg), 6
  varianti, dentro lo SLOT `Slide` di `hero-homepage`.

Struttura risultante della campagna, che è anche la struttura del kit:
`panel` (dipinge e ritaglia) → `Slide` [SLOT] → `campaign-slide`; `carousel-arrows` assolute nel
pannello; `slick-dots` assoluti **fuori** dal pannello. **196 altezze a delta 0.**

> **Le frecce non appartengono alla slide, e il kit lo dice nell'albero.** In
> `.campaign-alfa` i `button.slick-prev/next` sono **fratelli** di `.slick-list`, non figli di una
> slide — e finché in Figma stavano dentro `content-wrap` erano irraggiungibili dal booleano del
> pannello. Portate nel pannello in `ABSOLUTE` con vincolo `MAX/MAX`, coincidono col kit al pixel
> alle quattro bande (destra 25, 17 a xs; fondo 21).

> **Estrarre un sotto-albero in un componente gli fa perdere il modo, e il danno si vede su una
> variabile di CLAMP.** Le sei slide dell'hero uscivano col `container` largo **767** su tutte e
> sei: non era una larghezza sbagliata, era `maxWidth` legato a `tech/grid/width/container/col-12`
> che al modo di default della collection (`xs`) vale **767**. Si ripara con
> `setExplicitVariableModeForCollection` sulle varianti nuove, **copiando i modi dal set di
> partenza** — che li aveva tutti e due (Responsive *e* la collection del tema).

> **E lo stesso censimento ha trovato un pin sbagliato che c'era da prima**: le due varianti `md`
> di `banner-campaign` erano pinnate a `Responsive = sm`. È la stessa coppia che aveva perso i
> riferimenti di `title/lead/p/note` **e** il legame delle frecce a `has carousel`: tre difetti
> indipendenti sullo stesso paio di varianti, cioè la firma di un rifacimento fatto male.

> **`createComponentFromNode` non conserva il sizing del nodo dentro il nuovo set.** Le slide
> uscivano `layoutSizingVertical: FILL` dentro il set (che è auto-layout) e collassavano a 58 o a
> 100. Si ripara rileggendo la scatola **prima** e riscrivendola dopo — e va riletto anche il
> sizing dei figli, perché un figlio `FILL` in un genitore appena creato collassa senza dire
> niente.

> **Un override d'immagine su un nodo che cambia profondità si perde.** Le pagine tenevano la foto
> della campagna come override di `fills` su un nodo dentro `banner-campaign`; estraendo la slide
> il percorso ha guadagnato un livello d'istanza e le otto pagine sono tornate al grigio del main.
> Rimediato mettendo l'immagine **sulla main della slide** — che è anche il posto giusto, perché
> nel kit l'asset è lo stesso su tutte le pagine e cambia solo **col breakpoint**
> (`campaign-alfa-01a` a xs, `-01b` da sm, `<picture><source media>`). *Prima di spostare un nodo
> di un livello, chiedi chi lo sta sovrascrivendo dall'esterno.*

⚠ **Aperte, e nominate.** Le slide autorate **in pagina** (`home` e `banner` mettono la propria
`slide-current` nello slot dell'hero) restano frame sciolti: sono contenuto editoriale diverso dal
default, quindi convertirle in istanze del building block è un lavoro **per schermata**, non uno
scambio meccanico. E su `hero-homepage` restano **sei property orfane da prima**
(`has-cta`, `has-head-pill`, quattro `Pillole`): nessun nodo le referenzia — la CTA e le pillole
sono governate dalle property dell'istanza annidata di `abstract-advantage`.

## Il totale giusto coi pezzi sbagliati (19/08, i punti elenco dell'accordion)

I due punti elenco dell'accordion di `landing`/`premium` erano **TEXT col «•» battuto nella
stringa**, alti 24, con `gap 8` e `paddingBottom 8` a comporre il 64 del kit. Il totale tornava,
la composizione no: nel kit la voce di `.list-check` è **32** (4 + 24 + 4) e porta il disco giallo
`#EEDC00` con `010a-check-m`. Sostituiti con `List/Default family=check` a due voci: **64 a
sm·md·lg e 112 a xs** (dove ogni voce va a capo e vale 56), cioè il kit al pixel, e **196 altezze
a delta 0**.

> **Un numero giusto ottenuto con la struttura sbagliata è il difetto che sopravvive più a lungo,
> perché ogni cancello numerico lo conferma.** Qui il totale era esatto a tutte e quattro le bande
> e nessuna misura di altezza poteva vederlo; si vede guardando — un pallino tipografico al posto
> della spunta — oppure scomponendo la voce (24 contro 32).

**Dove sta l'immagine di una slide condivisa.** `landing`, `premium` e `milano-cortina` usano la
slide di *default* di `hero-homepage`; solo `home` e `banner` autorano la propria nello slot. Il
segnaposto della slide di default era ancora un rettangolo grigio — cioè metà fascia vuota su tre
pagine. L'asset va sulla **main della slide**, col file per banda che il kit sceglie col
`<picture>`.

> **Il nome del file dichiara il breakpoint, non la misura.** `content-abstract-sm-01` è
> nativamente **580×470** come `content-abstract-01`: il kit lo usa da 768 **fino a 1199** e lo
> rende a 499,78×405 a sm e a 580×470 a md. Chi mappa il suffisso `-sm-` su «l'asset piccolo»
> sbaglia banda e misura insieme.

## Il margine che non aveva casa, e la leva che scongela (19/08)

Chiusa la riga sciolta del blocco 8 di `landing`/`premium`. Dettaglio e le sette leve provate
in [`scratchpad/card-picture-mt2.md`](scratchpad/card-picture-mt2.md). Cancello: **196 altezze,
189 ferme**, le due pagine toccate invariate, le 24 chiuse immobili.

> **Rigenerare la base non è igiene: è il primo passo del giro.** Fra il nono e il decimo giro
> il checksum è cambiato di **6.746,8** senza che io avessi scritto niente — `conti` e `carte`
> erano state costruite dall'utente, e da Σ3085 e Σ3594 erano scese a **Σ2,61 e Σ2,62**. Con la
> base vecchia `classifica.py` avrebbe mandato a lavorare su due schermate già chiuse, senza
> che niente fallisse. *Il file vivo ha più di un autore.*

> **Un campo con un default sensato e 216 override non è occupato: è parametrico.** Sopra il
> bottone di `Card/picture` il kit somma `mt-2` su `.btn-container` e `margin-top: 8` sul
> `.btn` (`core.css:9118`). Guardando la main avevo letto «`paddingTop` porta già il margine
> del `.btn`, `paddingBottom` porta `component/button/group/margin`: i due slot sono
> occupati», e avevo costruito un wrapper `panel-footer`. **Sbagliato**, e a dirlo è stato
> l'utente: `button-group/default` **è** `.btn-container` — avevo avvolto in un frame grezzo
> il componente che modella l'elemento di cui cercavo il portatore. Il censimento delle
> **685** istanze mostra che quel `paddingTop` porta **`8 + l'utility del consumatore`**:
> 8→469, **16→89 (`mt-2`)**, 24→49 (`mt-3`), 32→17 (`mt-4`), 0→61. La card doveva valere 16
> come le altre 89. *Il default di un campo non è il suo contratto: chiedi che cosa ci
> scrivono i consumatori, e la distribuzione lo nomina da sola.*

> **Un letterale può essere la scelta giusta, e va argomentata.** Quel 16 non ha un token
> perché CSS **somma** due margini che stanno su elementi diversi e Figma lega un solo carrier
> a `paddingTop`: chiamarlo `utility/spacing/3` (che vale 16) sarebbe un'ancora falsa, perché
> non è `mt-3`. La somma sta scritta nella descrizione del set, dove è verificabile.

> **Aggiungere un nodo a una famiglia coerente è un'eccezione, non una correzione.** Il
> wrapper otteneva lo stesso numero che 89 fratelli ottengono senza aggiungere niente, su una
> main con 100 istanze. È il gemello di «prima di costruire un pezzo che manca, guarda se la
> famiglia ce l'ha già in un'altra variante», applicato a un **campo** invece che a una
> variante.

> **Uno scarto costante su tre larghezze di colonna e quattro bande non è testo che va a capo.**
> Le card erano **−8 ovunque**: 375/383/407/415 contro 383/391/415/423. Una causa sola, e la
> costanza è ciò che lo dimostra prima di aprire il CSS.

> **Un contenitore congelato al totale giusto è l'alibi perfetto — e la sua firma è la
> distribuzione.** Il frame sciolto faceva `24 + 407 + 32 + 383 + 32 + 359 + 8 = 1245`, il kit
> `415 + 24 + 391 + 24 + 367 + 24 = 1245`: **stesso totale, ogni pezzo sbagliato**, con le card
> corte di 8 e i vuoti gonfiati di altrettanto. Nessun cancello di altezza poteva vederlo. Il
> corollario operativo è che la conversione ad auto-layout è **neutra per costruzione** solo se
> prima hai corretto il pezzo: se converti e basta, la pagina cala di 24.

> **La leva minima per la geometria stantia non è sul nodo che misuri: è sul nodo che porta
> l'altezza.** Fallite: round-trip di `primaryAxisSizingMode` sulla card e sulla cella,
> `layoutMode` HORIZONTAL→VERTICAL, `visible` off/on, ri-toccare la main, e la perturbazione
> della larghezza (che funziona **solo a xs**). Funziona ovunque il round-trip sul **`wrap`
> interno della card**, cioè il frame la cui altezza cambia davvero quando il footer cresce:
> tutti gli antenati la ereditano. *Cerca il nodo il cui valore è cambiato, non quello di cui
> leggi il numero sbagliato.*

> **Una scatola incoerente coi propri figli è sempre un ritaglio che aspetta.** Su `landing — sm`
> le card congelate avevano il `wrap` esterno a 383 con dentro 218 di contenuto: il `wrap`
> ritaglia, e il **bottone spariva dal render**. Le due letture che distinguono questo da un
> arrotondamento innocuo sono `absoluteRenderBounds` (415 contro i 423 dei fratelli sani) e lo
> screenshot — `absoluteBoundingBox` da solo dice la stessa cosa nei due casi.

**Fatti del kit da non ri-derivare** (`cards-picture-01`, misurati dal DOM su 4 bande):
`.panel-cards-picture` ha `margin-bottom` **16 a xs e 24 da sm** — *non* 32, che è
`.panel-cards` generico; `.panel-footer` è **52** a sm·md·lg e **60** a xs; `.picture-wrap` è
195 a tutte le bande. La cella vale `card + margin-bottom` e la riga è la somma delle linee
**senza gap aggiuntivo**. `.row-space` dà `margin-top` 16·16·24·24 e `.row-fix` un
`margin-bottom` **−16 a xs / −24 da sm** che **mangia il margin-bottom dell'ultima card**:
in auto-layout è l'ultima riga a non portare il `paddingBottom`. Gli include
`cards-picture-stretch-*` e `-mosaic-*` **non** hanno `mt-2`: sono altre famiglie, e la
correzione non le tocca.

> **Il gutter Bootstrap si esprime come `itemSpacing` quando i bordi esterni non ce l'hanno.**
> `(1140 − 3×24)/4 = 267`, `(1140 − 2×24)/3 = 364`, `(1140 − 24)/2 = 558` — il kit al pixel,
> senza ricostruire il margine negativo. E `col-sm-push-3` su una riga simmetrica **non è uno
> scostamento, è un centraggio**: `primaryAxisAlignItems: CENTER` porta la terza cella a
> `x = (720 − 348)/2 = 186`, il valore del kit.


## I bottoni sono contenuto: `button-group/default` con lo SLOT (19/08)

Direttiva dell'utente: **«button container c'è come simbolo. Andrebbe fatto per bene, con gli
slot»**. `button-group/default` (9187:14807) modella `.btn-container`, e i due bottoni erano
**figli fissi** di un frame `row`: i consumatori ottenevano il caso reale **nascondendone**
uno. Convertito `row` in **SLOT `Bottoni`** su tutte e quattro le varianti — geometria
identica (128 · 52 · 136 · 104), legami riportati, `minChildren: 1`.

> **Il censimento dice se un componente voleva uno slot, e qui lo grida.** Su un quarto delle
> bande, 171 istanze producono **20 firme di contenuto distinte**: 1 o 2 bottoni, tre famiglie
> (`button/default/on-light`, `button/text/default`, **`button/icon/on-light`**), etichette per
> pagina. È esattamente «la macchina di INSTANCE_SWAP e segnaposto nascosti che sta forzando».

> **La domanda che decideva il piano non era «lo slot è giusto» ma «gli override di 685 istanze
> sopravvivono».** Non l'ho dedotta: **positive control costruito da fuori** — main finto,
> istanza, etichetta sovrascritta e secondo bottone nascosto, conversione del frame in slot,
> rilettura **in chiamata pulita**. Sopravvivono entrambi; e il figlio di slot in un'istanza è
> **rimovibile** (quello ereditato no), che è la prova che la pagina lo governa davvero.
> Materiale di prova cancellato. *Su una famiglia con centinaia di consumatori la prova costa
> due chiamate e sostituisce un'ipotesi su cui non si può tornare indietro.*

Cancello: **196 altezze a delta 0**, **685 istanze su 685** con contenitore `SLOT`, zero slot
vuoti, e le 20 firme del «prima» ritrovate identiche nel «dopo».

⚠ **Debiti accettati e scritti nella descrizione del set**: `createSlot()` genera un id di
property nuovo a ogni chiamata → **quattro** property `Bottoni` (stesso debito di `main-pills`
e `banner-campaign`); e `setProperties` su figli di slot **ereditati** è mutuamente esclusivo
fra fratelli, quindi chi scriverà sulle 685 istanze deve **materializzare** il contenuto prima,
o scrivere `characters` direttamente.

## I margini del button-group cambiano col breakpoint — ma in due modi, e uno solo era da correggere (19/08)

Rilievo dell'utente: *«mi pare di ricordare che i margini dei button group cambiano a seconda
del breakpoint»*. Vero, e la misura separa due meccanismi che un rilevatore ingenuo somma.
Strumento nuovo: `tools/gate/sonda_btn_container.mjs` (474 `.btn-container` × 4 larghezze).

| | su 474 | portatore | stato |
|---|---|---|---|
| `margin-bottom` 8 a xs / 0 da sm (`core.css:12744`) | **420** | `component/button/group/margin`, **per modo** | già giusto |
| `margin-top` = `8 + utility`, con utility che può essere una rampa | **18** | **letterale, per banda** | 2 sbagliati |

Le rampe misurate: `mt-md-3` → **8/8/24/24** (a01 a02 a06 b01 b02 scheda-default vol-01 menu);
`mt-3 mt-md-4` → **24/24/32/32** (assistenza-home gamma login serv-online-pagamenti);
`mt-2 m-sm-0` → **16/8/8/8** (cerca-risultati-luoghi ×4); `mt-n3 mt-sm-n4` → **−8/−16/−16/−16**
(conti). Join col lato Figma: 6 già corrette, **`gamma` e `serv-online-pagamenti` a 24 costante**
dove il kit dà 24/24/32/32 — corrette, 4 righe su 196 mosse, le 24 chiuse ferme.

> **Un rilevatore che somma due meccanismi in un flag booleano riporta il più frequente e
> nasconde quello su cui puoi agire.** Il mio primo conteggio diceva «423 su 474 cambiano col
> breakpoint»: vero, e inutile — quel numero è il `margin-bottom`, che cambia su quasi tutti
> per una regola sola e che Figma modella già bene. La domanda che valeva era l'altra, e la
> risposta è **18**. *Si separano i meccanismi prima di contare, non dopo.*

> **Un letterale per banda non è sbagliato per principio: è sbagliato quando nessuno lo
> controlla.** Ogni banda è un frame a sé, quindi quattro letterali esprimono qualunque rampa —
> e infatti sei su otto `mt-md-3` erano già a 8/8/24/24. Il difetto è che **nessun cancello se
> ne accorge**: un `mt-md-4` mancante costa 8px su due bande, cioè esattamente la taglia che
> passa sotto ogni misura di pagina. Il controllo è il **join kit ⇄ Figma per banda**.

> **E la domanda dell'utente era una previsione, non un ricordo da verificare.** Avevo appena
> scritto 685 letterali dichiarandoli corretti perché il caso che avevo in mano (`mt-2`) era
> costante. *Quando generalizzi da un caso, il campione è uno.*

## Il cancello visivo su `landing`, e i due pattern di campo (19/08)

Richiesta dell'utente: *«fai verifica visiva accurata perché vedo delle cose su landing e
altre che non vanno bene»*. Diff a blocchi 8×8 **15,02 % → 6,99 %**, e le **196 altezze ferme
in ogni passo**: nessuno dei difetti sotto era visibile a un cancello numerico.

**Tutte le card picture del file dipingevano l'asset sbagliato — 100 istanze su 100**, su 4
pagine, con lo stesso hash. Il kit dà `cards-picture-01.jpg` (743×195, fondo giallo); Figma
una foto rosa di un altro componente. La **cascata degli asset** ha risolto senza creare
niente: l'immagine giusta era già nella page `Asset` (scheda `cards-picture-01`), e bastava
riusarne l'`imageHash`.

> **Il caso peggiore della regola del segnaposto, al plurale.** Il nodo si chiama «SEGNAPOSTO
> — Card Picture estesa 743×195 · focus centro-alto 274×185 @ X204 Y0» e **nome, scatola e
> focus area coincidono con `ASSET-GRAFICI.md`** (p.39-40). A essere sbagliata era solo la
> vernice — e una vernice *vera*, di un altro asset, passa ogni censimento sui legami.

> **La geometria era già giusta e non andava toccata.** Il kit rende l'`<img>` a dimensione
> naturale (743) **centrato** nel `.picture-wrap` che ritaglia (verificato: `img.center ==
> wrap.center` a 4 bande × 3 larghezze di colonna); Figma ha un nodo 743×195 con `CROP` e
> trasformazione identità dentro un wrap che ritaglia — lo stesso meccanismo. Cambiare la sola
> `imageHash` è la correzione completa.

### I due pattern di campo, e l'incoerenza fra fratelli che questa volta mentiva

Il kit ha **due** forme di campo, e vanno tenute distinte:

| | markup | label |
|---|---|---|
| `.form-group` | `forms-example-00` (landing) | **sopra** la riga, 14/24, a filo colonna |
| `.form-group.form-group-abs` | `forms-vol-example-00` (form-01, vol-01…) | **flottante**: a riposo sta *dentro* il campo |

In `text-field/text-field` la variante **`content=none` modella la seconda**: `label-text`
spento e la property `label` cablata sul nodo `input-text`. Non è un errore di cablaggio.

> ⚠ **E qui ho sbagliato, con la firma classica.** Ho letto l'incoerenza fra fratelli — 4
> varianti con la label spenta contro 11 accese — e l'ho «corretta» accendendola ovunque. Il
> controllo su un **secondo consumatore** l'ha smentita in un colpo: su `form-01` la label
> usciva dal campo, su 68 istanze di cinque schermate **chiuse**. *L'incoerenza fra fratelli è
> un ottimo rilevatore e un pessimo giudice* — il discriminante non è quante varianti si
> comportano in un modo, è **quanti pattern ha il kit**.

**La forma giusta non chiedeva varianti nuove**: `content=placeholder` accende la label sopra
e cabla l'input su `placeholder`; con `placeholder` **vuoto** dà esattamente `.form-group`
vuoto. `label-container` è `FIXED 28`, quindi accendere o spegnere la label **non muove
niente** — ed è per questo che il difetto era sopravvissuto a ogni giro.

Resta corretta l'unica incoerenza vera trovata dallo stesso rilevatore:
`state=default, feedback=valid, content=placeholder` aveva la label spenta dove tutte e tre le
sorelle `content=placeholder` l'hanno accesa.

> **Un ritaglio ridotto misura la cosa sbagliata, di nuovo.** Guardando i due PNG affiancati
> avevo stimato «label rientrata di ~16px». Il campionamento delle colonne di inchiostro dice
> **+8 in orizzontale e +33 in verticale** — e il difetto era il secondo, cioè il testo scritto
> in un altro nodo. *Il confronto visivo serve a scegliere dove misurare, mai a emettere il
> verdetto.*

## `carte`: la struttura si verifica sugli scostamenti, non sulle altezze (19/08)

Il kit tiene i margini **fra** i blocchi, Figma li ripiega **dentro**: confrontare le altezze
blocco per blocco dà `+32` ovunque e non significa niente. Il confronto che decide è quello
degli **scostamenti cumulativi** dalla cima di `main` — e su `carte` coincidono col kit a
tutte e quattro le bande. Dettaglio in [`scratchpad/schermata-carte.md`](scratchpad/schermata-carte.md).

> **Un blocco può non chiamarsi come la sua classe.** `#content-abstract` in Figma è l'istanza
> `abstract/myposte-conti`: un censimento che cerca i figli il cui nome comincia per `content`
> ne trova **quattro su cinque** e non fallisce. È la terza volta che il selettore per nome
> trova oggetti diversi su pagine diverse.

**Il componente `pagination` diverge dal kit in quattro punti**, misurati su `carte` a 1334 e
414 (`ul.pagination > li > a`): corpo **16/22,857** contro 14/20; voce **32,8 × 34,84** contro
32×32; gap **6 a lg / 4 a xs** contro 4 letterale; e prev/next che nel kit è una **pillola
identica alla voce con un TEXT `«`** (glifo 8,64 × 20) mentre in Figma era un frame **senza
padding né raggio con un'icona vettoriale 24×24**.

Chiuso il quarto — il glifo — perché è l'unico a rischio zero: il control ha ora la scatola
dell'item e resta **32×32**, quindi delta 0 sulle 196 altezze. Gli altri tre muovono la
geometria (+2,84 per riga) e vanno fatti **insieme** al ritiro dello `0,84` che i wrap di
`carte`, `conti` e `bacheca` usano per compensarli.

> **Una compensazione messa nel posto sbagliato si riconosce dal decimale.** Il `paddingBottom`
> di `16,84` sul `pagination-wrap` non è una misura del kit: è il debito dell'atomo (34,84 −
> 32 = 2,84) parcheggiato un tier più su nel giro `bacheca` del 16/08. Finché sta lì, il
> residuo di pagina è **−0,66** e sembra un float — e non lo è: un residuo di float è una
> frazione senza causa, questo ha la causa e l'indirizzo.

## Il giro su `pagination`, e il residuo che una scatola di TEXT non lascia chiudere (19/08)

Chiuse le quattro divergenze misurate il giorno prima. Dettaglio in
[`scratchpad/schermata-carte.md`](scratchpad/schermata-carte.md).

- **Stile nuovo `component/pagination/item`** — 16 / 22,857, peso 400. La paginazione
  indossava **`body/small/regular`**, cioè l'utility `.fs-small` **condivisa** (14/20): non si
  modifica uno stile condiviso per far tornare un componente. E non si riusa
  `component/tab/label`, che ha gli **stessi identici numeri** ma un'altra ancora.
- Voce e control a **32,8 × 34,84**, `minWidth 32,8`, fondo **bianco** sulle voci di default.
- Gap su **`component/pagination/gap`**, per modo `4 · 6 · 6 · 6`.
- **Debito rimesso dove sta nel kit**: `paddingBottom` del wrap **16,84 → 14** = 8 (margin
  della `ul`) + 6 (discesa della riga inline), su 11 wrap.

> **La scatola di un TEXT si arrotonda, e questo mette un pavimento sotto la fedeltà.** Il kit
> fa `22,857 + 12 = 34,857` → rende **34,84**; Figma porta la scatola del TEXT a **23**, quindi
> HUG dà **35**. Le main si possono fissare a 34,84, le **istanze no**: portano un override di
> sizing e `resize()` dentro la struttura interna di un'istanza è il no-op silenzioso già
> noto. Resta **+0,16 per riga**, con la causa scritta.

> **Non si rimette il residuo nel wrap, e la ragione è la storia di questo stesso numero.** Il
> `paddingBottom: 16,84` era `14 + 2,84`, cioè il debito della voce parcheggiato un tier più
> su nel giro `bacheca` del 16/08 — e per tre mesi ha fatto sembrare `carte` a «−0,66 di
> float». Rimetterci dentro 0,16 significherebbe ricominciare da capo lo stesso occultamento.
> *Un residuo di componente si tiene nel componente, dove chi legge lo riconosce.*

Conto: `carte` Σ 2,61 → **2,00** e `conti` Σ 2,62 → **2,00** (si avvicinano); `bacheca`
Σ 0 → **0,47** (si allontana di 0,16 per banda). Il suo Σ0 era ottenuto col debito nascosto.

## Lo spazio prima dell'euro, e la regola che non c'è (19/08)

Chiusa l'ultima voce di `carte`/`conti`: il kit scrive `-15,35&euro;` **senza spazio** sulle
cinque righe di movimento, Figma rendeva `-15,35 €`. Corretti 40 TEXT (5 righe × 4 bande × 2
pagine) in una passata, rilettura in call pulita a zero residui.

> **Nella stessa pagina il kit usa entrambe le forme.** `24.800,00&euro;` è senza spazio,
> `+ 0,00 &euro;` (quattro righe più giù, stesso file) ce l'ha. Quindi il difetto non era «il
> kit non mette lo spazio»: era «queste cinque righe non ce l'hanno». Una passata fatta per
> regola generale — cercare `\s€` e togliere ovunque — avrebbe rotto le altre. *Prima di
> derivare una regola di contenuto da un caso, cerca il contro-esempio nello stesso file.*

> **Le 196 altezze non si sono mosse di un centesimo** (546.504,0388 prima e dopo), ed era
> prevedibile: il testo è allineato a destra in una colonna che il contenuto non guida. È la
> firma della classe «difetto che nessuna misura può trovare» — e infatti a nominarlo è stato
> il cancello visivo, non un numero.

## `home` aperta: i caroselli impilati, e i figli ereditati di uno slot (19/08)

Σ **9923 → 4807** col solo blocco Notizie, chiuso a **delta 0 alle quattro bande**
(645 · 605 · 699 · 627). Diario e tabella dei dieci blocchi in
[`scratchpad/schermata-home.md`](scratchpad/schermata-home.md). Cancello: 196 altezze,
**195 ferme**, e il calo del totale coincide alla cifra con le quattro bande di `home`.

> **Figma ha dieci blocchi dove il kit ne ha nove, e l'aritmetica della scomposizione lo
> nomina prima di aprire un solo nodo.** Allineando i contributi (altezza + margine) blocco
> per blocco, la somma torna alla cifra a tutte e quattro le bande — e due pezzi soli,
> Notizie e `content-main`, spiegano l'89 % del delta a xs. Sono **gli stessi due**: nel kit
> sono `slick-h-scroll`, cioe' caroselli che mostrano una riga sola e **ritagliano**; in
> Figma sono righe `WRAP` che impilano tutto. *Un carosello modellato come griglia non e' un
> difetto di valore: e' l'unico modello in cui l'altezza cresce col numero di elementi.*

Fatti del kit da non ri-derivare (`.content.slick-h-scroll` di `home`): la distanza fra la
pista e i puntini e' **15 costante** alle quattro bande — ed e' esattamente cio' che la
descrizione di `.atoms/carousel-dots`, scritta per la campagna, gia' dichiarava; il
`.btn-container` della CTA misura **44 a xs** (36 + il `margin-bottom: 8` che
`core.css:12744` da' solo a xs, e che resta dentro la `col-xs-12` perche' galleggia) e 36
altrove; la card e' `321×414 · 348×390 · 298×468 · 364×390` con gutter 24.

> **Prima di scegliere la famiglia di un bottone, campiona la vernice.**
> `.btn.btn-xs.btn-secondary` sembra la coppia che la lezione del ghost `CTA` manda su
> `button/text/*`, e invece rende **fondo bianco, bordo 1px `#0047BB`, raggio 30**: e' un
> `button/default/on-light` `Type=secondary`. Con la famiglia giusta la larghezza esce
> **196 contro i 195,52 del kit**, con quella sbagliata 187.

> **Una sonda scopata al blocco invece che all'elemento misura l'oggetto sbagliato senza
> errore.** `.content.slick-h-scroll .btn` pescava i bottoni **dentro le card**, non la CTA
> del blocco: due bottoni veri, due misure plausibili, nessun fallimento. Il discriminante
> era `.btn-container-center`.

### Tre trappole dello SLOT, tutte pagate in questo giro

> **I figli EREDITATI di uno slot non si rimuovono, ma si spengono.** `remove()` su un
> figlio ereditato non solleva e non fa niente — un ciclo con `try/catch` riporta
> `tolti: 0` e passa per riuscito. `visible = false` invece attecchisce.

> **E per rileggerli devi disattivare `skipInvisibleInstanceChildren`**: dopo averli spenti,
> `slot.children` ne restituiva uno solo, e la lettura successiva ha creduto che il bottone
> appena creato fosse sparito. E' la trappola nota, in forma peggiore: e' il tuo stesso
> spegnimento a far sparire i nodi.

> **Una scrittura dentro uno slot appena creato invalida i fratelli nella STESSA call.**
> Creare l'istanza del gruppo e poi iterare `slot.children` fallisce con «Node not found»
> sul primo figlio. La forma che funziona e' **clonare un gruppo gia' corretto**: il clone
> porta con se' gli override, cioe' gli ereditati spenti e il bottone giusto.

## Il blocco commentato via, e il morsetto che si scrive (19/08, `home` a Σ 845)

Chiusi altri quattro blocchi di `home`: `content-main` (le due forme, carosello a xs·sm e
griglia mosaic da md), `picture-stretch`, il trendy spezzato nei **due** blocchi del kit, e
la rimozione del blocco `content (pills basic)` che nel kit non esiste. Σ **4807 → 845**,
delta di pagina −87 / −342 / −224 / −192. Cancello: 196 altezze, **195 ferme**.

> **Un blocco commentato via nel markup e' materiale che qualcuno ha guardato e deciso di
> NON rendere: in Figma diventa un difetto che nessun numero spiega.** L'intestazione «In
> primo piano» del blocco `picture-stretch` sta in `home.shtml:220-232` dentro `<!-- -->`, e
> chi ha costruito la pagina l'ha letta come contenuto. E' il difetto «un'intestazione
> stampata due volte» che il cancello visivo dell'08/08 aveva nominato senza diagnosi. *La
> regola dell'ancora vale sui commenti HTML come sul CSS morto.*

> **Il `resize()` che non attecchisce e non solleva e' un morsetto — e qui si scrive.** Le
> card della coppia trendy restavano larghe quanto la colonna e la riga andava a capo:
> `minWidth === maxWidth`, che `overriddenFields` non elenca e che vanno interrogati per
> nome. La nota di `a01` («non si scrivono da NESSUN punto dentro un'istanza») vale per la
> **struttura interna** di un'istanza; su contenuto **autorato di pagina** si scrivono
> benissimo. *Il discriminante non e' il tipo di nodo, e' chi possiede il nodo.*

> **`counterAxisSpacing` pari al `margin-bottom` delle card riproduce il `.row-fix` senza un
> numero inventato.** In una riga `WRAP` il gap fra le linee non compare dopo l'ultima: e'
> esattamente cio' che il `margin-bottom` negativo della `.row-fix` ottiene in CSS
> cancellando il margine dell'ultima riga di celle. Quattro card `col-xs-12 col-sm-6` escono
> **984 · 790 · 790 · 408**, il kit al pixel.

Fatti del kit da non ri-derivare su `#content-main`: `padding: 1px 0` sul blocco,
`margin-top: 28` + `padding-top: 16` sul primo wrap, `padding-bottom: 32` sull'ultimo e
`margin-bottom: 32` sull'ultimo **solo da md** (a xs e sm l'ultimo wrap e' il carosello, che
non ce l'ha). Il `paddingBottom` della colonna a md e lg vale percio' `32 + 32 + 1 − 24` —
un numero composto che va scritto, non lasciato come letterale muto.

## `main-pills` accent non aveva il bordo, e uno SLOT rigenera gli id (19/08)

`home` a Σ **562** (+92 / −246 / −128 / −96): chiusi il media object e la campagna a
sm · md · lg. Dettaglio in [`scratchpad/schermata-home.md`](scratchpad/schermata-home.md).

> **L'incoerenza fra fratelli dentro un set ha trovato un difetto di 2px per pillola.**
> `tone=default`, `tone=xs-basic` (da sm) e `tone=lead` di `main-pills` portano uno stroke
> 1px con `strokesIncludedInLayout: true`; **`tone=accent` non ne aveva nessuno**. Il kit
> non lascia margine: `.main-pills-clear` mette `border-color: transparent`
> (`core.css:9541`) e il bordo **resta, occupando 2px di scatola** — `bw=1px` sul DOM.
> `tone=lead` aveva gia' la forma giusta (stroke a `opacity: 0`, incluso nel layout): non
> c'era niente da progettare, solo da copiare dal fratello che l'aveva.

> **Spostare un nodo dentro uno SLOT ne rigenera l'id, e `parent.children` resta stantio
> nella STESSA call.** `riga.appendChild(media)` seguito da
> `riga.children[0].layoutSizingHorizontal = 'FILL'` fallisce con «Node not found»: non solo
> il riferimento raccolto prima, ma anche quello **appena riletto dal genitore**. La forma
> che funziona e' spezzare in due call — una costruisce la struttura e sposta i nodi,
> l'altra ci scrive sopra il sizing ricamminando. E' la stessa classe gia' pagata sui figli
> di slot delle liste, vista dal lato del **contenitore** invece che del fratello.

> **Un `+33` senza spiegazione si legge come errore, quindi va nel nome del nodo.** Il
> `paddingBottom` del blocco campagna e' `32` (il `margin-bottom` di `.campaign-alfa`) **+1**
> misurato sul `.main-pills-wrap` e non attribuito: il pannello e' `bt=0 bb=0` con
> `padding: 0`, e `362 + 32` fa 394 contro i 395 del DOM. Dichiarato, non arrotondato via.

## `home` chiusa a Σ 0 (19/08) — e i 44 px erano della sonda

Dalla **Σ 9923** di stamattina a **Σ 0**: 6702,82 · 5236,53 · 5569,69 · 5138 contro il kit,
0,03 di float su quattro bande. E' la schermata piu' grande del file. Diario completo in
[`scratchpad/schermata-home.md`](scratchpad/schermata-home.md).

L'ultimo blocco — «Cerca spedizioni + Servizi in evidenza» — era una **costruzione**: il kit
ne fa uno solo con cinque righe di cui due si escludono a vicenda (`visible-md visible-lg` in
testa, `visible-xs visible-sm` in coda), Figma ne faceva due e ci teneva dentro
`abstract/search`, che e' la sezione di ricerca di `cerca` — larga **1200 dentro una colonna
da 1140**.

> **Il `counterAxisSpacing` e il `paddingBottom` sono lo stesso margine visto in due
> regimi.** Le due celle hanno `margin-bottom` 16 · 24 · 32 · 32: dove si impilano e' il gap
> fra le linee del `WRAP` (senza coda — cioe' cio' che fa la `.row-fix`), dove stanno su una
> linea sola e' il `paddingBottom` della riga. Un modello solo, due portatori, zero numeri
> inventati.

### La riga di `ssi_inline.py` che e' costata due diagnosi

Chiuso il blocco, restavano **+44,02 a xs** con una causa gia' scritta e credibile — «la
slide della campagna, contenuto». Misurando pezzo per pezzo, Figma rendeva un titolo che nel
DOM del kit **non occupava nessuna riga**. Il kit scrive, una volta sola in tutto il repo
(`home.shtml:296`), `value="<h3 class=\"h2\">"`: `mod_include` tratta `\"` come virgoletta
**escaped**, il mio lettore di attributi era `"([^"]*)"`, il valore si troncava a
`<h3 class=\` e la pagina emetteva `<h3 class=\Poste Guidare Sicuri</h3>`.

> **La firma e' la peggiore possibile: la pagina resta valida.** Il render riesce, l'altezza
> e' plausibile, e la differenza si attribuisce a Figma. E' la **seconda** volta che questa
> riga costa una diagnosi sbagliata: il 12/08 era la classe negata sulla *direttiva*
> (`[^>]*?`, «var mai impostata»), oggi la stessa classe negata **dentro il valore**. *Un
> residuo con una causa plausibile e' piu' pericoloso di uno senza causa, perche' nessuno lo
> riapre.* Riparato il lettore, il kit a 414 passa da 6658,80 a **6702,80** — esattamente i
> 44 px.

⚠ **Corollario sul protocollo**: quando una schermata resta a un residuo **tondo** (44, non
44,02 con la virgola dei float), il primo sospettato non e' il contenuto: e' la catena che
produce il numero del kit. Il controllo costa una riga — leggere l'HTML assemblato.

## Un frame appena creato RITAGLIA (19/08, cancello visivo di `home`)

`home` chiusa anche sul lato visivo. Guardie di forma passate su **entrambi** i lati — il kit
50 pagine su 50 senza varianza (`home`: 24 immagini e 9 blocchi alle quattro bande), Figma 9
blocchi e 18 immagini alle quattro. L'affiancamento a scala 1 ha trovato **tre difetti a delta
di altezza zero**, tutti nello stesso riquadro.

> ⚠ **`figma.createAutoLayout()` crea un frame con `clipsContent: true`.** Le frecce di
> `carousel-services` sono `ABSOLUTE` **sopra** la scatola del componente — stanno nella riga
> dell'intestazione — ed erano visibili, al posto giusto (`y` 880 dentro la riga 857-925) e
> **non renderizzavano**: le tagliava la riga che le conteneva. Nel kit `.row` e `.col-*` non
> hanno `overflow` (282/282 e 403/403, misurato l'08/08). E' la trappola gemella di «uno SLOT
> appena creato nasce con un fill BIANCO»: un default sensato per un frame di composizione e
> sbagliato per una `.row` di Bootstrap. *Dopo ogni `createAutoLayout` che modella una riga o
> una colonna, spegni il ritaglio.*

Fatti del kit da non ri-derivare: sotto 768 `.content-heading` e' **`text-align: center`**
(`core.css:12874`), **ma** `.mosaic-content .content-heading` e `.slick-h-scroll
.content-heading` tornano a **`left` con `padding-right: 116px`** (`:12877`) — e i 116 non sono
decorativi, sono **il posto delle frecce**. Sopra tutto questo vince l'utility `text-left
text-sm-center`, che su `home` sta su tutte e quattro le intestazioni. ⚠ La regola **non e'
universale**: nel kit convivono sei combinazioni di classe (`content-heading` nuda 65 volte,
`text-left text-sm-center` 20, `text-center` 16, …), quindi l'allineamento si misura **per
intestazione**, mai per famiglia.

> **Il diff a blocchi resta al 45 % su una schermata chiusa al pixel**, e va detto ogni volta:
> `home` ha **18 riempimenti immagine**, quasi tutti segnaposto dichiarati, e ognuno accende
> la propria area intera. *La percentuale dice dove guardare, non quanto sei lontano.*

## `brand` chiusa a Σ 0,06 (19/08) — e i due blocchi che erano vuoti

Ventisettesima schermata: **6489,24 · 5401,25 · 5617,25 · 5087,25**, dieci blocchi su
dieci a delta 0, residuo di float. Cancello: **196 bande, 180 ferme, 16 mosse** (le 4 di
`brand` più dodici a +2, §aperte). Dettaglio in
[`scratchpad/schermata-brand.md`](scratchpad/schermata-brand.md).

> **La famiglia giusta esisteva e non la usava nessuno.** Il blocco 0 montava
> `abstract/default-12col` — titolo, sottotitolo, descrizione, bottone e onda, +198px che
> il kit non ha — mentre in libreria c'era **`abstract/logo-Postepay+text`**, con in
> descrizione `brand.shtml:54-71` e la frase «unica occorrenza del pattern in tutto il
> kit», a **zero istanze**. Nessun censimento sui valori poteva trovarlo: entrambe le
> famiglie sono sane, il legame c'era, il difetto era *quale* componente. Lo trova solo
> l'ancora — e l'ancora era scritta, da mesi, sul componente giusto.

> **Un'altezza che non torna con la somma dei suoi pezzi è un'equalizzazione, finché non
> hai guardato il `min-height` calcolato.** La `.keybtn` di `brand` misura 124 di
> contenuto e rende **144**, perché `equalizeCycle('.equalize-group','.keybtn')` la
> pareggia con la `.keybtn-large` di un **altro blocco**: `equalize-group-1` compare due
> volte nella stessa pagina (`brand.shtml:102` e `:180`). *Uno scope numerato non è per
> forza una riga sola — la convenzione dell'autore regge quasi sempre, e qui no.*

> **Il figlio EREDITATO di uno slot non si toglie prima di aver materializzato lo slot.**
> Rimuoverlo e appendere il contenuto nella stessa chiamata **annulla tutto senza
> fallire**: la rilettura mostra lo slot col solo default, e i nodi creati sono spariti.
> La sequenza che funziona è *append (che materializza) → append → append → remove del
> default*, col primo append **da solo** nella sua chiamata. Dopo, i figli sono normali e
> `remove()` riesce. (Correzione alla nota vecchia «gli ereditati non si rimuovono, si
> nascondono»: non si rimuovono **finché sono ereditati**.)

> **`line-clamp` si modella con `maxLines`, non con un'altezza fissa.** `Card/picture/stretch`
> ha `<p class="line-clamp-2 line-clamp-xs-3">`: con `maxLines` 2 (3 a xs) le quattro
> varianti escono **234 · 383 · 383 · 188**, il kit al pixel, e restano corrette al
> cambio di contenuto. Un'altezza congelata dà lo stesso numero e si rompe al primo testo
> diverso.

> **Il modello di una colonna di `<li>` perde i padding esterni, non i gap.** `tab/vertical`
> stava a 376 dove il kit dà 382: item 40 + gap 8 riproduce il passo di 48 (3+2+3) ma non
> il `padding-top` della **prima** `li` né il `padding-bottom` dell'**ultima**. Vanno come
> padding del contenitore. È la stessa aritmetica del margine negativo di `.row-fix`, vista
> dall'altro verso: *il primo e l'ultimo elemento di una lista non hanno un gap che li
> preceda o li segua, e ciò che il CSS ci mette dentro va cercato altrove.*

Fatti del kit da non ri-derivare. `.keybtn` (senza `-large`): `margin: 4px 0`,
`padding: 4px 0 0 0`, wrap `padding: 92px 8px 8px 8px` con `background-size: **64px**`
(`-large` cambia **solo** quel valore, `core.css:12469` e `:12493`) — 3 occorrenze in
tutto il kit, tutte su `brand`. `.vertical-tab-content { min-height: 240px }` (`:10650`).
`.select-cyan`: `#EEF0FF`, raggio 4, padding `2px 16px`, alto **44**, e compare **una
volta sola** (`pills-light-infotabs.html`). `.campaign-alfa` ha `margin-bottom: 32` e la
riga `.campaign-alfa-controls` che la segue rende **1px** (il `min-height` delle sue
`.col-*`): il distacco vero sotto la campagna è **33**. `#content-abstract` di `brand` ha
`margin: 0` a tutte e quattro le bande.

> **Il corpo di una vetrina è contenuto, e due consumatori bastano a dimostrarlo.**
> `pill-showcase` aveva `Heading + p + p + button-group` fissi; `pills-light-showcase-right`
> ha tre `<p>` e nessun bottone, `-left` ha `<p>` + `<p class="fs-extrasmall">` + un
> bottone. Nessuna variante può esprimerlo: è uno SLOT. Costo noto e accettato — sei
> property `Corpo`, una per variante, perché `createSlot()` genera un id nuovo a ogni
> chiamata.

> **Il +2 che è comparso su dodici bande non era il ricalcolo: era una compensazione che
> il valore giusto ha fatto saltare fuori.** `bacheca`, `carte`, `conti` e `hub-indice`
> non condividono nessuno dei componenti toccati, e l'intersezione dei loro alberi dà una
> riga sola: **`link/lever`**, portato da 29,25 a 31,25 in un giro precedente, dove la
> verifica «nessuna pagina si è mossa» era stata fatta su geometria stantia. I contenitori
> `ul.list-inline-basic` avevano `paddingBottom` **14,02** — che nel kit non esiste, ed è
> esattamente `43,27 − 29,25`. Il kit dà `ul` `padding 4/4/8/4` con `margin -4/-4/0/-4` e
> `<li>` `margin 0 4 4 0`: netto **12** sotto e **0** sopra. Rimesso a 12, `bacheca` va da
> 2,47 a **0,48**, `carte` da 5 a **2**, `conti` da 6 a **2,06**. *Un padding con due
> decimali su una scala di 4 non è una misura: è un debito parcheggiato.*

> **Un dump preso subito dopo una raffica di scritture legge un layout che si sta ancora
> assestando.** Il primo ri-dump dava `brand — lg` a 5007,25; una chiamata dopo, sugli
> stessi nodi, **5087,25** — che è anche la somma delle sue parti (108 + 4382,25 + 597).
> Non fallisce: produce un TSV valido con dentro un fotogramma. A smascherarlo è stata la
> **guardia sulla somma** — avevo patchato a mano le righe che sapevo cambiate e il totale
> divergeva di 740. *Ricucire due risposte a mano resta vietato; confrontare il totale è
> ciò che rende sicuro un taglio dichiarato.*

⚠ **Aperte e nominate**: `hub-indice` resta a +2 (il suo contenitore dei lever non aveva
compensazione, e il valore del kit non è stato misurato); le 16 card di `home` sono ad **altezza congelata** e hanno preso la
correzione della main senza muoversi, cioè rendono il numero giusto col contenuto
sbagliato; a `.atom/carousel-serviceso/sm-xs` manca l'asse `size` (64 · 80 · 108) e la sua
etichetta indossa `component/button/label/xs` (14/**30**) dove il kit dà 14/20, mentre
`component/carousel/servizio/label` esiste già e non lo consuma nessuno.

## Il cancello visivo su `brand` (20/08) — sei difetti a checksum invariato

Diff a blocchi 8×8 **21,1 / 14,1 / 13,6 / 11,7 %** (a lg si parte da 17,3), e le **196
altezze a 521.911,931 prima e dopo**: ogni difetto del giro era invisibile al cancello
numerico. Dettaglio in [`scratchpad/schermata-brand.md`](scratchpad/schermata-brand.md) §11.

> **Il nome di un file non identifica un asset: la CARTELLA fa parte dell'identità.**
> `cards-detailed-bg-01a.jpg` esiste in `postepay/`, `bancoposta/` e (per la famiglia
> `cards-picture`) `generic/`, con **fotografie diverse**. La page `Asset` ne teneva una
> scheda sola, presa da `bancoposta/`, e `brand` — che nel markup punta a `postepay/` —
> dipingeva una coppia col portatile dove il kit ha una carta Postepay su fondo giallo. È
> il difetto «un buco tappato con un'illustrazione vera ma di un altro asset», aggravato:
> a sbagliare era il **catalogo**, non il consumatore. Rimedio: le schede della page
> `Asset` portano ora il **percorso** nel nome, non il solo file.

> **`doEqualize` arrotonda per ECCESSO** (`utilita.js:317`,
> `Math.ceil(getBoundingClientRect().height)`) e scrive il massimo come `min-height`: dove
> il kit equalizza, rende fino a **1px più del contenuto** (249 · 169 · 145 contro
> 248,55 · 168,55 · 144,55). In Figma l'auto-layout somma esatto, quindi ogni gruppo
> equalizzato è più corto **per costruzione**. Si riproduce con `minHeight` sull'elemento —
> che è letteralmente ciò che il kit scrive — non congelando l'altezza.

> **Una scatola che dichiara il numero giusto e contiene il doppio non ritaglia: si
> sovrappone.** Le card di «Servizi online utili» dichiaravano 145 (il valore del kit) con
> dentro un `wrap` da 336 e `absoluteRenderBounds` 368: il di più finiva **sopra il blocco
> successivo**, e le altezze di pagina tornavano tutte. La causa era la variante —
> `CTA-on-title=false` (col bottone) dove il kit dà il titolo-link e nessun bottone.

> **Un override di pagina sopravvive alla correzione del main, e lo fa in silenzio.** Le 32
> istanze di `Card/picture/stretch` portavano un `fills` con una terza fotografia:
> correggere il main non ne muoveva nessuna. *Prima di dichiarare risolto un difetto di
> vernice sul main, conta quante istanze lo sovrascrivono.*

Fatti del kit da non ri-derivare: `.panel-cards .panel-wrap` è **16 a xs e 24 da sm** — il
`padding-left: 104` di `.panel-cards-default-icon` è `24 + icona 64 + gap 16`, quindi in
Figma lo fanno l'icona e l'`itemSpacing`, non il padding; `.panel-cards-default-icon` è
`mode-xs-center mode-sm-center`, cioè icona in alto centrata fino a 991 e a sinistra da md;
`cards-picture-stretch-02.html` sceglie `02a` a xs **e a lg** e `02b` fra 768 e 1199 (il
`<img src>` di fallback è `02a`).

## `scheda-default`, da Σ 14 863 a Σ 1 755 (20/08) — dieci blocchi su diciannove

Diario in [`scratchpad/schermata-scheda-default.md`](scratchpad/schermata-scheda-default.md).
Nessun blocco spiegava la maggioranza del delta — non è il caso di `home`, dove due caroselli
facevano l'89 %: qui il difetto era **distribuito, ed era contenuto mancante**. La
scomposizione non serviva a diagnosticare, serviva a dire **in che ordine montare**.

> **La `.box-editable-area` non ha un `gap`: ne ha due, e la sua struttura è quella dei
> gruppi.** Le spaziature del kit nascono da margini adiacenti che collassano —
> `h2 mb 8` / `h3 mt 24 mb 8` / `p mb 8` / `ul m 8/8` — quindi `max(prev.mb, next.mt)` vale
> **24 prima di ogni `h3`** e **8 dappertutto**. Non è un `itemSpacing`: è **un contenitore a
> gap 24 di gruppi a gap 8**, ognuno aperto da un `h3`. Un `itemSpacing` piatto regge una sola
> ancora, e qui ne convivono due.

> **Il float si modella spezzando il testo, e il punto di rottura si MISURA — chiedendolo a
> Figma.** Un `<p class="clearfix">` con `<img class="pull-left">` a xs rende 3 righe accanto
> all'immagine e 4 sotto (il blocco flottante è alto 71, cioè meno di tre righe da 24). Con la
> sola riga orizzontale usciva **216 contro 168**. Il punto di rottura non si indovina: un TEXT
> di prova largo quanto la colonna, prefissi di parola crescenti, il primo che supera 3 righe —
> parola 11, e le due parti danno 72 + 96 = **168, il kit alla cifra**.

> **Il `pop` della pillola ha un'eccezione scritta nell'ancora.** Dentro
> `.main-pills:has(.panel-group-accordion)` il pop **non** si applica: il corpo dei pannelli
> resta 16/24 anche a lg. E i blocchi `class="content"` nudi (senza `display-pop`) hanno `h2`
> **36** e corpo **24** a lg: se il titolo esce con la riga da 44 il pin non c'è, ed è giusto.

> **Le voci clonate dentro uno slot ereditano la geometria congelata della sorgente.** Quattro
> pannelli d'accordion su sette rendevano 49 invece di 45 con gli stessi identici campi: il
> clone si porta dietro l'override `height, primaryAxisSizingMode, width` della voce da cui
> nasce. L'incoerenza segue **la provenienza del clone**, non la posizione.

> **`.pattern/card/wizard` non è la famiglia di `pills-light-wizard-*`.** Modella
> `cards-wizard-01.html` (illustrazione a destra dentro un `.panel-cards`); gli include
> `pills-light-wizard-0N` sono `h2` + N `.row` da `col-sm-3|4` immagine + `col-sm-9|8` testo,
> cioè **griglia Bootstrap**, cioè contenuto di pagina. Il nome combacia, l'ancora no.

> **Cambiare `layoutMode` reinterpreta il sizing dei figli.** Portando una riga da
> `HORIZONTAL` a `VERTICAL` per impilare le colonne a xs, il `FILL` orizzontale — che è
> `layoutGrow = 1` — diventa «dividetevi l'altezza»: le colonne uscivano 242 e 28. Vanno
> riscritti **tutti e due** gli assi dopo il cambio, e la riga resta con l'altezza **congelata**
> finché non si rimette `primaryAxisSizingMode = 'AUTO'`.

> **Clonare l'istanza di una famiglia con asse `breakpoint` porta con sé la banda della
> sorgente.** Una pillola copiata da lg in xs rendeva padding 24 invece di 16 — 340 di
> contenuto invece di 356, e il testo andava a capo. Non dà errore e la geometria resta
> plausibile: si vede solo confrontando la **larghezza** col kit.

> **Una famiglia con zero consumatori si adatta, non si aggira.** `Card/bg/stretch` modellava
> solo `cards-bg-02` (lista di link) e non aveva **nessuna** istanza viva: le ho aggiunto uno
> SLOT `Corpo` spento di default invece di costruire la card a mano nella pagina. Prima di
> decidere se toccare una famiglia, il conto dei consumatori è la misura che decide — e
> `getInstancesAsync` va letto sapendo che conta due volte i nodi negli slot.

> **`setProperties({breakpoint})` su una variante con una property SLOT diversa SVUOTA lo slot,
> e non fallisce.** `componentProperties` mostra due `Corpo`, uno per variante, e quello
> d'arrivo è vuoto. Si riautora clonando dall'altra banda.

**Fatti del kit da non ri-derivare.** Il pannello chiuso di un accordion misura **45**
(2 + toggle 40 + 2 + 1 di bordo), l'aperto `1 + 40 + collapse`; il `.panel-body` è
`padding 8/0/16/0` e il margine di coda del suo box aggiunge 8, quindi lo slot `Content` della
voce va a **8/0/24/0** con gap 8; la `.panel-group` porta il `margin-bottom: 20` di Bootstrap.
L'`img.img-responsive` degli wizard è 200×120 naturali e `max-width: 100%`, quindi scende alla
larghezza di contenuto della colonna. Il `.btn-container` dentro `.main-pills` misura **52**:
`core.css:9112` azzera il `margin-bottom` del `.btn` **solo dentro `.panel-cards`**, e la
variante `responsive=true, layout=inline` di `button-group/default` porta `paddingBottom 0`
proprio per quel caso. `pills-campaign-alfa-01` è l'unico dei tre a essere un carosello
(`campaign-scroll`) e vale **+33**: `margin-bottom: 32` di `.campaign-alfa` più il pixel della
riga `.campaign-alfa-controls`. Il `.panel-cards-bg` **contiene** i margini dei figli del
`.panel-body` e **li lascia uscire** dal `.panel-footer`.

> **Il `<h2 class="content-heading">Lorem ipsum title</h2>` di due blocchi è COMMENTATO VIA nel
> kit**, e in Figma era un TEXT vero: stessa classe del blocco commentato di `home`. La regola
> dell'ancora vale sui commenti HTML come sul CSS morto.

> **Il morsetto, terza volta.** Una card usciva **471 di larghezza dentro una colonna da 380** e
> `layoutSizingHorizontal = 'FILL'` non attecchiva: `minWidth 471` / `maxWidth 472` sulla main.
> Non compaiono in `overriddenFields`; su un'istanza autorata in pagina si azzerano (`= null`).


## L'ordine e la partizione sono due domande diverse, e il kit risponde a una sola (20/08)

Direttiva dell'utente, in tre pezzi: *«conviene fare vicine pagine che hanno cose in comune»*,
*«nel kit le pagine di esempio sono raggruppate nello showcase»*, e lo scopo —
**tenere quello che nel kit c'è, eliminare ciò che nel kit non c'è, e rivedere l'ordine di
esecuzione in modo che sia intelligente.**

- **La partizione della page la decide il kit.** `index.shtml` («Pagine esemplificative -
  Poste.it») ha tredici titoli, e sono esattamente le sezioni che la page già aveva. Avevo
  misurato i grappoli di condivisione e ci avevo ridisegnato sopra i confini — gamma dentro
  brand, hub dentro scheda, appuntamenti dentro assistenza: **annullato**. Vale anche l'ordine
  *dentro* la sezione, che nella vetrina concept è `a01 a02 a05 a03 a04 a06 · b01 b02 b04 b03 b05`
  e non quello alfabetico.
- **L'ordine di LAVORO no**: quello non sta nel kit, e lì la misura decide. `--grappolo` in
  `classifica.py` (grafo da `tools/gate/condivisione.py`, sugli include SSI del `main`) ordina
  per grappolo partendo dal **mozzo**, e dentro il grappolo sceglie ogni volta la pagina che
  condivide di più con le già chiuse. **`scheda-default` ha grado 13 su 50**: è il mozzo, e i
  due blocchi che gli restavano — `cards-comparison-01` e `pills-campaign-alfa-01/02` — sono
  proprio quelli condivisi con `a02` e coi due `serv-online`.

> **Un censimento che collassa tutto in una componente connessa non ha partizionato niente.**
> Sulla soglia «≥1 include in comune» 18 pagine su 50 formano un grappolo solo, perché la
> relazione è transitiva e `content-hero-00` sta su cinque pagine. Il numero che serve non è la
> componente connessa: è il **grado** (chi condivide con quante altre) e il **peso** dell'arco.

> **Il kit ha DUE vocabolari per lo stesso oggetto e non coincidono sempre**: il nome umano
> della vetrina («Cards Picture (Stretch mode)») e quello di codice della cascata
> (`.panel-cards-picture.mode-lg-stretch`). Le descrizioni Figma portano solo il secondo.
> Servono tutti e due — il primo è il nome con cui si cerca la cosa, il secondo è ciò che si
> misura — e **dove divergono la divergenza è il dato**. Censimento in `scratchpad/dls-kit.md`,
> rigenerabile con `tools/gate/dls.py`.

**Forma della page, dopo il giro**: fila unica a y=0, gutter 200, margine 80 su quattro lati,
page da (0,0), zero materiale sciolto, zero sbordamenti; ogni pagina è un **gruppo** delle sue
quattro bande (ordine xs · sm · md · lg) dentro una **colonna** di sezione — il modello che
`Form` e `MyPoste` già usavano, e che porta la sezione concept da 44 260 px di larghezza a
3 900. Lo stato di ogni pagina sta nel **nome del gruppo** (`⬜ a02 · …`), non più in
un'etichetta sciolta. **196 frame, checksum identico alla cifra**: il riordino non ha mosso un
pixel — ed è la sola verifica che conta.

⚠ **`menu` non esiste in Figma** (cercato in tutto il file): la sua riga nella tavola STATO
porta i numeri riportati dalla base, non una misura. È nel kit, sezione Homepage, ed è il
drawer aperto: va costruita.

⚠ **`premium` e `conti` sono chiuse sui numeri col cancello visivo EREDITATO** dalla gemella
(`landing` e `carte`) invece che eseguito. Ereditare un gate non è eseguirlo — il gate trova
proprio le cose che i numeri non vedono. Marcate `✅⚠` nella tavola e in `tavola_stato.SENZA_GATE`.


## Ciò che nasce spento non lo vede nessun cancello (20/08) — `scratchpad/censimento-stati-nascosti.md`

Rilievo dell'utente: «manca `menu` col drawer aperto», «mettiamo anche gli altri drawer»,
«cerchiamo anche altre cose che possono esserci sfuggite perché chiuse di default», «anche
hover, pressed ecc.». Le tre misure di questo progetto — le 200 altezze, il diff a blocchi, le
fasce — guardano il DOM **come nasce**: tutto ciò che il kit dichiara e non rende al primo
paint è invisibile a tutte e tre insieme.

Strumento: **`sonda_dom.mjs --js=<espressione>`**, valutata nella pagina prima di misurare e
**dopo** aver spento le transizioni (accenderla prima misura un fotogramma dell'apertura).

**I cinque drawer.** Quattro `.side-offcanvas` (`sites` a sinistra su 31 pagine, `assistenza`
su 53, `profilo` su 14, `bacheca` su 8) più il **`drilldown-menu`**, che non è un
`.side-offcanvas`: sta in `<header>`, è `fixed` a tutto schermo e vive su `menu.shtml` sola.
Guscio: **548** (a xs `calc(100vw−24)`), padding **84/24/24/48** (60/0/24/24 a xs), `obj`
distanziati 32 (24 a xs), `h2.title-large` 28/42 con mb 32/24.

> **Il kit ha DUE menu e non sono la stessa cosa.** Il **drilldown** affianca le colonne (una
> a xs·sm, **tre** da md — differenza di *struttura*, che nessuna variabile per modo sa
> portare); il **menu a pannelli** (`#siti-navigazione .menu-navigazione`) le **sostituisce**
> (`.offcanvas-panel`: `translateX(±488px)` + `height 0`), con un `.back-side-panel` per
> tornare su. Modellarne uno solo lascia fuori 31 pagine.

> **Uno stato dentro uno stato.** Il drawer chiuso conteneva un pannello chiuso: il livello 1
> di `sites` («Business», 3 voci) rende **0** finché non lo si apre. In Figma i due pannelli
> stanno **tutti e due nell'albero**, come nel markup, con due booleani — perché **Figma non
> sa legare un nodo alla NEGAZIONE di un booleano**. Il vincolo è dell'API, non del modello.

> **`menu` era `b01`.** Il `main` delle due pagine differisce in tre righe, tutte in un
> attributo `title=` o in un a capo, e il kit le misura **identiche alle quattro bande**. La
> riga della tavola portava **Σ 508 riportato**; il valore misurato è **Σ 12**. *Un numero
> riportato è un numero di cui nessuno ha verificato l'ipotesi che lo genera* — e qui
> l'ipotesi «è una schermata da costruire» era falsa.

**Fatti del censimento, da non ri-derivare.** `#overlay` sta su **49 pagine su 50** e **non
esiste in nessun markup** (lo crea `overlayCreate()`), `#1A1C1E @ .5`; il `.modal-backdrop` di
Bootstrap, stesse pagine e stesso z-index, è `#000000 @ .5` — **due scrim per lo stesso
ruolo**. **325 pannelli d'accordion chiusi** contro 58 aperti (nel solo footer 660 px sepolti
per pagina a xs·sm). **45 tab non attive su 51**, su `glossario` 984 px a xs. **151 skip link**
(`opacity 0` → 1 al focus, 239,55×40) che non muovono un pixel: li vede solo il cancello
visivo. Il **ring di focus è UNO** per tutto il kit (`3px solid #E47701`, `core.css:1367`) e si
accende **solo da tastiera**; delle 422 regole d'interazione l'unica che **sposta il layout** è
`.form-control:focus`, `border-bottom` 1 → 2 px.

> **`.icon-round-white` è letteralmente `background:#fff`**, quindi il disco di chiusura di
> `bacheca` su un pannello bianco **non si vede**. Cambia la *scatola* (32 invece di 24), non
> il colore. Va scritto, perché un disco bianco su bianco si legge come un difetto e qualcuno
> lo «corregge» dipingendolo.

⚠ **Tre difetti del kit da segnalare e non da modellare**: le quattro funzioni che aprono il
livello 1 del drawer sono **commentate** in `utilita.js` (496-559) — CSS e markup vivi su 31
pagine, comportamento assente; **37 pagine** hanno un bottone `aria-controls="drilldown-menu"`
e l'elemento esiste su **una sola**; `#content-cart` esiste su una pagina ed è nascosto,
mentre Figma ha `header/cart-bar` completo di token e stili.

> **Due conteggi diversi non sono una contraddizione se i predicati sono diversi.** Ho scritto
> «cinque drawer» contando `.side-offcanvas` **più** il drilldown; il censimento dice «quattro,
> 4 id distinti» contando i soli `.side-offcanvas`. Nessuno dei due è sbagliato — ma un numero
> senza il suo predicato lo diventa appena qualcun altro lo rilegge.
## Code Connect: i gate vedono il drift, non il buco (19/08)

Riallineamento dopo quattro giorni di lavoro grafico altrui: **274 template**, cinque
controlli verdi, otto template nuovi e tre aggiornati. Dettaglio e comandi in `HANDOFF.md`
§«Code Connect».

> **Un controllo che legge solo ciò che il codice cita non può accorgersi di un componente
> NUOVO.** `dump_component_props_rest.mjs` prende i bersagli dai `// url=` dei template:
> per costruzione la sua copertura è «tutto quello che ho già mappato». Il buco lo trova
> solo un censimento che parte dall'**altro lato** — `tools/copertura_cc.mjs`, che cammina
> le page e sottrae i citati. Prima corsa: 186 vivi, **12 scoperti**.

> **Le page si camminano SENZA `depth`.** Con `depth=6` il censimento del 14/08 perdeva
> nove componenti annidati più a fondo, e non falliva: rispondeva un numero plausibile.

> **Un numero cablato è un errore di forma, e nessun gate di property lo vede.**
> `.atoms/carousel-b` risolveva **cinque** puntini a indice fisso: sei pannelli ne
> perdevano uno in silenzio, tre ne emettevano due vuoti. I controlli di accordo
> confrontano i **nomi** delle property, non quante istanze ti aspetti di trovare.

> **Una property può smettere di pilotare qualcosa senza che niente diventi rosso.** Su
> `hero-homepage`, dopo che il pannello è passato in `.building-blocks/hero-slide`, gli
> unici `componentPropertyReferences` vivi nelle sei varianti sono `Slide` e `Dots`:
> `has-cta`, `has-head-pill` e i quattro `Pillole` non toccano più nessun layer. Il
> template li legge, quindi «letta e non dichiarata» tace; sono letti, quindi «dichiarata e
> mai letta» tace. Si trovano **solo** confrontando le property dichiarate con i
> riferimenti vivi, variante per variante.

> **Il drift invece i gate lo prendono subito, e nomina la causa.** `banner-campaign`
> leggeva quattro TEXT che non esistono più (i testi sono passati nel pannello, dentro lo
> SLOT `Slide`) e `main-pills` non mappava `tone=lead`, nato col blocco di `landing`: il
> primo avrebbe emesso `undefined` in quattro punti, il secondo una classe vuota. Nessuno
> dei due si vede guardando Figma, e tutti e due si vedono eseguendo il giro.

## Il cancello misurava la scatola, non il contenuto (19/08, `carte`)

**24 frame di pagina su 196 — tutta la sezione MyPoste — avevano
`primaryAxisSizingMode: FIXED`**: dichiaravano un'altezza e non seguivano il contenuto.
Gli altri 172 erano `AUTO`. Rilevatore, una riga: la differenza fra il frame e il suo
unico figlio. Portati ad `AUTO`; guardia in `dump_altezze.js` (`ok: false` + elenco
`sbordi`).

> **Un cancello che non si muove ha due letture opposte** — «non è successo niente» e
> «non lo sto misurando» — e portano ad azioni opposte. A separarle non è guardare meglio
> il numero: è un **secondo rilevatore che non condivida la quantità col primo**. Qui il
> primo misurava un'altezza dichiarata e il secondo una relazione (contenitore ⇄
> contenuto).

> **È la forma estrema del difetto del blocco 2 di `landing`** — «la misura di pagina è la
> somma di ciò che i contenitori DICHIARANO» — ma un piano più su: il contenitore che
> mentiva era **il frame di pagina**, cioè l'unità su cui il ciclo giudica *tutte* le
> schermate. Un difetto nello strumento di misura non si vede misurando.

### Un tetto di profondità è un filtro che non si dichiara

La prima cosa che il rilevatore nuovo ha trovato non è stato un difetto vecchio: è stata
**una regressione appena introdotta**, che il frame congelato stava nascondendo. Vale la
pena della catena intera, perché ogni anello è riutilizzabile.

1. Il censimento di `.building-blocks/tile/field` diceva **«100 istanze, tutte su
   `carte`»**, e su quella riga ho deciso che correggere la **main** era sicuro.
2. Il censimento aveva `if (p > 14) return`. Su `bacheca` quelle istanze stanno a
   **profondità 16** (frame → page-shell → main → slot → blocco → slot → content-wrap →
   container → slot → `Tile/Default` → slot → `tile/content` → slot `Fields` → `row gx-3`
   → cella → `tile-wrap` → campo). **Non ha detto «ho smesso di scendere»: ha detto un
   numero.**
3. `bacheca` è cresciuta di **34 a tutte e quattro le bande** e nessuna misura lo ha
   detto, perché il suo frame era `FIXED`.
4. La forma del numero era la prova: **+34 costante su quattro bande è una causa sola**, e
   una causa sola comparsa proprio nel giro in cui si è toccato un building block
   condiviso non è un difetto preesistente. L'avevo scritto in consegna come tale, ed era
   falso.

> **La correzione era sbagliata anche di tier, e si vede solo col SECONDO consumatore
> davanti.** Il building block modella la `.form-group`, non il `.tile-wrap`: su `bacheca`
> il `.tile-wrap` è un frame **autorato in pagina**, quindi il padding finiva applicato due
> volte (8+8+53+8+8 = 85 dove il kit dà 68). E le due pagine hanno **label diverse** —
> `.label-like` 14px su `carte`, `span.stable.fw-bold` 16px su `bacheca` — che rendono la
> stessa line box da 24 per due ragioni diverse: il `+1` di arrotondamento vale per la
> prima e non per la seconda. *Un componente con un consumatore solo non insegna dov'è il
> suo confine; col secondo, il confine si vede in una misura.*

Ritirata dalla main e messa sulle 80 istanze di `carte`, dove il consumatore è uno e noto.

### `carte` ⇄ `conti`: lo stesso blocco modellato in due modi, e nessuno giusto

Nel kit le due pagine sono **la stessa pagina a meno di tre blocchi** (diff
whitespace-insensitive): intestazione, «Operazioni veloci» e «Movimenti» sono lo stesso
markup, con le stesse altezze. In Figma «Movimenti» era `nav + h2 + 5 Tile + pagination`
su `carte` e `nav + box-rack + h2 + toolbar + filtri + tabella` su `conti` — **l'unione
dei due è il kit, l'intersezione è quasi niente**. Nessuna delle due pagine, presa da
sola, dice che l'altra esiste.

**Fatti del kit da non ri-derivare** (spec completa in `scratchpad/schermata-carte.md`):
`#tab-movimenti` ha cinque righe con margini `my-1 mt-sm-3`, `my-1 my-md-2`, `my-3
my-md-2`, e l'aritmetica torna **coi margini adiacenti che collassano**, non sommati; la
riga della nav-tabs è `8` (margin-top della `ul`, che esce dal container senza padding) +
75,64 + `8/16`; il `.pagination-wrap` è **56,84** = 8 + 34,84 + 8 + 6 di line box degli
`li` inline-block; il `.tile-wrap` è **69** = 8 + 25 + 4 + 24 + 8.

- **Il `.tile-wrap` di `carte` è 69** = 8 + 25 + 4 + 24 + 8: la line box di uno `<span>`
  **inline** 14/24 dentro un blocco 16/24 vale 24,75 → 25, il 4 è
  `.panel-tile .form-control-static { margin-top: .25rem }` (`core.css:5761`), gli 8 sono
  il padding del `.tile-wrap`. In Figma sta sulle **istanze**, non sulla main — v. sopra.

> **Uno slot che hugga trasforma il contenitore in un righello.** Corretti stili e padding,
> i tile restavano corti di **24 esatti** — una riga di testo — solo dove la larghezza
> avrebbe mandato a capo. Due cause in fila, e la prima nasconde la seconda: il TEXT era
> `textAutoResize: 'WIDTH_AND_HEIGHT'`, che **ignora il `FILL`**; e sotto, lo **slot
> `Value` era `HUG` sull'istanza** (`FILL` sulla main) e cresceva oltre la cella — 494
> dentro un campo da 437. Nessuna lettura del singolo nodo lo dice: campo e testo sono
> internamente coerenti tutti e due. Lo dice il confronto **fra il campo e il suo
> contenuto**.

> **Un punto di andata a capo non si azzecca col numero sbagliato.** Le due righe in più
> del kit — la descrizione a xs, l'ATM a md — sono uscite da sole quando le larghezze sono
> diventate quelle giuste: è una prova più forte dell'altezza, che si può indovinare.

> **Il contenuto segnaposto viene da un'altra schermata, non dal nulla.** I cinque tile di
> `carte` portavano «Denominazione fondo», «Valore quota», «BancoPosta MIX 3 — Classe A»:
> il tile di un **fondo d'investimento**, con **cinque** campi dove il kit ne ha quattro.
> Istanze sane, main vivi, legami a posto — nessun censimento strutturale lo vede, e
> l'altezza lo vede solo di striscio (66 contro 69). Lo vede il testo.

### `figma.createAutoLayout()` nasce ritagliando (19/08, rilievo dell'utente)

**Ogni frame creato con `figma.createAutoLayout()` ha `clipsContent: true`.** Nel giro su
Movimenti erano **20 per banda** — righe, colonne, gruppi flex, `li` — e fra questi quello
della lista dei tile, che avrebbe tagliato le loro ombre. Nel kit ritagliano **solo
`<main>` e `.slick-list`**: `.row` è `visible` 282/282 e `col-*` 403/403 (misurato l'08/08).
Spenti su **101 frame**.

> **Un difetto che nasce dal costruttore non si vede rileggendo il proprio script**, perché
> nello script non c'è: nessuna riga dice `clipsContent = true`. Si vede solo interrogando
> il nodo. È la stessa classe dei 2.072 nodi ri-legati di agosto, dove a mentire era il
> **default** e non la scrittura. Regola: ogni frame creato in questo file va dichiarato
> `clipsContent = false` salvo prova contraria.

### Il `box-rack`, e una descrizione che dichiarava un'ancora solo-demo

`box-message/rack/custom` aveva scritto in descrizione *«Solo demo: nessuna pagina di
produzione lo include»* — ed era vero: era ancorato a un include di galleria, e la sua
geometria non combaciava con **nessuna** delle forme di produzione. Nel kit `.box-rack` ha
**quattro forme distinte** (misure in `scratchpad/kit-misure-box-rack.md`, 14 esemplari ×
4 bande): **A** informativo (icona 24, colonna a xs e riga da **768**, footer con link
testuale, 161,64 · 80 · 80 · 80), **B** carta di pagamento (`py-3 py-sm-4`, icona
`.icon-48`, contenuto **sempre** riga, footer di sola icona, 80 · 96 · 96 · 96 — il salto è
esattamente il padding-y 16→24), **C** riepilogo hero (`.box-bg` azzera il padding del root,
`core.css:11158`), **D** solo su `myposte-index`, raggio 16 da `myp.css`.

> **Il conteggio delle istanze dice quante ne tocchi, non quante COSE modellano.** Sei
> istanze su tre pagine sembravano un consumatore solo con tre sedi; erano **due forme
> diverse** che condividevano una main sbagliata per entrambe. La domanda che discrimina non
> è «quante istanze» ma «quante combinazioni di classi distinte», e si risponde solo lato
> kit.

> **Un difetto tipografico invisibile nella scatola si vede nel NUMERO DI RIGHE.** Il testo
> del box-rack era `body/small/regular` (14/20) dove il kit dà 16/24: a lg stava su **una**
> riga contro le due del kit, a xs su tre contro quattro. Nessun numero di altezza era stato
> scritto a mano — corretta la tipografia, la scatola è uscita **161,64 · 80 · 80 · 80** da
> sé. *Quando una scatola è guidata dal contenuto, il modo di verificarla non è confrontarne
> l'altezza ma contare le righe: un'altezza si azzecca col valore sbagliato, un punto di
> andata a capo no.*

> **Terza volta in un giro che la famiglia giusta la decide la cascata**: la CTA del
> box-rack era `button/text/on-light` (36) dove il kit ha `<a class="btn btn-xs btn-default
> btn-link>`, cioè `link/default` — `.btn-link` azzera padding e raggio e fissa
> `height: 1.5rem` (`core.css:10322`). E il `.box-footer` misura **25,64** perché quel link
> è inline-block dentro un blocco: la stessa costante di line box già pagata sul
> `.pagination-wrap` e sul `.tile-wrap`.

## Un figlio ABSOLUTE ignora l'allineamento del genitore (19/08, la freccia di `bacheca`)

Chiuso il residuo della freccia d'azione del tile: **delta 0 sulle 8 istanze**, **196 altezze
identiche alla cifra** (545.120,5101 prima e dopo). Dettaglio in
[`scratchpad/schermata-bacheca.md`](scratchpad/schermata-bacheca.md).

Fatto del kit da non ri-derivare: il `.tile-col-addon` porta `align-content-start
align-content-md-center`, quindi la freccia sta **in cima a xs e sm** e **centrata da 992**;
l'svg 24×24 e' a **9,64** dal bordo della `.tile-row` sotto 992 e a **22,81** sopra
(`(68 − 41,64)/2 + 9,64`). A xs la colonna e' per giunta fuori flusso (`position:absolute;
top:0`, `core.css:6719`).

> **L'incoerenza fra fratelli ha indicato il nodo giusto e io ho corretto la proprieta'
> sbagliata.** Avevo letto `counterAxisAlignItems: CENTER` contro il `MIN` dei fratelli e
> l'avevo portata a MIN: la freccia non si e' mossa di un pixel. Lo slot e' `ABSOLUTE`, e **un
> figlio assoluto ignora `counterAxisAlignItems`**: il carrier e' il suo `constraints.vertical`,
> che divergeva allo stesso modo. *La prima proprieta' divergente che leggi non e' per forza
> quella che rende — e la prova che discrimina costa una riga: cambiala e guarda se qualcosa si
> muove. Non si e' mossa, e quello era il dato.*

> **Quando cio' che cambia col breakpoint e' un ALLINEAMENTO, il carrier per-modo e' il
> padding.** Ne' `constraints` ne' `layoutAlign` sono legabili a una variabile o esprimibili per
> modo. Si sposta la domanda su una proprieta' che una variabile sa portare —
> `component/tile/row/actions-padding-top` (6,64 · 6,64 · 19,81 · 19,81) — con vincolo `MIN` e
> `y = 0`. E' la stessa mossa gia' fatta per le posizioni di `hero/intro` («Figma non lega `x` e
> `y` a una variabile»).

> **Il vincolo `STRETCH` ricalcola `y` e altezza in funzione del genitore, quindi e' la scelta
> sbagliata quando vuoi che il valore NON si adatti.** Sul main (righe da 48/118) sembrava
> giusto; sulle istanze — righe da 190 e 68 — dava scostamenti di **52,23** e **−22**, cioe' la
> freccia sopra il bordo della riga. Con `MIN` la `y` resta quella del main.

**E l'iniziale del bollino utente era `A` dove il kit dice `P`** — su tutte le pagine con header
loggato. Il kit la scrive a mano in due include (`header-content-fedbar-logged.html:81`,
`navbar-content-default-logged.html:61`) perche' l'utente di prova e' «Pierferdinando»; in Figma
era autorata in un punto solo, le due varianti di `.atom/user`. *E' contenuto, non un valore di
sistema: l'istanza e' sana, il main e' vivo, lo stile e' quello giusto, e `A` e `P` sono larghe
uguale a Inter Semi Bold 16 — quindi nessun censimento strutturale e nessun cancello di altezza
poteva vederlo.*

⚠ **Quarta volta che un artefatto di misura entra nel repo**: `scratchpad/affiancate/`, 13 PNG
per 3,3 MB, dopo `__render_*`, `__k1_/__k2_` e `__probe_*`. Ora e' in `.gitignore` con le altre
cartelle di scatti. La regola resta quella gia' scritta li': **nel repo restano i RAPPORTI .md,
che sono il verdetto, non l'immagine su cui si e' dato.**

## Un legame sovrascritto non compare in `overrides` (19/08, la paginazione)

Rilievo dell'utente. Il kit da' alla voce attiva della paginazione **bianco su `#0047BB`** e
alle altre **`#46474A`**; Figma rendeva tutte `#1a1c1e`, quindi il numero attivo era quasi
invisibile sul blu.

> **Il componente era giusto e l'istanza no, e `overrides` diceva che non c'era nessun
> override.** `.atom/pagination/item` ha `state=active` col testo legato a
> `color/info/label/inverted` e `state=default` a `color/neutral/30`: corretti tutti e due.
> Sulle istanze `overrides` elencava **solo** `counterAxisSizingMode` e `primaryAxisSizingMode`,
> e il testo era comunque scuro. La causa: l'istanza porta un **legame diverso** —
> `boundVariables.fills` puntava a `color/text/default`. *Un legame sovrascritto non compare
> nell'elenco degli override: si vede solo confrontando l'ID della variabile fra main e
> istanza.* Riallineate 56 voci su 8 bande. Si aggiunge a `minWidth`/`maxWidth`, che
> `overriddenFields` non elenca (13/08): **l'elenco degli override e' incompleto per piu' di
> una classe di proprieta', e non lo dichiara.**

**E il `clipsContent` valeva 76 pixel.** Censimento col criterio dello SLOT — *entrando in
un'ISTANZA il contenuto e' del main, entrando in uno SLOT torna di pagina* — su `conti` e
`carte`: `ul.list-inline-basic`, la riga di chip del selettore conto, **ritagliava su tutte e
otto le bande**, dove il kit (`core.css:10781`) non dichiara nessun `overflow`. Tolto con la
guardia «solo dove nessun discendente sborda davvero» (che ha correttamente **tenuto** il
`slick-h-scroll`, il quale nel kit ritaglia), `conti` e' passata da Σ 109 a **56,25**.

> *Un contenitore che nasconde il proprio contenuto fa mentire ogni misura che si fermi a lui* —
> stessa forma dei 24 frame di pagina congelati, un tier piu' giu'.

**Il confronto fra ALTEZZE DI BLOCCO e' sbagliato, e per un giro mi ha mandato dietro difetti
inesistenti.** In Figma il margine fra due blocchi vive dentro il `padding` del blocco che
precede; nel kit e' un margine, quindi fuori dal border box. La quantita' confrontabile e'
**`h + gap`**, non `h`. Con quella, «Operazioni veloci» e «Messaggio di errore» — che
sembravano +32 — risultano esatti. La prova che la scomposizione e' giusta e' che **la somma
dei delta per blocco torna alla cifra col delta di pagina** su tutte e otto le bande.

## Sei rilievi visivi, zero altezze mosse (19/08) — `carte` e `conti` chiuse

`carte` 114,67 → **2,61**, `conti` 56,25 → **2,62**, `bacheca` ferma a **0,00**: tutte e tre
al solo residuo di float. Dettaglio in `scratchpad/schermata-carte.md`. Il punto del giro non
sono i numeri: **nessuno dei difetti trovati muoveva un'altezza prima di essere corretto**, e
li ha nominati tutti la comparazione visiva.

- **Le frecce del carosello mancavano su ogni carosello del file.** slick le inietta a
  runtime, quindi ci sono a tutte le bande; `.atoms/carousel-arrows` esisteva già e non era
  mai stata messa. `top: -43px` (`-53` da 1200, `core.css:14459`) col `translateY(-50%)`.
- **Un asse `Has Icon` + `Icon Type` su `.atom/tab/tab-item`**, col glifo **blu**: nel kit
  `a svg { fill: #0047bb }`, quindi il token è quello dell'**icona interattiva**
  (`color/interaction/default/icon/enabled`), non quello del testo (`color/text/accent`).
- **`.scroll-content-x > ul` non va a capo: scorre** (`core.css:632`). ⚠ Correzione a un mio
  giro precedente, che aveva tolto il ritaglio citando `core.css:10781`: `.list-inline-basic`
  da sola non dichiara `overflow`, **l'antenato sì**. *Leggere il CSS dice cosa è POSSIBILE,
  non cosa il kit RENDE* — qui in forma di selettore discendente.

> **Una scatola `FIXED` sbaglia in due direzioni opposte con lo stesso valore.** 16 istanze di
> `link/default` erano `FIXED 142`: la stessa misura rendeva un'etichetta da 111 «lontana 39»
> dal bottone e una da 160 «sbordante di 18». Il rilevatore che le trova tutte in una riga è
> `layoutSizingHorizontal === 'FIXED'` su un'istanza che dovrebbe huggare, non il confronto col
> kit.

> **`SCALE` scala la scatola, non il font.** Le quattro `cards-payment` sono un solo
> `<svg viewBox="0 0 461 292">`; ridimensionando il frame a 360 coi vincoli `SCALE`, box e
> posizioni si erano scalati e i corpi di testo erano rimasti a 24 → il numero di carta andava
> a capo tre volte. Il kit rende l'svg a 389,97 (fattore 0,846) e i corpi a 20,30 / 13,54 /
> 11,84. È il difetto **opposto** al vettore stirato di `landing`: lì l'inchiostro seguiva la
> scatola, qui non la segue, e la scatola resta coerente con sé stessa — quindi nessuna misura
> di altezza può vederlo.

> **Un'istanza più stretta del frame sposta tutto quello che contiene.** `abstract/myposte-conti`
> era larga 360 · 768 · 992 · 1200 su frame 414 · 768 · 1024 · 1334: a lg il breadcrumb usciva
> a x 30 invece che a 97, cioè il difetto più visibile della pagina, e l'altezza era esatta.
> E la `width` era **legata a `tech/viewport/min-width`**: finché il legame c'è,
> `layoutSizingHorizontal = 'FILL'` non regge — al primo ricalcolo la variabile riscrive il
> valore e il nodo torna `FIXED`. *La firma che distingue un legame da una scrittura persa è
> che il valore **ritorna** invece di non cambiare mai, e si vede solo in un giro successivo.*

> **`paragraphSpacing` vale 8 di default, e un `<br>` non è un paragrafo.** Un testo con
> interlinea 24 la cui altezza non è multipla di 24 ha un paragrafo di troppo: la firma è
> aritmetica e si legge senza il kit. Il `+8` di `conti` era archiviato da giorni come
> «metriche del corsivo» — una spiegazione plausibile che non produce nessun numero.
> ⚠ **La proprietà non si scrive su un TEXT dentro un'istanza, e la rilettura mente**:
> scritto `0`, rilegge `0` e rende come 8. Il valore vero emerge solo **riscrivendo i
> `characters`** (leggere i segmenti, riscrivere, ripristinare, poi `ps = 0`). Né il toggle di
> `visible` né il round-trip di `counterAxisSizingMode` — le due leve della geometria stantia
> — la sbloccano: *non era geometria stantia, era una scrittura che non arrivava e una lettura
> che la confermava.*

> **Una property che esiste e non pilota niente è peggio di una property che manca.**
> `.atom/user` dichiarava `label = "Pierferdinando"` e nessuna delle due varianti la
> referenziava: il TEXT diceva «Anna Rita» a codice fisso mentre il disco diceva «P». 24 bande
> con header loggato rendevano la coppia incoerente, il pannello mostrava il valore giusto, e
> chi lo impostava non vedeva cambiare nulla. Si trova solo leggendo
> `componentPropertyReferences` sul nodo, mai dal valore.

> **Prima di dire che un testo va a capo diversamente, fai la prova controllata.** Le etichette
> di «Operazioni veloci» sembravano divergere; misurando i tre pezzi di stringa fuori tela
> (`Bollette` 50,57 · `Bollette e` 62,34 · `pagamenti` 70,24) l'inchiostro di 70,24 è
> «pagamenti», non «e pagamenti» — Figma spezza **esattamente dove spezza il kit**. Due numeri
> plausibili non discriminano; un esperimento sì.

> **Lo stesso difetto costa 2,83 a una banda e zero alle altre tre.** La `.payment-card` è
> sbagliata a tutte e quattro, ma da md la sua colonna non è la più alta della riga.
> Correggerla ovunque è ciò che rende la correzione una correzione: il numero si muove solo
> dove deve, e le altre bande lo confermano restando ferme.

## Un residuo dichiarato tre volte con lo stesso numero è un difetto di famiglia (20/08)

`landing` e `premium` chiuse a **Σ 0**, `scheda-default` da 20 a **12**,
`serv-online-spedizioni` −4: **196 bande su 200 ferme**, somma −28 = 7 × 4 **alla cifra**.

Fatti del kit da non ri-derivare (`.campaign-alfa`, misurato sul DOM di `landing` alle
quattro bande): senza `campaign-scroll` il pannello rende **497,98**, con `campaign-scroll`
**501,97**, e la differenza è tutta il `margin-bottom: 4` della **`.slick-list`**
(`accessible-slick-theme.css:129`), che esiste solo dove slick si inizializza — `495,97 + 4
+ 2` di bordo. Da sm in su il `max-height: 362px` (`core.css:6801`) mangia la differenza e
**le due forme coincidono**: l'errore vive a una banda sola. Chi usa quale: `-01` `-03` `-04`
hanno il carosello, `-00` e `-02` no.

> **Tre schermate che dichiarano lo stesso residuo con lo stesso numero non sono tre residui:
> sono un difetto di famiglia contato tre volte.** `landing` +8, `premium` +8,
> `scheda-default` +8 — e l'unità, **+4 per istanza**, dice pure che il portatore è
> per-istanza e non per-pagina. Erano archiviati in tre diari come «la card di Figma è
> modellata sull'altezza del carosello», che è la descrizione giusta di un difetto che nessuno
> aveva ancora attribuito a un nodo.

> **Una presenza condizionata non si esprime con un padding.** Il 4 stava come
> `paddingBottom` fisso del nodo `panel` sulle due varianti `xs`, quindi arrivava anche alle
> **7 istanze su 14** che il carosello non ce l'hanno. Figma non lega un padding a una
> property BOOLEAN, e nascondere il *wrapper* porterebbe via anche il contenuto: il carrier è
> un **nodo di 4px** dentro il pannello con `visible` legato a `has carousel`, `itemSpacing`
> del pannello portato a 0 e la ragione (regola CSS compresa) scritta nel nome del nodo. È la
> stessa forma già usata per le frecce e i puntini, che su quel booleano stavano già.

> **Il censimento che ha deciso l'intervento non è quello delle altezze: è quello dei
> consumatori con il loro valore di property.** 14 istanze a xs, `car:true` sette e
> `car:false` sette, **tutte a 501,99** e **nessuna con override di padding**: da lì si sa in
> anticipo che la correzione sulla main arriva a tutte e sette e non tocca le altre sette.
> `home`, `brand` e `cerca` — chiuse — usano `-04`, cioè il carosello: **non potevano
> muoversi**, ed era una previsione, non una speranza.

> ⚠ **Camminare i 200 frame di pagina in una `use_figma` va in timeout** anche solo per
> raccogliere gli id (peggio con `skipInvisibleInstanceChildren = false`). Si spezza in due:
> una chiamata che raccoglie **gli id** dei frame che interessano, una seconda che scende
> **solo in quelli**, risolvendoli con `getNodeByIdAsync`.

## Tre sessioni, un file Figma, tre basi (20/08)

Riunite sul repo le tre PR aperte — **#39** (`carte`/`conti`), **#40** (Code Connect), **#41**
(`home`/`brand`/`scheda-default`, la page rifatta, i drawer) — che lavoravano **in parallelo
sullo stesso file Figma** partendo tutte da `main`.

> **Il file vivo è la sorgente condivisa; il repo no.** Le tre PR non erano in conflitto sul
> *lavoro* — che nel file c'è tutto e una volta sola — ma su come lo **raccontano**:
> `CLAUDE.md`, `HANDOFF.md`, la base delle altezze e `tavola_stato.py`. Il conflitto è
> **strutturale, non accidentale**, e la conseguenza pratica è che la base va **rigenerata dal
> file vivo** e non presa da nessuno dei tre rami: le tre ne portavano tre versioni
> (546.406, 546.502, 544.790) e **nessuna era quella corrente**.

> **La numerazione dei giri non sopravvive al parallelismo.** Due sessioni hanno contato
> «undicesimo» e «dodicesimo» ognuna per sé, e al merge i titoli collidono. Ciò che ordina è
> la **data** e, dove serve, il **checksum della base**: le voci di `HANDOFF.md` che vengono
> dal ramo di #39 portano ora il marcatore `· PR #39`.

> **Due diari della stessa schermata non sono un doppione da risolvere scegliendo.**
> `scratchpad/schermata-carte.md` esisteva su entrambi i rami con contenuto diverso — uno ha
> chiuso `carte` e `conti` insieme dal blocco Movimenti, l'altro ne ha verificato la struttura
> e ha nominato il difetto di `pagination`. Tenuti tutti e due, con in testa il commento che
> dice perché sono due.

## La card comparison a delta 0, e il ritaglio che mostrava una card su tre (20/08)

`scheda-default` — la schermata più grande del file, 19 blocchi e 16 254 px a xs — chiude i
numeri a **Σ 0,06**. Dettaglio in
[`scratchpad/schermata-scheda-default.md`](scratchpad/schermata-scheda-default.md) §18.

Fatti del kit da non ri-derivare (`.offer-box`, `core.css:11576`): `inline-block`, padding
`8 16`, raggio 8, `margin-bottom: 8`, **`line-height: 20px`**, `vertical-align: middle`;
`.offer-box.previous-offer` fondo **bianco** (`:11591`) ed è un `<del>`, quindi **barrato**;
`.offer-box.offer-value span` è **24/30 grassetto** (`:11618`). Ne escono due scatole
**diverse** — 56 e 66 — su una line box di **74** col più basso centrato (dy 5). E
`.slick-h-scroll .slick-list` ha `margin: -8px -6px` + `padding: 8px 6px 15px 6px`
(`:12694`): il suo ritaglio è largo **contenuto + 36**, cioè 18 per lato oltre il contenuto.

> **Un `FIXED` su un atomo non congela una misura: ne congela una sbagliata, e sotto continua a
> esserci contenuto che non ci sta.** I due `.atom/offer-box` erano `primaryAxisSizingMode:
> FIXED` a 64 tutti e due, mentre il contenuto di `type=offer` ne chiedeva 70. Il difetto non
> era «l'altezza è sbagliata di 2»: era che **nessuna delle due misurava il proprio
> contenuto**, e il numero uguale su due varianti che nel kit sono diverse era il segnale.

> **Un modello giusto con gli ingredienti sbagliati non si vede finché non correggi gli
> ingredienti.** Il contenitore `offer-boxes` aveva già `CENTER` + `paddingBottom 8`, cioè
> esattamente la line box del kit (74) e il suo scarto di centratura (5). È uscito esatto **da
> sé** appena i due atomi hanno preso 56 e 66 — e finché erano 64 e 64 sembrava sbagliato anche
> lui.

> **In CSS due margini adiacenti collassano al massimo; in auto-layout si sommano.** A xs il
> `margin-bottom: 8` del `.btn-container` e il `mt-3` (16) del blocco che segue rendono **16**;
> Figma faceva `8 + gap 8 + paddingTop 8 = 24`. Il portatore va **scollegato** dal token
> (`component/button/group/margin`), non compensato altrove: è la stessa regola già scritta per
> `my-3`, vista dall'altro lato.

> **Il ritaglio di un carosello non sta sulla traccia: sta sulla finestra.** Il frame
> `slick-track` ritagliava alla larghezza di **una card**, quindi la pagina mostrava una card
> dove il kit ne mostra tre — con le altre dieci vive nell'albero e le altezze tutte giuste.
> Nessun cancello numerico può vederlo. La finestra vera è la `.slick-list`, e i **18 px** per
> lato che sporge non sono decorativi: **a md sono ciò che fa entrare la terza card**
> (686 + 298 = 984 < 1000).

> **Le 200 altezze sono rimaste identiche alla cifra mentre si chiudevano quattro difetti
> veri**: il ritaglio, l'immagine di un altro asset (con la focus area che *aveva uno stroke* e
> disegnava sopra), il contenuto segnaposto e il barrato mancante. È la direttiva del 19/08 in
> forma di conto — e la seconda volta su questa stessa card che una correzione sulla main
> arriva a due bande e non alle altre due, perché md e lg tenevano l'override.

> **La cascata degli asset ha funzionato al terzo gradino.** `cards-comparison` non è in
> library e non era nella page `Asset`: caricato e aggiunto lì come
> **`postepay/cards-comparison`** — col percorso nel nome, perché la cartella fa parte
> dell'identità dell'asset (stesso nome, foto diverse in `postepay/`, `bancoposta/`,
> `generic/`).

## Il cancello visivo di `scheda-default`: sei difetti, zero pixel (20/08)

Diff a blocchi 8×8 **19,65 / 17,4 / 16,1 / 14,6 % → 16,56 / 11,18 / 10,19 / 8,96 %**, con le
**200 altezze identiche alla cifra a ogni passo**. Dettaglio in
[`scratchpad/schermata-scheda-default.md`](scratchpad/schermata-scheda-default.md) §19.

> **Un selettore per nome misura l'oggetto sbagliato anche DENTRO una pagina sola.** La verifica
> dei puntini cercava `carousel-dots` camminando il frame e ne riportava **2 su tutte e quattro
> le bande**: aveva trovato quelli di un **altro carosello** della stessa pagina, perché la
> ricorsione assegnava senza fermarsi al primo. La firma che l'ha smascherata non è il valore ma
> la sua **costanza**: il kit chiede 11 · 6 · 4 · 4, quattro numeri diversi, e un numero uguale
> ovunque non poteva venire dall'oggetto giusto.

> **Il numero dei puntini è il numero di PAGINE, non di card.** 11 card che entrano 1 · 2 · 3 ·
> 3 per volta danno **11 · 6 · 4 · 4** puntini. È l'unico posto del modello dove il conteggio
> dipende dalla larghezza *e* dal contenuto insieme, quindi non c'è variabile che lo porti: si
> autora per banda.

> **Un asset con un colore sbagliato e un'istanza che lo sovrascrive rendono identici: a
> distinguerli è guardare la MAIN e l'istanza separatamente.** Le `ico-cloud-lettera` di
> `scheda-default` avevano una macchia **gialla** dove l'SVG del kit ha `#F2F8FF` — e nel file
> SVG non c'è **nessun giallo**. Campionata la main nella page `Asset`: colori esatti, uno per
> uno. A mentire erano le **16 istanze**, con un `fills` sovrascritto e legato a
> `color/feedback/background/accent`, residuo di quando lì stava un segnaposto. Si chiude con
> `resetOverrides()` sull'istanza dell'illustrazione — e la main non andava toccata.

> **Un asse che esiste già batte qualunque correzione di valore.** Il prezzo dell'advantage era
> nero dove il kit lo vuole blu (`.price-detail.text-emphasis`, `core.css:444`): il set aveva
> **già** `color = default | accent`, e `accent` colora esattamente `Units`/`Cents`/`Currency`
> lasciando scuri `Info`/`Discount`/`Subinfo`. I sei testi hanno attraversato il cambio di
> variante senza perdersi — perché i nomi dei nodi delle due varianti erano stati allineati in
> un giro precedente. *Quella nota valeva un'ora di lavoro oggi.*

> **Il testo ricco (`<a>` e `<strong>` dentro un `<p>`) si fa con i range, e il colore del link
> si lega comunque.** `setRangeBoundVariable` non accetta `fills`, ma una vernice costruita con
> `figma.variables.setBoundVariableForPaint` e passata a `setRangeFills` **tiene** — su
> contenuto di pagina. Misure dal DOM: `<a>` peso 400 `#0047BB` sottolineato, `<strong>` peso
> **700** col colore invariato.

## L'allineamento che il pannello mostra e non governa (20/08)

Secondo giro del cancello visivo su `scheda-default`: blocchi 8×8
**16,56 / 11,18 / 10,19 / 8,96 % → 15,80 / 10,63 / 9,73 / 8,47 %**, **200 altezze invariate**.
Dettaglio in [`scratchpad/schermata-scheda-default.md`](scratchpad/schermata-scheda-default.md) §20.

> **In `button-group/default` l'allineamento del GRUPPO è inerte: a decidere è lo SLOT.** Il
> gruppo dichiara `primaryAxisAlignItems: CENTER`, ma lo slot `Bottoni` è `MIN` **e `FILL`** —
> riempie il gruppo, quindi vince lui, e ogni bottone `inline` del file rende **a sinistra**.
> È la firma peggiore: il pannello mostra un valore che non governa niente, e chi legge il
> componente crede che sia già centrato. Il carrier vero si scrive sull'istanza (verificato
> con un esperimento: scritto, riletto in call pulita, ha tenuto).

> **Uno scarto COSTANTE dentro una riga è un allineamento, e il numero lo dimostra.** −86 su
> tutte e tre le card comparison, −72 su tutte e quattro le reactive: sono esattamente
> `(314 − 142)/2` e `(267 − 123)/2`, cioè l'aritmetica del centraggio. Non serve il kit per
> sospettarlo — serve per sapere in che verso correggere.

> **La misura che ha impedito la correzione sbagliata, e vale più della correzione.** La
> tentazione era riparare il modello sulla main (slot a `HUG`, così l'allineamento del gruppo
> torna a governare) — su **685 istanze**. `tools/gate/sonda_btn_align.mjs` misura il reso su
> 50 pagine × 4 bande confrontando il centro del bottone col centro del suo `.btn-container`:
> **453 contenitori, 294 a sinistra a tutte e quattro le bande, 92 centrati**, 67 misti. Nel
> kit l'allineamento **non è del componente**: è il `text-align` ereditato, cioè lo decide il
> consumatore. La resa attuale è *accidentalmente giusta per la maggioranza*, e una passata in
> blocco avrebbe mosso 92 casi giusti insieme a quelli sbagliati. Corretto solo dove il kit lo
> dice per contratto (`btn-container-center`, `mode-center`); il resto è una voce di sistema.

> **Una property ORFANA con `defaultValue: true` è una bomba a orologeria.** `has border` su
> `.building-blocks/advantage-detail-spec/contenitore` non è referenziata da nessun nodo: il
> nodo `border` esiste, ha lo stroke giusto, ed è `visible: false` a mano. Cablarla accenderebbe
> un bordo su **ogni** istanza della famiglia — e nel kit 21 occorrenze su 36 non ce l'hanno.
> Si trova solo leggendo `componentPropertyReferences` sui nodi, mai dal valore.

> **E il nodo `border` era il morsetto di `a01`, ritrovato**: largo 32 con
> `minWidth = maxWidth = 32`. Accenderlo ha portato la card da 138 a **162** a md, col testo a
> capo. La forma giusta è quella già scritta qui: **un bordo non è un fratello, è una proprietà
> del box che porta il padding** — `stroke` sul lato, `INSIDE`, `strokesIncludedInLayout: true`,
> sul nodo `content`. Con quella la scatola torna al kit al centesimo.

Fatto del kit da non ri-derivare: le utility `border-{xs|sm|md|lg}-{lato}` sono
**1px `#C6C6C9`**, e ora hanno il loro token **`utility/border/color`** (alias di
`color/gray/80`, collection `Semantic`).

> **L'unica variabile con quel valore e un nome da bordo era
> `color/interaction/control/border/disabled`**: valore giusto, **ruolo sbagliato** — è il
> contorno di un controllo spento, non un filetto divisorio. ⚠ E un colore costante non ha
> asse di breakpoint: sta in `Semantic`, non in `Responsive` accanto alle `utility/spacing/*`,
> che sono rampe per modo.

## Il render che arriva dalla cache, e il bordo trasparente di Bootstrap (20/08)

Secondo giro del cancello visivo su `scheda-default`: **lg 8,47 → 7,81 %**, **xs 15,50 →
12,86 %**, e le **200 altezze identiche a ogni passo**. Dodici correzioni, zero pixel di
pagina: è la direttiva del 19/08 in forma di conto.

> ⚠ **`get_screenshot` può servire un render dalla CACHE, e la firma è un conteggio
> identico alla cifra.** Due URL diversi hanno restituito lo stesso PNG (14438 blocchi
> accesi, stesse regioni, stesse somme) mentre il file era già cambiato; ci ho costruito
> sopra la diagnosi «la correzione non è arrivata» e stavo per disfarla. Si forza un render
> nuovo cambiando `maxDimension` — ma **più grande del naturale**, perché uno più piccolo
> SCALA (chiesti 16253 su 16254 naturali: la pagina esce riscalata dello 0,006 %, ogni
> glifo si sposta di un sub-pixel e il diff sale invece di scendere). Il controllo che
> discrimina non è il totale ma il **confronto riga per riga a scorrimento**: il minimo a
> `dy = 0` dice che i due lati sono allineati.

> **Il `.panel` di Bootstrap ha `border: 1px solid transparent` su QUATTRO lati.** Il kit
> colora solo il fondo (`core.css:10670`) e lascia trasparenti gli altri tre, ma tutti e
> quattro **occupano scatola**: `.panel` 896 di fuori, `.panel-body` **894 a x+1**. In Figma
> il sopra era già modellato come `paddingTop: 1` — e i lati no, quindi il contenuto usciva
> 2px più largo e ogni glifo di due paragrafi era 1px a sinistra. Aggiunto
> `paddingLeft/Right: 1` alle 5 varianti di `.building-blocks/accordion/item` (**198
> istanze**): 200 altezze ferme, nessun testo andato a capo diversamente. *Un bordo
> trasparente è un bordo: si vede solo misurando il figlio.*

### Le sottolineature si regolano, e la calibrazione si misura sul render

Indicazione dell'utente: **in Figma la posizione della sottolineatura del testo è
regolabile**. L'API espone `textDecorationOffset`, `textDecorationThickness`,
`textDecorationStyle`, `textDecorationSkipInk` sul nodo *e* sui range
(`setRangeTextDecorationOffset`); su uno STILE i campi esistono ma valgono `null`.

- **`AUTO` disegna ≈0,21em sotto la baseline, Chromium ≈0,07em**: su Inter 14 sono **2px**,
  e a scatola invariata nessun cancello di altezza li vede. In `PIXELS` il valore *è* la
  distanza sotto la baseline.
- **La calibrazione fine non segue l'em, segue dove cade la baseline del nodo**: 1 px a
  14/20, 0,6 a 16/24, 0,3 a 18/26. Si misura sul render, non si deriva.
- **In PERCENT la linea cade a metà pixel.** Il breadcrumb aveva `10,6 %` di 14 = 1,484: la
  sottolineatura usciva a y 167,5 e Figma la spalmava su **due righe grigie** invece di una
  nera. Il kit disegna un 1px netto.
- ⚠ **Le istanze portano un override di RANGE che la main non scavalca**: corretta la main,
  le 208 istanze del breadcrumb restavano a 10,6 % — il range style viaggia con i
  `characters` sovrascritti. Passata idempotente a taglio interlacciato, ripetuta finché
  `visti = 0` (ogni giro ne perde qualcuno, perché scrivere dentro un'istanza annidata
  rigenera gli id dei fratelli).

> **La regione che avevo classificato «antialiasing di testo» era una sottolineatura.** Il
> `<p>` a lg dava scatola esatta al centesimo (`3673,59` contro `3673,60`, h 208 contro
> 208) e l'avevo chiusa come rasterizzazione pura: dentro c'era un link con la
> sottolineatura **3,3px più in basso**. *Una banda sottile di differenza sotto una riga di
> testo somiglia all'antialiasing, e non lo è.*

### Tre regole di posa, e una guardia che ha preso un nodo di troppo

> **L'allineamento del kit non è una proprietà del componente: è il `text-align`
> EREDITATO.** `btn-container clearfix` e `btn-container mt-2` sono **centrati** perché
> stanno dentro `.box-editable-area.text-center`: una passata fatta sui nomi di classe li
> manca tutti e due. La mappa giusta è quella misurata dal DOM.

> **Su 80 gruppi, 76 avevano già lo slot a `CENTER` e rendevano comunque a sinistra**: a
> spostare il bottone era la **larghezza FIXED del contenitore** (209 dentro una colonna da
> 356). Prima di scrivere un allineamento, confronta la scatola.

> **Il `paddingTop` di un gruppo si calcola dalla y del `.btn` misurata nel kit, e il
> `paddingBottom` si riduce di altrettanto**: così la posizione si corregge e l'altezza del
> gruppo non cambia — che è ciò che rende la correzione sicura su una schermata chiusa.

> ⚠ **Una guardia di arrotondamento con tolleranza ha preso un nodo in più.** Cercavo i
> quattro padding usciti a `15,99` e ho scritto `Math.abs(padT − 15.99) < 0.05`: ha
> agganciato anche un nodo che valeva **16 esatto**, e gli ho cambiato il `paddingBottom`.
> Costo: **8px persi su una schermata a Σ 0,06**, e tutto quello sotto salito di 8 — cioè
> venti falsi «bottone 8px più in alto» nella verifica successiva. L'ha trovato il cancello
> delle 200 altezze in un colpo (`delta −8,0002`). *Quando si arrotonda un valore appena
> scritto, il bersaglio è la LISTA di nodi che hai appena toccato, non un predicato sul
> valore.*

> **Un'illustrazione ancorata `MAX` non tradisce il difetto: si sposta col contenitore.**
> Avevo letto «si è mossa col testo, quindi è nel flusso»: era `ABSOLUTE`, e a muoversi era
> il wrap intero. La prova che discrimina è leggere `layoutPositioning`, non guardare chi si
> muove.

> **Gli spazi doppi: l'HTML li collassa, Figma no.** Il sorgente del kit ha due spazi dopo
> un `</strong>` e il browser ne rende uno; il TEXT di Figma li rendeva entrambi. Il difetto
> è di contenuto, non di modello — e non muove nessuna altezza.


## `serv-online-pagamenti` chiusa a Σ 0,05 (20/08) — e due difetti di sistema che nessun numero vede

Ventinovesima schermata: **4020,3945 · 2978 · 3066 · 2954**, delta +0,05 a xs e 0 alle altre
tre; blocchi 8×8 **14,37 / 8,10 / 7,78 / 5,85 %**. Dettaglio in
[`scratchpad/schermata-serv-online-pagamenti.md`](scratchpad/schermata-serv-online-pagamenti.md).

> **`paragraphSpacing` non è una proprietà tipografica: è il `margin-bottom` fra due `<p>`
> accorpati in un solo TEXT.** Il file lo modella così di proposito — `body/medium/regular` lo
> lega a `typography/body/paragraph-spacing/medium` = 8, che è proprio quel margine, ed è
> l'unico dei cinque stili `body/*` ad averlo. Qui il kit ha **un `<p>` solo con un `<br>`
> dentro**, e un `<br>` non è un paragrafo; in Figma un a capo lo è sempre, quindi il
> discriminante deve stare **nello stile**. Creato `component/abstract/advantage/body`,
> gemello con `paragraphSpacing: 0`. Il campo **non si sovrascrive sul nodo**: verificato in
> chiamata controllata, scriverlo porta `textStyleId` a stringa vuota — butta via l'intero
> stile lasciando i valori giusti, cioè la firma che nessuna misura di geometria trova.
> Censimento prima di decidere: **1183 nodi** su quello stile, **15** con più di un paragrafo,
> e su tre pagine chiuse gli 8 sono corretti (sono `<p>` veri).

> **Uno stile giusto per un'ancora e sbagliato per un'altra rende identico su tre bande su
> quattro.** `component/section/body` dichiara in descrizione la propria ancora
> (`.box-editable-area p` sotto `display-pop`) e rampa a 18/26 a lg; `.abstract-advantage p` è
> **16/24 a tutte e quattro le bande**. A xs e md i due valori coincidono, quindi il difetto
> compariva a **una banda sola** — e su quella si legge come residuo.

> **La fedbar rientrava di 10px su OGNI pagina che ce l'ha, e le altezze non lo dicevano.** Il
> kit lo scrive come margine negativo sul wrapper — `#content-fedbar .content-fedbar-wrap
> { margin: 0 -6px 0 -10px }` sotto 768 (`core.css:12715`) e nella banda chiusa 768-991
> (`:13736`), mentre da 992 vale `margin: 0 -6px 0 0` (`:8221`). Misurato dal DOM su tre
> pagine: il `.fedbar-wrap` collassato sta a **x=2 a 414** e **x=14 a 768**. Creato
> `component/header/fedbar/padding-left` (2 · 2 · alias `tech/grid/margin` · alias) sulle due
> varianti `area=public`: **2 · 14 · 42 · 97**, il kit al pixel, **zero altezze mosse**.

> **Concept A ritagliava l'immagine che nel kit sborda.** Tutte e 14 le varianti di
> `hero/intro` avevano `clipsContent: true`; il kit dà `overflow: visible` a `concept-a` e
> `concept-a mode-promo` e `hidden` solo a `concept-b`. Corrette le 9 varianti A, lasciate le
> 5 B — e anche qui il cancello delle altezze non si muove di un pixel.

> **Il `min-height` dell'equalizzazione spiega perché lo stesso difetto vale 0,55 a xs e 1
> alle altre bande.** Le card erano 128 dove il kit dà 128,55, perché la line box del titolo è
> 30,55 (uno `<span class="icon">` inline dentro l'`<a>`). Dove `doEqualize` lavora — sm md lg
> — il kit scrive `ceil` del naturale, cioè 169 · 193 · 169; a xs l'equalizzazione è **spenta**
> e il difetto si somma otto volte.

> **Lo `swapComponent` si porta dietro il `fills` del nodo che sostituisce, e l'icona non
> renderizza pur essendo `visible` con `absoluteRenderBounds` pieni.** Le 32 icone delle card
> avevano un SOLID bianco `visible: false` ereditato dal `Badge-80x80`, che vince sul fill
> IMAGE del main. `resetOverrides()` sulla foglia — mai sul genitore.

> **Terza volta in questa sessione che un ritaglio ridotto mostra un difetto inesistente.**
> «L'header è traslato di 6px» era il separatore del mio affiancamento; «manca la
> sottolineatura blu di `Privati`» è falso — campionata, è `(0,71,187)` a y 41·42·43 in
> entrambi. Il confronto visivo sceglie dove misurare, non emette il verdetto.


## `serv-online-spedizioni` chiusa a Σ 0 (20/08) — la gemella, e il nero puro su 617 TEXT

Trentesima schermata: **4220,0947 · 3062 · 3103 · 3021**, cinque blocchi su cinque a delta 0,
diff a blocchi a xs **17,82 % → 13,59 %**. Dettaglio in
[`scratchpad/schermata-serv-online-spedizioni.md`](scratchpad/schermata-serv-online-spedizioni.md).

> **Quando due schermate condividono un include, il profilo del delta è la firma di quel pezzo,
> non della pagina.** Il blocco accordion aveva **+2 / +34 / −6 / +24**, cioè il numero identico
> della gemella prima delle correzioni, e le stesse quattro cause. Riconoscere la firma vale un
> giro intero: la diagnosi era già scritta e restava solo da eseguire.

> **`setProperties` che cambia una VARIANTE nella stessa chiamata azzera le property di testo.**
> Scritti `Size`, `Has Icon` e `Label Text` insieme, `Size` attecchisce e le etichette tornano al
> default — senza errore, e il risultato riporta «32 tocchi». Si vede solo rileggendo. Serve **una
> chiamata per la variante e una per il testo**, e la seconda va ripetuta finché non riporta zero
> (qui 16 + 16, perché scrivere dentro un'istanza annidata rigenera gli id dei fratelli).

> **Il wrap è venuto da sé, ed è la verifica.** A sm il kit impila i due bottoni perché «Button
> label» e «Lorem ipsum» non stanno in 218; con le etichette al default stavano affiancati.
> Scritte quelle giuste, il `.btn-container` è passato a **52 · 88 · 44 · 44** senza toccare il
> layout. *Un punto di andata a capo non si azzecca col contenuto sbagliato.*

> **Due margini identici, due esiti opposti, e a decidere è il GENITORE.** Lo stesso
> `h2.content-heading` con `margin: 24/0/8/0` sta in due blocchi della stessa pagina: nel primo
> il genitore è una `.row` (clearfix ⇒ BFC) e il `margin-bottom` resta dentro, sommandosi al
> `margin-top` della `.row-space`; nel secondo è una `col-sm-12`, che sotto 768 **non galleggia**,
> quindi il margine esce e collassa — `max(8,16) = 16`. Togliere il padding a tutti e due porta il
> primo a −8.

> **Una `width` legata e un `maxWidth` legato non sono la stessa cosa, e il nome del nodo non
> distingue.** Su 320 nodi chiamati `col-md-10`: 88 col legame giusto, 138 senza, 81 con un
> `maxWidth` diverso e **13 con la `width` legata a `content/col-10`** — l'unica firma sbagliata,
> perché congela la larghezza invece di limitarla, e a sm dà 596 dove il kit vuole 720 (l'infisso
> `md` non si applica sotto 992). Erano su `home`, `assistenza-chiamaci` e
> `assistenza-recupero-credenziali`. Il difetto su `home` era **invisibile perché la geometria era
> stantia**: è emerso solo col ricalcolo forzato, travestito da regressione del giro in corso.

> **Il nero puro del testo si smentisce dal lato KIT, non contando i nodi.** 617 TEXT su 31 pagine
> rendevano `#000000` con un `fills` SOLID non legato (`scheda-default` da sola 157). La prova che
> autorizza la passata è che **`#000` compare una volta sola in tutto `core.css`** (riga 5607) e
> non è testo di pagina: è il fondo di un segnaposto. Legati tutti a `color/text/default` con la
> guardia «un solo paint, SOLID, visibile, non legato» — **zero altezze mosse**, perché un colore
> non impagina, e quindi nessun cancello numerico poteva vederli.

> **Il `+0,55` della line box vale solo dove c'è lo `<span>` inline, e questa pagina lo dimostra.**
> `cards-default-icon-01` ha il titolo dentro un `<a>` con l'icona (30,55) e nessun bottone
> (`CTA-on-title=true`); `-02` ha il titolo **nudo** (30) e due `.btn-xs` (`CTA-on-title=false`).
> La pagina usa tutte e due, e la correzione messa sulle sole varianti `true` è mirata per
> costruzione.

## `scheda-default` chiusa a Σ 0,06 (21/08) — sei difetti, zero pixel di altezza

Ventottesima schermata: **16253,98 · 11083,69 · 10611,78 · 10557,60**, il kit al pixel; blocchi
8×8 da **12,11 / 8,83 / 8,54 / 7,36 %** a **10,67 / 8,45 / 8,32 / 7,25 %**. Dettaglio in
[`scratchpad/schermata-scheda-default.md`](scratchpad/schermata-scheda-default.md). Il fatto
che tiene insieme il giro: **il cancello delle 200 altezze è rimasto fermo alla cifra
(539.215,4912) dopo ognuno dei sei interventi.** Nessuno dei difetti era visibile a una misura
di geometria, e tutti e sei sono stati nominati dal confronto affiancato — è la direttiva
dell'utente del 19/08 in forma quantitativa.

> **«Testo diverso» e «testo spostato di un pixel» si distinguono meccanicamente.** Per ogni
> regione accesa si cerca lo scostamento `(dx,dy)` che minimizza la differenza
> (`tools/gate/scostamento.py`): se esiste un `dy = ±1` che la dimezza è rasterizzazione; se
> nessuno la abbassa è contenuto; e se il `dx` che minimizza **cambia riga per riga**, è un
> **allineamento** (testo centrato letto come allineato a sinistra), non un margine. Delle otto
> regioni in cima al diff a lg, sei erano `dy=+1` e due erano link non stilati.

**Fatti del kit da non ri-derivare.**
- **`.box-messages` non ha ombra, in nessuna delle sue forme.** Il blocco `box-shadow` di
  `.box-messages-small` è **commentato** (`core.css:11402-11409`) e la regola base non ne
  dichiara nessuna: `box-shadow: none` su tutte e cinque le pagine del kit che la usano
  (`scheda-default`, `form-01`, `vol-01`, `posteid`, `conti`) × 4 bande. È la **terza eccezione**
  alla ricetta della superficie, dopo la tabella (`border-collapse`) e i controlli `text-field/*`:
  un pannello che dipinge fondo e raggio **senza elevazione**. E `-small` vince su `box-info|
  warning|danger|success` per ordine di sorgente, quindi lo `state` cambia **solo l'icona**.
- **`.content-multiwrap.content-multiwrap-pattern` ha un PAIO di onde**, `::before` del primo
  `.content-wrap` e `::after` dell'ultimo (`core.css:8157-8194`): 28 alte, larghe quanto la banda,
  `bg-pattern-content-0N-cyan.png` (3300×**100**) a grandezza naturale, `50% 0%` e `50% 100%`.
  **Nessuna varianza di banda, e a xs il kit NON le spegne** — a differenza di
  `#content-abstract.concept-app.content-pattern` (asset 3300×**800**, alta 120, spenta a xs).
  Undici blocchi su dieci pagine: `home` (pattern-02), `scheda-default` ×2, `a01`–`a06`,
  `myposte/index`, `bacheca-messaggio`.
- **`.main-pills-showcase` centra il corpo a xs**: `.box-editable-area` e `.btn-container` sono
  `center` sotto 768 e `start` da sm (`core.css:13383`). Vale sulle due sole pagine che hanno la
  pillola (`scheda-default` ×2, `brand` ×1).
- **`.price-detail` rimpicciolisce a xs**: `.price-value` **36**/34 e `.price-supvalue` ·
  `.price-currency` **20**/26, contro 40/34 e 24/26 da sm (`core.css:13128-13146`). Le interlinee
  non variano. La rampa di `.abstract-cart` è **un'altra** (20/26 su tutto a xs *e* sm,
  `:6738`/`:6761`) e non condivide i token.
- **I link inline del corpo sono `#0047BB` + `underline`, peso 400**, stesso corpo del paragrafo.
  In Figma si scrivono come **intervalli** (`setRangeFills` + `setRangeTextDecoration`) col paint
  ri-legato a **`color/interaction/default/label/enabled`**.

> **Prima di modellare un ruolo, chiedi chi lo porta già — e guarda se i precedenti concordano.**
> Il file aveva due link inline fatti bene, in **due modi diversi**: uno col blu letterale, uno
> legato al semantico. L'incoerenza fra fratelli dice quale dei due è il modello senza bisogno
> del kit — è il legato, perché è l'unico che sopravvive a un cambio di palette.

> **La scatola di un asset e il suo inchiostro sono due cose diverse, e il kit misura il
> secondo.** Due difetti dello stesso stampo in un giro: l'illustrazione `ico-cloud-lettera` era
> un COMPONENT 160×160 come il suo `viewBox` — scatola giusta — col vettore dentro **stirato del
> 3,8 %** (158,3 contro i 152,46 che `getBBox()` sul `<g>` dell'SVG dichiara al centesimo); e il
> marchio del footer era scalato sulla **scatola** della main remota (148×20) invece che sul suo
> inchiostro (146,66×18,99), col risultato di renderne 117 dove il PNG del kit — 128×16 **con 2px
> trasparenti per lato** — ne rende 124. *Nessun censimento dimensionale trova questa classe: la
> scatola è quella giusta.*

> **Una misura guidata dal LAYOUT propaga alle istanze; una scritta con `resize()` su un'istanza
> annidata dentro un componente no.** Sul marchio del footer: quattro varianti su sei si sono
> corrette dando al `wrap-logo` il padding che lascia esattamente la misura voluta e mettendo
> l'istanza a `FILL`; le due col wrap **fluido** (marchio centrato) non si lasciano correggere —
> `resize()` propaga la **scatola** e non la **vernice** (l'istanza legge 125,13 e il render dà
> 117), `FILL` + `maxWidth` idem, e un box fisso interposto funziona sulla main ma fa **crescere
> di 0,85 due schermate chiuse**. Riportate indietro; voce aperta con la misura. *Quando una
> scrittura sulla main arriva all'istanza come scatola ma non come resa, il carrier sbagliato è
> la resize.*

> **Il cancello delle 200 altezze non dice solo «non è cambiato niente»: la sua cifra decimale
> dice CHI si è mosso.** Un delta di **+1,7019** su 539.215 ha nominato in un colpo
> `cerca-mappa` e `cerca-risultati-luoghi` — `+0,85 × 2`, cioè esattamente l'altezza in più del
> marchio, sulle due schermate chiuse che usano la variante toccata.

> ⚠ **`absoluteRenderBounds` di un vettore dentro un'istanza scalata è inaffidabile**, e non si
> sblocca: resta al valore vecchio dopo `visible` off/on, dopo `resetOverrides()`, dopo
> `swapComponent` sulla stessa main e dopo un `resize` (che su un'istanza appartenente alla
> struttura interna di un'altra istanza è un **no-op silenzioso**). Il giudice è il raster.

> ⚠ **E il raster di `get_screenshot` può essere in cache anche con `image_url` diverso**:
> verificato con due md5 identici su due URL diversi. Quando conta, si rasterizza il nodo al
> momento (`await node.screenshot()`) oppure si misura il nodo. *Un diff che non si muove non
> prova che il file non si sia mosso: prova che il PNG è lo stesso.*

⚠ **Aperte da questo giro.** Il marchio del footer a **xs** è 117 contro 124 su tutte e 50 le
pagine. E `home` è l'undicesima pagina con `.content-multiwrap-pattern` ma **non ha preso
l'onda**, perché il suo `content-main` non porta i `component/main/multiwrap/*`: la fascia
azzurra occupa tutti i 592 dove il kit ne dà **530** (29 di bianco sopra, 33 sotto), col totale
che torna perché il contenuto interno è 62 più alto. Due errori che si annullano, su una
schermata dichiarata chiusa.

## Cinque rami aperti, riuniti in main (21/08) — e la raccomandazione che stavo per eseguire era sbagliata

Repo allineato a GitHub, **un solo ramo (`main`)**, zero PR aperte. Ma il fatto che vale la
pena tenere non è il risultato: è che la mia raccomandazione — *«chiuderle senza mergiare,
tranne #40, perché il loro perimetro è già stato rifatto»* — avrebbe buttato via due giorni
di lavoro documentato.

> **Il numero di commit non in `main` dice quanto un ramo diverge, non quanto è già stato
> rifatto altrove.** #42 aveva 83 commit fuori da main e io li avevo letti come «storia
> parallela di roba già riscritta». Aperto il contenuto: **dodici sezioni di `CLAUDE.md` che
> main non aveva** (`carte`, `conti`, le due `serv-online`, il cancello visivo di
> `scheda-default` del 20/08, il censimento degli stati nascosti), `--grappolo` in
> `classifica.py`, la guardia sullo sbordamento in `dump_altezze.js`, quattro file della
> skill. *La sovrapposizione fra due rami si legge solo aprendo i file: nessuna statistica
> di `git` la misura.*

> **E #42 conteneva #39 e #41 per intero** (`rev-list --count #42..#39` = 0). Prima di
> chiudere N rami come «superati», la domanda economica non è quanti sono: è **quale li
> contiene**. Uno solo da mergiare, due che si chiudono da sé — GitHub li marca *merged*
> appena la loro testa diventa antenata della base, senza toccarli.

> **La testa che `list_pull_requests` mostra può non essere la testa del ramo.** Ho mergiato
> `1f9ecf98`, la testa dell'elenco; il ramo era già a `3f74824`, spinto **quaranta minuti
> prima** da una seconda sessione che aveva mergiato main dentro il ramo e rigenerato la
> base dal file vivo. Si rifetcha **prima** di mergiare, e si confronta con quello che
> l'elenco dice. Si aggiunge alla voce già scritta qui sopra (`merged: false` su un PR
> merged): *l'endpoint di lista non è una fotografia del ramo.*

> **Due sessioni che risolvono lo stesso conflitto danno due risoluzioni, e non si sceglie a
> occhio.** Sui nove file in conflitto al secondo giro ho confrontato le due versioni riga
> per riga (`comm` sui file ordinati): identiche su cinque, identiche *come insieme* su
> `tavola_stato.py`, e migliore la loro su `SEGNALAZIONE-LIBRARY.md`, dove il §9 diventa un
> rimando al §11 invece di restare una voce doppia. **Il conto delle righe presenti in una
> sola delle due è la misura che decide** — e costa un comando.

**Resta fuori dalla mia portata**: la cancellazione dei rami remoti. `git push origin
--delete` risponde **403** dal proxy su ogni ramo, anche completamente mergiato, e nessun
tool MCP GitHub espone la cancellazione di un ref (`create_branch` sì, delete no). I 13 rami
mergiati e i 2 superati vanno cancellati dall'interfaccia GitHub o da una macchina senza
proxy.

## Una property che non pilota niente, e la guardia che non copre i background (21/08, `profilo`)

`profilo` chiusa a **Σ 0** — trentesima, e la prima della fascia **post login**: quella «con
form» è tutta chiusa. Dettaglio in
[`scratchpad/schermata-profilo.md`](scratchpad/schermata-profilo.md). Il delta di pagina stava
tutto in `main` e tutto in **un blocco solo**, che si è poi diviso in due difetti indipendenti.

> **Il discriminante di una classe può essere l'ANTENATO, e allora tutte le classi coincidono.**
> Il breadcrumb dell'hero ha classi **identiche su otto pagine** (`breadcrumb
> breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`) e a xs·sm rende **0 su sei**
> e **33 su due**: a decidere è la colonna che lo contiene — `col-sm-7 **hidden-sm hidden-xs**`
> sulle sei, nuda sulle altre due. La firma è che **ogni `li` rende 0**, compresi quelli senza
> `data-trim`, mentre `getComputedStyle` sulla `ol` continua a dichiarare `display: block` e
> `padding-bottom: 8px`: solo il `getBoundingClientRect` dice 0, perché un antenato è
> `display: none`. Avevo cominciato a leggere le regole `*-trim-*`, che toccano gli `span`
> intermedi e non c'entrano niente.

> **Una property BOOLEAN può esistere, essere impostata a `true`, e non avere un nodo da
> accendere.** `abstract/default-12col` dichiara `has breadcrumb` (default `true`) e le varianti
> `xs` e `sm` **non contenevano il nodo**: non nascosto, assente. È la firma già pagata su
> `.atom/user` e su `has border` — il pannello mostra il valore giusto, chi lo imposta non vede
> cambiare nulla, e nessuna lettura presa da sola lo dice. Si trova **solo** confrontando le
> property dichiarate con i `componentPropertyReferences` **variante per variante**.

> **L'ordine delle scritture è ciò che rende mirata una correzione su una main condivisa.**
> Prima `has breadcrumb = false` sulle **12 istanze xs·sm** delle sei pagine che nel kit lo
> nascondono — oggi un no-op, perché il nodo non c'è — e **poi** il nodo nelle varianti. Così le
> quattro schermate chiuse che condividono la main non si muovono di un pixel, ed è una
> previsione, non una speranza: il censimento diceva in anticipo chi chiedeva cosa.

**Fatti del kit da non ri-derivare.** `#content-abstract.concept-app.mode-reverse` ha
`padding-bottom: 64` **e** `margin-bottom: 32` (`core.css:8690`, senza media query); a xs
`.mode-xs-basic` li porta a **16 e 0** (`:12921`) e mette il fondo trasparente. Delle **dieci**
pagine che consumano `abstract/default-12col`, `mode-reverse` ce l'ha **solo `profilo`** →
override d'istanza. L'`h1` dell'hero prende `margin-top: 24` **solo da md**, quindi il gap fra
breadcrumb e titolo è **0 a xs·sm e 24 da md**. L'illustrazione è un **`background-image` di
`myp.css`** (`.concept-app.profile`, `bg-profilo-web-d@2x.png` 636×352 reso **318×176**), a
`right 0·16·97` e `bottom 12·12·4`, **spenta a xs**. Il pattern di `mode-reverse` è
`bg-pattern-content-01-white` (3300×100) in una banda **alta 28** ancorata al fondo del blocco,
`background-position: 50% 0%` — cioè un altro oggetto rispetto al `content-pattern` già
modellato, che è alto 120, sta **sotto** il blocco e porta l'asset cyan.

> **Una guardia di forma può passare su ENTRAMBI i lati e non dire niente.** Il conteggio delle
> immagini dà **0 alle quattro bande nel kit** perché conta gli `<img>` del DOM, e l'illustrazione
> dell'hero è un background CSS. L'ipotesi della guardia — `<picture><source>` scambia il *file*,
> non il numero di elementi — **non vale per i background**, che il breakpoint accende e spegne.
> Corollario operativo: su una pagina con un background per banda, una varianza del conteggio in
> Figma (qui 0 · 2 · 2 · 2) è **attesa**, non un difetto.

> **Il LINE SEPARATOR è il `<br>` di Figma, e non è un paragrafo.** Un `\n` fa scattare il
> `paragraphSpacing` dello stile (8 su `body/medium/regular`): il `<br class="visible-xs">` del
> kit sarebbe uscito 56 invece di 48, e l'unico rimedio sarebbe stato scrivere
> `paragraphSpacing` sul nodo — cioè **buttare via l'intero stile**. Con `U+2028`: altezza
> identica prima e dopo, `textStyleId` conservato.

> **Correzione a me stesso, nello stesso giro in cui l'ho commessa: la verifica confermava
> perché misurava la quantità che avevo usato per costruire.** Avevo messo il `margin-bottom` 32
> nel `paddingBottom` del blocco; l'aritmetica delle altezze tornava alle quattro bande **e** il
> controllo programmatico di `right`/`bottom` dell'illustrazione dava i valori esatti del kit.
> Era sbagliata lo stesso — quel blocco **dipinge**, quindi il fondo azzurro si allungava di 32 e
> l'illustrazione ancorata `MAX` scendeva con lui. «`bottom` rispetto al box Figma» e «`bottom`
> rispetto al border box del kit» sono **due quantità diverse** appena il box Figma contiene un
> margine, e nessuna misura interna a Figma può accorgersene: l'ha nominato l'affiancamento, che
> confronta i due lati. *La regola «il margine di un blocco che dipinge non sta nel suo padding»
> era già scritta qui, e non mi ha fermato perché avevo una verifica verde.*

> **Un consumatore solo, e comunque un componente.** L'anello di completamento era un'istanza di
> `progress-bar-circle`, ancorato al bollino della **header**; il kit di `profilo` ha un SVG
> inline 50×50 con anello **completo** a gradiente `#3f51b5` e cifra **nera bold**. La regola di
> `cerca-risultati-luoghi` («non costruire una famiglia per un consumatore») vale quando il
> **guscio esiste già**: qui non esisteva niente di adatto e l'alternativa erano quattro copie a
> mano. Il modello è stato **campionato**, non dedotto — 12 angoli sul render, rampa di opacità
> lineare 0→1 in senso orario da ore 12, scarto ≤0,04 su 11 punti; il dodicesimo cade sulla
> discontinuità, e campionando a 354/358/2/6° i due lati coincidono in entrambi.

> **Ho ribattuto a mano un dato prodotto dalla macchina, di nuovo.** Trascrivendo le quattro
> colonne della tavola STATO ne ho perse due righe su cinquantadue, e il conteggio dei `\n` non
> l'ha detto: **la verifica è che le quattro colonne siano alte uguale** (1456). Rimedio:
> generare il letterale JS da `tavola_stato.py` con `JSON.stringify` e incollarlo verbatim, con
> una guardia `if (righe !== 52) throw` **prima** di scrivere.

⚠ **`bacheca-messaggio` è passata da Σ 4722 a Σ 5173, e non è una regressione.** Le sue istanze
dell'hero erano **congelate all'altezza della main**; toccare la main le ha sciolte, e sotto c'era
che il frame `title + subtitlexx` è **`visible: false` a tutte e quattro le bande** — l'hero di
quella pagina non ha titolo. *Un totale che sale quando si toglie un congelamento è la misura che
ricomincia a dire la verità*, e il dato è già mezza diagnosi per il suo giro.

⚠ **Una ricerca in catalogo va fatta su tutta la page `Asset`, non su una sezione.**
`bg-pattern-content-01-white` risultava assente perché guardavo «Pattern decorativi»: era altrove,
e il secondo gradino della cascata bastava. E la didascalia di «Illustrazioni, mappe e UI» dichiara
**12 asset** dove la griglia ne ha **26** — conteggio già stale prima di questo giro, lasciato
com'è per non aggiungere un secondo numero non verificato.

## Un no-op che dipende dalla visibilità, e una main che 88 consumatori smentivano (21/08)

Giro su `myposte-index` (fascia post login): Σ **5002 → 727**, tre blocchi su dieci a delta 0,
**30 schermate chiuse tutte ferme**. Diario in
[`scratchpad/schermata-myposte-index.md`](scratchpad/schermata-myposte-index.md).

> **`layoutSizingHorizontal` scritto su un nodo INVISIBILE è un no-op silenzioso.** Non
> solleva, non cambia niente, e la rilettura nella stessa chiamata riporta il valore vecchio.
> Si aggiunge alla lista dei no-op (`resize` dentro la struttura interna di un'istanza,
> `layoutMode` su un figlio d'istanza), ma con un discriminante nuovo: non è *dove* sta il
> nodo, è **se renderizza**. Figma non impagina ciò che non vede — vale per le scritture di
> layout come per le letture di geometria.

> **E il rimedio ovvio ha un corollario costoso: accendere, scrivere e rispegnere lascia la
> scatola alla misura ACCESA.** Le due main di `Card/service` sono rimaste 214 col corpo
> spento (dovevano essere 114) e le dieci istanze con loro. Nessuna delle tre leve solite
> (round-trip del sizing, `visible` off/on, giro della property) la scioglie **sull'istanza**:
> si scioglie **sulla main**, con `resize()` a un valore *diverso* seguito dal ritorno ad
> `AUTO`, e da lì scende a tutte.

> **Quando ogni consumatore corretto sovrascrive la stessa cosa, l'override non è una scelta
> editoriale: è la firma di una main sbagliata.** Lo slot `Bottoni` di `Card/picture` mostrava
> i **due bottoni di default ereditati** e il primo a `Size=default` dove il kit dà un solo
> `.btn.btn-xs`. Il censimento che decide non conta le istanze, conta **quante dicono la stessa
> cosa contro il main**: 88 istanze di pagina su 88 (`1 bottone, size=xs`), e sui frame di
> pagina l'unica consumatrice non allineata era la schermata che stavo aprendo.

> **Un valore che il kit fa variare col breakpoint va LEGATO, non scelto sulla banda che stai
> guardando.** Avevo messo il `paddingBottom` del gruppo a `0` letterale perché a lg il kit dà
> 52: `landing` e `premium` a xs sono scese di 80 ciascuna (10 card × 8) e due schermate chiuse
> sono uscite dal loro numero. Il portatore è `component/button/group/margin` — 8 a xs, 0 da
> sm, il `margin-bottom` del `.btn-container` (`core.css:12744`).

> ⚠ **E su quello mi sono auto-smentito nello stesso giro**: avevo scritto che il legame le
> aveva portate «a delta 0 dove prima stavano a +8». Il +8 veniva dal **diario** di `landing`
> (11536,98), che è un numero vecchio; la **base** diceva 11528,98, cioè già esatto. Il legame
> non ha migliorato niente: ha rimesso a posto ciò che il letterale aveva rotto. *Un confronto
> si fa contro la base rigenerata, mai contro il numero che ci si ricorda.*

> **`absoluteBoundingBox` sul frame di pagina non scioglie una scatola stantia più in basso.**
> Forza il ricalcolo del nodo che interroghi, non di un discendente: il padre allora somma un
> numero vecchio **senza fallire**. `myposte-index — lg` è uscita 4202,28 con dentro 163,64 di
> contenuto; la lettura successiva, che era scesa nell'albero, ha detto 4136,64. `dump_altezze.js`
> ora **scende di qualche livello in ogni frame** prima di leggerlo. È la terza forma dello
> stesso difetto (dopo `n.height` stantio e i frame di pagina `FIXED`), e la firma è sempre la
> stessa: *un contenitore che dichiara un numero che i suoi figli non fanno.*

> **Prima di inventare un modello per un carosello, cerca il carosello che il file ha già
> modellato.** La ricetta di `home` (`row row-space` verticale con **gap 15**, pista orizzontale
> che ritaglia, `slick-dots`) porta con sé il numero che non avrei indovinato: i 15px fra pista
> e puntini non sono una spaziatura di design, sono il `padding-bottom: 15px` della `.slick-list`
> del vendor.

> **Un margine per frame, e ogni frame porta il suo token.** In «Il tuo patrimonio» mancavano
> quattro margini adiacenti (`h2` mb 8, `row-space` margin-top, i due 16 del `my-3`): la
> tentazione era un solo `paddingTop` da 32 o 40, cioè un numero composto che nessun token può
> portare e che chi lo rilegge non sa scomporre. Due frame — la `.row-space` e la colonna col
> `my-3` — sono esattamente l'albero del kit, e ognuno tiene un legame vero.

**Fatti del kit da non ri-derivare** (`myposte/index.shtml`): `.panel-cards-service` compare su
una pagina sola, dieci volte, raggio **12**, `min-height: 168` da sm; il `box-summary` ha **uno o
due** `.form-group` e «due campi» **non si deduce dall'altezza** (con etichette a una riga il box
misura 88 come a un campo solo); `equalizeCycle('.equalize-wrap', '.obj-wrap')` con
`equalize-forced` pareggia le etichette **anche a xs**, e in Figma è `FILL` verticale sul campo
corto con l'alto lasciato `HUG`. I tre caroselli della pagina hanno slide 345·372·322·388
(«Potrebbe interessarti», 4 slide, 2 puntini da sm e 4 a xs) e 414·744·482·582 («In evidenza»,
3 slide, nessun puntino).

## Lo slot che «non huggava», e le tre ragioni sbagliate (21/08)

Ripreso su richiesta dell'utente il modello a SLOT che il giro su `Card/service` aveva
abbandonato. La nota che avevo lasciato — «uno SLOT non hugga il proprio contenuto» — era
falsa, e anche l'ipotesi con cui volevo sostituirla.

> **`createSlot()` restituisce un nodo con `layoutMode: NONE`, e un nodo senza auto-layout non
> hugga.** Non è una proprietà degli SLOT. L'errore lo dice per esteso — *«HUG can only be set
> on auto-layout frames or text children of auto-layout frames»* — e io ci avevo letto un
> limite del tipo di nodo. La prova che discrimina non è ripetere la scrittura: è che nel file
> **esistono slot che leggono `sizV: HUG`** (quello di `button-group`), cioè un contro-esempio
> interno che smentiva la mia regola da settimane. *Quando una regola che hai scritto tu
> contraddice un nodo che è già nel file, ha ragione il nodo.*

> **E la seconda ipotesi era sbagliata quanto la prima.** Avevo pensato al no-op silenzioso sui
> nodi invisibili scoperto lo stesso giorno: l'esperimento con lo slot **acceso** dà lo stesso
> errore. Una spiegazione nuova che spiega il sintomo non è per questo la causa — e l'unico
> modo di saperlo era l'esperimento controllato, una variabile alla volta, su materiale
> usa-e-getta.

> **Il doppio carrier non è un errore di stile: il motore lo VIETA.** `componentPropertyReferences`
> su un figlio di slot risponde *«Cannot set component property references on slot sublayer»*.
> Dentro uno slot il contenuto è contenuto: la regola «una property è la garanzia, il nome è la
> rete» qui è applicata da Figma. Le property, invece, si cancellano senza storie e le
> referenze cadono con loro.

**Il censimento che autorizza uno slot conta le FIRME di contenuto, non le istanze.** Su
`Card/service`: dieci card, cinque col riepilogo, **cinque firme distinte** (uno o due
`.form-group`, testi diversi). La forma a property costringeva a tenere un secondo campo
nascosto e ad accenderlo con un booleano — la macchina di segnaposto nascosti già criticata su
`button-group`. Tolte cinque property (9 → 6).

**Tre trappole dell'autorazione, tutte pagate.** Il primo `append` che materializza lo slot
**deve stare da solo nella sua chiamata** (era già scritto qui, e l'ho saltato tre volte);
**`findOne` non vede il nodo SLOT su due card su dieci** e in modo intermittente — non è la
regola nota su `findAll`, qui sfugge lo slot stesso, e la ricorsione esplicita lo trova su
tutte; e **una camminata che parte da una page non caricata restituisce `children` parziali**,
per cui la stessa identica funzione trova la riga in una chiamata e no in quella dopo.

> **Indicizzare una riga per posizione è la scrittura più fragile che ci sia.** Tre card di xs
> hanno ricevuto il contenuto di un'altra: ogni chiamata aveva riportato successo e il testo
> scritto era giusto — **sbagliato era il bersaglio**. Si indirizza per una chiave stabile (qui
> il titolo) e si verifica con una tabella `chiave → atteso`, mai con l'ordine dei figli.

**Il cancello**: 200 altezze **identiche alla cifra**, 549.076,6789 prima e dopo, con le 40
card al valore del kit e zero divergenze di contenuto. *Un cambio di carrier si verifica dal
fatto che NON muove niente* — ed è nello stesso giro che è venuto fuori un difetto di contenuto
che nessuna altezza vedeva: il modello a property portava «Saldo totale» e «Linea fibra» dove
il kit dà **«Saldo»** e **«Linea»**.

## Le `mode-<banda>-stretch` sono un ASSE, non tre partizioni (21/08, «In evidenza»)

`cards-picture-stretch-00`, `-01/-02` e `-stretch-mosaic-01` portano tre combinazioni diverse di
`mode-{xs,sm,md,lg}-stretch`, e in Figma esistevano due famiglie che ne rendevano due. La terza
non mancava per dimenticanza: mancava perché il modello era sbagliato.

> **Le quattro regole sono in BANDA CHIUSA** — `core.css` 13265 (xs), 13842 (sm), 14143 (md),
> 14302 (lg) — quindi **non cascatano: ogni banda impila o affianca per conto suo**. Non sono
> tre partizioni da enumerare, sono **una domanda indipendente per banda**, cioè un asse
> ortogonale al `breakpoint`. La prova che l'asse non è speculativo: **tutte e otto le
> combinazioni `breakpoint × {stretch, stacked}` esistono nel kit**, fra i tre include.

Aggiunto `layout = stretch | stacked` a **`Card/picture/stretch`** — la famiglia *pubblica*, la
cui ancora è proprio `.panel-cards-picture` + `mode-*-stretch` — rinominando le 4 varianti col
valore che **già rendevano** e costruendo i 4 complementi per clone.

> **Rinominare una variante non ne cambia l'id, quindi le istanze non se ne accorgono.** Le 32
> di `home` e `brand` (due schermate chiuse) sono rimaste ferme alla cifra. E il clone è quasi
> gratis quando i padding sono **legati per modo**: basta `setExplicitVariableModeForCollection`
> col modo della banda e i 16/24 arrivano da soli. ⚠ `clone()` perde però i
> `componentPropertyReferences` dei discendenti: vanno rimessi, con una guardia sul numero.

⚠ **`Card/picture/stretch` porta un `maxWidth` per variante** (743 · 472 · 619 · 752) senza
ragione scritta, e **il clone se lo porta dietro**: una slide è rimasta **472 dentro una pista
da 720 con l'altezza giusta**, cioè un difetto che nessuna misura di altezza poteva vedere. Si
azzera sull'istanza, che è contenuto di pagina.

### Il carosello `slick-h-scroll`, e i due margini che hanno un nome

Ricetta (terza volta nel file, dopo `home` e «Potrebbe interessarti»):

    row row-space (slick-slider)   paddingTop = component/main/row-space/margin-top
                                   paddingBottom = 8   ← .slick-slider (accessible-slick-theme.css:36)
      slick-list (pista)  CLIP     paddingBottom = 7   ← netto di padding 8/6/15/6 e margini
                          gap 24     -8/-6/-8/-6 (core.css:12694)
        N slide larghe (contenuto − gutter×(n−1))/n

> **I due margini nominabili tengono ognuno il suo portatore; la coppia che si annulla si
> ripiega sul nodo che la possiede.** Il padding e il margine negativo della `.slick-list` sono
> dello stesso elemento e si cancellano a **0 sopra e 7 sotto**: tenerli separati chiederebbe un
> `paddingTop` negativo, che non esiste. Il netto sta sul nodo, con la riga di CSS nel nome.

> ⚠ **Il `top` di una freccia slick è relativo al box della `.row`, che in Figma INGLOBA il
> `margin-top` come padding.** La `y` giusta è `paddingTop + (top − 18)`, non `top − 18`: la
> prima versione era 24px troppo in alto. Vale per ogni offset assoluto misurato dal box di un
> nodo che in CSS ha un margine e in Figma un padding.

### Cinque difetti di famiglia che l'altezza di pagina non nomina

1. **`min-height: 186px` su `.picture-wrap-left`** (tutte e quattro le bande, `core.css` 13281 ·
   13858 · 14159 · 14318) è ciò che dà l'altezza naturale alla card picture in stretch: senza,
   esce 168 invece di 188. Non è una misura del testo, è un clamp della colonna immagine.
2. **Il `<p>` porta `margin: 0 0 8px`** (`core.css:7795`) e il frame `p` non lo aveva. ⚠ Il
   clamp del paragrafo è portato dal **`maxHeight` del frame**: aggiungere il padding senza
   alzare il tetto **si mangia una riga** invece di aggiungere spazio.
3. **Un clamp mal calibrato si riconosce dall'aritmetica**: 62 non è multiplo di nessuna
   interlinea, e `.line-clamp-2` a 24 di interlinea dà 48 (+8 di margine = 56).
4. **`.cards-content` ha `mb-1`**, cioè gap **4**, non 8.
5. **`.h4` del kit è 20/28** (`core.css:317-322`) e non c'era nessuno stile: `heading/small`
   modella l'`h3` ed è 20/**30**. Creato **`heading/h4`** coi tre token
   `typography/heading/{size,line-height,letter-spacing}/h4` accanto al `weight/h4` che esisteva
   dal 16/08 — chiude la voce «`heading/small` non copre `.h4`» aperta il 16/08.

> **Le altezze NATURALI che coincidono col kit voce per voce sono una prova più forte del
> totale.** Dopo le cinque correzioni le tre carte danno `188/186/186` a sm e lg, `206/210/210`
> a md — gli stessi numeri che il kit dà con l'equalizzazione spenta. Un totale si azzecca col
> valore sbagliato; tre naturali diversi per banda no. ⚠ A xs resta uno scarto: le due bg card
> danno **322** contro i 318 del kit, invisibile perché lì è la picture card (363) a dettare.

> **`.panel-body` è `display:flex; flex:1 1 0%`, cioè assorbe lo spazio e spinge il footer in
> basso.** In Figma la colonna di testo va stirata (`FILL`) e il frame del corpo deve poter
> crescere — il che richiede di **togliere il clamp dal frame e metterlo come altezza fissa del
> TEXT**, perché ⚠ **`maxLines` su quel TEXT non attecchisce** (scritto `2`, rilegge `null`
> nella stessa chiamata). Senza, la CTA resta 12px troppo in alto con la carta dell'altezza
> giusta.

### Due fondi impilati, e il padding che È la banda dell'immagine

- **`.panel-cards.cards-pattern.cards-pattern-02`** (`myp.css:69`) è un `background-image`
  **sulla carta**, sotto quello del `.panel-wrap`: due fondi impilati, e in Figma ce n'era zero.
  1140×434 a grandezza naturale `bottom right`; a xs `-xs-01` 767×200 `bottom center`
  (`myp.css:109`). Il secondo si vede solo guardando: non muove un pixel.
- **Il `padding-right` di `.panel-cards-bg.bg-config-01.mode-stretch .panel-wrap` È la banda
  dell'immagine** — 240 (sm, lg) e 180 (md), 160 di `padding-bottom` a xs — non 24 **più** 240.
  `Card/bg/config-01-stretch` li sommava e il pannello di testo usciva 24 stretto.

> **Terza volta che la specifica focus resta accesa.** Il rettangolo dashed «SPECIFICA FOCUS» è
> materiale di documentazione: `mosaic-stretch` lo tiene spento, `Card/picture/stretch` lo aveva
> `true` su tutte e otto le varianti, quindi si vedeva anche su `home` e `brand`. *Incoerenza
> fra fratelli dentro famiglie gemelle: non serve il kit per trovarla, e nessun numero la vede.*

## Il morsetto è una classe, non tre casi (21/08, «Profilo finanziario»)

Terzo caso in due giri, e ogni volta la firma è la stessa: **una geometria che non si lascia
scrivere e campi che tornano tutti**. Il denominatore comune è che **`overriddenFields` non
elenca `minWidth`, `maxWidth`, `minHeight`, `maxHeight`**: si vedono solo interrogandoli per
nome.

| dove | valore | effetto |
|---|---|---|
| `a01`, nodo `border` d'istanza | `minWidth = maxWidth = 32` | larghezza inscrivibile |
| `Card/picture/stretch`, per variante | `maxWidth` 743 · 472 · 619 · 752 | una slide restava **472 in una pista da 720 con l'altezza giusta** |
| `Card/bg/config-01`, per variante | `minHeight` 214 · 214 · 160 · 160 | la carta sm restava a +6 |

> **Un morsetto senza ragione scritta è peggio di un valore sbagliato**, perché sopravvive a
> ogni censimento e perché il clone se lo porta dietro. Quando la geometria non si muove e i
> campi tornano, chiedi `minWidth`/`maxWidth`/`minHeight`/`maxHeight` **prima** di dare la
> colpa al ricalcolo — e quando ne togli uno, cerca il valore che il kit dichiara davvero: qui
> era **166 sul `.panel-wrap`** (`core.css:9299-9303`), non 214 sulla carta, e non morde a
> nessuna banda. Rimetterlo al posto giusto con l'ancora è ciò che impedisce che ci torni un
> numero arbitrario.

### Due difetti che si annullano danno un blocco a delta zero

A sm la carta era **+24** e il suo `margin-bottom` **−24**: il delta di blocco era **0** con
entrambi i pezzi sbagliati. È la regola già scritta — *un delta di blocco è la somma di difetti
che si annullano* — e il controllo che la rompe non costa niente: **confrontare la carta e il
blocco separatamente**, non solo il totale.

### `bg-config-01` con e senza `mode-stretch` sono due regole, non due stati

`cards-bg-03` è `.mode-stretch` (`core.css:9324`, `padding-right: 240`, immagine `200px` a
`right 8px bottom 8px`), `cards-bg-04` **non lo è** (`:9316`, `padding-right: 280`, immagine
`230px` a `right 50px center`) — e portano pattern diversi (`cards-pattern-02` contro `-01`).
In tutt'e due **il `padding-right` È la banda dell'immagine**: si modella come frame, non si
somma al padding del wrap. E il pattern `-01` sta a **`0% 0%`**, in alto a sinistra, perché solo
il `-02` dichiara `background-position: bottom right` (`myp.css:65-71`).

> **Cambiare `layoutMode` reinterpreta il sizing dei figli, e lascia dietro override
> d'istanza.** Portando la variante sm da `VERTICAL` a `HORIZONTAL` sono usciti `HUG/FIXED` sulla
> variante e `FIXED/FILL` sul `card-content` dell'istanza: campi che nessuno ha scritto e che
> nessun confronto col kit spiega. Dopo un cambio di `layoutMode` si riscrivono **tutti e due**
> gli assi, sulla main **e** sulle istanze.

> **Il confronto a scorrimento distingue «testo diverso» da «testo spostato», e qui ha chiuso il
> giro.** Su titolo, paragrafo e CTA nessun `(dx, dy)` fra −3 e +3 riduce la differenza: sono
> allineati al pixel e il 16,5 % di blocchi accesi è antialiasing di rasterizzatore. Senza quel
> controllo la percentuale si legge come un difetto aperto.

## `myposte-index` chiusa a Σ 0 (21/08) — e lo stesso 8 nascosto in tre modi su cinque pagine

Trentunesima schermata: **5411,64 · 4598,64 · 4280,64 · 4304,64**, residuo 0,0005÷0,001 di float.
Σ 629 → 540 → 368 → 292 → 150 → 78 → **0**. Diario in
[`scratchpad/schermata-myposte-index.md`](scratchpad/schermata-myposte-index.md).

**Fatti del kit da non ri-derivare.** `.slick-slider { margin-bottom: 8px }` e
`.slick-slider.slick-dotted { margin-bottom: 32px }` (`accessible-slick-theme.css:36-39`):
vale per **ogni** carosello del kit, ed è il gemello del già noto
`.slick-slider .slick-list { margin-bottom: 4px }` (`:129`). `.box-frame` è **bianco**
(`background-color: #fff !important`, `core.css:11199`) e il colore di `.box-yellow`/`.box-cyan`
lo prende solo la barra `::before`, larga **4.125rem = 66** e **3.125rem = 50 sotto 768**
(`:11215`, `:13089`), con `min-height: 4.125rem = 66` sul box e icona **1.875rem = 30**.
`#content-abstract.concept-app.mode-reverse` porta `margin-bottom: 32` **e** `padding-bottom: 64`
(`:8690`). `span.title-small` è 20/30 (`heading/small`) ed è `hidden-xs hidden-sm`.

> **Un gap di slot si applica fra OGNI coppia di figli.** La ricetta «`paddingTop` sullo slot +
> `itemSpacing` = margine dell'`h2`» regge con **due** figli; con tre lo stesso valore cade anche
> dove il kit non ha niente. Il margine è dell'`h2`, e nel kit sta dentro la sua `.row`: si
> modella con un frame che porta il `paddingBottom`. *Una ricetta che ha funzionato sul blocco
> precedente non è per questo la ricetta: chiedi quanti figli ha il contenitore.*

> **Quando una famiglia partiziona per un motivo e il kit ne ha un altro, la variabile per modo
> risolve senza toccare le varianti.** `box-message/head-my-poste` divide `md-xs` / `lg-sm`
> perché l'etichetta della CTA è `hidden-xs hidden-md` — partizione **giusta**, e diversa da
> quella che serve alla geometria (barra 50 a xs, padding 12 contro 8). Aggiungere una variante
> avrebbe rotto l'asse esistente; due variabili per modo legate su **entrambe** le varianti
> risolvono, perché l'istanza legge il modo del frame di pagina che la contiene.

### `getInstancesAsync()` non conta le istanze sulle page non caricate, e sottostima di cinque volte

Il censimento dei consumatori di `carousel-services` aveva risposto «**1** su Pagine di esempio,
il resto GHOST», e su quel numero avevo deciso che correggere il main era sicuro. Camminando i
200 frame le istanze vive sono **venti, su cinque pagine** — `home`, `myposte-index`, `conti`,
`carte`, `brand`. Costo: **+8 su sette bande di quattro schermate chiuse**, scoperto solo dal
cancello.

> È la trappola già scritta («sbaglia in entrambe le direzioni») in una forma nuova e peggiore:
> qui non sovrastima, **sottostima**, e il numero è abbastanza piccolo da sembrare una conferma.
> *Prima di toccare un main, il conto dei consumatori si fa camminando i frame di pagina — mai
> con `getInstancesAsync`, che dipende da quali page sono caricate in quel momento.*

### E la regressione ha nominato un difetto che nessuna schermata poteva vedere

La stessa regola del vendor era modellata in **tre modi diversi** su cinque pagine:
`myposte-index` non ce l'aveva; `home` e `brand` la portavano come `paddingBottom` di un wrapper;
`conti` e `carte` la nascondevano nel `paddingTop: 8` del proprio `btn-container` — dove il kit
non ne ha nessuno, perché il `.btn` ha `m-0`. Tutte e quattro rendevano il numero giusto, quindi
**erano chiuse e restavano chiuse**.

> **Un difetto di modello con quattro compensatori corretti è invisibile per costruzione: si
> vede solo quando il portatore giusto arriva sul main e i compensatori diventano doppioni.**
> Tolti, le quattro pagine tornano al **valore esatto di prima** e il totale delle 200 altezze
> si muove solo dei 78 della schermata su cui stavo lavorando — che è insieme la verifica del
> cambio di portatore e la prova che i compensatori valevano esattamente quello.

> ⚠ **Metà delle venti istanze era stantia**, quindi togliere il compensatore a una banda non
> ancora ricalcolata la fa **calare** di 8. Quando si sposta un valore da un tier all'altro, il
> ricalcolo (`counterAxisSizingMode` FIXED→AUTO) va forzato su **tutti** i consumatori prima di
> leggere il cancello, non solo su quelli che si sono mossi da soli.

## L'immagine che sta su un altro server, e il numero che nessuno contesta (21/08)

`bacheca-messaggio.shtml:117` ha `<img src="//fakeimg.pl/1090x300?font=noto" class="img-responsive mb-5">`:
un segnaposto servito da un **host esterno**, unica occorrenza in tutto il kit. In questo
container la rete non c'e', l'immagine resta a `naturalWidth === 0` e `img-responsive` la fa
collassare alla riga di alt — **16 invece di 300**. Le altezze del kit per quella pagina erano
corte di **82 · 168 · 229 · 284** (2645,19 · 1917,19 · 1793,19 · 1703,19 contro i veri
2727,16 · 2085,58 · 2022,14 · 1987,19), e il Σ della schermata da 5172,75 sale a **5936,06**.

Rimedio in `tools/gate/eager.mjs`: il segnaposto **dichiara la sua misura nell'URL**, quindi si
genera in locale — `serviSegnaposto()` intercetta la richiesta e serve un PNG di quelle
dimensioni (nessuna dipendenza: chunk PNG a mano, zlib "stored"). Censite tutte le risorse
esterne del kit: `fakeimg.pl` su **una pagina sola**; gli altri due host sono un `<iframe>`
YouTube e un `<video>` Azure, tutti e due in `pills-light-content-video-*`, e non toccano
l'impaginazione (`padding-bottom: 56,25%`).

> **Un numero preso dal DOM e' nella forma di prova di cui questo progetto si fida di piu', ed
> e' esattamente per questo che un difetto di rete ci passa dentro.** Nessuna guardia ha
> fallito: `attendiImmagini()` l'avviso lo scriveva, su **stderr**, e chi misura redirige
> stderr. Un avviso che non ferma niente e' un avviso che non esiste.

> **Un collaudo che non riproduce il TRASPORTO del caso reale non collauda niente.** Il primo
> collaudo di `serviSegnaposto` diceva `serviti: []` e sembrava che la rotta non scattasse:
> caricava il markup con `setContent`, cioe' su `about:blank`, dove un URL
> **protocol-relative** (`//host/...`) si risolve contro `about:` e non produce nessuna
> richiesta http da intercettare. Servita la stessa pagina da `http://localhost`, la rotta
> risponde e l'immagine misura 1090×300. *Stavo per dichiarare rotto il rimedio e cercarne un
> altro, con la diagnosi «Playwright non intercetta gli URL senza schema».*

> **Le due preparazioni sono meta' dello stesso requisito, quindi diventano una funzione
> sola.** `INIT_EAGER` (togliere `loading="lazy"`) e `serviSegnaposto` (servire gli esterni)
> rispondono tutte e due a «ogni `<img>` deve avere una dimensione naturale prima di
> misurare»: tenerle separate significa che una sonda nuova ne installa una e dimentica
> l'altra **senza fallire**. Ora c'e' `preparaPagina(pg)`, ed e' quello che chiamano tutte e
> **sette** le sonde.

> ⚠ **E `scatta_pagine.mjs` misurava le altezze in ogni corsa e le scriveva solo con
> `--solo-misure`.** Una corsa `--rifai` rigenerava i PNG, stampava i numeri nuovi a schermo e
> li **buttava**: l'immagine si aggiornava e la base no. E' la forma piu' pura del difetto gia'
> pagato tre volte — *una base non marcisce quando la si scrive, marcisce quando si scrive
> altrove*. Ora il blocco di fusione e' incondizionato: **se la misura c'e', si scrive.**

**Cancello**: rimisurate tutte e 50 le pagine col protocollo nuovo — **210 righe, 0 mosse**
oltre alle 4 di `bacheca-messaggio`. Cioe' il canale unico non ha cambiato nulla, e nessun'altra
pagina dipendeva dalla rete.

## `gamma` chiusa a Σ 0 (22/08) — lo slot che nasce senza auto-layout, e il catalogo con una voce per tre asset

Trentacinquesima schermata: **5072 · 3604 · 3813 · 3815**, il kit al pixel alle quattro bande,
da Σ 2373. Diff a blocchi 8×8 **26,49 / 21,09 / 18,35 / 16,07 % → 13,69 / 10,97 / 8,64 /
8,22 %**, con le **200 altezze identiche alla cifra prima e dopo il giro visivo**. Dettaglio
in [`scratchpad/schermata-gamma.md`](scratchpad/schermata-gamma.md).

> **`createSlot()` restituisce un nodo con `layoutMode: NONE`, e un nodo senza auto-layout non
> hugga.** Non è un limite del tipo SLOT — l'errore lo dice per esteso (*«HUG can only be set
> on auto-layout frames»*) e nel file esistono già slot in `HUG` (quello di `button-group`).
> *Quando una regola che hai scritto tu contraddice un nodo che è già nel file, ha ragione il
> nodo.*

> **`layoutMode` su uno SLOT d'istanza è un no-op silenzioso; il PADDING no.** Il layout dello
> slot si scrive sulle **main** (accendendo e rispegnendo `visible` attorno alla scrittura,
> perché su un nodo invisibile anche quella sarebbe un no-op), il padding sull'istanza. Il
> discriminante non è il nodo, è la proprietà: si aggiunge alla lista con `min-size`,
> `stack-positioning`, `relative-transform` e `resize()`.

> **Le scritture di RANGE non invalidano i fratelli; quelle di property e di `characters` sì.**
> Otto grassetti e sedici range di link sono passati in una chiamata per banda; le etichette
> dei bottoni hanno chiesto **una scrittura per sottoalbero indipendente per giro** — e non
> basta ricamminare: nemmeno un percorso di **indici** ri-risolto con `getNodeByIdAsync` a ogni
> livello sopravvive alla prima scrittura, perché `getNodeByIdAsync(SET)` restituisce comunque
> un albero in cache. La forma che regge è: una scrittura per variante, ripetuta finché il
> conteggio dei pendenti va a zero.

> **La page `Asset` aveva UNA scheda per TRE asset.** `content-abstract-01` esiste in
> `generic/` (24 usi), `postemobile/` (3) e `postepay/` (3) con **fotografie diverse**, e la
> scheda unica — senza cartella nel nome — conteneva la postemobile; `gamma` dipingeva la
> generic e il kit vuole la postepay. Il discriminante è la **misura** (580×470 contro
> 526×526), confermata dallo screenshot della scheda. È la regola del 20/08 — *la cartella fa
> parte dell'identità dell'asset* — vista dal lato del catalogo invece che del consumatore: qui
> non era un consumatore a sbagliare asset, era il catalogo a non poter distinguere. ⚠ Voce
> aperta: censire tutte le schede della page `Asset` per lo stesso difetto.

> **Un tetto di profondità è un filtro che non si dichiara, per la seconda volta.** Avevo
> scritto «non esiste nessuna famiglia `level` o `range` in tutto il file»: la mia ricerca
> aveva `if (d > 3) return` e i due componenti stanno a profondità 5 su Containment. Non ha
> fallito, ha risposto «niente» — come il `depth=6` del censimento Code Connect del 19/08. E la
> famiglia ce l'aveva già in un'altra variante: `advantage-detail-spec/contenitore` ha
> `type=level`, coi padding giusti.

> **Il difetto che chiudeva la card 4 non era nel corpo che stavo costruendo: era una riga
> residua.** A xs e sm la `row` del `.btn-container` conteneva ancora il `contenitore` del
> modello vecchio affiancato ai bottoni, e valeva **+78 / +86**; a md e lg quella riga era già
> solo il bottone. *L'incoerenza fra bande della stessa pagina è un rilevatore che non chiede
> il kit.*

> **Uno scarto visto in un ritaglio ridotto non è una misura, di nuovo.** Le fotografie delle
> card sembravano più zoomate in Figma; misurato, il nodo 743×285 sta a **x = −178** dentro un
> wrap da 388 e il kit mette l'`<img>` a **−177,5**. Mezzo pixel.

**Fatti del kit da non ri-derivare** (`cards-detailed-bg-03`, DOM × 4 larghezze): il corpo è
`col-sm-12 (p)` **56 · 56 · 32 · 32** (48/24 di testo + gli 8 del `margin-bottom` del `<p>`) +
`.row.mt-2` **160 · 158 · 138 · 120**, dentro cui `advantage-specs` vale **94 · 106 · 86 · 86**
(box + `mb-3`/`mb-sm-2`) e la colonna della nota **66 · 52 · 52 · 34** (`mt-1`/`mt-sm-2` + testo
+ 8). Il box `advantage-detail-spec-boxed` ha padding **4/4 a xs**, **16/4 da sm**
(`core.css:11629`, `:13118`) — in Figma 5 e 17, perché il bordo di 1px entra nella scatola — e
i tre si **pareggiano in altezza** (`flex: 1 1 0`), che in Figma è `FILL` verticale **sui più
bassi** e `HUG` sul più alto. Il primario delle card e dell'hero è `.btn-primary` **senza
icona**; il secondario è `.btn-default` con `001b-arrow-forward-m`; lo `.show-more` porta
`019a-plus-m`. E `.content-heading` nuda è **`text-align: center` a xs** (`core.css:12874`).

## `assistenza-chiamaci` chiusa a Σ 0 (23/08) — slot ricco, booleano opzionale e colonne che collassano

Trentasettesima schermata: **3726 · 2935 · 3183 · 3199**, da Σ 1665 a **0**.
Dump globale **200/200**, zero monche, stantie e sbordamenti; diff a blocchi
8×8 **6,73 / 6,16 / 8,35 / 7,36 %**. Diario in
[`scratchpad/schermata-assistenza-chiamaci.md`](scratchpad/schermata-assistenza-chiamaci.md).

> **Un accordion aperto non richiede una nuova variante se la variante ha già uno SLOT.**
> Il placeholder del primo item valeva 24 px, ma il kit chiedeva un corpo ricco responsive da
> 488 · 272 · 272 · 224. Creato un solo `.building-blocks/accordion/rich-body` con paragrafi e
> due `list/item` check, poi inserito nello SLOT `Content`: i pannelli diventano 562 · 346 ·
> 346 · 298 senza duplicare il set accordion.

> **La BOOLEAN va sul ramo che esiste solo in quella casistica.** In `Card/call/default` gli
> 8 px mancanti da sm in su appartenevano al secondo contatto, non alla card: il portatore è
> il ramo governato da `has second contact`. Una correzione sulla card intera avrebbe mosso
> anche le istanze a contatto singolo.

> **Quando Bootstrap collassa le colonne, il difetto non è l'altezza del pill ma il suo asse.**
> A xs il media object restava `HORIZONTAL` in due colonne da 166 px: le label andavano a capo
> e il pill usciva 51 px più corto. `VERTICAL` + `FILL` + gap 16 produce 83 + 16 + 96 = 195,
> cioè il DOM voce per voce; nessun clamp e nessun padding compensatorio.

> **Un asset swap conserva il canvas dello slot, non necessariamente la misura visibile del
> raster.** Il carrier comune 200×128 con fill `FIT` rende l'assistenza 181×128 e l'online
> 200×120. È il modo stabile per due asset editoriali con rapporti diversi dentro la stessa
> property `INSTANCE_SWAP`.

## `a02` chiusa a Σ 0 (23/08) — contenuto sbagliato quasi isometrico e cardinalità del consumer

Trentottesima schermata: **2475 · 2125 · 2451,1875 · 2412**, da Σ 1530 a **0**.
Dump globale **200/200**, zero monche, stantie e sbordamenti; checksum
**557.832,3888**. Dettaglio in
[`scratchpad/schermata-a02.md`](scratchpad/schermata-a02.md).

> **Un'intera sezione può mancare con un delta piccolo se al suo posto c'è una scatola quasi
> isometrica.** `a02` saltava visivamente «Scegli l'opzione», ma il consumer di «L'offerta»
> occupava 962/652/596/618 px: la pagina non denunciava il buco con mille pixel di delta. La
> diagnosi è venuta dall'albero e dall'affiancamento, non dalla somma.

> **Riusare il blocco non significa ereditarne la cardinalità demo.** La composizione
> `slick-h-scroll` di `scheda-default` aveva 11 card nel catalogo; il markup `a02` ne dichiara
> quattro. Clonato il tier riusabile, il consumer è stato ridotto a 4 card e puntini
> 4/2/2/2, lasciando intatti `Card/comparison/default`, frecce e offer box.

> **Il margine fra due `.content` si conta una volta.** Il wrapper riusato portava
> 16/24/32/32 px nel proprio `paddingBottom`, ma il blocco successivo rappresentava già la
> separazione della cascata. Togliere quel solo contributo sull'istanza ha chiuso esattamente
> le quattro bande; nessun clamp e nessuna modifica della main `layout/content`.

> **Un `<del>` su due righe è una proprietà del ramo condiviso.** La variante
> `previous-offer` barrava `4€` ma il carrier annidato della Card azzerava la decorazione su
> «al mese». Corretto l'override dentro la main `Card/comparison/default`, non le 16 istanze.

## `hub-scheda` chiusa a Σ 0 (23/08) — famiglia mancante, video booleani e visibilità header

Trentanovesima schermata: **2984,5 · 3314,5 · 3296,9688 · 3508,5**, da
Σ 1483,4688 a **0**. Dump globale **200/200**, zero monche, stantie e
sbordamenti; checksum **559.170,8576**. Dettaglio in
[`scratchpad/schermata-hub-scheda.md`](scratchpad/schermata-hub-scheda.md).

> **Un segnaposto nominato «nessuna famiglia Figma» non va stirato fino al numero.** L'hero
> da 116/124/132/132 rappresentava un carosello double da 412/724,75/415,5/415,5: creata
> `hero/content-double`, con quattro varianti e le property editoriali. Il fotogramma statico
> del GIF è una rappresentazione documentata dello stato runtime, non un asset inventato.

> **Play e controlli sono presenze ortogonali, quindi BOOLEAN sulla main.** `Embed/Video`
> espone `show-play=true` e `show-controls=false` per default. Il consumer YouTube eredita;
> il video base inverte i due valori. Nessuna seconda famiglia e nessun override strutturale.

> **Una classe `col-md-*` non restringe a sm.** La colonna editoriale da 596 px era una
> lettura anticipata del breakpoint: il kit resta a 720 fino a md. La stessa diagnosi vale
> per il video, che segue il 16:9 della larghezza effettiva e non una quota fissa di 360 px.

> **Nascondere un'azione non significa rimuovere il suo frame di bilanciamento.** L'audit di
> landing, premium e PosteID conferma che `show-menu`, `show-search`, `show-assistance` e le
> variabili `Responsive` bastano. I frame laterali restano vivi e si spengono solo i loro
> contenuti, così il logo rimane centrato. Il drawer assistenza può restare montato e chiuso:
> trigger e presenza del pannello sono stati diversi. Dettaglio in
> [`scratchpad/visibilita-header-landing-iniziative.md`](scratchpad/visibilita-header-landing-iniziative.md).

## I gusci vuoti: 138 riempiti, e la classe si chiude (26/08)

Un **guscio vuoto** e' un `FRAME` visibile, senza figli, senza fill e senza stroke, piu' grande di
8x8: il posto di un bottone o di un link che nessuno ha mai messo. Ha **gia' la scatola giusta** —
per questo le 200 altezze non lo vedono, il diff a blocchi quasi (non c'e' inchiostro da
confrontare) e le fasce per niente. Censimento, prove e diario in
[`scratchpad/censimento-gusci-vuoti.md`](scratchpad/censimento-gusci-vuoti.md).

**Conto finale: 138 nodi riempiti in nove passi, 200 frame su 200 senza residui, e il checksum
delle altezze fermo a 557.250,8827 — identico alla cifra a ogni passo.** Ogni larghezza entro
0,6px dal kit. E' la direttiva del 19/08 in forma di conto: *attenzione alle cose che sfuggono
alle misure ma non a una comparazione visiva accurata.*

> **Un rifiuto di `insertChild` e' una diagnosi, non un ostacolo.** *«New parent is an instance
> or is inside of an instance»* sui tre `button/text/on-concept` di `home` diceva che quei gusci
> non erano contenuto di pagina: stavano nelle **main** di `trendy/single` e `trendy/stretch`, e
> il censimento per pagina li vedeva **attraverso** l'istanza. Cercati nel set, erano su tutte e
> dieci le varianti: una correzione sola. ⚠ E il rifiuto ha annullato l'intera chiamata — che
> riempiva anche gli otto gusci di `home` — facendoli sembrare falliti per una ragione loro.
> *Un errore in fondo a uno script transazionale non e' un errore di cio' che sta in fondo.*

> **Un guscio puo' essere PORTANTE, e allora riempirlo bene sposta cio' che gli sta intorno.** La
> freccia d'azione del tile di `bacheca` stava in un frame **30x30** — la misura di
> `button/icon/on-light Size=xs` — dove il kit da' **24x24**
> (`.btn.btn-xs.btn-default.btn-link.m-0`). Messa l'icona vera, la scatola e' scesa a 24 e il
> glifo si e' alzato di 3px: `component/tile/row/actions-padding-top` valeva **6,64 / 19,81**,
> cioe' i **9,64 / 22,81** misurati dal DOM **meno la centratura del 24 dentro il 30**. Il
> compenso non era scritto da nessuna parte, e la descrizione del token dichiarava i valori del
> kit — cioe' mentiva sul proprio contenuto. Ritarato, con la ragione in descrizione; consumatori
> verificati **prima**: solo gli 8 slot di `bacheca`.

> **Il markup dice quale span esiste, il DOM quale si vede.** Il bottone `show-details` di
> `myposte-index` contiene «Mostra saldo» (`data-obj="collapsed"`) e «Nascondi saldo»
> (`data-obj="in"`); leggendo il file dall'alto si prende il primo, che al render misura **0x0**.
> Il visibile e' il secondo, **146,75**, con l'occhio **chiuso** (`016a-visibility-off-m`). *La
> regola dell'ancora vale sugli stati come sulle classi* — e la stessa struttura a due span sta
> su `gamma`, `glossario`, `documentale` e `cerca-risultati`, dove pero' la classe `collapsed` c'e'
> e a rendere e' il primo.

> **Due falsi positivi nuovi si sono dichiarati con la stessa prova, e non e' il kit: e' la banda
> che il nodo SALTA.** `left` (18 nodi, il gruppo di sinistra dell'header che resta vuoto per
> centrare il marchio) e `col` (3, il distanziatore che da' meta' pannello al trendy) **mancano
> entrambi a xs** — esattamente dove il modello non li chiede (`show-left-group` e' `false`, e la
> colonna passa a `col-xs-12`). Un guscio per dimenticanza c'e' a tutte e quattro le bande, perche'
> nasce da una composizione ripetuta. *La partizione per banda discrimina senza aprire il CSS.*

> **Una `componentKey` costava 15k token e adesso costa un `grep`.** `search_design_system`
> restituisce, accanto al componente, decine di variabili e stili non richiesti. La library icone
> espone tutto in una chiamata REST (`GET /v1/files/:key/components`, **2932 componenti**): ora
> sta in `scratchpad/ciclo-schermate/chiavi-icone.tsv` e si interroga con
> `tools/gate/chiavi_icone.py <pezzo di nome>` (`--rifai` per ricaricare). E' un **cache**: chi non
> trova un nome ricarica, non conclude che l'icona non esista.

> **Lo slug del ciclo non e' il nome del file.** `a02` sta in
> `pages/posteit/scheda-concept-a02-elenco-np.shtml`, e la mappa e' `scratchpad/pagine.tsv`.
> Cercare `a02.shtml` non trova niente e **non fallisce**: si conclude che la pagina non esista.

⚠ **Il predicato ora risponde vuoto, e non vuol dire che non ci siano piu' segnaposto.** Restano
fuori per costruzione i nodi con un fill o uno stroke, quelli sotto 8x8, quelli **invisibili** e le
quattro classi dichiarate. *Un censimento chiuso e' la fine di quella domanda, non della ricerca.*

## Un default sbagliato lo denuncia chi lo sovrascrive (26/08, le chip)

Commento dell'utente: *«le icone qui sono da togliere?»*, pin sull'icona guida di
`.atom/button-group/chip/single`. **No**: il kit ce l'ha e lo showcase la nomina — «Radio
switch» / «Radio switch **with icon**», «Checkbox switch» / «Checkbox switch **with icon**»
(`pills-light-genericform-otherelements.html`). Il BOOLEAN `Has icon` è il carrier giusto.
Sbagliato era tutto il resto. Dettaglio in
[`scratchpad/bottoni-fondo-scuro-e-chip.md`](scratchpad/bottoni-fondo-scuro-e-chip.md).

Fatti del kit da non ri-derivare (`core.css:5843-5911`, **niente varia col breakpoint**):
altezza **35,02**, padding **2/20**, raggio **30**, bordo 1px `#0047BB`, testo
**14/29,008 peso 600**; icona guida **24×24 con `margin-right: 8`**, fill uguale al colore
dell'etichetta; `.switch-round` = `min-width: 2.19rem`, padding 2, testo centrato, nessuna
icona. E la sostituzione che il modello non aveva: spuntando un **checkbox** il kit
**spegne** l'icona guida (`:5908`) e mette il ✓ al suo posto —
`padding-left: calc(3.5rem − .5px)` = **55,5** = 20 di padding + 24 di ✓ + **11,5** di gap.

> **Quando ogni consumatore corretto sovrascrive la stessa cosa, l'override non è una scelta
> editoriale: è la firma di una main sbagliata.** `Has icon` era `true` di default e **125
> consumatori su 125** lo scrivevano a `false`. Il difetto non è che qualcuno sbagliasse: è
> che ogni consumatore nuovo nasceva con un'icona che il kit non ha.

> **Il difetto che si VEDEVA era il glifo, non la presenza.** L'icona guida era
> `010a-check-m`, cioè lo stesso disegno del `:checked` del checkbox: su una chip
> `Selected=true` si legge come «il radio ha il flag», e sul radio il kit non lo inietta mai
> (`:5884`, scopata a `input[type=checkbox]`). I portatori erano **due e in disaccordo** — la
> property diceva `000a-placeholder-c`, il nodo portava uno `swapComponent` sul check, e
> vince il nodo. È la trappola della X dell'header, di nuovo.

> **Il selettore per nome trova oggetti diversi in famiglie gemelle — terza volta in questa
> sessione.** Cercando un nodo chiamato `icon`, il censimento ha concluso che `multiple`
> avesse una property **orfana**: falso, il nodo c'è e si chiama come l'icona
> (`dettaglio/062a-my-location-m`). L'unica cosa vera di quella diagnosi — che su
> `Checked=true` il nodo manca — non era un difetto ma **il kit**.

## «On light» non è una famiglia: è un tema (26/08, i bottoni su fondo scuro)

Commento dell'utente: *«rivedere questa cosa dei bottoni su sfondo scuro… anche le categorie
/on-light che poi hanno mode dark… non è chiaro»*. Il **meccanismo era già giusto**, il
**nome** dice il falso, e il **ripple** era sbagliato in due famiglie su tre. Cancello: 200
altezze a **557.152,8827 prima e dopo ogni passo**.

**Il kit non ha classi «on light» e «on dark»**: ha le **stesse** classi
(`.btn-primary` · `.btn-secondary` · `.btn-default`) la cui vernice la commuta un **antenato**
`.mode-light` / `.mode-dark` (`core.css:10069-10086`) — cioè esattamente un tema, che è
quello che la collection `Theme` modella. La prova è una riga della stessa pagina: su
`landing` a 1334 `btn btn-responsive btn-primary` rende `#FFF` su `#0047BB` fuori e
**`#0047BB` su `#FFF`** dentro `.mode-dark`. Stessa classe, due antenati, unica variabile — e
Figma con `Theme=dark` **combacia**.

Contratto completo, e due cose che il modello non aveva: in scuro **hover e active di primary
e secondary tornano al fondo `#4270E4`** con testo bianco (la regola `.mode-dark` tocca solo
`color` e `box-shadow`, il fondo resta quello di `.btn-*:hover`, `:10146-10157`), e
`.btn-default` in scuro **acquista** un bordo bianco su hover/focus/active (`:10260-10275`).

**Il ripple** (`core.css:712-752`, iniettato da `poste-it.js:560-594` su `mouseup`): anello
140×140, bordo 20, `opacity: 0` a riposo. `.ripple` base è **`#FFF` a entrambi i temi**;
**solo** `.btn-default > .ripple` vale `#4270E4`, che diventa `#5D5E61` dentro
`.concept-b`/`.panel-cards-trendy` non scuri e `#FFF` sotto `.mode-dark`. Il JS lo esclude da
`.btn-cta`, `.btn-link`, `.back-side-panel`, `[disabled]`, `[readonly]`.

> **L'incoerenza fra fratelli ha nominato il difetto senza il kit, e il kit ha detto quale dei
> due era giusto — era quello che sembrava l'eccezione.** Dentro `button/default`, sei
> varianti `secondary` portavano `#4270E4` e sei `primary` `#FFFFFF`. Il valore corretto è il
> **bianco**, cioè quello di minoranza.

> **Il modello era già corretto sulla PRESENZA, e nessuno l'aveva scritto.** Nessun ripple
> sulle `State=disabled`, nessuno su `link/default`, nessuno su `button/icon`: sono
> esattamente le esclusioni del JS. Una coincidenza fra modello e kit che non sta in nessuna
> descrizione è indistinguibile da una coincidenza — e il primo che «pulisce» la rompe.

Creata `Theme · component/button/ripple` (`#4270E4` chiaro / `#FFF` scuro). **Non eseguito**,
e proposto nel thread: togliere `/on-light` ai due set. Non cambia gli id — istanze e template
Code Connect legano per `url=` — ma cascata su **~20 file di `code-connect/`** col vecchio nome
nel percorso, e lasciarli farebbe divergere i due vocabolari, che è il difetto che si sta
correggendo. È una decisione di vocabolario del design system.

> **`button/text/on-concept` non è un tema e va tenuta separata**: la sua ancora è
> `.concept-b:not(.mode-dark) .btn-default` (`:10064`), cioè il ramo **non scuro** dentro
> concept-b — un antenato, non una modalità di colore. Per questo il suo ripple è `#5D5E61`
> **costante**.

## Quando ogni consumatore SUBISCE la stessa cosa (26/08, `assistenza-home` Σ 300,87 → 1,57)

Trentaseiesima schermata: **4619,30 · 4569,65 · 4100,10 · 3924,10** contro il kit
4618,28 · 4570 · 4100 · 3924; quattro blocchi su sei a delta 0, diff a blocchi
**14,46 / 10,82 / 9,72 / 7,82 %**, e il cancello visivo eseguito alle quattro bande.
Dettaglio in [`scratchpad/schermata-assistenza-home.md`](scratchpad/schermata-assistenza-home.md).

La scomposizione a due livelli ha ridotto tutto a **due cause**, e nessuna era di questa
pagina: header e footer combaciavano al pixel, e dei sei blocchi `content-main` ne spiegava
il **100 %** (+80 / +48 / +152 / +32).

> **Quando ogni consumatore SUBISCE la stessa cosa, il difetto è del main — ed è il gemello
> del caso in cui ogni consumatore la SOVRASCRIVE.** Lo SLOT `Bottoni` di `simple/default`
> mostrava i **due bottoni di default ereditati** (`Label Text = «Button»`, `Size = default`,
> con icona) dove il kit dà **un solo `.btn.btn-xs.btn-primary` senza icona`. Censite **72
> istanze su 4 pagine** camminando i 200 frame: **una firma sola**, identica su tutte e 72 —
> nessuno aveva mai autorato lo slot. Su `Card/picture` erano 88 su 88 a *sovrascrivere*; qui
> 72 su 72 a *subire*. Le due firme sono opposte e vogliono la stessa conclusione.

> **E i quattro consumatori vogliono quattro CTA diverse**, il che conferma lo slot come
> carrier e mette il contenuto in pagina: `assistenza-home` un `.btn-xs.btn-primary`;
> `glossario` **nessuna**; `profilo` un `.btn-xs.btn-default.btn-link` con la freccia;
> `cerca-mappa-risultati` **due**. Ciò che accomuna tutti e quattro è **`.btn-xs`**, e quello
> è il default giusto: le altre tre pagine si sono mosse **verso** il kit senza toccarle
> (`cerca-mappa-risultati` 239,94 → 79,94, `profilo` 140 → 60, `glossario` 416,62 → 320,62).
> L'aritmetica lo diceva prima di scrivere: card +16 a xs·sm·lg e +76 a md, righe 5 · 3 · 2 · 2.

> ⚠ **La correzione sulla main non ha mosso NIENTE finché non si è forzato il ricalcolo, e la
> geometria stantia stava SOPRA il nodo corretto.** L'istanza della card leggeva già 510 (il
> valore del kit) mentre la pagina diceva ancora 3949,10. La leva è un tocco in **sola lettura**
> di `absoluteBoundingBox` su tutto il sottoalbero (16 livelli): il round-trip di
> `primaryAxisSizingMode` è una **scrittura**, e scrivere dentro un'istanza annidata rigenera
> gli id dei fratelli — la prima corsa è morta a metà camminata con «Node with id … not found».

**Fatti del kit da non ri-derivare.** `.btn-container-xs-left .btn { float: left }`
(`core.css:12751`, dentro `@media (max-width:767px)`) **vince** sul `text-align: center` del
contenitore: `btn-container-xs-left btn-container-center` è **sinistra a xs e centro da sm**.
Il `.btn-container` di `.abstract-advantage` porta `mt-3 mt-md-4`, cioè 16·16·24·24 di utility
**più** gli 8 del `margin-top` del `.btn` → `paddingTop` 24·24·**32·32**. E il primo
`.content-wrap` di un `.content-multiwrap` con `class="… sr-only"` porta il **`margin: -1px`**
di Bootstrap ed **è in flusso**, perché `.content-wrap { position: relative }` batte l'`absolute`
di `.sr-only`: il blocco comincia 1px prima del previsto, a tutte e quattro le bande.

> **`.sr-only` con `position: relative` non è invisibile al layout: è invisibile e basta.** Un
> elemento nascosto ai vedenti che **occupa 32px di flusso e ne toglie 1** è il tipo di dettaglio
> che nessuno cerca, perché il nome dice «non si vede». In auto-layout il portatore è il
> `paddingBottom` del blocco **precedente**, che si accorcia di altrettanto — la ricetta già usata
> per il `margin-top: -32` di `.content-multiwrap`.

> **Un letterale per banda esprime qualunque rampa e non ha nessun cancello.** I quattro
> `paddingTop` del `btn-container` erano 24·24·24·24: giusti a xs e sm (16+8) e sbagliati a md e
> lg, dove l'utility passa a `mt-md-4`. Chi li ha scritti ha copiato il valore di sm senza
> aggiungere l'utility nuova, ed è la stessa classe già nominata il 19/08 sui `.btn-container`.

### Il cancello visivo: sei difetti, checksum invariato alla cifra

**556.516,8827 prima e dopo l'intero giro**, mentre si correggevano 24 titoli, 4 etichette di
CTA, 20 etichette di bottone, 20 allineamenti e 20 coppie di virgolette.

> **Un `btn-container` con DUE utility di allineamento non è centrato né a sinistra: è l'uno e
> poi l'altro.** Avevo centrato tutte e quattro le bande e il diff a xs è **salito** da 14,58 a
> 17,03: *la correzione giusta a metà è una regressione*, e la misura che lo dice è la posizione
> del bottone (x=29 in un container 29..385 a 414; 126,77 in 49..347 a 768).

> **Un carattere non è un dettaglio tipografico quando lo sceglie il browser.** Il kit scrive
> `<q>…</q>` **senza virgolette**: le mette il rasterizzatore secondo la lingua del documento, e
> in italiano sono i **caporali** `«»`. Figma aveva le doppie alte (U+201C/U+201D), cioè quello
> che si ottiene copiando il testo *reso* altrove o scrivendolo a mano.

> **Prima di archiviare una banda come «antialiasing», misurala.** L'header aveva picco 101,7
> e sembrava un difetto: righe e colonne d'inchiostro sono **identiche** (9..47 e 43..48 in
> entrambi). E i chip delle FAQ *sembravano* più leggeri in Figma: le larghezze sono
> 265 · 566 · 419 … contro 264,88 · 565,5 · 418,88 del kit — un font più leggero darebbe scatole
> più strette, quindi il peso è quello giusto.

## Il grigio deliberato, e il gradino della cascata che non andava salito (26/08)

Rilievo dell'utente: **«il logo crescere sostenibili è stato volutamente "censurato" perché
deprecato»**. Il rettangolo grigio 152×49 nel footer di tutte e 50 le pagine **non è un
segnaposto da colmare**: è una decisione. Ripristinato, con la ragione scritta nel nome dei
sei nodi e nella descrizione del set `Footer`; `SEGNALAZIONE-LIBRARY.md` §2 chiusa.

> **Un valore deliberato che non si dichiara viene ripristinato dal primo cancello che
> passa** — la regola era già scritta qui (per il taglio di `menu`) e me l'ha applicata
> addosso il cancello visivo. Ha letto il grigio come un buco di libreria, ha percorso la
> **cascata degli asset** fino al terzo gradino (non in library sui 2932 componenti, non
> nella page `Asset` → aggiungilo), caricato l'`@2x`, creato il componente e sostituito i sei
> segnaposto. Tutto corretto per procedura, e sbagliato. **La cascata degli asset presuppone
> che l'assenza sia un buco**: non ha un gradino zero che chieda «e se fosse voluta?».

> **La parola nel nome del nodo decideva l'esito.** Diceva «SEGNAPOSTO», che è esattamente il
> termine che *invita* a colmarlo — è il vocabolario di una classe di difetti aperti. Mancava
> «deprecato», cioè l'unica parola che avrebbe fermato la cascata. *Quando si dichiara un
> valore deliberato, la dichiarazione deve nominare la DECISIONE, non lo stato.*

⚠ **Difetto del kit trovato di passaggio, da segnalare e non da modellare**: i due file
dell'`srcset` portano **due claim diversi** — `crescere-sostenibili.png` (1x) dice «Per un
2030 **a zero emissioni**», `crescere-sostenibili@2x.png` dice «Per un 2030 **carbon
neutral**». A densità 2 il kit serve una versione vecchia del marchio. Si è visto solo perché
questo progetto porta in Figma sempre l'**@2x**: il render a densità 1 non lo mostra.

## A xs la `h2` di `main-pills` è centrata, e l'allineamento si misura per INTESTAZIONE (26/08)

`.main-pills h2, .main-pills .h2 { text-align: center }` dentro `@media (max-width:767px)`
(`core.css:13375`), con l'eccezione `.area-heading`, che resta a sinistra (`:13379`).

Il censimento Figma ne ha accusate **33 a xs**, e una passata in blocco ne avrebbe rotte
parecchie: sono **9** i difetti veri. A discriminare non è la famiglia, è **la singola
intestazione** — misurata sul DOM a 414, pagina per pagina:

- `.text-left`, `.area-heading`, `h3` → il kit le lascia **a sinistra**, e Figma era già giusto
  (`cerca-spedizioni` ×5, `bacheca-messaggio`, `form-privacy` ×2, `profilo`);
- `landing`, `premium`, `home`, `assistenza-chiamaci` hanno `h2` **center e left nella stessa
  pagina**: lì serve un join per nodo, non una passata — lasciate aperte;
- corrette le nove verificate: `cerca`, `cerca-risultati`, `cerca-spedizioni` ×2, `gamma`,
  `hub-scheda` ×4. **200 altezze ferme alla cifra**: un allineamento non muove la scatola.

> **Un censimento che accusa un terzo della popolazione sta descrivendo il suo predicato, non
> il file** — già scritto qui l'08/08 sulla fedbar, e ripagato: il mio predicato era «TEXT il
> cui nome contiene h2/heading/title», e prendeva i titoli delle card, i `document-title` e le
> `.area-heading`. Il valore del censimento non è stato trovare i 33, è stato ridurli a 9.

## Il filetto non è un fratello, e il compensatore era una colonna (26/08, `assistenza-chiamaci`)

Secondo giro sulla schermata: **Σ 0** (3726 · 2935 · 3183 · 3199, il kit al pixel) e diff a
blocchi 8×8 da **11,92 / — / 8,47 / 8,54 %** a **11,75 / 9,25 / 8,36 / 7,96 %**, con il
**checksum delle 200 altezze fermo a 556.492,8827 prima e dopo ognuna delle sei
correzioni**. Nessuna era visibile a un cancello numerico; le ha nominate tutte
l'affiancamento a scala 1. Dettaglio in
[`scratchpad/schermata-assistenza-chiamaci.md`](scratchpad/schermata-assistenza-chiamaci.md).

> **Con `scaleMode: FIT` una scatola sola serve due asset di rapporto diverso, ciascuno alla
> sua misura naturale.** Avevo aperto il giro convinto che servissero due scatole — 181×128 e
> 200×120 — perché due asset con proporzioni diverse condividono **un solo nodo** che le
> pagine scambiano, e la scatola non può seguire lo swap. È falso: `FIT` letterboxa, quindi
> l'inchiostro esce esatto per costruzione, ed è anche il modello del kit (`img-responsive` a
> dimensione naturale dentro un `.obj-wrap` `justify-content-center align-items-center`). *A
> essere sbagliato non era mai stato il nodo dell'immagine: era il contenitore.*

> **Una colonna `FIXED` al valore giusto è il compensatore perfetto, e si smaschera
> sciogliendola.** La colonna dell'illustrazione era `sizV: FIXED 144`, cioè esattamente
> l'altezza che il kit dà a `cards-default-call-01` — e in quella card *dettava* la riga,
> nascondendo che la colonna di TESTO era 8 corta. Nella card gemella, dove il testo è più
> alto, lo stesso `FIXED` inchiodava l'illustrazione **62px sopra** il punto del kit. Portata
> a `FILL` + `CENTER` (che è ciò che il kit fa: `.obj-wrap` è alto quanto la riga), la card
> è **scesa** a 186 — e quel calo era la misura che ricominciava a dire la verità.

> **Gli 8 mancanti erano già modellati sul fratello.** Il `<p>` di `.cards-content` porta un
> `margin-bottom: 8` che **esce** dalla `col-sm-8` (galleggia, quindi è un BFC) e la porta a
> 92: in Figma la **riga 2** aveva il `paddingBottom: 8`, la riga 1 no. *L'incoerenza fra
> fratelli dentro lo stesso componente ha trovato il quinto difetto in una settimana, e
> nessuna volta ha avuto bisogno del kit per aprire il caso.*

> **Il gutter fra il contenuto e un filetto di colonna è 12, non 24.** In CSS `border-left` e
> `padding-left` stanno sullo **stesso** elemento: il filetto è al bordo del *padding box*
> della colonna, cioè a `contenuto + 12` (il `padding-right` della colonna che precede), e gli
> altri 12 stanno **dopo** il filetto. Modellato come frame fratello largo 12 con stroke
> `OUTSIDE`, il filetto usciva 12 a destra — misurato al pixel, kit 512 contro Figma 524.
> Rifatto con la ricetta già scritta per `a01` (**stroke sul lato, `INSIDE`,
> `strokesIncludedInLayout: true`, sul nodo che porta il padding**) più `itemSpacing: 12`
> sulla riga: dopo, 513 contro 512. Gli otto frame `border` portavano anche
> `minWidth = maxWidth = 12`, cioè il morsetto per l'ennesima volta.

> **Quarto morsetto, e la firma non cambia**: `minHeight: 154` senza ragione scritta sulla
> colonna di testo a lg — il valore giusto raggiunto per la strada sbagliata, che teneva in
> footer una somma di figli che faceva 146. Quando una geometria non si lascia scrivere e tutti
> i campi tornano, si chiedono `minWidth`/`maxWidth`/`minHeight`/`maxHeight` **per nome**:
> `overriddenFields` non li elenca, mai.

Fatti del kit da non ri-derivare. **`.border-sm-left` è dentro `@media (min-width: 768px)`**
(`core.css:2628` + `:2773`): a xs il filetto **non esiste**, e nemmeno il rientro di 12 che
gli stava accanto — le due `col-xs-12` sono impilate e allineate. Le due colonne della riga
contatto sono `col-sm-8 col-lg-9` e `col-sm-4 col-lg-3`, quindi **a lg lo split è 9/3**
(602,63 / 183,88 a 1200) e non 8/4: Figma dava 534/255, ~68px di differenza che nessuna
altezza poteva vedere perché a cambiare è una ripartizione orizzontale in una riga la cui
altezza la detta il testo. `.obj-wrap` **non ha nessuna regola CSS**: è un `div` nudo con le
utility flex, e la sua altezza viene dalla riga.

> **La `h2` di `main-pills` è centrata a xs, e la voce si chiude un nodo alla volta.**
> `core.css:13375`. Misurato dal DOM alle quattro larghezze: `h1.abstract-heading`,
> `h2.content-heading` e la `h2` dentro `.main-pills-wrap` sono tutte e tre **`center` a xs** e
> `start` da 768. Le prime due lo erano già; la terza no, ed è stata corretta **sul solo nodo
> di questa pagina** — che è esattamente ciò che la voce aperta chiedeva (*un join per nodo,
> non una passata*), perché nella stessa pagina convivono `h2` centrate e `h2` a sinistra e a
> discriminare è il breakpoint.

## Una referenza mancante vale 320px (26/08, `glossario` chiusa a Σ 0,62)

Σ **320,62 → 0,62** (+0,16 identico alle quattro bande, float), diff a blocchi
**13,87 / 8,92 / 8,81 / 8,44 %** (lg partiva da 11,93), 200 altezze `ok:true`. Dettaglio in
[`scratchpad/schermata-glossario.md`](scratchpad/schermata-glossario.md).

> **Il profilo del delta era già mezza diagnosi.** `+240,16 / +0,16 / +0,16 / +80,16`: due
> bande esatte e due no. Un difetto che c'è a tutte le bande e si vede a due sole è quasi
> sempre assorbito da un clamp o da un'equalizzazione — qui erano le card, che a sm e md il
> kit pareggia a un massimo di gruppo abbastanza alto da mangiarsi i 60px di troppo.

> **Una property che esiste, è impostata giusta e non pilota niente — quarta volta, e questa
> valeva 320 pixel.** `has CTA` su `simple/default` era `false` su tutte e 16 le istanze di
> `glossario` (che nel kit non ha CTA) e **nessun nodo la referenziava**: i
> `componentPropertyReferences` del `button-group/default` erano `{}` su tutte e quattro le
> varianti. Il pannello mostrava il valore giusto, chi lo aveva impostato non vedeva cambiare
> nulla, e ogni censimento sui valori confermava che era a posto. Si trova **solo**
> confrontando le property dichiarate con i riferimenti vivi, nodo per nodo.

> **Il censimento che autorizza la correzione non conta le istanze: conta chi chiede cosa.**
> 72 istanze vive su quattro consumatori — `assistenza-home` 20, `profilo` 20,
> `cerca-mappa-risultati` 16 (tutte `true`) e `glossario` 16 (tutte `false`) — e il kit
> concorda voce per voce. Da lì si sa **prima di scrivere** che il cablaggio tocca una pagina
> sola: le altre tre non si sono mosse di un pixel e il totale è calato di **esattamente
> 320**, cioè il Σ di `glossario`. E le card sono uscite ai valori del kit senza toccarle,
> comprese le quattro naturali diverse a xs dove `doEqualize` è spenta: *il modello era già
> giusto, mancava una referenza.*

> **Un `.row-space` che esce dal proprio contenitore non ha un nodo dove stare.** Il
> `<div class="row row-space row-fix row-group">` del `.tab-pane.active` porta un
> `margin-top` (16 a xs·sm, 24 da md) che **esce da `.tab-content`** — nessun padding, nessun
> bordo — e cade fra la striscia dei tab e le card. In Figma non c'era, e il totale tornava
> lo stesso: le card stavano **24px troppo in alto** con la pagina a delta 0. Si sposta come
> `paddingTop` della riga delle card, e in cambio la colonna perde il suo `paddingBottom` —
> nel kit il `mb-3` di `.tab-content` cade **fuori** dal box della `col-structure`, che
> infatti misura 8px meno del proprio contenuto.

> ⚠ **Aggiungere un padding a una riga `counterAxisSizingMode: FIXED` non la allunga: la
> schiaccia dentro.** A sm e md il totale è calato di 16 e 24 senza che niente fallisse. E
> portarla a `HUG` non basta, perché con **tutte** le card in `FILL` verticale niente
> definisce l'altezza della linea di un `WRAP`. Il modello fedele è quello che il kit
> **scrive davvero**: `doEqualize` mette un `min-height` pari al massimo del gruppo su ogni
> pannello. Card in `HUG` + `minHeight` e riga in `HUG` — totali esatti, card ai valori del
> kit, e nessuna scatola congelata.

**Residuo dichiarato, e ha un nome noto**: la striscia dei tab mostra **21 lettere invece di
22**. Le voci sono `HUG` e Figma arrotonda in su la scatola di ogni TEXT (53 · 53 · 54 contro
52,83 · 52,42 · 53,64 del kit): su 22 voci l'arrotondamento accumula ~7px e la `V` non entra
più nel ritaglio. È il pavimento già dichiarato per la paginazione, e si chiuderebbe solo con
26 larghezze fisse frazionarie per banda.

## Un asse che nessuno usava, e i riferimenti che gli mancavano (26/08, `bacheca`)

Σ **252,48 → 0,48**, diff a blocchi **12,09 / 7,64 / 7,62 / 5,90 %**, dump 200/200 `ok:true`
con la somma scesa di **252 esatti** — nessun'altra pagina mossa. Dettaglio in
[`scratchpad/schermata-bacheca.md`](scratchpad/schermata-bacheca.md).

> **Un delta che risparmia esattamente una banda è un elemento che a quella banda non c'è.**
> `-0 / +84,16 / +84,16 / +84,16`: l'hero portava un `button/default/on-light` (52 + 32 di
> gap = 84) che il kit non ha, e la variante xs non lo contiene affatto. Gli altri due
> fratelli dello stesso contenitore — `list-inline-basic` e `Search Container` — erano
> **già spenti sull'istanza**: era rimasto acceso solo lui. *Quando in un gruppo di nodi
> facoltativi tutti sono spenti tranne uno, la domanda non è se quello serva: è perché è
> sopravvissuto.*

> **Cambiare un asse ha scoperto che l'asse era mezzo cablato.** Portando i tre link della
> barra strumenti da `Icon Position=leading` a `trailing` — il kit scrive
> `<button>Etichetta <span class="icon ms-1">…` su tutte le bande — i glifi sono diventati
> **frecce**, mentre `componentProperties` continuava a dichiarare gli id giusti. Non era un
> reset: nelle due varianti **`trailing`** di `link/default` **nessun nodo referenziava
> `Icon Type`**, né `Focus Ring`; le due `leading` avevano tutti e tre i riferimenti. Sei
> referenze mancanti, e la firma è la stessa di `has CTA`: la property esiste, è impostata
> giusta, e non pilota niente. *L'incoerenza fra varianti sorelle si legge in una tabella e
> non chiede il kit.*

> **Il censimento dice in anticipo che il cablaggio è un no-op per gli altri.** Fra le
> istanze `trailing` vive, `assistenza-home`, `profilo` e `myposte-index` hanno tutte
> `Icon Type` uguale al **default** del set: per loro attivare la referenza non cambia
> niente. Solo `bacheca` chiedeva glifi diversi, ed è l'unica che si è mossa.

Fatti del kit da non ri-derivare: `.pagination-wrap` è `text-align: start` e la sua `ul` sta
al bordo del contenuto (`x = 24 · 42 · 97`) — **non centrata**; le icone dei `.btn-link`
della barra strumenti sono **in coda** con `ms-1` (4px); `#content-abstract` di `bacheca`
contiene **solo** la riga del breadcrumb e quella del titolo.

## Un padding che porta un margine solo su due (26/08, `serv-online-pagamenti` chiusa a Σ 0,05)

Delta `+0,05 / +0 / −8 / −8`, e il confronto delle **y** dei quattro blocchi lo riduce a una
causa in un passo: a md e lg tutto scivola di 8 **a partire dal primo blocco**, cioè l'hero è
8 corto e nient'altro diverge. Dettaglio in
[`scratchpad/schermata-serv-online-pagamenti.md`](scratchpad/schermata-serv-online-pagamenti.md).

> **Il `paddingTop` di un `.btn-container` porta DUE margini, e uno dei due è responsive.**
> Sono l'utility del contenitore *più* il `margin-top: 8` del `.btn`. Qui il DOM dà
> `margin-top` **16 a xs·sm e 24 da md**, quindi il portatore vale 24 · 24 · **32 · 32**;
> Figma ne aveva 24 a tutte e quattro, cioè giusto dove i due addendi facevano 24 per caso e
> sbagliato dove l'utility sale. *Un letterale per banda esprime qualunque rampa e non ha
> nessun cancello: il controllo è il join kit ⇄ Figma banda per banda.* (E l'altezza del
> container segue il `.btn`: 52 a xs·sm e **68** da md, perché il bottone passa da 36 a 52.)

> **Confronta le `y`, non le altezze, quando i due lati mettono i margini in posti diversi.**
> Figma ripiega il margine fra due blocchi nel `paddingBottom` del precedente, quindi le
> altezze di blocco non sono confrontabili; le `y` sì, e nominano subito **quale** blocco
> introduce lo scarto.

### Il nero puro del testo: la classe si richiude su tutti i 200 frame

Il cancello visivo ha trovato una sola differenza non-rasterizzazione, e non era di questa
schermata: il corpo dei paragrafi rendeva **`#000000` puro** dove il kit dà `#1A1C1E`
(campionato sui due PNG: `(26,28,30)` contro `(0,0,0)`). È la classe già chiusa in blocco il
20/08 su 617 TEXT — ne erano rimasti, e il censimento rifatto su tutti i 200 frame ne ha
trovati **~310 su 20 schermate**. Legati a `color/text/default` (alias di `color/black/10`),
con la guardia «un solo paint, SOLID, visibile, **non legato**».

- Verifica: **16.574 TEXT su 200 frame, zero residui**, e il totale delle 200 altezze si è
  mosso di **+16 esatti**, cioè i soli due `+8` di questa schermata. *Un colore non impagina*
  — ed è per questo che la classe sopravvive a ogni cancello numerico e ricompare.

> ⚠ **Una lista di nodi raccolta prima delle scritture si invalida anche scrivendo `fills`.**
> Scrivere dentro un'istanza annidata rigenera gli id dei fratelli, e il nodo raccolto non
> risponde più nemmeno a `.name` — l'errore arriva dal `catch` che prova a stamparne il nome.
> La forma che regge è **raccogliere gli id, poi ri-risolvere con `getNodeByIdAsync`
> immediatamente prima di ogni scrittura**, ri-verificando il predicato.

> ⚠ **E una `use_figma` andata in timeout aveva applicato quasi tutto**: dei ~150 bersagli
> della sua parte ne restavano 10. Il modo di saperlo non è indovinare né ri-eseguire alla
> cieca — è **ri-censire**, che è anche ciò che rende sicura una passata idempotente.

## Il contenuto di default di uno slot, e la campagna specchiata (26/08, `serv-online-spedizioni`)

Σ **192 → 0,02**, diff a blocchi **13,94 / 8,12 / 7,83 / 6,33 %** (lg partiva da 15,32),
somma delle 200 altezze scesa di **−192 esatti**. Dettaglio in
[`scratchpad/schermata-serv-online-spedizioni.md`](scratchpad/schermata-serv-online-spedizioni.md).

> **Confronta le `y` dei blocchi e il difetto si localizza in un passo.** `+64/+64/+32/+32`
> con i primi due blocchi al posto giusto e gli altri tre spostati dello stesso numero: la
> causa è **dentro il secondo blocco**, ed è una sola. Le altezze di blocco non lo dicono,
> perché i due lati mettono i margini in posti diversi.

> **Un `minHeight` giusto che non morde è la firma di un contenuto troppo alto.** Le card
> portavano `minHeight` 304 · 236 · 212 — esattamente i valori del kit, cioè il `min-height`
> che `doEqualize` scrive davvero — e rendevano 336 · 252 · 228. Il modello era corretto; a
> scavalcarlo era il contenuto. *Prima di ritarare un clamp, guarda se è il contenuto a
> superarlo.*

> **Il contenuto di default di uno slot è un difetto che nessun consumatore ha mai scelto.**
> Le 8 CTA per banda erano `Size=default` (52) con `Label Text: "Button"` — mai autorate —
> dove il kit dà due `.btn-xs` (36) con etichette proprie e l'icona solo sul secondo. È la
> stessa firma già vista su `Card/picture` (88 istanze che *sovrascrivono*) e su
> `simple/default` (72 che *subiscono*): qui nessuno aveva autorato, e il default costava
> +16 per card.

> **La prova controllata è costata una chiamata e ha smentito il rischio che stavo per
> pagare.** `banner-campaign` ha una property SLOT `Slide` **per variante** (otto), e la
> regola già scritta dice che `setProperties` su una variante con una property SLOT diversa
> **svuota lo slot**. Cambiando `position` lo slot è sopravvissuto col contenuto intatto, e
> la `campaign-slide` dentro ha seguito il `position` da sola. *Un limite documentato va
> verificato nel proprio caso prima di progettarci attorno.*

**Fatto del kit da non ri-derivare**: nelle classi `campaign-alfa-left` / `campaign-alfa-right`
il nome dice dove sta **l'immagine**, non il testo — `-right` mette
`.campaign-text-wrap { float: left }` (`core.css:6826`), quindi testo a sinistra e immagine a
destra. `pills-campaign-alfa-01` è `-left`, `-02` è `-right`. In Figma è la property
`position` di `banner-campaign`, e l'istanza era `left` su tutte e quattro le bande: **una
regione da 6047 blocchi** nel diff, e **zero pixel** di differenza in altezza.

## Prima di chiudere una schermata si leggono i commenti aperti (26/08)

Direttiva dell'utente. I commenti Figma non stanno nel Plugin API — solo nella REST — e ora
c'è **`tools/gate/commenti.py`** (`--aperti`, `--nodi`, `--json`; il token si passa in
ambiente, mai su file tracciato). Il pin dà `client_meta.node_id` + `node_offset`: per sapere
di *cosa* parla si proietta il punto e si prende il nodo più piccolo che lo contiene.
Stato al 26/08: **475 commenti**, 362 radici (**77 aperte**), 113 risposte.

> **Una mia risposta di quattro giorni fa era già superata dalle regole del progetto.** Il
> thread «img?» su `cerca-risultati` era stato chiuso con «è un buco di library dichiarato»;
> la **cascata degli asset** del 19/08 dice che se non è in library ma è nella page `Asset` si
> usa quella, e le schede c'erano. *Un thread aperto non è solo una domanda in sospeso: è una
> voce da ri-misurare contro le regole di oggi* — e sotto ce n'erano tre difetti veri.

## `cerca-risultati` chiusa a Σ 0 (26/08) — due meccanismi che davano lo stesso numero

**3839 · 2804 · 2970 · 2960**, il kit al pixel; blocchi 8×8 **15,60 / 12,06 / 8,97 / 9,02 %
→ 14,40 / 9,08 / 6,57 / 6,02 %**, col checksum delle 200 altezze **fermo a 555.640,8827
durante tutto il giro visivo**. Dettaglio in
[`scratchpad/schermata-cerca-risultati.md`](scratchpad/schermata-cerca-risultati.md).

> **Due meccanismi che danno lo stesso numero su una variante non sono lo stesso
> meccanismo.** Il kit sposta la foto delle detailed-bg con un `left` sul `<picture>` —
> **−10 a sm** (`core.css:13807`), **−3 a md** (`:14100`), **−6 a lg** (`:14361`), 0 a xs, e
> vale per *tutte* le card della famiglia. Figma lo otteneva con un vincolo **`CENTER`**: su
> `scala=1` (immagine 310 in colonne 291·304·298) la centratura dà proprio −9,5 / −3 / −6,
> cioè i valori del kit **per caso**; su `scala=stretch` (210 in 200) darebbe −5 e stava a 0.
> Il carrier giusto è il valore che il CSS scrive, non quello che lo riproduce in un caso.

> **`x` non è legabile a una variabile, quindi un offset per modo si converte in un padding —
> e il padding non può essere negativo.** Si ancora la foto al valore **più negativo** (−10
> costante) dentro un frame interno e si mette la differenza sul `paddingLeft` per modo
> (`component/card/detailed/picture-shift` = 0 · 0 · 7 · 4). È la conversione già usata per le
> posizioni di `hero/intro`, con in più la scelta della costante.
> ⚠ Convertendo una variante a auto-layout il root passa a **HUG**: la colonna è cresciuta da
> 200 a 210·217·214 con la geometria interna giusta. `primaryAxisSizingMode` e
> `counterAxisSizingMode` a `FIXED` la rimettono.

> **Spegnere un'immagine non è togliere la sua colonna, e il lato in cui lo spazio avanza
> cambia.** `.panel-wrap-right` resta `calc(100% − 200px)` anche senza `<picture>` (518 · 738
> · 938 misurati) **e il pannello è flex**: con un figlio solo il testo si piazza in testa e i
> 200px avanzano **a destra**. Figma teneva la colonna vuota a sinistra e spingeva il testo di
> 200px con l'altezza giusta — quindi nessun cancello numerico poteva vederlo. Figma non lega
> un nodo alla **negazione** di un BOOLEAN: servono due property (`col-picture.visible` su
> `show-image`, un `col-spazio` di 200 dopo il pannello su un **`show-spacer`** nuovo,
> default `false` così nessun consumatore con immagine si muove).

> ⚠ **`resetOverrides()` dopo uno `swapComponent` su un'istanza annidata ANNULLA lo swap**:
> lo swap *è* un override. La prima passata sull'illustrazione del sondaggio è tornata
> indietro in silenzio, e la rilettura in call pulita diceva ancora la main vecchia. La
> guardia che serve è rileggere `mainComponent` **in una seconda chiamata**, non nella stessa.

Fatti del kit da non ri-derivare. `.panel-cards-default-icon.mode-right.mode-large`:
`background-size: 80px`, `background-position: calc(100% − 16px) 16px` (24 da sm), padding
`16px 112px 16px 16px` (24/112/24/24 da sm) — cioè **padding-right 16 + icona 80 + gutter
16**, e in auto-layout si scrive così, non come 112 di padding. `.price-supvalue` ha
`padding: 0 2px` a **tutte** le bande su questa pagina (l'azzeramento a xs·sm è di
`.abstract-cart`, che qui non c'è). La `.h2.content-heading` nuda è **centrata a xs**
(`core.css:12874`). Il `<picture>` di `.picture-wrap-left` è `position: absolute` e la sua
colonna `overflow: hidden`, quindi l'immagine sborda e viene ritagliata: in Figma è un frame
che ritaglia con dentro un nodo più grande.

> **Il gate visivo ha trovato l'ennesimo asset «vero ma di un'altra cosa»**: l'illustrazione
> del sondaggio era `Risparmia tempo Copy` — remota, pubblicata, non ghost — dove il kit dà
> `ico-cloud-online@2x`. Il 16/08 quell'asset non era in library e si era messo un segnaposto
> dichiarato; oggi è nella page `Asset`, quindi la cascata si chiude al **secondo** gradino.
> *Una voce di segnalazione va ri-misurata prima di eseguirla: il gradino della cascata che
> risponde può essere cambiato.*

> **E la variante che serviva esisteva già.** La card «Elementum» aveva l'icona sbagliata *e*
> la taglia sbagliata (`Icon size=default`, 64): il set `simple/icon` porta da sempre
> `Icon size=large` con la colonna a 80 e il testo a 560, cioè esattamente il `mode-large` del
> kit. Dopo: pannello **388×258 · 718×202 · 938×178 · 1138×178** e testo
> **260 · 582 · 802 · 1002**, alla cifra. ⚠ `setProperties` che cambia una VARIANTE azzera le
> property di testo: variante in una chiamata, testi e icona nella successiva.

**Residuo dichiarato**: a sm la riga prezzo/CTA è divisa **50/50** dove il kit dà `col-sm-3` +
`col-sm-4` (149,5 e 207,3 con 24 di gutter), quindi i bottoni partono 18px più a destra. Figma
divide lo spazio libero fra i figli `FILL` in parti **uguali**, le proporzioni non sono
esprimibili, e `minWidth`/`maxWidth`/`resize()` non si scrivono dentro un'istanza: il carrier
è una variabile per modo sulla main di `detailed/bg`, che ha **44 istanze**. È un giro di
famiglia, non di schermata.

## `gamma` chiusa a Σ 0 (26/08) — il punto di andata a capo come prova

**5072 · 3604 · 3813 · 3815**, il kit al pixel; blocchi 8×8 **13,94 / 11,29 / 8,88 / 8,38 %**;
il totale delle 200 altezze si è mosso di **+84 esatti**, cioè il solo Σ di `gamma`. Nessun
commento aperto sul nodo (passo 0 del ciclo). Dettaglio in
[`scratchpad/schermata-gamma.md`](scratchpad/schermata-gamma.md).

Il delta `-52 / -16 / -8 / -8` si è diviso in **due** cause, e la scomposizione per blocchi le
ha nominate prima di aprire un nodo: l'hero (−52 a xs, −8 a md·lg) e una card sola di
`content-main` a sm (−16).

> **Il punto di andata a capo è la prova; l'altezza è il sintomo.** I sette pallini della scala
> di rischio stavano su una riga sola a sm dove il kit ne fa due. Non ho scritto nessun numero
> di altezza: corretti il corpo del testo (`body/small` 14/20 → **`body/medium`** 16/24, che è
> ciò che il kit eredita, perché lo `span` del `li.level-value` non ha classe di corpo) e il
> sizing, la seconda riga è comparsa da sé — e a md·lg, dove la colonna è più larga, non si è
> mosso niente. *Un'altezza si azzecca col valore sbagliato, un punto di andata a capo no.*

> **Un TEXT in `FILL` dentro un contenitore che hugga collassa a 1px.** Cinque pallini su sette
> rendevano 16 di larghezza — cioè il solo padding — e il difetto è invisibile a ogni censimento
> sui valori: il testo c'è, il carattere è giusto, la property `value` porta la cifra. Si vede
> solo confrontando la larghezza del TEXT con quella del suo contenuto.

> ⚠ **Scrivere `layoutSizingHorizontal` NON invalida i fratelli; `setProperties` sì.** Le 28
> pillole si sono corrette in **una** chiamata; le etichette dei bottoni hanno chiesto una
> ri-camminata per ogni scrittura. La differenza non è il nodo, è la **proprietà** — ed è la
> prima volta che il costo di una passata si può prevedere prima di lanciarla.

> ⚠ E fra i due c'è un terzo caso, la **scatola stantia del TEXT**: portato il testo a `HUG`,
> la pillola restava 16 con dentro 10px di testo. La leva è il round-trip dei `characters`
> (`c + ' '` e poi `c`), che forza il ri-calcolo — e poi, separatamente,
> `layoutSizingHorizontal = 'HUG'` sulla **pillola**, che portava un override `FIXED` suo.

> ⚠ **`setProperties` che cambia una VARIANTE svuota lo SLOT quando la variante d'arrivo ha una
> property SLOT diversa.** Passando `button-group/default` a `layout=stacked` il gruppo ha perso
> il secondo bottone *e* le etichette appena scritte: quel set ha una property `Bottoni` **per
> variante** (il debito noto di `createSlot()`). Si scrive **prima** la variante, **poi** il
> contenuto — e vale per ogni famiglia con slot per variante (`main-pills`, `banner-campaign`).

> **Le variabili giuste c'erano già, e a scavalcarle erano le istanze.**
> `component/level-range/value/padding-x` (3·8·8·8) e `…-active` (5·8·8·8) erano state costruite
> il 06/08, per modo e con l'ancora in descrizione; le 28 istanze le sovrascrivevano con un 8/8
> letterale, quindi a xs il padding era sbagliato e nessuno se ne accorgeva. *Prima di
> ri-progettare un carrier, guarda se il difetto è che qualcuno lo sta scavalcando.*

Fatti del kit da non ri-derivare: `.level-range > li.level-value` ha `padding: 0 .5rem` di base
e **`0 3px` a xs** (`core.css:13464`), **`0 5px` a xs per `.active`** (`:13468`); il pallino
giallo è un `::before` **assoluto** 26×26 `#EEDC00` raggio 16 (`:10972`), che non occupa spazio;
il testo è 16/24, peso 600 sull'attivo. L'hero di `gamma` ha un breadcrumb
`col-sm-7 hidden-sm hidden-xs` alto **33**, quindi presente solo da md. E `.advantage-detail-spec`
è `pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5 border-sm-left`: padding `16/0/0/0` a xs, `16/0/0/24` a
sm, `4/0/4/32` con `margin: 8px 0` da md — il filetto sinistro esiste **solo da sm**.

**Terza pagina con lo stesso difetto del `.btn-container`**: `paddingTop` 24 costante dove
`mt-3 mt-md-4` chiede **24·24·32·32**. E `gamma` era una delle tre pagine rimaste da montare
sull'asse `layout=stacked` (`.block-xs`, costruito il 14/08): restano `a03` e `b01`.

## Ho corretto la famiglia sbagliata prima di quella giusta (26/08, `cerca-mappa-risultati` richiusa a Σ 0)

**1948 · 1470 · 1650 · 1670**, il kit al pixel; diff a blocchi 8×8 da **13,99 / 9,36 / 9,68 /
8,55 %** a **9,14 / 7,24 / 7,02 / 5,75 %**, con le **200 altezze ferme a 555.644,8827 alla
cifra** per tutto il giro visivo. Chiuse anche le tre voci lasciate aperte il 16/08. Dettaglio
in [`scratchpad/schermata-cerca-mappa-risultati.md`](scratchpad/schermata-cerca-mappa-risultati.md).

Il numero era una causa sola ripetuta 16 volte: il `paddingTop` del `button-group` nel footer
delle card valeva 16 dove il kit dà **8** — `.panel-footer > .btn-container.clearfix` non porta
nessuna utility `mt-*`, quindi l'unico contributo è il `margin-top: 8` del `.btn`
(`core.css:9118`).

> **La regola dell'ancora vale sulla FAMIGLIA Figma prima che sulla classe del kit, e sceglierla
> per nome costa un giro intero.** Il lato della spunta era un difetto vero; ho censito le classi
> del kit, cercato «chip» in Figma, trovato `.atom/button-group/chip/single` e ci ho costruito due
> varianti — su una famiglia che nel kit **non ha mai la spunta**, perché
> `.switch input[type=checkbox]:checked + .lever::after` (`core.css:5881`) è scopata al
> **checkbox** e `single` è il radio. A dirmelo non è stato il kit ma **il nodo della pagina**: le
> sue istanze non appartenevano a quel set (`chip/multiple`). *Il set sbagliato accetta la
> scrittura senza protestare*: prima di aggiungere una variante, interroga il `mainComponent` di
> un'istanza reale.

> **Il lato di un elemento può essere una classe del componente, e allora è un valore dell'asse,
> non uno stato.** `.switch-right` sposta il ✓ da sinistra a destra
> (`core.css:5899-5907`) e in Figma non aveva carrier; l'asse `Checked` **esisteva già con un
> solo valore**, cioè la firma nota della property che non pilota niente. Esteso a
> **`false | left | right`**: rinominare `true` → `left` non muove nessuna istanza (l'id della
> variante non cambia) e `right` nasce per clone **invertendo l'ordine dei figli** — il modello
> tiene il ✓ nel flusso con `gap 11,5`, e `20 + 24 + 11,5 = 55,5` è la stessa aritmetica del
> `padding-left: calc(3.5rem − .5px)` del kit: nessun numero nuovo, nessun nodo assoluto.

Censimento del kit che ha deciso la forma (tutte le pagine, esclusi gli artefatti `__*.html`):
`.switch` checkbox `:checked` **2** — solo la demo `pills-light-genericform-otherelements`;
`.switch-right` checkbox `:checked` **2** — demo + `cerca-mappa-risultati`, l'unica di
produzione; `.switch` radio `:checked` **2** (nessun ✓); `.switch-round` radio `:checked` **2**
(`carte`, `conti`, nessun ✓). Il ✓ **non varia col breakpoint**. Il template Code Connect ora
mappa tre valori ed emette `switch-right` **solo** per `right` — prima lo emetteva sempre, che
è falso per la demo, dove il kit usa entrambe le forme.

> ⚠ **Un render preso subito dopo una scrittura può fotografare un layout a metà assestamento —
> e quel PNG finisce in cache.** Dopo lo scambio delle chip il render mostrava **due spunte e il
> testo doppiato**, con la terza chip sovrapposta alla seconda, mentre l'API dava già la
> geometria pulita (x `0 / 182 / 424,5`, gap 8, zero sovrapposizioni); due richieste con
> `maxDimension` diverso hanno restituito lo **stesso md5**. Si scioglie col round-trip di
> `counterAxisSizingMode` sul contenitore più un tocco in sola lettura del sottoalbero, e poi
> serve un `maxDimension` mai usato. *Un PNG incoerente con la geometria che l'API dichiara non
> è un difetto del file: è un fotogramma.* Si aggiunge alla nota già scritta sulla cache, che
> diceva solo «può servire un render vecchio».

> **Lo scostamento separa «testo diverso» da «testo spostato», e qui ha diviso il lavoro in
> due.** Sulle regioni residue a xs il minimo restava a `dx=0, dy=0` con diff medio **62** e
> **39** — contenuto, ed era `<strong>Abbigliamento</strong>` reso regolare su 16 TEXT; su
> un'altra `dy=+1` dimezzava la differenza (18 → 7,8), cioè rasterizzazione. Senza quel
> controllo le tre regioni si leggono tutte allo stesso modo, e in entrambi i versi si sbaglia.

> **Un «manca» misurato su una pagina sola è una domanda sul selettore, non sul componente.** Il
> commento aperto («non sfuma?») chiedeva la sfumatura della pista chip: su **questa** pagina il
> kit la spegne — il wrapper porta `content-slider-item-selected` e `cerca.css:89-92` mette
> `display: none` sui due pseudo, senza media query. La gemella `cerca-mappa`, che quella classe
> non ha, sfuma davvero, e Figma la modella già. Le due pagine condividono la pista e
> differiscono per una classe sull'**antenato**: senza guardare quale delle due si sta
> misurando, la stessa osservazione produce due verdetti opposti.

Chiuse anche le altre due voci del 16/08: le frecce slick a sm ci sono già; e la barra filtri
`col-md-10 col-md-push-1 p-0` portava il push **due volte** (`counterAxisAlignItems: CENTER`
*più* un `paddingLeft` legato) — riportata a `MIN` + `container/col-md-10` + `paddingLeft` su
`tech/grid/width/container/col-md-push-1`, col gutter 12/12 rimesso sulla riga **interna**.

## Un override d'istanza che impedisce l'andata a capo (26/08, `documentale` a Σ 0,68)

**1870,8 · 1599,2 · 1824,2 · 1812,2** contro il kit 1870,625 · 1599,0313 · 1824,0313 ·
1812,0313: **+0,17 identico alle quattro bande**, cioè una causa sola e misurata. Diff a
blocchi **12,74 / 8,49 / 7,32 / 6,38 % → 12,35 / 8,49 / 7,32 / 6,38 %**, base **+68 esatti** e
nessun'altra pagina mossa. Dettaglio in
[`scratchpad/schermata-documentale.md`](scratchpad/schermata-documentale.md).

> **Il difetto era un testo che non andava a capo, e la main era corretta.** Le quattro voci
> `box-rack` avevano il `box-body` in `HUG` e il TEXT in `FIXED` a 623 dentro un contenitore da
> 388: una riga sola invece di due o tre, e ogni voce **16 più bassa**. `Box-message/rack/file`
> dichiara `FILL/HUG` su entrambi con `textAutoResize: HEIGHT` — a divergere erano gli
> **override d'istanza** (`layoutGrow, primaryAxisSizingMode` sul body; `layoutGrow,
> textAutoResize, textStyleId` sul TEXT).

> ⚠ **Ed era una REGRESSIONE.** Il giro precedente su questa schermata aveva già rifatto la
> lista con la ricetta del progetto (`minWidth` su `tech/grid/width/content/col-6`, stile
> `body/small/regular` sul main) e chiuso la pagina a **1870,8 · 1599,2 · 1824,2 · 1812,2** —
> gli stessi numeri di oggi. Fra i due giri gli override d'istanza sono ricomparsi. *Un diario
> che dichiara chiusa una schermata non dice che lo sia ancora: il file vivo ha più di un
> autore, e una correzione fatta sulle istanze invece che sulla main non ha nessuna difesa. È
> la base rigenerata ad aver riaperto la voce, non un sospetto.*

> **Due override sullo stesso ramo, e correggerne uno solo lascia il numero identico.** Il
> round-trip del sizing sul `box-body` ha portato la larghezza da 658 a 356 e la voce è rimasta
> **62**: sembrava «la leva non ha funzionato», ed era «la leva ha funzionato e sotto c'è un
> secondo override». La misura che discrimina è la larghezza del **TEXT**, non l'altezza della
> voce.

> **Le altezze naturali che coincidono col kit voce per voce sono una prova più forte del
> totale.** Rimesso il `FILL`, le voci escono 78/98/78/78 a xs (dove `doEqualize` è **spenta** e
> restano diverse) e 98·98·98·98 a sm·md, 78×4 a lg — cioè il kit, senza scrivere un solo
> numero di altezza.

> **Un `col-*-push-N` su una riga simmetrica è un padding, e a xs il numero è per forza un
> letterale.** La searchbar a xs sta in `col-xs-push-1 col-xs-10` dentro una `.row` che vale
> **414** (box del contenitore più i due gutter negativi): colonna 345, contenuto **321**, e
> **34,5** liberi per lato. Reso come `paddingLeft = paddingRight = 34,5` sullo slot, x 46,5
> contro i 46,48 del kit. ⚠ I token `tech/grid/width/container/col-*` non servono: a xs hanno
> per base il **tetto della banda** (767), quindi `col-1` varrebbe 63,9. La ragione sta nel nome
> del nodo.

Fatti del kit da non ri-derivare: `.box-rack.box-cyan` ha **padding 16 su quattro lati**, fondo
`#F2F8FF`, raggio 8, **nessun bordo**, e il link è 14/20 peso 400 con `padding: 3px 0 3px 35px`
(i 35 sono il posto dell'icona, un `::before` assoluto) — costanti alle quattro bande; il `li`
della lista porta `margin-bottom: 17,6` tranne l'ultimo. **`.form-searchbar .form-control` è una
regola sola per tutto il kit** (`core.css:5122`): h 60, bordo 1px `#909194`, raggio 30,
`padding: 8px 60px 8px 32px`, col bottone **assoluto** a `right: 4, top: 4`.

⚠ **Aperta, con la misura**: il placeholder di `text-field/search` comincia a **36** dal bordo
(root `pad 4` + Text Container `pad 32`) dove il kit dà **33** (bordo 1 + padding 32). È un
difetto di famiglia — **97 istanze** — e nessuna altezza lo vede.

### I due portatori dello stato divergevano su 21 pagine su 50

Lo stato di ogni schermata vive nel **marcatore del nome del gruppo** e nella **tavola STATO**,
che si rigenera da `tools/gate/tavola_stato.py`. Confrontati: 21 divergenze, in tutt'e due i
versi — `assistenza-chiamaci`, `gamma`, `hub-indice` e le due `serv-online` portavano ⬜ ed erano
chiuse; `home`, `a01`, `b04`, `b05`, `carte`, `conti`, `form-01`, `vol-01`, `cerca-spedizioni` e
`cerca-risultati-luoghi` portavano ✅ ed erano state riaperte dal giro visivo del 25/08.
Rigenerati dagli stessi insiemi: **18 ✅ · 5 ✅⚠ · 1 🔄 · 25 ⬜ · 1 ✂** su entrambi i lati.

> **Un marcatore scritto a mano è una cache dello stato, e una cache che non si rigenera
> diverge.** La regola era già scritta per le etichette dei token («non hand-edit: regenerate
> from the actual bindings»); vale identica per il nome di un gruppo. Il costo non è estetico:
> apri il file, vedi ✅ su `home`, e concludi che è chiusa.

## Il pin che puntava al Vector giusto (26/08, `profilo` richiusa a Σ 0)

**2653 · 2005 · 1735 · 1726**, il kit al pixel; diff a blocchi **10,77 / 8,38 / 7,56 / 5,68 %**,
base **−60 esatti**. Dettaglio in
[`scratchpad/schermata-profilo-2.md`](scratchpad/schermata-profilo-2.md).

> **Passo 0, e il commento aveva ragione fino al nodo.** «Colore icona sbagliato» era pinnato sul
> Container della sezione MyPoste; proiettato, cade su `profilo — lg` e il nodo più piccolo che
> contiene il punto è il **`Vector` dentro `icon-wrap`** di un `link/default`. L'icona era legata
> a **`🎨 Illu_Cross/Nero`** — il colore che l'icona remota si porta dietro — invece che al blu
> del link; la **main è corretta** (tutte e sei le varianti legano `color/interaction/default/
> icon/enabled`), a divergere erano gli override d'istanza. Il kit dà `fill: rgb(0,71,187)` a
> tutte e quattro le bande, cioè lo stesso `color` del link.

> **Un colore non impagina**: 16 vettori rilegati, **zero altezze mosse**. La classe sopravvive a
> ogni cancello numerico e si trova solo confrontando l'**id della variabile** con quello della
> main — mai il valore. Censita su tutti i 200 frame: tocca anche `bacheca` (24) e `login` (8),
> che sono chiuse e vanno guardate nel loro giro, non a scatola chiusa.

> **La famiglia giusta la decide la cascata, non il nome — ripagata su una card.** Le cinque card
> di `content-main` erano 262 dove il kit dà 250: la CTA era `button/default/on-light Size=xs`
> (36) mentre il markup dice `.btn.btn-xs.btn-default.btn-link`, cioè **`link/default`** (24) —
> `.btn-link` azzera padding e raggio e fissa `height: 1.5rem`. 12 per card × 5 = **60**, cioè
> tutto il delta della schermata.

> **Lo `swapComponent` funziona sull'istanza EREDITATA di uno slot**, senza materializzarlo e
> senza toccare le altre 52 istanze della famiglia — che il kit vuole diverse (`assistenza-home`
> un `.btn-xs.btn-primary`, `cerca-mappa-risultati` due bottoni, `glossario` nessuno). *Il tipo
> di CTA è per pagina: sta nello slot, non sulla main.*

> ⚠ **Una `use_figma` che risponde «internal error» PUÒ aver applicato tutto.** La passata sulle
> property è morta con un errore interno; la ri-esecuzione ha risposto `gia` su tutte e cinque le
> card di xs, e le altre tre bande erano già scritte. Si aggiunge al timeout già noto: *dopo un
> errore si rilegge lo stato, non si ri-esegue alla cieca* — ed è la ragione per cui ogni passata
> va scritta idempotente.

Fatti del kit da non ri-derivare: la card `.panel-cards-default` di `profilo` ha `cards-wrap`
padding **16/16** a xs e 24/24 da sm, `panel-heading` 72 (h3 30 + mb 8 + tag 24 con mt 2 e mb 8),
`panel-body.mt-3` 80 con `margin-top` 16, e `panel-footer` **48 a xs / 40 da sm** — la differenza
è il `margin-bottom: 8` che `core.css:12744` dà al `.btn-container` **solo a xs**. La riga è
`row-group myp row-fix` con `margin-bottom: -16`, cioè in auto-layout `counterAxisSpacing 16`
senza coda.

⚠ **Il limite di chiamate Figma MCP si esaurisce**, e questo giro l'ha raggiunto alla fine: la
tavola STATO è stata riscritta al **secondo tentativo**, poco dopo (gruppo di `profilo` da `🔄` a
`✅`, quattro colonne a 1484, margini `[80,80,80,80]`). I due portatori concordano di nuovo:
**19 ✅ · 5 ✅⚠ · 25 ⬜ · 1 ✂**.

> **Un limite di quota è una pausa, non un fallimento — a patto che la sorgente sia già
> scritta.** `tavola_stato.py` era aggiornato prima che la quota finisse, quindi la
> rigenerazione è stata un solo passo meccanico e il lavoro perso è stato zero. Con lo stato
> tenuto solo sul canvas, il giro si sarebbe interrotto a metà con i due portatori divergenti e
> nessun modo di sapere quale avesse ragione.

## Il cancello visivo di `home` (26/08) — tre difetti a checksum invariato, e uno aperto

Diff a blocchi 8×8 **16,54 / 12,17 / 8,52 / 7,12 % → 16,16 / 12,14 / 8,49 / 6,82 %**, con le
**200 altezze ferme a 555.652,88 alla cifra** per tutto il giro. Dettaglio in
[`scratchpad/schermata-home-gate.md`](scratchpad/schermata-home-gate.md).

> **La cascata degli asset era già stata percorsa per un'altra pagina, e nessuno l'aveva
> riportata qui.** Le otto voci del carosello servizi montavano **equivalenti di libreria
> dichiarate**; per due dei quattro file del kit l'asset vero era **già nella page `Asset`** —
> `ico-generic-risparmio` (creato da §11 il 21/08 per i `.keybtn` di `brand`) e
> `ico-generic-document`. Scambiati 16 nodi. *Un asset aggiunto alla page `Asset` chiude il
> buco solo per i consumatori che qualcuno va a ricablare.* Restano `sim` e `ppay`, che nella
> page `Asset` non ci sono: terzo gradino della cascata, da fare.

> **Uno scarto COSTANTE sulle otto icone è uno spostamento, non un contenuto diverso.** Il
> campionamento delle colonne d'inchiostro dava **−7/−8 su tutte e otto**: la `.slick-list` del
> carosello ha `padding: 0 8` da sm in su (**0 a xs**) e in Figma era 0 ovunque. Dopo, la prima
> voce sta a 20 / 38 / 93 contro i 20 / 38 / 93 del kit; le larghezze erano già giuste.

> **Due pin di tema in conflitto, e quello che vinceva stava sul figlio.** Le card
> `panel-cards-trendy.mode-dark` non avevano il pin `Theme = dark`; messo, una CTA su due
> restava nera perché il bottone dentro (`button/text/on-concept`) aveva un pin **`Theme =
> light` proprio**. Corretti tutti e due. La card `-02`, che nel kit **non** è `mode-dark`, è
> stata saltata dalla guardia e resta nera — com'è giusto.

> ⚠ **Un campo letto col nome sbagliato non dà errore: dà `undefined`.** La mia sonda faceva
> `coll.modes.find(m => m.id === v)` dove la chiave è **`modeId`**, e per due giri ho creduto
> che il pin puntasse a una collection non locale — il difetto dei 17 componenti in backlog dal
> 01/08. Era un banale `light` sulla collection viva. *Un «non trovato» che nasce da una chiave
> sbagliata manda a cercare una causa più esotica di quella vera.*

⚠ **Aperto, con la misura**: le quattro `cards-picture-stretch-02` a xs mostrano **due righe**
dove il kit ne dà tre (`line-clamp-xs-3`). Il TEXT è alto 72 e porta `maxHeight: 72` — il clamp
è modellato giusto — ma il contenitore `p` è **50** con `clipsContent` e `FILL`, quindi taglia
(`absoluteRenderBounds` 44). Va portato a `HUG`, previa misura kit-side della card: la card
cresce di 22 e `home` è a Σ 0,06. Per questo `home` **resta ⬜**: il cancello è stato eseguito,
non superato.

## `home` chiusa (26/08) — il valore giusto sul carrier sbagliato, quattro volte

Trentaduesima schermata, e la più grande dopo `scheda-default`: Σ **0,06**, diff a blocchi 8×8
**16,16 / 12,14 / 8,49 / 6,82 % → 13,19 / 10,97 / 8,45 / 6,57 %**, con le **200 altezze ferme a
555.652,8827 alla cifra dopo ognuna delle quattro correzioni**. Dettaglio in
[`scratchpad/schermata-home-gate.md`](scratchpad/schermata-home-gate.md).

> **Prima di progettare un'emulazione, cerca la proprietà che nomina la cosa — e il file la
> usava già nel nodo accanto.** `.line-clamp-2` vuol dire «due righe», e il kit lo emula con
> `max-height` perché il CSS lì non ha di meglio; Figma ha **`maxLines`**. Il modello a
> `maxHeight` regge finché l'interlinea non cambia, e a lg cambia: sotto `#homepage
> .display-pop` il corpo va a 18/26 (`core.css:14433`) e il clamp a **54** (`:14443`), mentre
> Figma teneva 48 — con interlinea 26 ci entra **una riga sola**. Portati gli otto
> `picture/stretch` a `maxLines` (3 a xs, 2 altrove), il TEXT esce 72 · 48 · 48 · **52**, il kit
> al pixel. Il `title` della stessa card usava `maxLines` da sempre: *l'incoerenza fra fratelli
> stava dentro il componente.*

> **Il valore giusto e il carrier giusto sono due domande diverse, e una diagnosi completa
> parcheggiata sul carrier sbagliato è indistinguibile da un difetto mai visto.** A xs il kit
> **stira** l'immagine dei mosaic: `.mosaic-content … picture img { height: 228px }`
> (`core.css:13315`) su un'immagine 743×195 con `object-fit: fill`, dentro un `.picture-wrap`
> da 185. Il nodo Figma portava `imageTransform [[1,0,0],[0,0.8552631735801697,0]]` — e
> 0,8552631 **è** 195/228 — col nome che dichiarava «reso 743×228 (object-fit: fill a xs)». Ma
> `scaleMode` era `FILL`, che **ignora l'`imageTransform`**: misura giusta, scritta, inerte.
> `FILL` conserva il rapporto e non sa stirare; l'unico carrier è **`CROP`**, che mappa un
> rettangolo dell'immagine sull'intero frame e quindi può essere anisotropo:
> `[[w,0,x],[0,h,y]]` con `w = 319/743`, `x = 212/743`, `h = 195/228`, `y = 0`. La regione passa
> da «nessuno scostamento la abbassa, 17,24» a **3,26 a dx0/dy0**. ⚠ La componente orizzontale
> è una **frazione**, quindi vale solo alla larghezza per cui è calcolata: va scritta nel nome
> del nodo insieme alla regola CSS.

> **Un asset vero ma di un'altra cosa passa ogni censimento sui legami — e si smaschera con una
> ricerca a finestra scorrevole.** Il nodo `cards-picture-01b` aveva scatola, focus area e un
> fill immagine pubblicato: tutto sano tranne *quale* immagine. Prova: il riquadro reso dal kit
> combacia col file `generic/cards-picture-01b.jpg` alla finestra `(200,2)` con diff **3,70**;
> quello di Figma non combacia in **nessuna** delle 398 posizioni (37,19 la migliore), né in
> nessuno dei 279 asset del kit. La cascata si è chiusa al **secondo gradino**: la page `Asset`
> aveva la scheda giusta con un hash diverso. Dopo: **9,95 contro 9,92**, e sm da 12,05 a 10,97 %.

> **Il `ms-2` è un `<div>` che nessuna scatola dichiara.** Dentro `.media-body` il kit avvolge
> titolo e testo in un `<div class="ms-2">` (margin-left 8) — presente in **un include su
> quattro** fra quelli che usano `.media-body`, quindi override d'istanza e non main. Insieme,
> il `media-body` era `HUG` a 227 dove il kit lo dà fluido: portato a `FILL` + `paddingLeft`
> legato a `utility/spacing/2`, esce **249 · 273,83 · 245,50 · 329** contro
> 249 · 273,83 · 245,66 · 329.

**Che cosa resta acceso, e perché non è un difetto.** A xs **il 44 % dei blocchi è una
fotografia sola** (la banda blu di «Poste Delivery Web»), allineata a `dx0 dy0` con diff 8,92:
rasterizzazione. Al netto, xs sta al **7,4 %**. Poi il marchio «Crescere sostenibili», che è un
grigio **deliberato**. E a sm il paragrafo delle card: la stringa `affidabile per gestire le tue
esigenze?` è larga **283,03** in Chromium contro una scatola di **283** — *tre centesimi di
pixel* decidono l'andata a capo, Figma la misura appena più stretta e la fa entrare. Residuo
dichiarato: riprodurlo vorrebbe dire falsificare l'ancora `.line-clamp { padding-right: 15px }`
per un difetto che non muove un pixel di altezza.

### Il dump che ha inventato sette movimenti (e il rimedio)

Al giro finale `dump_altezze.js` ha riportato **+1.725,4** sul totale, sette bande mosse su
**tre schermate chiuse** (`brand` +249 a sm, `serv-online-spedizioni` +849 a sm, …), con
`ok: true`, `stantie: []`, `sbordi: []`. **Nessuna si era mossa.**

> **Un ricalcolo a campione non è un ricalcolo: produce un FOTOGRAMMA.** La camminata che
> scioglie la geometria stantia toccava `absoluteBoundingBox` sui **primi tre figli** di ognuno
> dei **primi sessanta** nodi. Su un albero ricalcolato a metà, l'`absoluteBoundingBox` del
> frame somma sottoalberi freschi e sottoalberi stantii, e il numero che esce non è né il
> vecchio né il nuovo. Con la camminata **completa** (~1050 nodi a frame) tutte e sette sono
> tornate al valore di prima e il checksum a 555.652,8827.

> **E la guardia che avrebbe dovuto vederlo non poteva, per costruzione**: confronta `n.height`
> con l'`absoluteBoundingBox`, cioè le due quantità che il campione stesso rende una stantia e
> l'altra fresca. Tace proprio quando il numero è peggiore. La prova indipendente è stata
> un'altra: le due `serv-online-*` non contengono **nessuna** istanza dei tre set toccati nel
> giro — censimento sui loro frame, `{}`. *Quando un cancello accusa una schermata che non
> condivide niente con ciò che hai scritto, il sospettato è il cancello.*

Rimedio in codice: `dump_altezze.js` cammina ora fino alle foglie e si spezza col **taglio
interlacciato** (`PARTE`/`PARTI`, quattro corse da 50 righe) — che `unisci_altezze.py` sapeva già
ricucire, con le guardie su totale, copertura e duplicati. ⚠ Quel file **descriveva un dump che
non era mai stato scritto**: la cartella `grezzo/parti/` era vuota e il dump non aveva il taglio.
*Uno strumento di supporto che documenta un meccanismo assente è una promessa che nessuno
verifica finché non costa una diagnosi.*

## `milano-cortina` chiusa (27/08) — lo stesso +26 composto da pezzi diversi

Trentatreesima schermata: **1765 · 1167 · 1366 · 1366**, il kit al pixel; diff a blocchi 8×8
**16,53 / 11,34 / 14,14 / 11,21 % → 6,92 / 5,14 / 6,00 / 5,25 %**; base 555.652,8827 →
**555.600,8827**, cioè **−52 esatti**, tutto e solo questa schermata. Dettaglio in
[`scratchpad/schermata-milano-cortina.md`](scratchpad/schermata-milano-cortina.md).
Passo 0: 68 commenti aperti sul file, **nessuno** su questa schermata (i 12 pin recenti
proiettati cadono altrove).

`main` era giusto a tutte e quattro le bande: **il delta stava tutto nel footer**, e
`Footer-MiCo` ha **un consumatore solo** — verificato camminando i 200 frame, non con
`getInstancesAsync`.

> **Lo stesso +26 su due bande non è lo stesso difetto.** A xs veniva da `10 − 2 + 18`
> (intestazione 30 invece di 20, gap 14 invece di 16, padding-bottom 18 invece di 0); a sm da
> `10 + 26 − 10` (intestazione, `social-bar` che non azzera il padding con `p-sm-0`, gap 14
> invece di 24). Cercare *un* difetto da 26 non lo avrebbe trovato, e correggere solo la banda
> che avevo in mano avrebbe lasciato l'altra sbagliata **con lo stesso numero**.

> **L'intestazione di colonna vestiva `component/button/label/xs`** (14/**30**) dove il kit dà
> `.h6` **14/20 ls 0,17** (`core.css:332`, `:284`) — e lo stile giusto,
> `component/footer/column-heading`, **esisteva già con l'ancora in descrizione e zero
> consumatori**. È il terzo caso identico dopo la voce di fedbar (09/08) e la barra slim di
> `.navbar-object` (13/08): *comporre con la famiglia sbagliata non si vede nella struttura, si
> vede nel corpo del testo* — qui nell'interlinea, e solo dove la colonna non è la più alta.

> **A md le tre colonne di link erano `FIXED 468` con dentro 382 · 408 · 382.** Il numero
> giusto **dichiarato**, non derivato: l'alibi perfetto, per la terza volta in questo progetto
> (blocco 2 di `landing`, riga di `card-picture`, ora il footer). Con le spaziature del kit —
> `padding-top` 24 (gli 8 di `mt-2` più i 16 di `margin-top` dell'`h3`), gap 8 sotto
> l'intestazione, **32** fra una lista e l'intestazione successiva (i margini 32 e 16 che
> collassano), `padding-bottom` 32 — e le colonne a `HUG`, escono **432 · 468 · 456 · 348**, il
> kit alla cifra, e la riga *deriva* 468.

> **Una voce di lista è 14/22 in una line box da 24, e il difetto compare solo quando il testo
> va a capo.** L'`a` del footer è 14/22 (`core.css:12585`) dentro un `li` **16/24** con
> `padding: 6px 0`: **un elemento inline non accorcia la riga del blocco che lo contiene**.
> Figma usava `body/small/regular` (14/20) con padding 8/8 — su una voce a una riga i due
> modelli danno **lo stesso 36**, su quella a due righe **56 contro 60**. Creato
> `component/footer/link` = 14/**24** ls 0, con la ragione dell'interlinea in descrizione,
> altrimenti il primo che la «corregge» a 22 rompe di nuovo le voci lunghe.

> ⚠ **Scritto sul main, il NOME propaga e la VERNICE no.** Il badge Milano Cortina era un
> segnaposto grigio; l'asset era già nella page `Asset` (cascata chiusa al secondo gradino).
> Dopo la correzione sul main il nodo si chiamava già `logo-milano-cortina-2026 …` e dipingeva
> ancora grigio: le quattro istanze di pagina portavano un **override `fills`**. Il render lo
> ha detto senza equivoci — diff a blocchi **identico alla cifra** prima e dopo. *Quando una
> correzione sul main non muove un pixel, il sospettato non è la propagazione: è l'override.*

**Fatti del kit da non ri-derivare**: `h6, .h6` = 14/20 ls 0,17 peso 600, `margin: 16px 0 8px`;
`ul.social-bar` ha `padding: 10px 0` (`core.css:11531`), che `pt-3` porta a 16/10 e `p-sm-0`
azzera; `.social-bar-container` ha `margin-bottom` **16 a xs** e **24 da sm**; la nota
dell'hero è `<p class="fs-extrasmall … mt-1 mt-sm-2">` con margini **4/8 a xs** e **8/8 da sm**
(`content-hero-00.html:67`) — in Figma era `padding [16, 0]`, stesso totale e distribuzione
sbagliata, corretta a 8/8 sulle cinque varianti da sm di `.building-blocks/hero-slide` **ad
altezza invariata**.

⚠ **Aperta, con la misura**: la nota dell'hero **a xs**. Il kit dà cella **36** con i margini
4/8 che **escono** (a xs la `col-sm-12` non galleggia), Figma dà `nota-wrap` **56** con
`padding [20,0]` — e la colonna di testo dell'hero è `height: 310` **dichiarata dal kit**,
quindi la differenza non muove la pagina e il diff non la illumina. Va misurata insieme al
resto della colonna xs.

## `cerca-spedizioni`, il cancello visivo (27/08) — sette difetti a checksum invariato

Trentaquattresima chiusa. Σ era **già 0 dal 16/08**: la schermata stava fra le ⬜ perché
mancava il cancello *visivo*. Blocchi 8×8 **13,30 / 10,90 / 8,79 / 7,00 % → 9,61 / 8,91 /
6,84 / 5,25 %**, e il **checksum delle 200 altezze fermo a 555.600,8827 alla cifra dopo
ognuno dei sette interventi**. Dettaglio in
[`scratchpad/schermata-cerca-spedizioni.md`](scratchpad/schermata-cerca-spedizioni.md).

**Passo 0**: 68 radici aperte sul file, **una sola** su questa schermata — «posizione
freccia?» (21/08) — e aveva ragione fino al nodo. Risposta scritta nel thread.

Fatti del kit da non ri-derivare. **`.progress-bar` rende 20px, sempre**: Bootstrap gli dà
`width: 0%`, la pagina scrive solo `style="max-width: 85%"` — inerte su un elemento largo
0 — e a reggerlo è il `min-width: 1.25rem` di `core.css:6552`; le cinque barre dichiarano
85/55/20/100/100 % e rendono **tutte 20** alle quattro bande. **`.list-arrow li::before` è
assoluto a `top: 8; left: 0`** (`:10884-10895`), box 24×24 con `background-size: 16px`;
`.list-check` uguale (`:10833`), `.list-arrow-large` a `top: 4` (`:10931`). Le cinque
illustrazioni tracking rendono alla misura naturale @1x (193×125 · 194×125 · 183×124 ·
183×129 · 199×130). `.panel-cards-default-icon .cards-wrap`: `background-size: 64px`,
`background-position: 50% 24px` (16 a xs), padding `104/24/24/24` (96/16/16 a xs) — e le
tre card sono include **diversi** (`cards-default-icon-04/06/07`).

> **Una property che non pilota niente, e il template che leggeva un'istanza inesistente:
> due sintomi, una causa.** `simple/icon` dichiarava `heading (solo CTA-on-title=false)`, e
> la condizione nel nome era **vera**: sulle sei varianti `CTA-on-title=true` il titolo
> stava in un **FRAME staccato chiamato «link/default»** il cui TEXT non aveva nessun
> `componentPropertyReferences`. Quindi **19 istanze su 5 pagine** — tre delle quali su
> schermate chiuse — rendevano tutte il default «Card simple icon»; e
> `card-simple-icon.figma.ts`, che il titolo lo cercava con
> `findConnectedInstance('link-default')`, non trovava nessuna ISTANZA ed emetteva
> un'etichetta **vuota**. Cablato il TEXT alla property, la condizione è caduta e la
> property si chiama `heading`. **16 istanze su 19 avevano già il valore giusto** e sono
> diventate corrette da sole — cioè il difetto era di carrier, non di contenuto.

> **Lo `swapComponent` si porta dietro il `fills` del nodo che sostituisce — e la mia
> guardia non lo vedeva.** Le tre icone assistenza, messe al posto di un `Badge-80x80`,
> hanno ereditato un `fills: [{SOLID, visible:false}]` che **copre** il fill IMAGE del
> main: le card sono uscite **vuote**. La verifica scritta subito dopo lo swap filtrava i
> soli fill `IMAGE` visibili e, non trovandone, ripiegava sui `mainFills` — cioè rispondeva
> «24 su 24 giuste» proprio nel caso in cui erano sbagliate. *Una guardia che ignora la
> classe di override che stai cercando non è una guardia.* Rimedio:
> `n.fills = JSON.parse(JSON.stringify(mainComponent.fills))` — **non** `resetOverrides()`,
> che annulla anche lo swap.

> **Il conteggio dei blocchi può restare identico mentre la composizione cambia.** Corretto
> l'allineamento delle colonne immagine, il diff a sm è rimasto a **4766 blocchi su 4766** —
> ma la lista delle regioni è un'altra: le tre da 267/309/316 blocchi con picco 216/190/166
> (le illustrazioni disallineate di 24px) **sono sparite**, e il picco massimo è sceso da
> 216 a 170. Il totale è una somma, non una firma: a dire se una scrittura è arrivata è la
> **posizione dell'inchiostro** (righe 518..597 → 494..574, quelle del kit), non la
> percentuale.

> **Tre volte nello stesso giro l'occhio ha visto un difetto che non c'era**: l'illustrazione
> a sm «più grande» (colonne d'inchiostro 589 contro 590, cioè 1px), la barra di avanzamento
> a xs «più lunga» (29..48 su entrambi i lati, cioè 20 esatti), il bottone «Partecipa» «più
> piccolo» (107×36 contro i 106,95×36 del kit).

> **Le colonne Bootstrap galleggiano, quindi si allineano in CIMA.** Le righe delle card
> tracking avevano `counterAxisAlignItems: CENTER`: l'illustrazione scendeva di
> `(riga − colonna)/2` — 24px a sm, 9,5 a lg — con l'altezza di pagina esatta, perché
> `max(figli)` non cambia. Nel kit `.col-sm-3` e `.col-sm-9` partono **dalla stessa `y`**.

Chiusa di conseguenza **`SEGNALAZIONE-LIBRARY.md` §7**: le cinque illustrazioni tracking e
due delle tre `ico-generic-*` sono ora nella page `Asset` (terzo gradino della cascata), con
la richiesta alla library che **resta aperta** — una copia nella page `Asset` le rende
consumabili, non parte del design system.

⚠ **Aperte, con la misura**: le tre card `simple/icon` di `brand` portano ancora
`heading = "Card simple icon"` (ora si vede che è il default, prima era indistinguibile da
un titolo cablato); e la freccia della lista è **1px più a destra** in Figma (58 contro 57 a
lg) perché il glifo remoto ha inset 3 e larghezza 9,75 dove il kit ne scala uno da 24 a 16
con inset 2,67 e larghezza 10,25 — è l'icona di libreria, che non si ridisegna.

## `myposte-index` chiusa a Σ 0 (27/08) — e il pin del modo ha ancora superstiti

Trentacinquesima schermata: **5411,64 · 4598,64 · 4280,64 · 4304,64**, il kit al pixel;
blocchi 8×8 **13,12 / 10,78 / 10,51 / 8,74 % → 8,96 / 7,52 / 6,86 / 5,40 %**, con **tutta
la metà visiva del giro — testi, allineamenti, quattro fotografie — a ZERO pixel mossi**.
Le 200 altezze da 555.600,8827 a **555.594,8827**: si è mossa solo questa schermata (+6 a
xs, −12 a md). Dettaglio in
[`scratchpad/schermata-myposte-index.md`](scratchpad/schermata-myposte-index.md).

**I numeri erano due cause, e nessuna delle due era di questa pagina.**

> **La classe «pin del modo che contraddice la propria pagina» ha ancora superstiti, e
> stanno DENTRO le istanze.** Il censimento del 14/08 ne aveva tolti 57 camminando i frame;
> l'istanza `box-message/head-my-poste` del frame **xs** dichiarava `Responsive = md` ed era
> rimasta. Tre difetti da un pin solo — barra colorata **66** invece di 50, `padding-y` **8**
> invece di 12, box **82 invece di 90** — e due dei tre invisibili a qualunque misura di
> altezza. I token (`component/box-frame/bar-width` 50·66·66·66 e il padding 12·8·8·8)
> **esistevano già coi valori giusti**: a sbagliare era il modo in cui venivano risolti.
> Censiti tutti i pin discordi delle quattro bande: **7**, e sei erano inerti — tolti lo
> stesso, perché *un pin che ripete l'antenato non ha ragione di esistere, e finché esiste
> la classe può ricomparire*.

> **La lezione del ghost CTA, ripagata per la seconda volta in due giorni.** In
> `bg/config-01-stretch` e nella `picture/stretch` del carosello «In evidenza» la CTA era
> `button/text/default Size=xs` (**36**) dove `cards-bg-03.html` e
> `cards-picture-stretch-00.html` danno `.btn.btn-xs.btn-default.btn-link` (**24**,
> `core.css:10322`), cioè `link/default`. ⚠ E il tier è diverso fra le due: sulla card bg la
> correzione va sulla **main** (consumatore unico), sulla picture sull'**istanza**, perché
> `cards-picture-stretch-01` e `-02` — quelli che `home` e `brand` usano — hanno
> `.btn.btn-xs.btn-default` **senza** `.btn-link`, e lì i 36 sono giusti. *Prima di
> correggere una main, chiedi se i consumatori vogliono davvero la stessa cosa.*

**Il cancello visivo ha poi trovato sei difetti di contenuto, tutti a checksum invariato**:
le quattro fotografie delle card picture (cascata degli asset chiusa al **terzo** gradino,
create nella page `Asset` con l'@2x del kit), tre centrature a xs, e una regressione.

> **Una MIA nota dichiarava un fatto del kit che il kit non dice.** Il diario del 21/08
> scriveva «il kit dà "Saldo" e "Linea"» e su quella riga una correzione precedente aveva
> accorciato le etichette; il markup ha `>Saldo\n totale</span>` e `>Linea\n fibra</span>`.
> La «correzione» **aveva introdotto** il difetto. *Una nota è una traccia di dove guardare,
> non una fonte: il kit si rilegge.*

> **Ho cambiato due proprietà nella stessa passata e ho rotto md.** Insieme al bottone ho
> ridimensionato l'immagine della card picture usando `mainComponent.height` come bersaglio
> senza verificare che fosse il numero giusto: a xs la `resize` è stata un **no-op
> silenzioso**, a md ha portato la card da 210 a 188. La leva giusta è
> `layoutSizingVertical` — `FILL` dove la riga detta l'altezza, `HUG` a xs, dove il wrap era
> `FIXED 185` e ritagliava 195 di contenuto.

> **Ordinare per `x` ha selezionato i nodi sbagliati.** Assegnando le quattro fotografie
> alle card, le due onde `bg-pattern-content-01-cyan` — larghe 3300 — si ordinavano per
> prime a xs, sm e md e si sono prese la vernice. Ripristinate da nome e hash della banda
> **lg**, che il difetto non aveva toccato, e rifatta l'assegnazione con un filtro
> `width < 1000`. *Una banda risparmiata da un errore è anche l'unica copia buona che hai.*

**Passo 0, e la correzione che ne è uscita.** 67 radici aperte sul file; tre pin stanno sul
gruppo `MyPoste — pagine` e **uno solo cade su questa schermata** — «la posizione di questo
comando è corretta?», sulla `col-4` di «Il mondo Poste» a sm. Aveva ragione: nel kit il
comando sta in `.btn-container.btn-container-right`, cioè allineato a **destra**, col bordo
destro del bottone sul bordo destro del contenuto della colonna a tutte e quattro le
larghezze (402 · 744 · 981,98 · 1237); in Figma il frame si chiamava già
`btn-container btn-container-right` **ed era `primaryAxisAlignItems: MIN`**.

> **Il nome del nodo dichiarava l'ancora e il nodo non la seguiva** — il gemello esatto di
> «il nome di un nodo non è un'ancora» (13/08), visto dall'altro verso. In tutti e due i
> casi il nodo è internamente coerente, quindi nessun censimento sui valori vede niente; a
> nominarlo è stato un essere umano che guardava. Corretto sulle quattro bande, **200
> altezze ferme a 555.594,8827** riletta col dump interlacciato completo.

> **La proiezione del pin è la misura; il raggruppamento per `node_id` è solo un indice.**
> Avevo letto «due commenti su `myposte-index — sm`» dall'elenco raggruppato: i tre thread
> condividono il `node_id` del **gruppo di pagina**, che contiene sei schermate. Proiettati,
> gli altri due sono di `bacheca-messaggio` e di `profilo`.

## Gli stati d'interazione: quattro buchi in un modello quasi completo (26/08)

Richiesta dell'utente: **cercare tutti gli stati del kit (hover ecc.) e implementare quelli
che in Figma non ci sono.** Il lato kit era gia' censito il 20/08; mancava il join col lato
Figma. Rapporto in [`scratchpad/stati-figma-join.md`](scratchpad/stati-figma-join.md).
Cancello: **200 frame, checksum `555.712,8827` identico alla cifra** prima e dopo — uno
stato nuovo che nasce spento *deve* lasciare fermo ogni pixel, e un delta ≠ 0 sarebbe stato
la prova di uno stato modellato dentro il flusso invece che sopra.

**Il lato Figma era molto piu' avanti della lista d'attacco del 20/08**: 17 famiglie con
`Focus Ring`, le quattro `button/*` complete, `Modal`, `Offcanvas` coi due pannelli,
`.atom/skip-link`, i filetti di scorrimento, `link/lever`, `table/row`, i puntini. Il lavoro
non era «implementare gli stati» ma trovare i quattro buchi rimasti. Fatti: `State=pressed`
su `link/default` (+ la sua `hover` era legata a `label/**enabled**`); asse `State` su
`.atom/carousel-serviceso/sm-xs` (`.keybtn`) con l'anello di `.keybtn-wrap::after`; la
underline di hover su `navbar/object`; **69 anelli di focus su 15 famiglie** focalizzabili
che non l'avevano.

> **La sonda che un censimento chiede a fine documento va scritta, o il censimento dopo la
> riscrive diversa.** `tools/gate/sonda_stati.mjs` misura hover/focus/active a N larghezze
> col protocollo del progetto, e **si rifiuta** (uscita 3) se il controllo positivo non
> reagisce. Ha subito trovato tre errori nel censimento che la chiedeva.

> **Il nodo che porta la pseudo-classe e il nodo che cambia non sono lo stesso** — in questo
> kit e' la regola, non l'eccezione: `.keybtn:hover .keybtn-wrap::after`,
> `.navbar-object:hover span:nth-child(2)::after`. Forzare `:hover` sul nodo *misurato*
> restituisce «nessuna differenza», che e' un negativo falso e non si smaschera rileggendo
> il rapporto. Da qui `--su=<antenato>`: con `--su='.keybtn'` lo stesso nodo passa da
> «NESSUNA DIFFERENZA» a undici proprieta' mosse.

> ⚠ **Correzione: `forcePseudoState` accende `:hover` benissimo.** Il 20/08 avevo scritto il
> contrario e ci avevo costruito sopra l'obbligo del mouse vero. A non reagire era il
> **controllo**, perche' `.stretched-link::after` copre la card e intercetta il puntatore:
> *il negativo era del trasporto, non del meccanismo*. I due non sono ridondanti — il
> forzato accende l'elemento **che hai chiesto**, il mouse quello **che sta sopra**, e la
> loro differenza e' un dato. Il forzato e' anche l'unico che funziona **sotto la piega**,
> dove il mouse misurerebbe un altro elemento senza fallire perche' il protocollo vieta lo
> scroll.

> **Tre varianti identiche alla cifra sono uno stato dichiarato che non rende niente**, e
> nessuna lettura presa da sola lo dice. `navbar/object` aveva `enabled|hover|pressed` con
> gli alberi uguali campo per campo: la `hover` non portava la barra 2px del kit e la
> `pressed` era **inventata** (`.navbar-object:active` non cambia nulla). Costruita la
> prima, ritirata la seconda. Stessa firma di `.atom/user` e di `has border`.

> **Una famiglia senza consumatori non produce nessun numero, quindi nessun cancello la
> guarda.** `navbar/object` ha **0 istanze**, e con lo stato mancante nascondeva anche
> l'etichetta su `component/button/label/md` (16/**46**) invece di
> `component/header/slim/label` (16/32, creato il 13/08 *per questa ancora*) e il padding
> 6/10 assente: scatola 46 dove il kit da' **44**. Corretto nello stesso giro perche' a
> rischio zero — e la guardia nello script si rifiuta se le istanze non sono 0.

Fatti del kit da non ri-derivare. `.btn.btn-link`: riposo `#0047BB`, hover **`#4270E4`** +
underline, focus colore *enabled* + underline + anello, active **`#00297A`** — e **l'icona
non cambia colore in nessuno stato**, quindi `icon/hover` e `icon/pressed` che aliasano il
primitivo di `icon/enabled` sono **fedeli, non un difetto**. `.keybtn-wrap::after` e' un
cerchio `opacity: 0` a riposo (non rende, quindi invisibile ai tre cancelli) che su hover
**e su focus insieme** (core.css:12538 e :12547 dichiarano le due pseudo-classi nella stessa
regola) diventa `opacity: 1`, bordo `1px #4270E4`, **88** per `.keybtn-large` e **72** per il
`.keybtn` nudo; ⚠ a riposo resta **64 in entrambe le forme**, perche' le regole di dimensione
sono su `.keybtn-wrap.keybtn-large::after` e nel markup il modificatore sta sul `.keybtn`,
**non sul wrap**. `.navbar-object:hover` → barra **2px `#1A1C1E`**, `bottom: 2`, `right: 0`,
`width: calc(100% - 8px)` (core.css:8556): in Figma un frame `ABSOLUTE` con vincolo
**STRETCH**, cosi' segue l'etichetta invece di congelare i 44px misurati.
`.stretched-link` **non chiede una famiglia sua**: e' `.btn.btn-link` piu' un `::after`
**trasparente** esteso alla card — area di click, non resa.

> **Il ring di focus resta la voce col miglior rapporto copertura/costo**, ed e' un valore
> solo: `outline: 3px #E47701` su tutto il kit, acceso **solo da tastiera** (ogni selettore
> e' `:focus:not(.focus-mouse)`, e `.focus-mouse` la mette il JS al `mousedown`,
> `utilita.js:694-700`). Chi lo misura cliccando non vede niente. In Figma e' un frame
> `focus-ring` `ABSOLUTE` a `-3/-3`, scatola `+6`, stroke 3 `INSIDE` su
> `color/accessibility/border/focus`, spento e pilotato da una BOOLEAN.
> ⚠ `strokesIncludedInLayout` **non si scrive su un frame con `layoutMode: NONE`** — e su un
> anello serve `false`, che e' gia' il default: la riga era solo rumore, ed e' costata una
> chiamata.

### Secondo giro, direttiva «ciò che è nel kit, mettilo» (26/08)

Costruito il set **`scrim`** (page Overlay), `tipo = offcanvas | modal`, coi token semantici
`color/display/overlay/{scrim,backdrop}`. Ritirato lo stato `focus` di `link/default` dopo
averlo costruito e misurato. Cancello: **199 righe su 200 identiche alla cifra**, e la
duecentesima è una correzione (sotto).

> **«Quale dei due è il valore» era una domanda mal posta.** Il kit non dichiara un velo
> ambiguo: ne rende **due** — `#overlay` `#1a1c1e` (core.css:12121, iniettato da
> `overlayCreate()` su 49 pagine) e `.modal-backdrop` `#000000` (bootstrap.css:5901, 2
> pagine), stesso `inset: 0` e stesso z-index 1040. La lettura fedele non è scegliere: è
> modellarli tutti e due e tenere la segnalazione che due veli per lo stesso ruolo sono un
> difetto **del kit**. In tutti e due l'`opacity: .5` sta sull'ELEMENTO, non nel colore:
> in Figma nodo a `opacity 0.5` e fill sul colore pieno — si modella il meccanismo.

> ⚠ **La decorazione del testo NON è per variante quando le etichette hanno lo stesso nome
> di layer.** Figma propaga la modifica di un layer alle varianti sorelle: su `link/default`
> **una** `setTextStyleIdAsync` su **una** etichetta cambia **tutte e sei** — verificato in
> call pulita, mentre la lettura in-call dice il contrario. Falliti, in quest'ordine:
> scrittura sul nodo, sul range, riscrittura dei `characters`, ricostruzione del nodo TEXT da
> zero, scollegamento dalla property `Label Text`. Il test che chiude la diagnosi è quello
> **d'ordine** — scrivere le sottolineate per prime e le altre per ultime: se l'ultima
> scrittura vince per tutte, la condivisione è strutturale. I **legami di fill** invece sono
> per nodo e funzionano: colore sì, decorazione no.

> **Corollario: `focus` su `link/default` non è rappresentabile**, perché differisce da
> `enabled` per la sola underline — senza, sarebbe uno stato dichiarato che non rende niente,
> cioè il difetto trovato su `navbar/object` lo stesso giorno. Costruito e ritirato. Costo
> dichiarato: la underline di `hover` è andata persa e non si rimette via script (riscriverla
> la porterebbe su `enabled`, cioè su 50 pagine); si rimette a mano dall'interfaccia, dove la
> propagazione non scatta.

> **Misurare prima di costruire ha ristretto il lavoro da cinque famiglie a una.** Il `focus`
> del kit è distinto solo su `.btn-link`: su `.btn-primary`/`.btn-secondary` e su
> `.btn-default` (Size=default) rende come l'hover, e su `.btn-xs.btn-default` rende come
> l'enabled (la underline la porta il solo `:hover`, core.css:10287). Lì «hover + Focus Ring»
> e «enabled + Focus Ring» erano già esatti, e non serviva nessuna variante nuova.

> **E stavo per «correggere» una famiglia sana.** La prima lettura di `button/text/default`
> diceva `enabled` e `hover` identici: misurava il **nodo variante** invece del `wrap`, che è
> il nodo che dipinge. Letto il wrap, la famiglia è completa e giusta — bordo `#0047BB` su
> hover a `Size=default`, underline a `Size=xs`, `border-pressed` su pressed.

> **Il cancello ha corretto una schermata dichiarata chiusa.** `profilo — xs` è passata da
> 2713 a **2653**, che è **il valore del kit**: non una regressione ma la pagina che arriva
> sul numero giusto — quindi `profilo` non era a Σ 0 a xs, era **+60**, e la base ne
> dichiarava un terzo valore ancora (`figma-altezze.json`: 2793). *Un delta inatteso si
> giudica contro il kit, non contro il baseline: il baseline può essere il difetto.*

### `.atom/carousel-serviceso/sm-xs` portata al kit (26/08)

Cancello: **200 frame, delta 0**, e le cinque consumatrici (`home`, `brand`, `myposte-index`,
`conti`, `carte`) ferme alla cifra. Fatti del kit da non ri-derivare: `.keybtn` rende **144**
alle quattro bande; composizione `padding-top 4` del `.keybtn` + `[icona + gap + etichetta +
8]` del wrap, con **icona + gap = 92 costante** — `-large` sposta 16px dal gap all'icona
(80+12) rispetto alla forma nuda (64+28) e **il totale non cambia**. Etichetta **14/20 peso
600** (`component/carousel/servizio/label`, che esisteva con l'ancora giusta e non la
consumava nessuno).

> **Un difetto del main mascherato dalla geometria stantia delle istanze non è innocuo: è una
> bomba a orologeria.** Il main diceva **168** (etichetta su `component/button/label/xs`,
> 14/**30**) e le 35 istanze rendevano **144**, cioè il kit. Le cinque pagine combaciavano col
> kit *mentre il modello sbagliava*, quindi nessun cancello poteva vederlo — e il primo giro di
> ricalcolo avrebbe aggiunto 24px per voce, fino a 192 per pagina, su cinque pagine chiuse. La
> prova che la correzione è giusta è **doppia**: il main scende a 144 **e** il cancello resta a
> delta 0.

> ⚠ **L'asse ha DUE valori, non tre**: la voce di backlog chiedeva «64 · 80 · 108», ma
> `.keybtn-extralarge` è **CSS morto** (zero occorrenze nel markup delle 50 pagine, già
> nell'elenco delle regole senza ancora). *Una voce di backlog con dei numeri dentro va
> ri-censita prima di eseguirla* — terza volta.

> **Con l'`HUG` la forma nuda cambiava il numero di righe**: icona 64 → larghezza 80 →
> l'etichetta va a capo una volta in più → 164 invece di 144. Nel kit `.keybtn` è
> `display: block`, quindi la larghezza è quella della **colonna**: la misura del main è solo
> un riferimento e va fissa.

> **E ho letto male un render, per la terza volta.** L'anello di hover sembrava tagliato e
> avevo concluso che `resize()` non scalasse l'artwork del badge: falso, i figli erano già a
> 64. L'anello è ancorato a `top: 0` e sta **dietro** l'icona (`z-index: -1`), quindi il suo
> arco superiore è coperto dal disco — la resa del kit. *La verifica che discrimina non è
> guardare meglio: è leggere le misure dei figli.*

### Il join dei VALORI sugli stati: sette famiglie, due sbagliate (26/08)

Il rilevatore delle collisioni prova che nessuno stato e' *vuoto*; non prova che renda la cosa
giusta. Aperte le famiglie rimaste: **`text-field`/`select`/`text-area`, `carousel-arrow`,
`pagination/item`, `tab/tab-item`, `table/row` sono corrette**; `list/item` e
`list/content-item` no. Cancello: **200 frame, delta 0**. Dettaglio in
[`scratchpad/stati-figma-join.md`](scratchpad/stati-figma-join.md) §5-quater.

> **Il difetto era la regola del CONTENITORE sbagliato.** `.atom/list/content-item` dipingeva
> su hover un fondo `#f2f8ff` che nel kit esiste — ma appartiene al **drilldown**
> (`.drilldown-menu-content … li:hover`, core.css:12293), non a `.menu-navigazione`, che e'
> l'ancora dichiarata della famiglia. Il kit li' da' `#4270E4` + underline e **nessun fondo**
> (core.css:12432). Il `selected` invece era giusto: anche menu-navigazione ha
> `li.menu-item-active` con quel fondo.

> **Un fondo di hover sta quasi sempre sull'ANTENATO, e va misurato li'.** Forzando `:hover`
> sull'`<a>` il fondo non compariva, e la conclusione «Figma inventa» era giusta **per caso**:
> la prova che regge e' misurare il `<li>` — dove il fondo *non* cambia mentre `li:hover a`
> cambia colore.

> ⚠ **La propagazione degli stili fra varianti NON e' universale: va provata per famiglia.**
> Su `link/default` una `setTextStyleIdAsync` su un'etichetta cambiava tutte e sei; su
> `list/item` — stesso nome di layer, 17 varianti — **non propaga affatto**. La regola che
> avevo scritto e' piu' stretta di quanto pensassi. Il test e' controllato: una scrittura, una
> rilettura in call pulita, si conta quante varianti si sono mosse. ⚠ E il predicato va scelto
> bene: il mio primo contatore diceva «propagato» perche' trovava due varianti sottolineate,
> e la seconda lo era **da prima**.

> **La underline si porta con uno STILE, e il file ne aveva gia' due, uno per peso** —
> `component/link/medium-hover` (16/24 Semi Bold) e `component/list/item-link` (16/24
> Regular). Ogni hover e' stata appaiata alla gemella `default` per leggerne il peso: metriche
> identiche, zero movimento.

> **`.form-control:focus` NON muove il layout**, contro il mio stesso sospetto: il campo resta
> **40** col bordo a 2px, perche' e' border-box. L'unico stato del kit che poteva spostare le
> altezze non le sposta.

> **Due forme di freccia, e campionarne una sola da' un negativo falso.** «`.slick-prev` hover:
> nessuna differenza» era la freccia dell'**hero** (`::before` 36x36, raggio 48); quella dei
> caroselli normali (25,19, raggio 16) su hover prende `#4270E4` e `.slick-disabled` `#E2E2E6`.

Fatti del kit da non ri-derivare: `.form-control:focus` = bordo inferiore 1→2px e
`#909194`→`#0047BB` (`color/neutral/60` → `color/interaction/default/border/enabled`);
`.table-hover tbody tr:hover` = `#F5F5F7`; `.pagination > li > a:hover` = bianco su `#4270E4`,
`.active` bianco su `#0047BB`, `:focus` fondo `#EEEEEE`; le voci di `.nav-tabs` sono `#0047BB`
**attive e non**; `.menu-navigazione … li a` e' **16/24 peso 600** e il `li` ha padding 8/0/8/28.
⚠ I campi `disabled` e `readonly` hanno **zero occorrenze** nel markup delle 50 pagine.

### Gli stati cablati nel prototipo (26/08)

`setReactionsAsync` sulle varianti, `ON_HOVER` / `ON_PRESS` con `navigation: 'CHANGE_TO'`.
Il file ne aveva gia' ~48 fatte a mano e **proprio per questo disomogenee** (`button/icon`
completo, `button/text/*` solo a `Size=xs`, `link/default` una variante su due, e una variante
di `button/default` col `press` ma senza hover). Aggiunte **36**; su Action la copertura e' ora
**69 su 69**. Dettaglio in [`scratchpad/stati-figma-join.md`](scratchpad/stati-figma-join.md)
§5-quinquies.

> **La regola del cablaggio e' quella dell'ancora, applicata al prototipo: il collegamento
> resta DENTRO il gruppo**, cioe' cambia `State` e nient'altro. Cablati solo `hover` e
> `pressed`, che sono stati del puntatore; `active`, `selected`, `open`, `disabled` no — nel
> kit li muove il JS, e legarli a un `ON_CLICK` sarebbe inventare un comportamento.

> ⚠ **`setReactionsAsync` SOSTITUISCE l'intero array**, quindi ogni scrittura deve ricomporre
> l'esistente. Ma la fusione ingenua — «salta se questa destinazione c'e' gia'» — lascia
> sopravvivere una destinazione **sbagliata** come secondo trigger: la prima passata ha creato
> due `ON_HOVER` sulla stessa variante. La guardia che li trova non conta i duplicati, guarda
> il **gruppo**: una reazione di stato che cambia anche un'altra property e' fuori contratto
> per costruzione. Cosi' sono emersi due errori preesistenti su
> `.atom/button-group/chip/single`, dove l'hover di una chip selezionata la mostrava
> **deselezionata**.

> **`ON_HOVER` e `ON_PRESS` sono trigger «while»**: Figma torna da se' alla variante di
> partenza all'uscita o al rilascio — cablare il ritorno sarebbe rumore. E **il focus resta
> fuori**: non esiste un trigger `ON_FOCUS`, quindi la BOOLEAN `Focus Ring` si accende a mano.

## Uno pseudo-elemento invisibile a riposo è uno stato non ancora misurato (26/08)

Rilievo dell'utente: *«mi sembra che ci siano stati anche sulle card e sui carousel»*.
Misurato: **sulle card aveva ragione — nessuna delle 36 famiglie della page `Card` aveva un
solo stato** — sui caroselli a metà. Dettaglio in
[`scratchpad/stati-figma-join.md`](scratchpad/stati-figma-join.md) §7.

> **`.stretched-link::after` non è «area di click, non resa».** Il censimento del 20/08
> l'aveva archiviato così, e il fatto era giusto: a riposo il pseudo-elemento che copre la
> card è **trasparente**. Sbagliata era la domanda — descriveva il **riposo** e concludeva
> sull'**hover**. Misurato in hover, `core.css:9146` gli mette **1px `#4270E4` su tutti e
> quattro i lati**, cioè un filetto che traccia il perimetro della card; e
> `a.stretched-link:focus::after` (`:1371`) mette l'anello di focus **attorno alla CARD, non
> attorno al link**. Su `.panel-cards-service.mode-ctaset` il kit lo ribadisce spegnendo
> l'anello sui figli e riaccendendolo sull'`::after` (`:1449`).

> **L'insetto dell'overlay dipende dal BORDO del pannello, perché l'`::after` si posiziona
> sul suo PADDING box.** Pannello bordato → `x=1, y=0, w=W, h=H+1`; pannello senza bordo →
> `x=0, y=−1, w=W+2, h=H+3`. Due regole con la causa scritta, non un numero per famiglia da
> ricordare. Consumatori misurati **dal DOM**: `.stretched-link` compare in 5 include, e due
> non li include nessuna pagina — `service` (myposte-index ×10, raggio 12),
> `bg/config-01-stretch` (×2), `simple/icon` (brand ×3), `Box-message/rack/payment-card`
> (conti ×2, carte ×2, **senza bordo**).

> **Quando l'interazione AGGIUNGE un sovrapposto, il carrier è una BOOLEAN, non un asse.**
> 19 varianti, **38 overlay**, zero varianti nuove: raddoppiare le 12 di `simple/icon` per
> una presenza sarebbe la macchina di segnaposto già criticata su `button-group`. È lo stesso
> modello del `Focus Ring` — FRAME `ABSOLUTE`, vincoli `STRETCH`, spento di default — e per
> questo **non muove un pixel**. Limite dichiarato: una BOOLEAN non si cabla nel prototipo.

> **Un asse che esiste non è un asse completo, e il rilevatore delle collisioni non lo vede.**
> `.atom/carousel-dot` aveva `state = current | other | **hover**`: l'hover come terzo valore
> dell'asse dell'**identità**, largo 16. Ma `.slick-dots li button:hover` è `!important` e
> vale anche sull'attivo **senza toccare la larghezza**, quindi il puntino attivo in hover —
> largo **28** — non era esprimibile. Le tre varianti erano diverse fra loro alla cifra
> (nessuna collisione) e l'hover c'era (nessun buco nel join): la domanda che discrimina non
> è «l'hover esiste?» ma **«per ogni valore dell'identità, esiste il suo hover?»**.
> Ristrutturato in `state × hover`, 4 varianti; i rename preservano gli id, **236 istanze su
> 236 sopravvivono**, e la variante rinominata ne aveva 0.

**Quello che invece era già giusto, e che va scritto per non ri-misurarlo**:
`.atoms/carousel-arrow` è **completa**, compreso il glifo che in hover passa **da blu a
bianco** (`001b-arrow-forward-m-primary33.svg` → `-neutral100.svg`) — la mia verifica del
giro prima l'aveva registrato a metà. ⚠ E quell'hover vale **solo per i caroselli ordinari**:
`#content-abstract-hero .hero-arrows` lo annulla (`core.css:7175`). `.atoms/carousel-b-item`
è completa perché **l'hover cancella il gradiente di avanzamento**, quindi una sola variante
copre ogni `completion`. `.slick-autoplay-toggle-button` **non ha hover**: l'`opacity .75 → 1`
del vendor è già annullata a monte, misurato identico su `self` e `::before` — resta il solo
anello, e modellare quell'hover sarebbe lo stato vuoto già ritirato su `navbar/object`.

⚠ **Due cose aperte che questo giro ha trovato e non ha chiuso.** I quattro frame di
`menu · Menu (drilldown aperto)` **sbordano** (contenuto più alto della scatola di
1525 · 615 · 955 · 700): è la classe che la guardia sullo sbordamento esiste per prendere, e
il cancello riporta `ok: false` per quello. E la base delle 200 altezze era **stale di 47
righe** rispetto a `grezzo/figma.tsv` di `6cbe0f6`: rigenerata: nessuna riga mossa appartiene
alle famiglie toccate qui.

> **Terza volta che ribatto a mano un TSV della macchina e ci metto un errore** (`form-esito-01
> — md` da 989 a 939,1875). L'ha preso la **guardia sulla somma**, non la rilettura: 557 328,47
> contro 557 378,2825. Il totale si confronta sempre, anche quando «si vede» che le righe ci
> sono tutte.

## La tavola di copertura degli stati (27/08) — `scratchpad/copertura-stati.md`

Alla domanda «gli stati ci sono tutti?» non si poteva rispondere con un numero: le due metà
del censimento esistevano da giorni e non erano mai state **unite**. Fatta la giunzione —
lato kit (20/08, 422 regole filtrate con la regola dell'ancora) × lato Figma (194 famiglie,
262 assi variante) — con il **residuo esplicito**: **24 bersagli coperti, 4 residui nominati.**

> **Il predicato che discrimina non è «l'hover esiste?» ma «per ogni valore dell'identità,
> esiste il suo hover?»** — cioè `X.identità:hover` è una **terza** resa? Misurato su quattro
> famiglie che ne avevano la firma (`pagination/item`, `tab/tab-item`, `link/lever`,
> `tab/vertical-item`): **in tutte e quattro `.active` batte `:hover` nella cascata**, le rese
> sono mutuamente esclusive, e `hover` come valore dello stesso asse è **corretto**. Il
> puntino era l'eccezione — lì l'hover è `!important` e vale anche sull'attivo. *Un
> rilevatore strutturale non basta: la stessa forma d'asse è giusta in quattro casi e
> sbagliata in uno, e a decidere è il kit. Un censimento fatto solo sulla forma avrebbe
> proposto cinque rifacimenti, quattro dei quali avrebbero peggiorato il file.*

**I due buchi veri, costruiti**: `.atom/top-menu-action` (`.fedbar-object`, 37 pagine —
`#1A1C1E → #0047BB` su **etichetta e icona**, perché l'svg segue `currentColor`) e
`.atom/tab/tab-item` (`.nav-tabs > li > a`, `#0047BB → #4270E4`). Nessuna geometria, quindi
nessun cancello numerico poteva vederli.

> ⚠ **Il predicato sul NOME dell'asse è la trappola, e mi ha fatto scrivere una cosa falsa.**
> La prima passata cercava `^state=` e ha mancato `.atom/tab/tab-item`, il cui asse si chiama
> **`tab state`**: ne avevo concluso «non modella l'attivo», e l'attivo c'era. Nel file gli
> assi si chiamano in **83 modi diversi** (`Checked`, `Selected`, `status`, `tab state`,
> `toggle-position`, …): si filtra sui **valori**, mai sul nome.

**E il giro ha sciolto geometria stantia su quattro schermate che la base dava per derivate**:
`serv-online-spedizioni` Σ1216 → **0**, `brand` 297 → **0**, `serv-online-pagamenti` 217 → **0**,
`milano-cortina` 52 → **0**. Nove righe mosse, −1777,40, tutte **esattamente sul valore del
kit**; il ciclo passa da **13 schermate aperte a 9**.

> **Un totale che si muove dopo una scrittura che non può muovere pixel è geometria stantia
> che si scioglie, e va letto contro il KIT, non contro il baseline.** Un'ora prima avevo
> riportato quelle quattro come «derivate, causa da attribuire»: la causa era che nessuno le
> aveva più ricalcolate. *Una deriva rispetto al baseline e una scatola non ricalcolata
> producono lo stesso numero, e si distinguono solo confrontando col kit.*

⚠ Residui nominati (dettaglio in `copertura-stati.md` §3): `.pi-targetarea` — il §3 del 20/08
la dà `GEO` e il rilievo dello stesso giorno dice «non muove nessuna geometria», e le due
voci **si contraddicono**; `.building-blocks/list/item` — `first`/`rest` (bordo del `<li>`) e
`hover` (colore dell'`<a>`) sono ortogonali, quindi «prima voce in hover» non è esprimibile;
`.atom/list/content-item` e `.atom/menu-navigazione/item` dichiarano **la stessa ancora** e
solo la prima ha l'hover — doppione da sciogliere, non buco; `.carousel-indicators` è il
carosello di Bootstrap, da chiudere con la regola dell'ancora.

## `.pi-targetarea`: la contraddizione sciolta, e il token che ha il nome giusto (27/08)

Il §3 del censimento del 20/08 dava `.pi-targetarea` (la navigazione della fedbar, 37 pagine)
come `GEO`; un rilievo dello **stesso documento** diceva «non muove nessuna geometria: solo
l'anello di focus». Misurato dal DOM, `self` e `::after`, voce attiva e non: **ha ragione il
rilievo**. L'hover è `#1A1C1E → #0047BB` e nient'altro.

> **Le proprietà che il §3 chiamava `GEO` sono quelle dell'`::after` di `.active`** —
> `bottom −2,8`, `height 3`, `left 0`, raggio 8/8/0/0: la sottolineatura della voce corrente,
> attribuita all'hover. E `background: none; border: none; text-decoration: none`
> (`core.css:8293-8299`) è dichiarato **identico per la base e per hover/focus**: è un reset,
> non un cambiamento. *Due voci dello stesso censimento che si contraddicono si sciolgono
> misurando, e la perdente non è quella scritta peggio: è quella dedotta dai SELETTORI invece
> che dal reso.*

**Due sospetti aperti dal dump e smentiti dalla misura**, che valgono più della correzione:

- **la quarta variante che «manca» è giusta che manchi.** `.atom/top-menu-item` è
  `active × state` con **tre** varianti: `active=true, state=hover` non esiste, e il kit dice
  che è corretto — la voce attiva **non fa hover**, come `pagination`, `nav-tabs` e
  `link-lever`. Un set incompleto non è per forza un buco.
- **`active-indicator` non è «acceso su tutte le varianti»**: è `visible: true` in tutte e tre
  ma governato dall'**opacità** (0 / 0 / 1), e sul reso solo la voce attiva mostra i 74×3.
  *`visible` e `absoluteRenderBounds` non rispondono alla stessa domanda, e un censimento che
  legge il primo accusa un meccanismo sano.*

**Il difetto vero era il colore**: `state=hover` dipingeva `#4270E4`, legato a
`color/interaction/default/label/**hover**`, dove il kit dà `#0047BB`. Rilegato a
`.../label/enabled`; allineata anche la `y` del chevron (13 → 10), che divergeva dai fratelli.

> **Nella fedbar l'hover PROMUOVE un'etichetta neutra a `#0047BB`; non porta un'etichetta già
> blu a `#4270E4`.** Vale per `.pi-targetarea` (navigazione) e per `.fedbar-object` (azioni),
> corretti lo stesso giorno con lo stesso valore. È il contrario della regola generale del kit,
> e per questo **il token «ovvio» è quello sbagliato**: `label/hover` ha il nome giusto e il
> valore sbagliato per questa ancora.

Copertura: **25 bersagli coperti, 3 residui**. Cancello 200/200, delta −0,0001.

⚠ **Confine di sessione (direttiva utente, 27/08): un'altra sessione lavora sulle schermate,
questa si attiene agli STATI.** Il cancello delle 200 altezze si esegue in **sola lettura** —
niente scritture sotto `scratchpad/ciclo-schermate/`, che è base derivata e appartiene a chi
possiede il ciclo. Se un giro sugli stati muove delle righe, si riporta il fatto invece di
aggiornare la base.

## I tre residui chiusi, e due difetti trovati guardando (27/08)

Copertura degli stati: **28 bersagli su 28, zero residui** (`scratchpad/copertura-stati.md`).
Cancello 200/200 in sola lettura, delta −0,0001.

> **Un caso «non esprimibile» va misurato prima di costruirlo.** Su
> `.building-blocks/list/item`, `first`/`rest` (bordo del `<li>`) e `hover` (colore
> dell'`<a>`) stanno su nodi diversi, quindi «prima voce in hover» sembrava mancante.
> Misurato: **l'hover rende identico su `first` e su `rest`**, e nessuno dei due `li` cambia.
> La combinazione non ha una resa propria — nessuna variante da costruire. *La firma
> strutturale di un buco non è il buco.*

> **Due regole di hover su nodi diversi si compongono, e misurarne una sola dà il risultato
> sbagliato.** Nel menu di navigazione `li:hover a` (`core.css:12392`) porta il solo colore e
> vale **anche sull'attiva**; `li:not(.menu-item-active) a:hover` (`:12432`) aggiunge la
> underline e la esclude. Forzando la pseudo-classe su un nodo solo se ne vede una — il CDP
> non la propaga agli antenati. Composte: non attiva → `#4270E4` + underline; **attiva →
> `#4270E4` senza underline**, cioè una terza resa. `.atom/menu-navigazione/item` è passata a
> `state = default|active` × **`hover = no|yes`** — le «4 varianti» che la sua stessa
> descrizione prometteva.

> **Il doppione erano due cose diverse, e una portava un'ancora FALSA.**
> `.atom/menu-navigazione/item` misura **428×40 raggio 8** (il kit) e vive nell'offcanvas;
> `.atom/list/content-item` misura 111×40 raggio 0, ha **30 istanze su 33 orfane**, e
> dichiarava in descrizione l'ancora `.menu-navigazione`. Corretta. ⚠ E va detto: la
> correzione dell'hover del 26/08 su quella famiglia era stata decisa sulla forza dell'ancora
> falsa — il valore resta difendibile, la giustificazione no.

> **`.carousel-indicators` non era morta: `content-hero-double-01.html` è incluso da
> `hub-scheda`.** Misurato: attivo 12×12 pieno bianco, default 10×10 contornato con
> `margin: 1` (stessa scatola di 12), raggio 10, numero nascosto da `text-indent: -999px`, e
> **hover IDENTICO** — nessuno stato d'interazione. Costruito `.atom/carousel-indicator`.
> ⚠ Non composto in `hero/content-double` (che porta solo le frecce): tocca la geometria di
> `hub-scheda`, e spetta a chi possiede la schermata.

### La verifica visiva su `.atom/carousel-serviceso` (richiesta dall'utente)

Affiancato il render Figma allo scatto del kit (`brand`, 1334, dsf 2). Due difetti che
**nessun cancello numerico poteva vedere**, tutti e due sull'etichetta:

| | kit (misurato dal reso) | Figma |
|---|---|---|
| a riposo | **`#1A1C1E`** | `#000000` ✗ |
| in hover | `#4270E4` **+ underline** | `#4270E4`, senza underline ✗ |

> **Il CSS diceva metà della verità, e il reso l'altra metà.** `.keybtn { color: #1a1c1e }`
> e le regole di hover toccano **solo `.keybtn-wrap::after`** — da cui «l'hover non cambia
> l'etichetta». Falso: `.keybtn` è un **`<a>`**, quindi eredita l'`a:hover` generico, che
> porta colore *e* underline. *Leggere il CSS dice cosa è POSSIBILE, non cosa il kit RENDE —
> e qui la regola che vince non è nel blocco che stai leggendo.*

> **Il nero puro, di nuovo.** `#000000` sull'etichetta è la stessa classe già chiusa su 617
> TEXT il 20/08: `#000` compare **una volta sola** in tutto `core.css` e non è testo di
> pagina. Un valore che nessun censimento di geometria trova.

Allineato anche il testo di default («Preventivo Luce e Gas» → «Preventivo luce e gas», che
è la stringa del kit). ⚠ Trovato di passaggio e **non chiuso**: l'etichetta di
`.atom/carousel-serviceso` **non è esposta come property** — i consumatori possono cambiarla
solo per override diretto.

### ⚠ E la verifica visiva l'avevo fatta male: l'anello di hover era sfalsato (27/08)

Rilievo dell'utente — *«non vedi che il cerchio in hover è completamente sballato?»* — e aveva
ragione. Avevo guardato il render, verificato **colore e underline**, e dato per buono
l'anello senza misurarne la posizione.

Il difetto, misurato: in `size=default` il badge è **64 dentro una colonna da 80** e la
variante aveva `counterAxisAlignItems: MIN` → centro del badge a **40**, centro dell'anello a
**48**. Otto pixel di scarto, e solo su quella taglia — in `size=large` il badge è 80, cioè
tutta la colonna, quindi `MIN` e `CENTER` danno lo stesso risultato **e il difetto è
invisibile**. Corretto portando tutte e quattro le varianti a `CENTER`, che è ciò che il kit
fa (`.keybtn-wrap { text-align: center }`, `background-position: 50% 0`).

Geometria del kit, misurata sul reso (`brand`, 1334) — da non ri-derivare:

| | valore |
|---|---|
| `.keybtn` | 144×144, `padding: 4px 0 0 0` → il `.keybtn-wrap` parte a **y=4** |
| icona | `background-size` 80 (large) / 64, `background-position: 50% 0` → centrata, **top = 0** rispetto al wrap |
| anello (`::after`) | 88 / 72, `top: 0` **sul `.keybtn`** (il wrap è `static`), `left: 50%` + `translate(-50%)`, raggio 50%, `z-index: -1` → **concentrico con l'icona** |

> ⚠ **CORREZIONE, stesso giorno: anello e icona SONO concentrici, e la nota che avevo
> scritto qui era falsa.** Avevo dedotto «top-allineati, l'anello sporge solo in basso»
> assumendo che l'`::after` si posizionasse sul `.keybtn-wrap`. **Non è così: il wrap è
> `position: static`**, quindi il contenitore dell'`::after` è `.keybtn` (`position: relative`)
> e il suo `top: 0` cade al bordo del `.keybtn`, mentre l'icona parte a **y=4**, dopo il
> `padding: 4px 0 0 0`. Misurato: icona 4..84 (centro **44**), anello 0..88 (centro **44**) —
> e a `size=default` icona 4..68 (centro 36), anello 0..72 (centro 36).
>
> *Prima di dire dove sta un elemento assoluto, chiedi quale antenato è posizionato.* Il
> `top: 0` non è mai «zero rispetto al genitore che leggi»: è zero rispetto al primo antenato
> con `position` diverso da `static`, e qui saltava un livello — con un errore di esattamente
> il `padding-top` che stava in mezzo.

> **Un allineamento sbagliato in un auto-layout si vede solo quando il figlio è più stretto
> della colonna.** `MIN` invece di `CENTER` era già lì e non produceva nessun sintomo finché
> la taglia `default` (badge 64 in colonna 80) non l'ha reso visibile. È la firma di un
> difetto che nasce corretto per coincidenza: la variante grande lo maschera.

> **E la lezione sul metodo: «verifica visiva» non vuol dire «guarda il render».** Avevo
> confrontato ciò che stavo cercando (colore, underline) e accettato il resto. Il controllo
> che mancava costa una riga — leggere `x`, `width` e il centro di ogni figlio e confrontarli
> col kit — ed è quello che ha nominato il difetto in un colpo.

## La passata visiva sulle famiglie con stati (27/08) — `scratchpad/copertura-stati.md` §6

57 set con un asse di stato o `Focus Ring`, cinque firme (contenitore · assoluto ·
centraggio · nero puro · stato vuoto). **4 difetti veri corretti** — e **tre firme su
cinque avevano un difetto dentro**, ognuna delle quali stava per produrre una
«correzione» su una famiglia sana. È il conto che conta: il rilevatore ha trovato più
errori in sé stesso che nel file.

> **Un rilevatore che scarta la RADICE dichiara identiche due varianti che differiscono
> solo lì.** La firma «stato vuoto» faceva `firma(v).slice(1)` per non confrontare il
> *nome* della variante — che porta l'asse, quindi differisce sempre — e buttava via con
> quello anche fill, stroke e raggio del nodo variante. Sono uscite tre famiglie «con lo
> stato vuoto», **tutte e tre corrette al kit**: `.atom/slider-item` (pomello `#0047BB` →
> `#ADB5BD` sul disabilitato), `toggle/element/checkbox-radio` (`#E2E2E6`/`#C6C6C9` sul
> non selezionato disabilitato, `core.css:5426-5440` e `:5519-5532`) e
> `.atoms/carousel-b-item` (hover `#4270E4`). Si ripara tenendo la radice e sostituendone
> il **nome** con `(ROOT)`. Rifatta così: 5 candidati, e il kit dice che tutti e cinque
> sono giusti — **zero stati vuoti in tutto il file**.

> **Il colore GREZZO di un fill legato non è quello che rende.** La firma «nero puro»
> leggeva `n.fills[].color` e accusava **352 TEXT**: 348 erano legati a
> `color/neutral/10`, che è un ALIAS e vale **#1A1C1E**. Il raw è il valore che c'era
> prima del legame. È il gemello esatto della nota già scritta per gli effetti
> (*«`style.effects` legge i valori grezzi, non quelli risolti»*), applicata ai fill: un
> censimento di colore su nodi legati **non si fa sul paint**, si fa risolvendo la
> variabile.

> **Un tratto con `opacity: 0` È il `border-color: transparent` del kit**, e filtrare su
> `visible !== false` non lo vede: 24 `wrap` di `button/text/*` uscivano con un tratto
> `#000000` o `#FFFFFF` ed erano la resa giusta di `.btn-default`.

> **Il focus ring sta sulla variante la cui VERNICE coincide con quella del focus**, e
> questa regola sola spiega dodici «buchi» inesistenti. In Figma il focus si compone come
> *variante + `Focus Ring`*: dove il kit fa rendere il focus **come l'hover**
> (`.btn-primary`, `.btn-secondary`, e `.btn-default` non-`.btn-xs` — misurato su b03:
> bordo `#1A1C1E` + outline) il ring va su `hover` e su `enabled` **non ci va**; dove lo
> fa rendere **come l'enabled** (`.btn-xs.btn-default`, `core.css:10275-10285`) il ring
> va su `enabled`, e infatti c'è. Un censimento che chiede «tutte le varianti hanno il
> ring?» accusa il modello giusto.

> **Una chip selezionata non fa hover, e lo decide l'ORDINE DI SORGENTE.**
> `.switch input + span.lever:hover` (`core.css:5856`) e `.switch input:checked + span.lever`
> (`:5864`) hanno la stessa specificità **(0,3,2)**: vince la seconda perché viene dopo.
> Misurato dal DOM: sulla chip spunta l'hover dà **NESSUNA** differenza, su quella non
> spunta ne dà quattro. E le chip **non hanno il ring del kit**: il focus va sull'`input`
> 13×13 `absolute` e disegna l'**outline di default dell'UA** (`auto 5px #101010`, offset
> −2), non il `3px #E47701` di `core.css:1367` — modellarlo sarebbe inventare uno stato.

**Corretti**: `toggle/single/checkbox-radio` (`wrap` **16 → 18** su 2 varianti su 16, dove
il segno da 18 sbordava di 1px per lato; `text.gap` **0 → 4** su 1 su 16),
`Card/service` (2 TEXT `#000000` **letterale** → `color/neutral/10`), `abstract/vol`
(4 TEXT del breadcrumb con un **legame d'istanza divergente dal main** → `Theme/text`),
`text-field/text-field` (`feedback=valid, content=placeholder` aveva il `paddingLeft 0`
del pattern `content=none` contro gli 8 delle tre sorelle; **0 consumatori**).

⚠ **`tools/gate/sonda_stati.mjs` accetta ora `--percorso=/pages/...`.**
`scratchpad/pagine.tsv` elenca le 50 pagine di **produzione**, ed è la base del ciclo per
schermata; ma le chip `.switch/.lever`, `file-upload` e `Modal` rendono **solo** su una
pagina di galleria, e senza l'opzione non erano misurabili con lo strumento — chi le
verificava ripiegava sulla lettura del CSS, che dice cosa è *possibile*, non cosa il kit
*rende*. Le due prove più forti di questo giro vengono da lì.

⚠ **Il cancello dà 555.594,8827 contro i 555.600,8827 dell'ultima lettura: −6 che non è
di questa sessione.** La sola variante toccata con una superficie geometrica ha **zero
istanze**, e le altre due scritture allargano in **orizzontale**, cioè possono solo far
crescere un'altezza. Un'altra sessione sta lavorando sulle schermate (confine dichiarato
dall'utente il 27/08), e il ciclo per schermata resta suo: qui si **riporta** il delta,
non si aggiorna la base.

## La page Foundations: verificata e corretta (26/08) — `scratchpad/verifica-foundations.md`

Direttiva dell'utente: **verificare la page Foundations incrociando lo showcase del kit dove
serve, ma considerando che è una pagina che parla di DESIGN**; poi **fare le correzioni, usando
collection e stili dedicati alla documentazione**, e **a fine lavoro cancellare le variabili e
gli stili di documentazione non più necessari.**

Il criterio non è quindi il cancello di fedeltà al kit ma i tre della documentazione: **è vera?
è completa? può divergere?** Il kit entra solo dove la tavola afferma qualcosa sul codice.

**Reggevano già**: i 41 campioni primitivi di colore (legati, esadecimali esatti), le 112 righe
semantiche e tematiche (verificate col token risolto: 2 sole divergenze, entrambe sulle ombre e
per disegno), tutte e 17 le rampe tipografiche nei modi `xs`/`md`/`lg+pop`, il conteggio «63
stili per componente», e Motion — che è fatta con **animazioni keyframe native** e riproduce il
ripple fino alla `cubic-bezier(.165,.84,.44,1)` del kit.

**I due difetti che contavano.**

> **La tabella col-N era calcolata sul Bootstrap di serie.** Dichiarava `col-12` = 743 · 726 ·
> 946 · 1146; il kit ha container **744 · 964 · 1164** → contenuto 720 · 940 · 1140. I numeri
> erano `750/970/1170 − 24`, cioè i container **stock di Bootstrap 3**, non quelli custom di
> questo kit. Sopra ci si sommava un errore di famiglia: la divisione **con** gutter presentata
> sotto l'etichetta «Larghezza *Contenuto*». 27 celle su 28 divergevano. È l'errore già scritto
> qui per la scala delle utility, in versione speculare: *verificato contro la doc invece che
> contro il kit.*

> **I campioni avevano smesso di legare il token.** Su Spacing, Radius, Stroke ed Elevation
> nessun campione legava il valore che documentava (barre a 3× e a 2× il valore, ombre
> letterali); in Color legavano i fondi e non testi, icone, bordi e ombre. I valori erano giusti
> *quel giorno*: a essere andata persa era la proprietà «non può divergere» che la tavola
> precedente aveva. Ora legano tutti — 124 su 124 in Color, e la tavola Typography ha il **modo
> esplicito per colonna** con lo stile vero applicato, quindi i campioni si risolvono da soli.

**Fatti del kit da non ri-derivare, emersi dal giro.** Il ripple è `1100ms`
`cubic-bezier(.165,.84,.44,1)` e anima anche `border-width` 20→0 (`core.css:712`, un **anello**
non un disco); hero e campagna sono slick in `fade` a **speed 1000** (i 500 sono i caroselli di
card) con `autoplaySpeed 8000` solo nell'hero; il drawer è `0.4s ease-out` (`core.css:12011`);
il toggle è `left .3s ease` (`:6002`), la floating label `0.2s ease-out` (`:4865`), la progress
`width .1s linear` (`:6544`); il back-to-top è jQuery `fadeIn(1000)`/`fadeOut('slow')`
(`poste-it.js:89`), non 250ms — quelli sono dello sticky header (`:8393`); **nel kit non esiste
nessuna classe skeleton**, e **nessuna ombra con blur 24**: l'unica di produzione è
`2px 2px 8px 8px rgba(0,0,0,.05)`.

**La corsia della documentazione, ora costruita.** `.Documentation` sale a 57 variabili con una
scala tipografica propria — **alias alle primitive di prodotto dove esistono**, letterali solo
per ciò che il prodotto non ha (i corpi 9·10·11·13, l'interlinea 16 e il **peso Medium**, che
sta lì apposta per non entrare nella scala vera) — più i ruoli di colore del cartiglio
(`text/*`, `swatch/backdrop`, `accent/xs·sm·md·lg`). E **26 stili `.doc/*`** legati a quelle
variabili. TEXT senza stile: **1.154 → 172**, e i 172 sono dichiarati (80 sono il contenuto
simulato delle schede Motion, 87 i gemelli invisibili ora stilati… v. diario).

> **Un cambio di carrier si verifica dal fatto che NON muove niente**, ed è successo tre volte:
> 813 stili applicati al cartiglio con otto sezioni ferme alla cifra; 87 gemelli invisibili
> stilati con la tavola Typography ferma a 12.151; 124 campioni di colore legati con la resa
> identica al token su 112 righe su 112.

> **Un campionario può essere vincolato dalla propria scatola, e allora il legame non basta.**
> `radius/4` dichiarava 32 e disegnava **28**: Figma clampa il raggio a metà del lato minore e
> il quadrato era alto 56. È servito portarlo a 64 perché il token legato si vedesse davvero.

> **Il censimento per page accusa i sani — e la pulizia è dove si paga.** Dodici variabili di
> `.Documentation` risultavano a zero consumatori su Foundations; otto sono usate su Action,
> Card, Data display e Feedback (47 legami la sola `section/spacing/default`). Cancellarne una
> sola è stato il risultato giusto: `section/color/surface/main`, il grigio delle sezioni, oggi
> tutte bianche. Le tre che restano a zero **per costruzione** (`section/gap` — Figma non lega
> la distanza fra due SECTION — e i due `meta/document-version*`) sono state **descritte**
> invece che cancellate, così il prossimo censimento non le ri-accusa.

> **E il gutter dichiarato in questo file era stale**: la regola diceva 200, il file dice
> `.Documentation:section/gap` = **80** (Foundations lo rispetta, `Card` sta a 76). Corretta la
> regola, non la page.

> **I gradienti non stanno in Foundations, e la ragione è di categoria** (decisione dell'utente,
> 26/08: *«i gradienti sono solo esempi, non li inserirei»*). I 12 primitivi
> `color/gradient/bg-color-custom-0N/{from,to}` e i 6 paint style
> `component/hero/concept-b/bg-0N` sono **fondi editoriali di Concept B**, non fondamenta della
> palette: un censimento di copertura li segnalerà come mancanti ogni volta, ed è
> un'**esclusione dichiarata**, non un buco. *Non tutto ciò che è nel sistema appartiene alle
> fondamenta: la domanda non è «esiste?» ma «è una fondamenta?».*


## Motion contro il kit: una `transition` non è un'animazione (26/08)

Censimento della sezione Motion contro le animazioni del kit, su domanda dell'utente. Esito:
**Motion copre tutto ciò che il kit rende tranne una cosa** — la transizione fra i livelli del
menu drilldown (`.offcanvas-panel`, `translateX(±488)` + `height 0`, 0,5s, `core.css:12443`),
ora costruita come scheda `Motion / Menu panels`.

> **Un `grep` sul solo markup non trova le animazioni di un carosello, perché stanno nel JS.**
> Avevo «corretto» una didascalia togliendo *«fadeInLeft 0.7s (campaign)»* perché
> `animation-fadeToRight` dava zero file: quelle classi le aggiunge `poste-it.js` al cambio
> slide (442-447 per l'hero — `fadeOutLeft` sul testo e `zooming` sull'immagine —, 550-553 per
> campaign-alfa). La didascalia originale era vera e l'ho sostituita con una mezza verità.
> La regola dell'ancora elenca «CSS, vendor, TUTTI i markup, **JS**, stati dinamici»: mi ero
> fermato al primo.

> **E una `transition` senza uno stato d'arrivo non anima niente.** Delle cinque lacune che
> avevo elencato, **quattro non esistono**: `fadeInUp` nel markup sta dentro un **commento
> HTML**; `.panel-cards:hover` **non esiste** in tutto `core.css`, quindi il suo
> `transition: all .25s` non ha dove andare (idem `.picture-wrap`); il `:hover` delle frecce
> dell'hero cambia solo `cursor`. È la classe di `ctrl-btn-*` — *un handler senza bersaglio* —
> in versione CSS. **Elencare le `transition` e chiamarle «animazioni» è misurare il
> dichiarato invece dell'effettivo.**

Sulla tavola c'è ora la nota **«Che cosa NON c'è, e perché»**: sei animazioni che il kit
possiede e non rende mai (`scrollDown`, `ScrollUp`, `animationPatternAbstract-01`,
`progress-bar-stripes`, `fadeInUp`, i due hover senza bersaglio) sono dichiarate assenti, così
l'assenza è una scelta scritta e non una dimenticanza da riscoprire.

**API dei keyframe (non è nell'indice, si scopre dagli errori):**
`node.applyManualKeyframeTrack({type:'PROPERTY', name:'TRANSLATION_X'}, {keyframes:[…]})` — il
primo argomento **è** il campo, il secondo è un **oggetto** con `keyframes`, non un array.
Campi visti: `OPACITY`, `TRANSLATION_X`, `TRANSLATION_Y`, `SCALE_XY`, `STROKE_WEIGHT`, `WIDTH`,
`BACKGROUND_COLOR`; valore `{type:'FLOAT'|'VECTOR', value}`; posizione in **secondi**.
⚠ **La timeline è del GRUPPO, non della scheda**: le tre schede di «Pannelli e overlay»
condividono `15825:7` a 3,6s, e una scheda nuova si inserisce in quella durata.


## Come si struttura una page di fondamenta (direttiva utente, 26/08)

> **Stare il più possibile alti, categorizzare, e poi fare gli esempi.**

Non è una nota di stile: è il criterio che distingue una **fondamenta** da un **catalogo**. Le
sezioni di token lo rispettavano già — `primitiva → semantica → componente` *è* quella forma —
e i due punti che non lo rispettavano erano quelli costruiti guardando il kit invece del
sistema.

- **Motion aveva undici gruppi di esempi e nessun livello alto.** Aggiunti prima degli esempi:
  **Easing**, cinque curve con la loro frequenza in `core.css` e il ruolo di ciascuna (ed è un
  **repertorio chiuso**: un movimento nuovo ne sceglie una, non ne inventa una sesta), ognuna
  **disegnata dai suoi quattro numeri** invece che illustrata; e **Durate**, che non è una scala
  ma **tre regimi** — risposta ≤0,5s (transizioni CSS), ingresso/uscita 0,5–1,5s (keyframes e
  JS), ambiente 3–45s (cicli infiniti, sempre `linear`). Gli 8s dell'auto-play stanno fuori da
  tutti e tre: sono un'attesa. La nota «che cosa NON c'è» è passata dalla testa alla **coda**:
  è appendice, non premessa.
- **Il blocco `utility/spacing` era 41 righe senza una regola davanti** — esempi senza
  categoria, e l'avevo costruito io lo stesso giorno. Ora la grammatica del nome viene prima
  dell'elenco, e le 7 costanti sono distinte dalle 34 rampe.

> **Il livello alto non è un riassunto degli esempi: è la ragione dei loro confini.** «Sotto i
> 100ms non si percepisce come movimento, sopra i 500ms si percepisce come attesa» spiega
> perché esistono due bande; «un ciclo con easing pulsa» spiega perché l'ambiente è sempre
> `linear`. Senza quelle frasi la tavola elenca numeri; con quelle, insegna a sceglierne di
> nuovi — che è il lavoro di una fondamenta.

## Il controllo su Stroke, e il token che la mia stessa memoria dava per creato (26/08)

Sezione Stroke di Foundations verificata e corretta; dettaglio in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §11. I sette
campioni legavano già il token giusto coi valori esatti — quello che mancava era tutto
intorno.

**Inventario degli spessori del kit, da non ri-derivare** (censimento sui CSS di produzione e
sugli `stroke-width` di SVG e markup): **0** (azzeramenti) · **1** (76 regole + 20 SVG) ·
**1,5** (7 SVG) · **2** (22 regole + 9 SVG) · **3** (`outline-width` del ring di focus,
`core.css` 1365 · 1390 · 1438 · 1452 · 10403) · **4** (anello del pallino `.steps`,
`border: .25rem solid #c6c6c9`, `core.css:11961`) · **8** (2 regole + 1 SVG). Il **2px è il
focus dei campi** (`border-width: 2px`, `core.css:4953` e sorelle), il **3px è il ring**: sono
due cose diverse, e in CSS solo la prima occupa spazio. **`0,5px` non compare mai** — le due
occorrenze di `.5px` in tutto il kit sono correzioni di `padding` in una `calc`.

Ne discende che la scala Figma (`0 · 0,5 · 1 · 2 · 8`) **copre quattro degli otto spessori che
il kit rende** e tiene un passo che nessuno consuma. Non è stato colmato inventando gradini:
la tavola ora lo **dichiara**, nella forma già usata per Motion.

> **Una guardia sulle citazioni impedisce di pubblicare un'affermazione falsa — e qui ha
> smentito questo stesso file.** Stavo per scrivere in tavola che il colore del bordo lo porta
> **`utility/border/color`**, perché è quello che dice la voce del 20/08 qui sopra. **Quella
> variabile non esiste**: lo spazio `utility/` contiene solo spaziature e un
> `display/hidden-xs`, e l'unico portatore di `color/gray/80` con un nome da bordo è
> `component/advantage-detail-spec/border-color` — un token di *componente* con dentro un ruolo
> di *utility*. Il controllo è una riga (`vars.some(v => v.name === n)` su ogni token nominato)
> e va eseguito **prima** di scrivere: su una tavola di documentazione un token inventato è
> indistinguibile da uno vero, e nessun cancello di geometria lo vede. *Una voce di memoria che
> dà per fatta una scrittura in Figma è una previsione, non una misura.*

> **Una differenza fra fratelli può essere deliberata, e allora si dichiara invece di
> uniformarla.** I 31 inchiostri dei campionari erano di due colori — blu su barre e quadrati
> di Spacing e Radius, grigio scuro sulle linee di Stroke — tutti letterali. La passata unica
> era la tentazione; il vincolo che produrrebbe la differenza di proposito però esiste (*una
> linea che sta per un bordo si legge come bordo solo se non è colorata*). Due token,
> `.Documentation:swatch/ink` e `swatch/rule`, con la ragione in entrambe le descrizioni — più
> `section/color/surface/muted` per i 17 fondi `#f8f8f8`. **48 nodi legati, zero pixel mossi.**

> **`.doc/label` ha `lineHeight: AUTO`, e il difetto non esisteva finché nessuno mandava a capo
> quel testo.** Su Radius e Spacing le descrizioni stanno tutte su una riga; alla prima riga di
> prosa l'interlinea a 11px stringe. Aperto `.doc/prose` (11/**16**, interlinea dichiarata)
> invece di correggere `.doc/label`, che muoverebbe la scatola di ogni etichetta della page.
> ⚠ Restano **19 stili `.doc/*` su 26** con `AUTO`: inerti allo stesso modo, e per la stessa
> ragione.

> **L'incoerenza fra fratelli ha trovato anche il difetto di struttura.** `Radius` ha un gruppo
> `Component`, `Spacing` ha `Utility responsive`, `Elevation` ha `Responsive`; **Stroke si
> fermava ai semantici** — dichiarava 8 token su 13, e fra i 5 taciuti c'era l'unico della
> famiglia che risponde al breakpoint (`component/table/viewport/border-width`, 1 a xs e 0 da
> sm). *Il fatto notevole di una famiglia è spesso proprio quello che la tavola omette.*

## Ciò che non è nel kit non va scritto in Foundations (direttiva utente, 26/08)

> **Il concetto è: ciò che non è nel kit non va scritto qui. Se ci sono degli stroke così
> ampi li mettiamo, altrimenti no. Stessa cosa in Motion: se non ci sono quelle cose nel kit,
> togliamole.**

È la regola dell'ancora applicata alla tavola invece che alla libreria, e ha due conseguenze
simmetriche che vanno lette insieme: si **aggiunge** ciò che il kit rende e non c'è, e si
**toglie** ciò che c'è e il kit non rende — comprese le note che *elencano* le assenze, perché
anche quelle scrivono nel file cose che nel kit non ci sono. Eseguita su Stroke e Motion;
dettaglio in [`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §12.

**Inventario degli spessori, dal DOM renderizzato — questo sostituisce quello del §11, che era
un grep.** `tools/gate/sonda_stroke.mjs`, 50 pagine × 4 larghezze, più un passaggio che mette
davvero a fuoco gli elementi perché il ring esiste solo da focus: **1** (16.351 lati, 50
pagine) · **2** (71, 7) · **4** (672, 9 — l'anello delle forme animate di Concept B) · **8**
(6, 3) · **3** di `outline-width` (2.625, 50 — il ring di focus). Rifiutati per **categoria**,
non per valore: **50 e 100**, che sono la proprietà `border` usata per *disegnare un
triangolo*; l'**outline 5** dello user agent; il **3,846** di un `<path>` inline di una pagina
sola. **0,5 non compare mai** e **1,5 nemmeno** — i sette `stroke-width="1.5"` stanno **dentro
lo sprite delle icone**, che il DOM non raggiunge.

> **Il grep e il DOM danno due inventari diversi, e la differenza non è rumore: è il
> fenomeno.** Il grep diceva «mancano 1,5 · 3 · 4, avanza 0,5»; il DOM dice che 1,5 è **fuori
> perimetro**, che il 4 non è dove pensavo, e che esistono due valori da rifiutare per una
> ragione di categoria. *Su una tavola che insegna, «cosa è possibile» e «cosa il kit rende»
> non sono la stessa domanda.*

**La scala ora è `0 · 1 · 2 · 3 · 4 · 8`**, rinominata **per valore** e non per indice: le
sorelle `spacing` e `radius` sono scale **moltiplicative** su base 8, dove l'indice porta
informazione; gli spessori sono sei valori senza passo, e con questa scala l'indice
coinciderebbe col valore **cinque volte su sei** — cioè il contratto che regge quasi sempre e
tradisce chi lo verifica su un campione. Nato anche `stroke/focus-ring` (→ 3), gemello di
`color/accessibility/border/focus`, che il colore lo portava già; il 4 resta senza semantico
perché non ha ancora un ruolo, e **un legame inventato nasconderebbe il buco invece di
colmarlo**.

> **Una transizione senza nessuno che cambi lo stato è la classe `ctrl-btn-*` vista
> dall'altro lato.** Avevo costruito la scheda `Motion / Menu panels` come «l'unica cosa che a
> Motion mancava»: la transizione `.offcanvas-panel` (translateX ±488 + height 0, 0,5s) esiste
> nel CSS, il markup c'è su 31 pagine, e **nessuno la innesca** — `navSideMenu`,
> `menuPanelOpn`, `menuBack` e `menuReset` sono commentate per intero (`utilita.js` 494-560).
> Avevo verificato che CSS e markup ci fossero, non che quel codice fosse vivo. *Il controllo
> che la trova è cercare chi scrive la classe, e poi guardare se quella riga è dentro un
> commento.*

**Easing: i cinque diagrammi sono esatti, e c'è una sesta curva.** Ricalcolate le bezier dai
numeri CSS (`M 0 40 C 104x₁ 40−40y₁ 104x₂ 40−40y₂ 104 0` nel box 104×40 con la `y`
invertita): `linear`, `ease-in-out`, `ease-out`, `ease`, `out-quart` combaciano tutte, e le
frequenze dichiarate — 31 · 18 · 16 · 4 · 4 — combaciano alla cifra con `core.css`. Il
repertorio **CSS** è chiuso su *tutti* i fogli del kit, bootstrap compreso. Ma otto animazioni
sono **jQuery `.animate()` senza easing esplicito**, cioè **`swing`** — back-to-top, quattro
scroll dolci, l'altezza del carosello Bootstrap — tutte e otto verificate come codice vivo. È
un **coseno, non una bezier** (`0,5 − cos(πt)/2`): il diagramma va **campionato**, perché
approssimarlo con una bezier disegnerebbe un'altra curva con l'aria di essere quella giusta.

> **Nella forma abbreviata `animation: 4s ease-out 0s 1 fadeIn` il primo tempo è la durata e
> il secondo il delay, e un censimento che li somma inventa valori che non esistono.** Il
> blocco Durate elencava un **7s** fra le durate d'ambiente: 7s è lo **sfasamento** di una
> bolla, non la durata di niente. Nello stesso giro sono cadute altre due affermazioni: i
> valori «di core.css» comprendevano 0,35s e 0,6s, che sono di **bootstrap**; e «ambiente
> sempre linear» è falso — il lampeggio del pallino attivo di `.steps` è **3s ease-in-out
> infinite** (`core.css:11984`), e `.steps` è reso da `cerca-spedizioni`.

> **`layoutSizingHorizontal = 'FILL'` su un testo dentro un frame che HUGGA non lo vincola: fa
> crescere il frame.** Le nove didascalie `Info` di Motion sono `WIDTH_AND_HEIGHT` e le due più
> lunghe uscivano dalla tavola di 160 e 811px; la prima correzione le ha **allargate**. Si
> vincola il genitore, poi il figlio — e dove il genitore non ha auto-layout, l'unica leva è
> `resize()`. E l'ultimo «sbordamento» non lo era: `absoluteBoundingBox` **ignora il ritaglio**,
> `absoluteRenderBounds` no, ed è la seconda a dire se un nodo esce davvero.

## Quattro geometrie, nove nomi: la firma separa «disegnato male» da «al posto sbagliato» (26/08)

Rilievo dell'utente: *«Feedback di interazione ha easing cubic-bezier, Sfondi animati linear…
hanno lo stesso diagramma?»* Sì — e i due gruppi dichiaravano due curve opposte. Ogni gruppo di
Motion porta una miniatura 64×64 con **17 pallini**, e **cinque su nove** portavano quella di
un'altra curva. Dettaglio in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §13.

> **Raggruppare per FIRMA GEOMETRICA invece che per nome dice in una riga che lavoro hai
> davanti.** Nove miniature, **quattro geometrie distinte** — e ognuna combacia con la propria
> curva a **rms 0,0001**. Quindi nessuna era disegnata male: mancava la striscia di `out-quart`
> e le altre erano state pescate «a occhio» fra le quattro disponibili. Le due diagnosi portano
> a lavori diversi — ridisegnare nove, contro costruirne una e spostarne quattro — e il
> controllo che le separa costa una chiamata.

> **La regola di campionamento si ricava dai pezzi che ci sono, non si inventa.** I 17 pallini
> non sono equispaziati né nel tempo né lungo la curva: sono campionati sul **parametro della
> bezier** (`t = i/16`), posati a `x = 4,5 + 52·x(t)` e `y = 56,5 − 52·y(t)` nel riquadro 64×64
> — verificato sul primo punto di una striscia esistente e ritrovato esatto al centesimo. Con un
> campionamento uniforme nel tempo la striscia nuova sarebbe stata **plausibile e diversa da
> tutte le altre**, cioè il difetto che nessuno verifica.

> **Dove la didascalia dichiara più di una curva, la miniatura prende la prima** — il movimento
> principale del gruppo: `ease-out` il drawer, `ease-out` la floating label, `ease` la
> transizione delle slide. Una miniatura sola per un gruppo con tre easing è lossy per
> costruzione, e va detto quale delle tre sta mostrando.

Esito: nove su nove combaciano con la curva che dichiarano, scarto **0**. `ease-in-out` non è
più la miniatura di nessun gruppo — resta nella tavola Easing, dove il kit la usa 18 volte.

## La coorte di timeline è il GRUPPO, e quindi il raggruppamento governa i tempi (26/08)

Tre rilievi dell'utente su Motion — il range da sistemare, `Progresso e tracking` che mostra due
animazioni senza rapporto, e la scheda corta che aspetta la lunga prima di ripartire — hanno una
causa comune: **la timeline appartiene al frame di gruppo**, quindi la durata la detta la scheda
più lunga e il raggruppamento, che sembra editoriale, è tecnico. Dettaglio in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §14.

**Fatto**: i nove gruppi per famiglia UI diventano **tre per regime** — gli stessi che il blocco
`Fondamenta — Durate` già dichiarava. Risposta (coorte 5,8s) · Ingresso e uscita (14s) ·
Ambiente (40s). Il tempo morto peggiore passa da **32s a 2,2s**, e dove una scheda è più corta
della coorte la sua sequenza **si ripete** invece di congelarsi — più fedele, perché nel kit
quelle animazioni sono `infinite`. La miniatura di easing è scesa dal gruppo alla **scheda**: su
un gruppo per regime una curva sola è sbagliata per costruzione.

> **Il `range` non ha nessuna animazione resa nel kit.** La sola transizione dichiarata sul
> pomello (`background-color, border-color, box-shadow 0,15s`) **non ha uno stato d'arrivo**:
> `:active` rimette lo stesso `#0047bb`, `:hover` cambia solo il cursore, il `box-shadow` di
> focus è **commentato** (`core.css:6378-6386`) e `border: 0`. La pista (`.form-range-track`) la
> scrive il JS senza transizione. Quarta occorrenza della classe «transizione senza bersaglio»,
> dopo `.panel-cards:hover`, `.picture-wrap` e le frecce dell'hero. Scheda rimossa.

**Fatti del kit da non ri-derivare** — le bolle di Concept B, misurate sul DOM:

| span | 1 | 2 | 3 | 4 | 5 | 6 | 7-10 |
|---|---|---|---|---|---|---|---|
| `-01` durata | 25s | **12s** | **20s** | **18s** | **12s** | **15s** | 25s |
| `-01` delay | 3s | 2s | 4s | 2s | 4s | 3s | 0s |

Il gruppo `-02`/`-03` (particelle, `animate-DownUp`) è omogeneo: **tutti a 25s**, delay
`0·2·4·0·0·3·7·15·2·0`. Ciclo completo del gruppo **25 + 15 = 40s**. Il periodo comune di `-01`
è invece lcm(25,12,20,18,15) = **900s**: *una durata di loop finita per un ambiente è una
scelta, non un fatto*, e va dichiarata.

> **Un grep sulle shorthand non legge la cascata, e la conclusione era clamorosa.** Dal CSS
> avevo dedotto che le regole `nth-child` ridichiarano `animation` senza durata — la shorthand
> la rimette a `0s` — quindi che sei span su dieci **non si animano affatto**. Falso: le durate
> stanno in dichiarazioni `animation-duration` separate che il pattern non catturava.
> ⚠ E la sonda ovvia non serviva: `sonda_dom.mjs` **inietta `animation: none !important`** per
> congelare la pagina prima di misurare, e rispondeva `animationName: none` su tutto. *Uno
> strumento che spegne la quantità che vuoi misurare non dà un dato sbagliato: ne dà uno vuoto,
> che si legge come una conferma.*

**L'API dei keyframe, ricavata dal messaggio di validazione** (non è nell'indice):

```
node.applyManualKeyframeTrack(campo, { keyframes: [{easing, value, timelinePosition}] })
  campo = { type: 'PROPERTY', name: <enum> }
     CORNER_RADIUS · STROKE_WEIGHT · STACK_SPACING · STACK_PADDING_{LEFT,TOP,RIGHT,BOTTOM} ·
     WIDTH · HEIGHT · RECTANGLE_*_CORNER_RADIUS · BORDER_{TOP,BOTTOM,LEFT,RIGHT}_WEIGHT ·
     STACK_COUNTER_SPACING · OPACITY · GRID_{ROW,COLUMN}_GAP · TRANSLATION_{X,Y,XY} ·
     ROTATION · SCALE_{X,Y,XY} · PATH_TRIM_{START,END}
  campo = { type: 'INDEXED_ITEM', collection: 'fills'|'effects', index: N }    ← i colori
node.timelines → [{id, duration}]   ·   node.setTimelineDuration(id, secondi)
```

`manualKeyframeTracks` è chiavato **per proprietà**, e per `fills` ha un secondo livello per
indice di vernice — non per timeline: per questo `Object.values(...)` su di esso legge zero
sulle tracce di colore, e un censimento che si ferma lì dichiara «nessuna animazione».

> **Due controlli positivi hanno reso sicura tutta la ristrutturazione, e costano due chiamate.**
> I keyframe sopravvivono a un cambio di gruppo (cambia solo l'id della timeline) e a `clone()`
> — verificato spostando e clonando una scheda vera, rileggendo la firma e rimettendo a posto.

> **Un clamp che «porta dentro» una pista la appiattisce.** Tagliando le particelle a 28s, 16
> piste restavano con meno di due keyframe e le ho forzate a `[0, 28]`: così si perde il delay e
> il ciclo, e resta una deriva lenta al posto dell'animazione. Ricostruite dai **numeri del
> kit** (`[delay, delay+25]`), che era l'unica fonte che sapesse dove andavano.

## Un nome che descrive un asse diverso da quello su cui hai partizionato (26/08)

Rilievo dell'utente: *«secondo quale criterio il ripple non segue un gesto?»* Nessuno — il
ripple parte da un **mouseup** (`poste-it.js:583`) e il back-to-top da uno **scroll** (`:89`),
quindi «Ingresso e uscita — entra o esce da solo» era **falso per due schede su cinque**.
L'errore non era nel raggruppamento ma nel nome, e nasceva dal blocco `Fondamenta — Durate`,
dove quella frase era stata scritta un giro prima e da lì propagata.

**La partizione regge; a separare i tre regimi non è chi li innesca ma quanto durano:**
Risposta ≤0,6s, una **transizione fra due stati**, troppo breve perché l’occhio la segua — non
percepisci il movimento, percepisci che qualcosa è cambiato — e si ferma dove la lasci; Ingresso e uscita 0,5–4s, **keyframes a iterazione singola** che percorrono un
arco intero e arrivano in fondo qualunque cosa succeda; Ambiente, cicli infiniti. L'innesco è
**ortogonale**, e ora sta nelle didascalie delle schede, nella forma
`che cosa lo innesca › meccanismo e durata › ancora nel kit`.

> **Un nome che descrive un asse diverso da quello su cui hai partizionato è peggio di un nome
> generico**: la partizione resta giusta, ma chi la legge ne deduce una regola falsa e la
> applica al caso dopo. Non lo scopri rileggendo il nome — lo scopre qualcuno che chiede
> «secondo quale criterio?» del caso che non ci sta.

> **Una guardia sull'indicizzazione che rifiuta batte un `continue` che tira dritto.** La
> passata sulle didascalie cercava la scheda per **testo del titolo** e non trovava le tre di
> Ambiente («Intro B · background geometrico» contro la chiave «Intro B background»): con un
> `if (!k) continue` avrei riscritto dodici schede su quindici lasciando tre didascalie vecchie
> in mezzo alle nuove. Si indicizza per **nome di nodo**, con la guardia sul numero atteso.

> **In un frame senza auto-layout una decorazione si posa a coordinate, e nessuno la ferma**
> (26/08, le miniature di easing di Motion). Messa la miniatura a `x = 1008` con margine destro
> 40 — simmetrico al sinistro, quindi «giusto» — senza guardare che il sottotitolo è largo 1000
> da `x = 40`: **32px di sovrapposizione su tutte e quindici le schede**, visibile solo sulle
> tre in cui il testo va a capo. Le stesse miniature dentro una riga auto-layout non avrebbero
> potuto sovrapporsi a niente. Il controllo costa una riga — `testo.x + testo.width − mini.x` —
> e va fatto **quando si posa**, non quando qualcuno lo vede.

## Auto-layout dove è opportuno, e la lista di dove non lo è (26/08)

Direttiva dell'utente, che è anche la regola già scritta in questo file. Censite **87 frame
senza auto-layout** con più di un figlio sulla page Foundations; la domanda non è quanti sono,
è **quali sono l'eccezione giustificata**. Restano assoluti, e la ragione va scritta: le
**stage** e i **viewport** delle animazioni (i figli si sovrappongono e li muove un keyframe —
l'auto-layout combatterebbe con la traslazione), i **binari** dei caroselli e gli `objgroup`
delle bolle (la posizione *è* il dato animato), le **miniature di easing** (17 pallini a
coordinate calcolate), i **diagrammi di wrap** di Breakpoint (le celle devono cadere sulle
colonne della griglia) e i due `Swatch` di overlay in Color (rettangoli sovrapposti).

Convertite le **15 schede di Motion**, che sono l'unico posto dove il contenuto cambia — e dove
il difetto era nato: `scheda VERTICAL(28/40/40/40, gap 32, HUG)` → `header HORIZONTAL(gap 24)`
→ `[testi VERTICAL(gap 4) | miniatura]` + `esempi` + i cursori in `ABSOLUTE`. **La miniatura
entra nel FLUSSO**: è questo a rendere la sovrapposizione impossibile, non un numero più
prudente. Sono caduti da soli due ritmi arbitrari — il distacco fra sottotitolo ed esempio
andava da 10 a 58px, il padding inferiore da 32 a 144 — e l'altezza della scheda è ora
**derivata** invece che dichiarata.

> **`layoutPositioning = 'ABSOLUTE'` impostato DOPO che il genitore è diventato auto-layout
> perde la posizione del figlio.** Il cursore della scheda di controllo è finito a `x = 40`:
> la conversione impila i figli, e dichiararli assoluti dopo li lascia dove l'impilamento li ha
> messi. Si cattura `x`/`y` **prima**, si converte, e si riscrive la posizione **spostata del
> delta del contenuto** — i cursori puntano a qualcosa dentro il viewport e devono seguirlo.

> ⚠ **`figma.createFrame()` nasce `FIXED 100×100` e RITAGLIANDO.** I primi wrapper hanno
> schiacciato una scheda a 300px (un viewport da 390 dentro un `esempi` rimasto a 100). Il
> ritaglio è la trappola già scritta qui per le righe di `home`: ogni frame creato in questo
> file va dichiarato `clipsContent = false` e portato a `HUG` sui due assi.

## Le didascalie erano giuste e i keyframe no (26/08)

Domanda dell'utente: *«le animazioni di esempio sono fattivamente quanto espresso in kit?»*
Avevo verificato le **didascalie** contro il kit, mai i **valori**. Dodici scarti, otto
sostanziali; dettaglio in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §15.

Fatti del kit da non ri-derivare. `.ripple`: `1100ms cubic-bezier(.165,.84,.44,1)`,
`border-width: 20px`, **`border-color: #fff`**, e si accende su **ogni `.btn`** tranne
`btn-cta`, `btn-link`, `back-side-panel`, `disabled`, `readonly` (`poste-it.js:559-583`).
`@keyframes blink` è `#0047bb ⇄ #fff` sul **background** dello `span.step-number` (il bordo
resta blu per la regola `.active`). `.toggles` pista **`#e2e2e6` → `#dae2ff`** in
`0.3s ease`, pomello `#fff → #0047bb` in `0.1s ease`, corsa `left −1px → 1rem` in `0.3s ease`
(`core.css:5985-6023`). Floating label: `font-size: .875rem` da 1rem = **scala 0,875**, non
0,7. `.progress-bar { min-width: 1.25rem }` = **20px**, quindi `enlargeWidth` da `width: 0`
parte da 20 e non da 0. `fadeInLeft`/`fadeOutLeft` **700ms ease-in-out**, `zooming` **500ms
linear** con lo stop al 50 % (opacità a 1 a metà). Back-to-top: `fadeIn(1000)` = 1s e
`fadeOut('slow')` = **600ms**. Hero slick: `autoplaySpeed: 8000` + `speed: 1000` → ciclo **9s**.

> **Verificare la didascalia non è verificare l'animazione, e una didascalia giusta rende lo
> scarto invisibile.** Quella dell'hero diceva già «Auto-play, ogni 8s › Cross-fade 1s» ed era
> **corretta**, mentre i keyframe sotto battevano a 7 e a 6 secondi. Chi legge la scheda legge
> la frase e conferma; chi la guarda non ha un cronometro. L'unico controllo che discrimina è
> numero contro numero, sui keyframe, non sul testo che li descrive.

> **Un valore inventato che sta nella stessa classe di quello vero è il più difficile da
> vedere.** `scale 0,7` per la label è plausibile (una label che rimpicciolisce) e il vero è
> `0,875`; `#474747` per la pista del toggle è plausibile (uno switch che si accende scuro) e
> il vero è `#dae2ff`, cioè un azzurro. Nessuna misura di geometria e nessun censimento dei
> legami li trova: la scheda non impagina niente e i nodi non hanno legami sbagliati.

> **Nel kit il cambio di tab non ha NESSUNA transizione**, e la scheda ne mostrava tre.
> L'indicatore è un `::after` sul `<li>` attivo (`core.css:10510`, nessuna `transition`),
> l'etichetta cambia peso con `.active`, e i `.tab-pane` del kit **non portano mai `.fade`**
> — verificato su tutte le occorrenze del markup. Tre tracce portate a scambio discreto. *È la
> classe «transizione senza bersaglio» vista dal lato opposto: qui il bersaglio c'è e la
> transizione no.*

> **Modellare un caso in cui il kit non rende nulla non è fedeltà.** Il ripple stava su un
> `btn-default` bianco con il tratto grigio. Il kit lo dà bianco su *ogni* `.btn`, quindi sui
> `.btn-default` (fondo trasparente) è invisibile: il caso leggibile è `.btn-primary`.
> Bersaglio portato a blu, tratto a bianco — il numero era già giusto, si perdeva il fenomeno.

> **`applyManualKeyframeTrack(campo, {keyframes: []})` CANCELLA la traccia.** È il modo di
> togliere un'animazione senza toccare il nodo.

> **Il battito del kit costringe la durata della coorte, perché la timeline è del GRUPPO.** Il
> ciclo hero è 8+1 = 9s: per farcene stare due esatti il gruppo `Ingresso e uscita` è passato
> da 14 a **18s**. Perché la coda morta non tornasse a crescere — la ragione per cui i gruppi
> erano stati rifatti — le altre schede sono state riempite **col passo che già avevano**:
> ripple 6 → 8 cicli (periodo 2,1s), carosello con una quarta passata replicando la finestra
> `[4,05 · 8,10)` a `+8,10`, tracking bar con la coda a 18 (`forwards`). *Riempire replicando
> un periodo misurato non inventa nessun tempo; allungare le durate lo farebbe.*

## Otto rilievi sulle schede Motion (26/08) — e la nota sulle frecce dell'hero era sbagliata

Dettaglio in [`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §16.
Nasce il blocco **`Fondamenta — Dichiarato e non reso`** in coda alla sezione: nove righe di
CSS e JS che descrivono un movimento che il kit non rende mai.

**Fatti del kit da non ri-derivare.**

- ⚠ **Correzione a questo file: `.hero-arrows` ESISTE.** La nota «nel kit le frecce non si
  rendono affatto» riguardava **`.hero-h-scroll-controls`**, un altro contenitore. Le frecce
  dell'hero sono **36×36, raggio 4, fondo trasparente, a 8px dal bordo, `top: 40px`**
  (`core.css:7127-7180`) e rendono a **414 e 1334**; a 768 e 1024 le spengono **tre media
  query strette** — `768-818`, `992-1042`, `1200-1250` (`:7475-7492`). *Partizione non
  contigua, e la larghezza su cui avevo misurato la prima volta cadeva dentro una delle tre.*
- **Il drawer mobile è 100vw, non `calc(100vw − 24px)`**: il kit dichiara il `calc`
  (`core.css:12834`) ma **la riga immediatamente precedente è `width: 100% !important`** e
  vince. Misurato dal DOM su `menu`: a 414 rende **414**; a 768 e 1334 rende 548 con padding
  `84/24/24/48`, a xs `60/0/24/24`. *Un `!important` sulla riga sbagliata è un difetto che si
  legge come una feature.*
- **Il campo di form**: `.form-control` 40 alto, `padding: 0 8`, `border-bottom: 1px #909194`;
  al focus **2px `#0047bb`** (`core.css:4949-4954`), con la sola transizione di **colore**
  (0,15s, da Bootstrap) e lo spessore che scatta. Il bordo cresce **verso l'alto** — in CSS sta
  dentro il box e il fondo non si muove: in Figma servono `HEIGHT` **e** `TRANSLATION_Y = −1`.
  La label flottante va anche a **`left: 0`** (`:4874`), non solo in alto.
- **Il kit non si ramifica sul dispositivo di input, e nessun hover è animato.**
  `@media (hover: hover)`, `(pointer: coarse)` e `(pointer: fine)` **non compaiono mai** in
  `core.css`; e il censimento sui blocchi di regola dà **zero** regole `:hover` che dichiarino
  una `transition` e **zero** selettori con `transition` che abbiano anche una variante
  `:hover`. Quindi una distinzione mouse/touch su Motion modellerebbe una differenza che il kit
  non ha. *Quello che paga è che il GLIFO corrisponda al gesto — un pallino dove c'è un tocco,
  un mouse con la rotella dove c'è uno scroll: è leggibilità, non fedeltà.*
- **La banda del regime «Risposta» è 0,1 – 0,6s.** Lo **0,6s è vero** (il carosello Bootstrap
  di `content-hero-double-01`, l'unica pagina che usa `.carousel` invece di slick); lo **0,5s
  no** — le due occorrenze in `core.css` sono transizioni senza bersaglio; e il terzo 0,6s,
  quello di Bootstrap sulla progress bar, il kit **lo riscrive a 0,1s** (`:6544`).

**Tre regole di metodo.**

> **Un difetto che si vede su N−1 casi su N e non sull'ultimo non è casuale: la differenza fra
> l'ultimo e gli altri è che dopo di lui non c'è niente.** I cursori derivavano all'indietro
> fra la fine del gesto e il tap successivo, perché fra due keyframe Figma interpola la retta,
> non «quello che hai scritto»; l'ultimo tap non aveva un keyframe dopo e restava fermo — ed
> era l'unico che si vedeva bene. Rimedio generico: una **tenuta** al valore raggiunto e il
> ritorno a zero come scatto di un millesimo mentre l'opacità è già 0. Sei cursori su sedici,
> cioè esattamente quelli con più di un gesto.

> **La durata della coorte decide quali casi una scheda può mostrare.** Con due slide il loop
> chiude solo se le transizioni sono in numero **pari** e l'ultima cade **sulla fine** della
> timeline: a 18s con due transizioni entrambe le attese erano costrette a 8s, cioè entrambe
> automatiche, e la pressione manuale della freccia non era esprimibile. A 14s le attese
> diventano 4 e 8 e il caso manuale entra **senza inventare un tempo**.
> ⚠ Accorciando la durata vanno **disfatti** i riempimenti fatti per quella lunga: un keyframe
> oltre la durata non dà errore, la traccia viene troncata e il nodo resta all'ultimo valore
> raggiunto, poi salta al loop. Guardia: zero keyframe oltre la durata, e l'ultimo di ogni
> gruppo esattamente sulla sua durata.

> **Togliere una scheda toglie anche la prova che l'ha resa sbagliata.** Il cambio di tab non
> ha nessuna transizione nel kit, quindi la scheda va via — ma la misura che lo dimostra va
> scritta dove qualcuno la ritrovi, altrimenti la si riscopre costruendola una seconda volta.
> È il motivo del blocco `Dichiarato e non reso`, e la sua prima voce.

## Un numero che contraddice un invariante non si spiega, si verifica (26/08)

Rilievo dell'utente su Motion: il titolo di un regime scritto **sopra** le card del blocco
precedente. **Il numero l'avevo calcolato un'ora prima e archiviato**: il censimento dei
blocchi diceva `Durate 993–1472` e `Risposta 1424–4995`, cioè **−48**, e il mio ragionamento
era «overlapping? … non mi fido di questo conto». Il gate di igiene di questo file elenca al
punto 4 *«zero sovrapposizioni fra fratelli»*: avevo la regola **e** il numero.

Censite tutte le giunzioni: **due sovrapposizioni** (−48 e −8) e **tre gutter diversi**
(40, 27, 27). I blocchi non erano impilati da una regola: erano posati a mano, e le altezze
sono cresciute sotto quando ho riscritto due testi lunghi. Ri-impilati a gutter 40 uniforme.

> **Una SECTION non ha auto-layout, quindi la colonna dei suoi blocchi è una convenzione che
> nessuno applica.** Ogni scrittura che cambia un'altezza può aprire una sovrapposizione più
> in basso, e non fallisce niente. Finché la sezione resta così, il controllo dei gutter va
> rifatto **dopo ogni scrittura**, non a fine giro — ed è un conto di due righe:
> `figli ordinati per y`, `gap = y[i] − fine[i−1]`, tutti uguali e positivi.

> **Il secondo difetto si vedeva nello stesso ritaglio, ed era preesistente.** I tre blocchi
> `Fondamenta —` allineavano il titolo a **80**, i tre regimi (e il titolo della sezione, che
> è il bordo vero) a **104**. Due famiglie internamente coerenti, due bordi sinistri sulla
> stessa tavola: nessuna misura *dentro* una famiglia poteva trovarlo. Padding orizzontale dei
> `Fondamenta` da 40 a 64 → nove titoli su nove a 104, altezze invariate.

## La posa di un cursore non si scrive, si deriva (26/08)

Rilievo dell'utente: centrando il contenuto di una scheda il bersaglio si è spostato e il
cursore no. Vale per tutti: **ogni cursore è un figlio `ABSOLUTE` della card con x/y scritti a
mano**, mentre il bersaglio vive dentro un contenitore auto-layout. Qualunque riflusso — un
centraggio, una didascalia che guadagna una riga — sposta il bersaglio e lascia il cursore dov'è.
**Non fallisce niente**: l'animazione gira, il cursore si muove, e indica il vuoto.

> **La guardia non ha bisogno di sapere quale sia il bersaglio.** Si proietta il punto d'arrivo
> (centro a riposo + la prima traslazione non nulla) e si prende il **nodo più piccolo che lo
> contiene**: se è un bottone, una freccia, un innesco, va bene; se è lo sfondo della card o il
> contenitore stesso, il cursore è fuori mira. Su 17 cursori ne ha trovati **due**, e uno dei
> due l'avevo rotto **nella stessa chiamata** in cui l'avevo costruito — calcolata la posa dalla
> geometria, poi allungata la didascalia, e la card è cresciuta di 20px sotto il valore appena
> fissato. Lo scarto era esattamente una riga di testo.

> **Un glifo che si sposta insieme a ciò che indica non indica niente.** Il mouse dello sticky
> header portava la stessa traslazione della pagina: si leggeva come «qualcosa scende», non come
> «qualcuno scorre». L'indicazione standard è l'opposto — il dispositivo è il punto fermo e il
> movimento sta tutto nella rotella. E la sua posizione si **calcola dai figli** (il corridoio
> fra il bordo del contenuto e il bordo del viewport), non si sceglie a occhio.

## Un fotogramma fermo è uno stato (26/08) — e cinque rilievi che nessun numero vede

Giro di rilievi dell'utente su Motion. Dettaglio in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §19.

**Fatti del kit da non ri-derivare.** `.slick-dots li button`
(`accessible-slick-theme.css:158-183`) è **16 × 13,2, `border-radius: .825rem` = 13,2**, bordo
`1px #909194`, fondo bianco; l'attivo è **28** con fondo e bordo `#0047bb`; `li { margin: 0 8px }`
→ gap **16**. **Nessuna `transition`: il cambio è istantaneo.** `.btn { overflow: hidden }`
(`core.css:724`), quindi il ripple è **ritagliato dal bottone**; `.ripple` ha `opacity: 0` nella
regola base e `poste-it.js:583` lo appende come **ultimo figlio** del `.btn`, quindi dipinge
**sopra** l'etichetta e nasce **dove si clicca** (`relX`/`relY`). Su `.btn-default` dentro
`.concept-b`/`.panel-cards-trendy` non in `mode-dark` il bordo del ripple è **`#5d5e61`**, non
bianco (`core.css:745-752`).

> **Un fotogramma fermo è uno stato, e va confrontato come tutti gli altri.** Il ripple mostrava
> a tavola ferma un arco bianco da 20px sopra l'etichetta, perché il nodo aveva `opacity: 1`
> mentre il suo primo keyframe è 0. Il censimento che ne esce è di due righe — `node.opacity`
> contro il primo keyframe della sua traccia `OPACITY` — e ha trovato **18 nodi**: il modal e il
> suo backdrop, i due overlay dei drawer, tutte e dieci le bolle, il back-to-top. Tutti
> mostravano fermi uno stato che nel kit non si vede finché non lo si innesca, e **nessuna
> misura di geometria o di keyframe poteva vederlo**: i valori animati erano giusti.

> **Rinominare un nodo non è correggerlo.** Sul drawer mobile avevo scritto la diagnosi nel nome
> e lasciato il nodo a **296 dentro un viewport da 320** — cioè modellando proprio il
> `calc(100vw − 24px)` che il kit non rende. Un difetto del kit va **nel posto dove vivono i
> difetti del kit** (`CENSIMENTO.md`), e il modello va corretto.

> **Interpolare una proprietà che il kit cambia di scatto produce un «reset strano».** I dot dei
> caroselli animavano la larghezza fra keyframe lontani, quindi fra una slide e l'altra tornavano
> indietro interpolando per tre secondi. Il vendor non dichiara nessuna `transition`: il cambio è
> discreto. *Prima di animare una proprietà, chiedi se il kit la anima.*

> **`applyManualKeyframeTrack` accetta `{type:'INDEXED_ITEM', collection:'strokes', index:0}`**,
> anche se il messaggio di validazione elenca solo `fills` ed `effects`. Serve dove un elemento
> cambia fondo **e** bordo insieme, come il dot attivo.

> ⚠ **Un nodo ruotato ha `x`/`y` sull'origine NON trasformata.** La punta del popover è un
> `POLYGON` ruotato di 180°: scrivendole la coordinata calcolata, la scatola resa finiva spostata
> di esattamente la sua larghezza. Si posa **per delta sulla scatola resa**. E la rilettura di
> `absoluteBoundingBox` **nella stessa chiamata della scrittura è stantia**: conferma il valore
> vecchio.

> **Uno strato flottante va anche disegnato sopra.** La punta del popover finiva dietro il disco
> bianco della ⓘ perché il popover stava **prima** dell'innesco nell'ordine dei figli. La
> geometria era giusta, l'ordine no — e l'ordine non lo dice nessuna misura.

## I due strati di una tavola di documentazione (26/08)

Rilievo dell'utente, dopo che avevo messo i cursori in bianco e nero: *«parlavo degli elementi
UI in b/n, non del cursore che andava bene blu!!»*. La tavola Motion ha **due strati** e li
avevo invertiti entrambi nella stessa sessione:

| strato | che cos'è | colore |
|---|---|---|
| **UI simulata** | finti bottoni, card, pannelli, dot, campi | **scala di grigi** |
| **annotazione** | cursori, curve di easing, didascalie | **blu** |

> **Su un wireframe la fedeltà di colore non è fedeltà, è rumore.** Avevo dipinto la UI coi
> valori veri del kit — bottone `#0047bb`, dot attivo `#0047bb`, lampeggio `#0047bb`, pista del
> toggle `#dae2ff` — e poi, per togliere la confusione che ne nasceva, avevo tolto il blu
> **all'annotazione**. Quelle card grigie non sono le card vere e nessuno lo pretende: il blu è
> il colore di ciò che **parla della** pagina, non di ciò che **è** la pagina. **Il colore vero
> sta nella didascalia**, dove è verificabile; la forma porta il movimento, il testo il valore.

> **E il ripple in bianco e nero è diventato PIÙ fedele.** Il kit ha due casi: anello bianco sui
> bottoni colorati, e **`#5d5e61` su `.btn-default` dentro `.concept-b`/`.panel-cards-trendy`
> non in `mode-dark`** (`core.css:745-748`). Un bottone chiaro con l'anello grigio non è una
> concessione al wireframe: è la seconda riga del CSS. *Quando una richiesta di stile sembra
> contro la fedeltà, cerca il caso del kit che le dà ragione — spesso c'è.*

## Il ritorno a riposo va fatto al buio, e «al buio» lo dice l'opacità (26/08)

Terzo rilievo dell'utente sullo stesso cursore, e il colpevole era **la mia correzione
precedente**. La guardia contro la deriva ancorava la tenuta a *«il keyframe successivo che
torna a zero, meno un millesimo»*: su quel cursore quel keyframe stava **esattamente
nell'istante in cui l'opacità torna a 1**, quindi il cursore riappariva sul bersaglio, si
teletrasportava a riposo e rifaceva il viaggio.

> **La finestra invisibile è un fatto della traccia OPACITY, non della distanza fra due
> keyframe.** «Il buco è lungo» è un proxy di *«qui il cursore non si vede»*, e un proxy
> sbagliato mette lo scatto nel punto peggiore possibile. L'àncora è il **primo istante in cui
> l'opacità raggiunge 0** dopo il gesto.

Forma canonica di ogni cursore: `rest → target` (il gesto), **tenuta sul bersaglio fino allo
spegnimento**, scatto di 1ms a riposo, piatto fino alla comparsa successiva.

> **E la guardia si scrive senza soglie.** Quella vecchia («segnala i tratti più lunghi di
> 1,2s») lasciava passare una deriva da 0,9s. La regola che tiene: **un tratto il cui valore
> torna a 0 dev'essere uno scatto di ≤2ms, e i suoi due estremi devono stare a opacità ≈0** —
> tutto il resto è un gesto, e un gesto finisce su un bersaglio, non a riposo. *Una soglia
> numerica in una guardia è quasi sempre il sintomo di un invariante non ancora trovato.*

⚠ Chiudendo i gesti appesi due keyframe sono finiti a **14,001** su un gruppo che dura 14:
riportati dentro invece che persi, perché **oltre la durata la traccia si tronca in silenzio**.

## I sei commenti aperti su Foundations (26/08)

Letti dalla REST — l'unico posto dove stanno, e ora è **verificato** e non solo tramandato:
nel sandbox del plugin `fetch` **non esiste** e `figma` non ha nessuna chiave di commenti o
annotazioni; nessuno strumento MCP li espone. Serve `FIGMA_TOKEN`. Stato: **475 commenti, 362
radici, 77 aperte**, di cui **sei** su Foundations. Dettaglio in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §20.

**Fatti del kit da non ri-derivare.** `::selection` è un **fondo `#EEDC00`** con testo
`#1A1C1E` (`core.css:649-657`): il kit **non ha nessun bordo di selezione**. I soli viola di
tutto il kit sono tre e **tutti editoriali**: `#161684` dentro `ico-cloud-raccomandata.svg`, e
`#7f00d9`/`#580097`, i due stop di `bg-gradient-7f00d9-580097.svg` (fondo PosteMobile);
**`#9200DC` non compare mai**. `color/orange/focus` = `#E47701` è l'anello di focus
(`core.css:1367`), cioè un valore singolo con un ruolo proprio, non un gradino di scala.

> **Un commento che chiede «confermi?» chiede una misura, non un'opinione — e il perimetro
> della misura decide la risposta.** Il grep sui soli CSS rispondeva «zero viola in tutto il
> kit»: sbagliato, e detto con sicurezza. I viola ci sono, in tre asset. La risposta che regge
> non è «non c'è», è «c'è in tre punti, tutti editoriali, e nessuno è un colore di UI».

> **Un pin di commento non dice di cosa parla.** `client_meta` dà un `node_id` — quasi sempre
> il frame di sezione — più un `node_offset`: si proietta il punto e si prende **il nodo più
> piccolo che lo contiene**. Su sei commenti, sei bersagli diversi da quello pinnato.

> **Una cella `FILL` in una riga di documentazione spinge l'ultimo elemento al bordo.** Il badge
> `RESPONSIVE` finiva a ~700px dal valore che qualifica: la cella del valore era `FILL` e si
> mangiava lo spazio. `HUG` la rimette accanto, e la colonna non si sposta perché quella del
> nome è `FIXED`.

> **La mediazione fra i due sistemi di spaziatura va DICHIARATA, non lasciata al lettore.** Il
> kit ha `padding` e `margin`, Figma ha `padding` e `gap`, e non si corrispondono uno a uno: il
> `gap` di Figma in CSS non esiste, il `margin` del kit in Figma non esiste. Il margine diventa
> padding del contenitore **oppure** gap della riga, e la regola è quella già pagata più volte
> qui — **se il nodo che emette il margine dipinge, il padding cadrebbe dentro la vernice**.
> Più: due margini adiacenti in CSS **collassano**, in auto-layout **si sommano**.

> **Prima di ricostruire qualcosa che è sparito, chiedi PERCHÉ è sparito.** Una riga creata e
> confermata dal log della scrittura, alla rilettura in chiamata pulita non c'era più. Ho letto
> la sparizione come una scrittura persa — il file ha più di un autore, è già successo — e l'ho
> ricostruita. Era una **decisione dell'utente**, che l'aveva tolta perché il campione
> duplicava un valore già documentato dal suo semantico. Ricostruendo ho disfatto una scelta, e
> la diagnosi «scrittura persa» me l'ha resa invisibile: *un'ipotesi che spiega la sparizione
> non è una ragione per annullarla.* Il costo di chiedere era una riga.

> **E la soluzione dell'utente era migliore della mia.** Un primitivo con un ruolo proprio
> (`color/orange/focus`) non ha bisogno di un campione tutto suo se il **semantico che lo
> consuma è già in tavola** e ne mostra il valore: basta toglierlo dalla rampa. Una riga intera
> per un campione solo è peggio del difetto che correggeva.

## Un commento che contesta un NOME si chiude censendo il nome (26/08)

Ricontrollo dei commenti di Foundations a fine giro: **75 aperte in tutto il file, quattro su
Foundations**, e sono le stesse che avevo gia' lavorato — le altre due (viola, `focus` fuori
scala) sono uscite dall'elenco perche' i loro nodi sono stati cancellati e i thread risolti.
*«Sei lavorati» e «quattro aperti» non sono due conti in disaccordo: sono lo stesso insieme in
due momenti* — e la differenza fra i due, non il numero, e' il dato.

> **Rinominare il blocco e lasciare il sommario e' correggere l'esempio e non la categoria.** Il
> commento chiedeva *«se questi non sono responsive perche' sono nella sezione utility
> responsive?»*; avevo rinominato il blocco in `Utility` e messo la role-label sui sette
> costanti, ma il **cappello della sezione** conteneva ancora la parola esatta — ed e' la prima
> riga che si legge aprendo la sezione. Chi riapre il thread la trova li' e conclude, con
> ragione, che non e' stato fatto niente. *Quando un commento contesta un NOME, il censimento da
> fare e' di tutte le occorrenze di quel nome nella sezione, non del nodo su cui e' appuntato il
> pin.*

> **Un pin non e' un indirizzo stabile.** Due dei sei thread non erano piu' interrogabili per
> nodo, perche' il nodo non c'e' piu': `getNodeByIdAsync` risponde `null` e la proiezione del
> pin non da' niente. Su 40 nodi con un commento aperto, **20 non risolvono**. Un censimento dei
> commenti che si aspetta di trovare il nodo sotto ogni pin perde meta' della popolazione senza
> fallire — la chiave che regge e' l'**id del commento**, non quello del nodo.

## La sezione Accessibility, e i tre censimenti che accusavano la sonda (26/08)

Direttiva dell'utente: **una sezione accessibilita', improntata agli accorgimenti di design,
secondo le regole vigenti e secondo quanto previsto in kit.** Due criteri insieme: la norma
dice *che cosa*, il kit dice *con che cosa*, e dove il kit non ha niente si dichiara la misura
invece di inventare un token. Sezione `Accessibility` **16264:333** (x 11200, 1320x3722, otto
blocchi); sonda `tools/gate/sonda_a11y.mjs`; rapporto in
[`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §21.

**Fatti del kit da non ri-derivare** (50 pagine x 414 e 1334, dal DOM): **34** coppie
testo/fondo rese, **nessuna sotto AA** (25 anche AAA; la piu' stretta e' blu su giallo,
**5,68**); **4.194** bersagli, 1.356 sotto 24x24 e **zero** bocciati; **1.984** tabulazioni,
**zero** senza anello; **213 controlli su 213** hanno un nome accessibile (206 `<label for>`,
7 `aria-*`); `nav#skiplink` con tre voci su **55 pagine su 55**; 198 `<img>` con 180
alternative descrittive, 17 `alt=""` decorative e 1 sola senza; `h1` unico su 48 pagine su 54.
`::selection` e' **`#EEDC00` con testo `#1A1C1E`** (`core.css:654`) e il kit **non ha nessun
bordo di selezione** — ora sono `color/accessibility/{surface,label}/selection`.

> **Il testo per soli lettori di schermo non e' un difetto di contrasto, e senza guardia la
> sonda ne inventa cinque.** Il kit lo produce in tre modi (`font-size:0; color:transparent`
> sul puntino slick, `.slick-sr-only` sulla freccia, `clip: rect(0,0,0,0)` di Bootstrap) e
> tutti e tre danno colore==fondo, cioe' **rapporto 1,00** — il numero piu' allarmante
> possibile, su testo che SC 1.4.3 **esclude**. E una guardia che scarta senza dire *che cosa*
> ha scartato non e' falsificabile: il campione degli esclusi e' la sua unica prova.

> **SC 2.5.8 ha due esenzioni, e senza di loro il verdetto si ribalta.** Sulla sola scatola i
> bersagli «troppo piccoli» sono 1.356 su 4.194 e il rapporto chiede di ridisegnare ogni
> carosello. Con l'esenzione **in linea** (1.092) e quella di **spaziatura** — un cerchio di 24
> centrato sul bersaglio che non tocca quello del vicino: i puntini sono 16 con gap 16, cioe'
> **32 fra i centri** — i bocciati sono **zero**. Le esenzioni sono parte del criterio: un
> censimento che le ignora produce un numero falso con l'aria di essere rigoroso.

> **L'anello di focus non sta sull'elemento che ha il fuoco.** Quattro portatori: l'elemento
> (1.936), il suo `::after` (18 — `a.stretched-link` ha `outline:none` perche' l'anello va
> sulla lastra che copre la card, `core.css:1357`), il `<label>` **fratello** (15) e lo
> `<span>.lever` (9), perche' checkbox, radio e switch sono `opacity:0` e il segnale deve
> andare su cio' che si vede. Tre letture successive hanno accusato il kit di 9, 20 e 10
> controlli «senza anello»: erano tutte e tre la mia sonda. *Il portatore lo decide chi si
> vede, non chi ha il fuoco.*

> **Un anello dell'user-agent su un nodo invisibile ha larghezza e colore, e vince la ricerca
> del portatore.** `auto 5px rgb(16,16,16)` su un `input` `opacity:0` non lo vedra' mai
> nessuno, e senza una guardia sulla **resa** (nodo e antenati) batte il portatore vero prima
> che lo si guardi.

> **`e.focus()` da script NON attiva `:focus-visible`, quindi misura il caso MOUSE — dove il
> kit spegne l'anello di proposito** (`outline-color: transparent !important` sul ramo
> `:not(:focus-visible)`, piu' la classe `.focus-mouse` che `utilita.js:691` aggiunge quando il
> fuoco arriva da un mousedown). L'unico innesco valido e' la pressione di Tab.

> **Cascata e valore calcolato in disaccordo: non ha ragione nessuno dei due.**
> `getComputedStyle` dava `solid 0px currentColor` mentre `CSS.getMatchedStylesForNode`
> elencava `outline: #e47701 solid 3px` applicato — stavo leggendo un **fotogramma della
> transizione**, e il numero intermedio era plausibile. Ha chiuso la questione il
> campionamento pixel: 1.626 pixel arancioni attorno all'etichetta.

> ⚠ **In Chromium recente anche una `CSSStyleRule` ha `cssRules`** (lista vuota, per il CSS
> annidato). Uno scanner che discrimina «regola contenitore vs regola di stile» su quel campo
> **salta ogni regola senza fallire**, e risponde «nessuna regola corrisponde» su un selettore
> che corrisponde. Si discrimina su `selectorText`.

> **Il controllo che rende una tabella di documentazione non falsificabile e' il ricalcolo.**
> Per ognuna delle 11 righe di contrasto si rilegge il colore **risolto** del campione e del
> suo «Aa» lungo la catena di alias, si ricalcola il rapporto WCAG e lo si confronta col numero
> stampato *e* col livello dichiarato: 11 su 11 al centesimo. Se qualcuno cambia un token il
> campione si muove e il ricalcolo lo dice — che e' un gradino oltre «i campioni legano il
> token».

> **Un occhiello lungo non sborda dalla sezione: invade il fratello.** `.doc/eyebrow` e'
> `WIDTH_AND_HEIGHT`, quindi non va a capo; un'etichetta da 348px in una colonna da 280 copre
> l'inizio della prosa e il gate di igiene la approva, perche' dentro la sezione ci sta. La
> convenzione ereditata regge finche' le etichette sono corte, e nessuno l'aveva messa alla
> prova. Corretti tutti e 29 a `HEIGHT` + `FILL`: i corti non si muovono di un pixel.

## Il registro di una tavola di design, e il contrasto delle tavole stesse (26/08)

Tre rilievi dell'utente su Foundations, e valgono oltre la sezione.

> **«Deve essere una pagina dove consultare e comprendere le decisioni di DESIGN.»** Il
> criterio che ne esce e' una riga: **ogni frase risponde a «che cosa ha deciso il design
> system», non a «come lo so» ne' a «che cosa dovresti fare tu».** L'audit del mio testo dava
> 5 righe sul metodo di misura, 12 con l'ancora nel codice in chiaro (`utilita.js:691`,
> `clip: rect(0,0,0,0)`), 6 che prescrivevano un processo. L'ancora resta — **nella
> descrizione** del token e della sezione, dove e' verificabile e non occupa lo schermo.

> **Un elenco parziale su una tavola di consultazione e' un elenco sbagliato.** Mostravo 11
> coppie di colore su 34 e le avevo scelte «le piu' interessanti»: chi consulta chiede *posso
> accostare questi due?*, e la risposta deve esserci. Ora ci sono tutte e 26 le coppie
> distinte, raggruppate per ruolo.

**Il censimento del contrasto era incompleto per costruzione**: misurava solo il testo, solo
allo stato di riposo, e saltava chi sta su un gradiente. Allargato: gli **stati chiusi**
(drawer, accordion, tab) contenevano quasi **tremila bersagli** che non avevo mai contato
(4.194 → 7.100); le coppie **non testuali** (bordi e icone, SC 1.4.11) sono **49** e non erano
misurate; i testi su foto o gradiente sono **1.634**, e vanno **dichiarati non calcolabili**
invece che nascosti da una guardia.

> **Le dodici coppie non testuali sotto 3:1 non sono dodici difetti.** SC 1.4.11 vale per cio'
> che serve a **identificare** un componente o il suo stato: filetti e bordi di card sono
> decorativi, e la card si riconosce dall'ombra. L'unico bordo che identifica un controllo e
> sta al limite e' quello del puntino non attivo del carosello, a 2,95.

### Il contrasto delle tavole di documentazione: 490 testi su 1.799 erano sotto soglia

> **Il modo di attenuare un testo non e' l'opacita', e' il colore.** Un `#000000` al 40 % su
> fondo grigio rende `#808080` e vale **2,70** — il valore scritto e' nero, il valore visto e'
> grigio, e **ogni censimento sui colori legati dice che va bene**. Erano 340 nodi in due
> sezioni diverse. Le altre cause: `text/caption` a `#A6A6A6` (2,43 sul bianco, 163 nodi),
> `text/eyebrow` a `#737373` (4,24 sui blocchi grigi, 126), i quattro accenti di banda usati
> come testo a 10px e come fondo di badge (60).

> **La correzione al posto sbagliato ne rompe un'altra.** Scurendo la riga intera per rendere
> leggibile il campione «Aa» di un token chiaro, nome e valore del token sono finiti sul nero:
> 18 nodi che prima passavano. Il fondo scuro va sul **campione**, non sulla riga.

> **Il residuo irriducibile e' un colore, non una tavola.** `#4270E4` (il blu di `a:hover`,
> `core.css:153-155`) non arriva a 4,5 ne' contro il bianco ne' contro il nero: 4,50 tondo e'
> il meglio disponibile, e **nel kit vale 3,79 sul bianco**. E' l'unico colore di testo della
> libreria che non regge, ed e' invisibile a ogni censimento statico perche' lo stato di hover
> non esiste in una pagina ferma.

> ⚠ **Tre volte in un giro la mia sonda ha accusato il file.** «87 testi bianchi su bianco» —
> erano campioni dipinti a **opacita' 0**, e il blend con l'opacita' li faceva coincidere col
> fondo. «Nessun anello di focus» — era il portatore. «Zero viola nel kit» — era il perimetro.
> Il controllo che le ha smentite tutte e tre e' lo stesso: **interrogare il nodo, non la
> statistica.** E `Object.values(v.valuesByMode)[0]` risolve al PRIMO modo, non a quello in
> vigore: l'API che risolve nel contesto e' **`variable.resolveForConsumer(nodo)`**.

### Tipografia: due difetti che la richiesta ha fatto emergere

> ⚠ **«87 campioni erano dipinti a opacita' 0» — e le aveva messe l'utente.** Nascondevano
> le colonne che **ripetono una specifica gia' mostrata nella stessa riga**: dove uno stile
> non cambia fra le bande, il secondo campione non porta informazione. Le avevo accese tutte
> leggendole come un difetto; ripristinate 71 su 87, perche' **non avevo registrato lo stato
> di partenza** — che e' una regola scritta da me in questo stesso file. *Un difetto
> sistematico e pulito e' quasi sempre una decisione: 87 nodi a opacita' esattamente 0, tutti
> nello stesso ruolo, tutti in una sezione sola. La domanda non e' «e' un difetto?» ma «quale
> regola lo produrrebbe di proposito?».* E' la **seconda volta in un giorno** che tratto una
> scelta editoriale dell'utente come un difetto.
>
> Vero invece il resto: **la specifica dichiarava tre parametri su sette** — taceva
> spaziatura fra le lettere (che varia da −0,6 a +0,6), spazio fra i paragrafi, maiuscolo,
> sottolineato, barrato. Le 68 righe si **rigenerano dallo stile**, quindi non possono
> divergere.

> **Un testo a opacita' 0 e' nascosto di proposito, non un fallimento di contrasto.** Il gate
> lo esclude e lo **dichiara** (79 su 1.799), invece di contarlo fra i difetti: senza quella
> guardia una scelta editoriale si presenta come una lista di lavori.

**Fatti del carattere, da non ri-derivare**: `font-family: "Inter", sans-serif` sul corpo del
documento, peso 400, colore `color/text/default` (`core.css:138-142`); **nove tagli caricati**
via `@font-face` (Thin 100 → Black 900, `.ttf`, `font-display: swap`,
`text-rendering: optimizeLegibility`) di cui **quattro in uso** negli 81 stili — Semi Bold 32,
Regular 28, Bold 19, Italic 2; corpo piu' diffuso **16** (5.272), poi 14 (3.017) e 20 (938);
**nessun `font-feature-settings` in tutto il kit**, quindi le cifre tabulari di Inter non sono
attivate. *Cinque tagli su nove non sono usati da nessuno stile e da nessuna regola: sono peso
di scaricamento, e finche' non e' scritto nessuno sa che si possono togliere.*

> **Seguito, stesso giorno**: decisione dell'utente — quelle colonne non vanno nascoste,
> vanno **rimosse**. Tolte 69 colonne su 70 righe, con l'elenco stampato **prima** della
> scrittura. ⚠ **Togliere una colonna `FILL` non lascia un buco: ridistribuisce** — su una
> riga la colonna rimossa stava in mezzo e le due successive sono scivolate di 152px. Il
> rilevatore e' il confronto delle `x` dei campioni **rimasti**, prima e dopo: una riga su
> settanta. Rimesso lo spazio (uno `Spacer` dichiarato) e non il contenuto, e fessure a
> larghezza fissa cosi' la posizione non dipende da quante colonne restano.

## Il selettore decide la gravità, non il nome dello stato (26/08)

Richiesta dell'utente: *«Hover: mettila comunque e segnalalo. Ps ma sicuro che hover sia una
violazione WCAG?»* — e la seconda metà ha smentito la prima prima che la eseguissi. Dettaglio
in [`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §23.

**Fatti da non ri-derivare.** `a:hover, a:focus { color: #4270e4; text-decoration: underline }`
(`core.css:153-155`) rende **4,4975 sul bianco puro** e **4,42 sul `#FDFDFD` del `body`** —
non 3,79, che avevo scritto io. `#0047bb` a riposo fa 8,02 · 7,88 · 7,50 · **5,68** su bianco,
fondo pagina, `#F2F8FF` e giallo navbar.

> **Una contraddizione fra due righe adiacenti non si trova rileggendo.** Il diario diceva
> «4,50 tondo è il meglio disponibile» e, nella frase dopo, «vale 3,79 sul bianco»: stesso
> colore, stesso fondo, due numeri. Ci sono passato sopra due volte. L'ha aperta una domanda
> dell'utente su un'**altra** cosa — *«sicuro che hover sia una violazione?»* — e la verifica
> che l'ha chiusa è la regola già scritta qui: quando due numeri litigano si fa una **terza**
> misura indipendente. Qui la funzione WCAG nuova ha riprodotto alla cifra il **5,68** che la
> sonda del kit aveva prodotto per conto suo, e da lì il 3,79 era insalvabile.

> **Quando si giudica l'applicabilità di un criterio a uno stato, si legge il SELETTORE, non
> il nome che gli hai dato tu.** Avevo catalogato la voce come «il blu del passaggio del
> mouse», e su hover l'obiezione dell'utente è fondata: WCAG valuta il contenuto *presentato*,
> e uno stato raggiungibile col solo mouse è argomentabile da anni. Ma la dichiarazione è una
> sola per **due** stati, e su `:focus` non c'è margine — è lo stato in cui legge chi naviga da
> tastiera, e nessuna delle cinque eccezioni di SC 1.4.3 lo copre. Il peso della voce stava
> nello stato che non avevo guardato. (**SC 1.4.1 invece regge**: la stessa regola porta la
> sottolineatura, quindi il colore non è mai l'unico veicolo.)

> **Venticinque decimillesimi cambiano la diagnosi, non solo il numero.** Sul bianco il colore
> manca la soglia per 0,0025: sembra scelto *per* fare 4,5, ed è il `#FDFDFD` del `body` a
> spingerlo sotto. Il difetto nasce dalla **coppia**, non dal colore — e infatti una delle due
> strade (lasciar distinguere lo stato dalla sottolineatura che c'è già) non chiede di toccare
> la palette.

> **Un campione che DIMOSTRA una coppia sotto soglia va dichiarato nel gate, non contato.** Il
> campione «Aa» è 18px Medium — non è testo grande, quindi la sua soglia è 4,5 e la riga la
> fallisce di proposito. È la stessa classe dei testi a opacità 0 dell'utente: intenzionali,
> non difetti. La dichiarazione sta **nel nome del nodo**, che è dove in questo file vivono le
> ragioni, e il gate la legge risalendo gli antenati. Dopo: **1.739 testi, 8 nascosti, 10
> dimostrativi, 0 sotto soglia non dichiarati.**

> ⚠ **L'altezza della SECTION non segue quella del suo frame.** Aggiunte tre righe, il frame è
> passato da 4494 a 4683 e la sezione è rimasta dov'era: margine inferiore **−189**, cioè un
> blocco fuori dai bordi, senza che nessuna scrittura fallisca. La convenzione della fila
> Foundations è `section.height === frame.height` — la rispettano 5 sezioni su 9, e Color e
> Spacing hanno 38 e 42 di residuo stantio. *Il gate d'igiene va rieseguito dopo ogni scrittura
> che cambia un'altezza, non a fine giro.*

> **Il rapporto stampato in una tavola di contrasto si ricalcola dai colori RISOLTI, dentro lo
> script che li scrive.** La guardia si è rifiutata al primo colpo perché
> `color/display/surface/default` è un alias e `valuesByMode[0]` non risolve a un colore: la
> chiamata è transazionale, quindi non era stato scritto niente. L'API giusta è
> `variable.resolveForConsumer(nodo)`. Residuo dichiarato: Figma tiene i colori in float e il
> round-trip dà **4,4972** dove l'esadecimale del kit dà **4,4975** — in tavola sta il numero
> del kit, che è la sorgente.

> ⚠ **`figma.setPluginData` non esiste in questo runtime** (*«only private plugins on web»*):
> serve `setSharedPluginData(namespace, key, value)`. E un `use_figma` che risponde *«Plugin
> execution failed due to an internal error»* **può aver applicato tutto** — è successo qui, e
> la rilettura in chiamata pulita l'ha detto. Vale la regola già scritta per il timeout:
> rileggere lo stato prima di ri-eseguire.

## Il portatore del segnale ha una soglia sua (26/08) — «Focus però ha anche il ring»

Rilievo dell'utente sul giro precedente, e ha aperto il reperto più grosso della sessione.
Dettaglio in [`scratchpad/verifica-foundations.md`](scratchpad/verifica-foundations.md) §24.

**Fatti del kit da non ri-derivare.** `a:focus:not(.stretched-link)` prende
`outline: 3px solid #E47701` (`core.css:1363-1391`), spento per il fuoco da mouse
(`:not(:focus-visible)` e `.focus-mouse`): l'anello c'è **esattamente** nel caso da tastiera.
Misurato sul reso mettendo a fuoco da **tastiera** ogni interattivo, 50 pagine × 2 larghezze:
**1.995 anelli**, `outline-offset: 0` su 1.992, e i rapporti contro il fondo dietro sono
**3,03** su `#FFFFFF` (859) · 2,98 su `#FDFDFD` (421) · **2,14** su `#EEDC00` (300) · 2,83 su
`#F2F8FF` (275) · 2,65 su `#0047BB` (132) · 2,67 e 2,60 sugli ultimi due (8). **1.136 su
1.995, il 57%, sotto il 3:1 che SC 1.4.11 chiede a un indicatore di fuoco.**

> **Un anello di fuoco risponde a criteri diversi da quelli del testo che circonda, e il
> primo riflesso li confonde.** SC 2.4.7 e SC 1.4.1 sono soddisfatti dall'anello; **SC 1.4.3
> no**, perché riguarda il *leggere le lettere* — un contorno attorno a una parola non alza
> il contrasto della parola. Il verdetto sul testo non cambia.

> **Ma cambia la correzione, e in meglio.** Se l'anello segnala già il fuoco, la schiaritura
> del testo su `:focus` è **ridondante**: separando il selettore (`:focus` che resta a
> `#0047bb`, la schiaritura per il solo `:hover`) cade la metà non discutibile del difetto
> **senza toccare la palette**. Nessuna delle due strade che avevo scritto ci arrivava, perché
> le avevo dedotte dal **colore** invece che dallo **stato**. *Chiedi sempre che cos'altro
> porta lo stesso segnale: se qualcosa lo porta già, il tuo portatore è di troppo, e togliere
> è più economico che correggere.*

> **Se il portatore del segnale è un altro elemento, quell'elemento ha una soglia sua — e
> quella non l'avevo mai misurata.** `sonda_a11y.mjs` contava la **presenza** dell'anello
> (1.984 tabulazioni, 0 senza) e mai il suo contrasto: un censimento che verifica «c'è» non
> verifica «si vede». La domanda dell'utente è arrivata dallo stesso buco.

> **Un `outline` si disegna FUORI dal border box**, quindi il colore adiacente non è quello
> dell'elemento a fuoco ma quello del **primo antenato che dipinge**. Leggere il fondo
> dell'elemento darebbe il blu del bottone dove l'anello sta in realtà sulla card bianca
> dietro — e con `outline-offset: 0` i colori adiacenti sono due, il bordo dell'elemento e il
> fondo esterno.

> **Quando due valori indipendenti mancano la loro soglia della stessa frazione, il sospettato
> non è nessuno dei due: è il fondo su cui sono stati calibrati.** L'anello fa **3,03 sul
> bianco puro** e scende sotto ovunque; il blu di hover fa **4,4975 sul bianco puro** e scende
> a 4,42 sul `#FDFDFD`. Due colori diversi, due criteri diversi (1.4.11 e 1.4.3), tutti e due
> tarati contro un bianco **che il corpo del documento non usa**.

> **Una frase vera senza il suo numero non è falsificabile e non è azionabile: sono due
> difetti in uno.** Il blocco Focus diceva già «l'arancione ha 3,03 contro il bianco e scende
> sotto su tutte le altre superfici» — giusta, e **calcolata**, mai misurata; e non diceva
> quanto spesso il caso si presenti, che è l'informazione che decide se il rimedio serve. Il
> rimedio la libreria ce l'ha (un filo bianco fra controllo e anello, il modello del cursore
> della barra di scorrimento) e il kit lo applica a **3 anelli su 1.995**.

> ⚠ **La sezione è sbordata di nuovo per UNA riga di testo** — frame da 4683 a 4699, SECTION
> indietro di 16, seconda volta in due giri. *Il gate d'igiene non è una cosa di fine giro: è
> la riga dopo ogni scrittura che tocca un'altezza.*

## Rifare una property azzera ogni override: le 129 etichette di `link/default` (27/08)

L'utente ha rifatto la property di testo di `link/default` perché non riusciva a tenere il
testo pilotato dalla property **e** dargli colore e sottolineatura diversi per stato. Tutte
le **129** istanze vive sono tornate al default `Link`, e su alcune l'icona è diventata
nera. Ripristino e prove in
[`scratchpad/link-etichette-ripristino.md`](scratchpad/link-etichette-ripristino.md).

> **Il muro non è la property, è il RANGE — e la prova costa una chiamata.** Un set
> usa-e-getta con una property TEXT sola e `textDecoration` + `fills` **sul nodo** delle due
> varianti: l'override del testo arriva e la variante `hover` resta sottolineata e blu. Era
> già scritto in due punti («sovrascrivere una proprietà dopo `setTextStyleIdAsync` butta
> via l'INTERO stile», «`setRangeFills` viene annullata sulle main dentro un
> COMPONENT_SET») e nessuno dei due lo diceva in forma **positiva**: *lo stile del NODO
> sopravvive a un override di `characters`, quello del RANGE no*, perché gli indici dei
> segmenti non corrispondono più alla stringa nuova.

> **Il join fra kit e Figma sono le COORDINATE, e su questo file sono la stessa quantità.**
> I frame sono renderizzati alle larghezze del kit, quindi `x` e `y` relativi al frame
> coincidono alla cifra (verificato su `profilo`: sette voci su sette). Con `|Δy| ≤ 8` e
> costo `10·|Δy| + |Δx|`, 129 istanze su 129 si sono abbinate. *Ciò che non si abbina è un
> dato, non un errore del join*: le 15 voci di `myposte-index` che restano fuori sono
> `.btn-link` che Figma modella con altre famiglie, e un join che le avesse assorbite
> avrebbe scritto etichette a caso.

> **Un censimento sul kit che risponde ZERO su quattro pagine che l'elemento ce l'hanno è
> il selettore, non il kit.** `a.btn.btn-xs.btn-default.btn-link` perdeva i **`<button>`** —
> `collapsed show-more` (14 occorrenze) e `show-details`. È la lezione di `Is Link` del
> 05/08 vista dal lato del censimento; e ⚠ **la descrizione del set dichiara ancora
> `a.btn…`**, cioè manda chi verifica dalla parte sbagliata.

> **`element.textContent` non è il testo reso.** Un `.btn-link` d'accordion contiene
> `data-obj="collapsed"` e `data-obj="in"`, uno solo visibile, più il `<title>` dell'SVG:
> usciva «Dettagli spedizione Dettagli spedizione ZA123456789IT Nascondi dettagli
> spedizione Nascondi dettagli spedizione». Si cammina sui nodi di testo e si scarta ciò che
> non rende — *il markup dice quale span esiste, il DOM quale si vede*, applicato al
> **contenuto** invece che alla presenza.

> **Un legame sovrascritto non compare in `overrides` — terza volta.** Le icone nere di
> `bacheca` portavano `🎨 Illu_Cross/Nero` (remota), quella di `login` un `#000000`
> letterale, e tre di `myposte-index` un token blu di ruolo sbagliato. La main era corretta
> su tutte e sei le varianti. Si vede solo confrontando l'**id della variabile** fra istanza
> e main; 258 vettori riallineati.

> **Il cancello è che NON muove niente: 555.594,8827 identico alla cifra** dopo 129
> etichette e 258 vettori. Un'etichetta che hugga dentro una cella che non è guidata da lei
> non sposta un pixel, e un colore non impagina — ed è esattamente per questo che l'intera
> classe era invisibile a tutte e tre le misure del ciclo.

⚠ **Aperta, e nominata dal join**: su `profilo` le voci centrali della griglia card stanno
**30px più in alto** che nel kit a sm, md e lg, e l'ultima riga torna allineata — due difetti
che si compensano dentro una schermata dichiarata a **Σ 0**; a md e lg le due card di una
stessa riga non sono nemmeno allineate fra loro (1439 e 1469 dove il kit dà 1469 a entrambe).
E su `assistenza-home` cinque titoli di card sono istanze di `link/default` mentre il kit lì
ha un `<a>` dentro `<h3 class="cards-text-heading">`, che l'ancora del set non copre.

## Una divergenza dichiarata va confrontata con la cosa che dichiara (27/08, `posteid`)

`posteid` era l'unica delle 50 schermate con un delta numerico vero: **Σ 6,11**, tutto in un
**+5,34 a sm**, e il giro del 25/08 l'aveva chiuso come **intenzionale** — «nel kit
`doEqualize` salva `min-height: 369px`, poi il titolo Operatore rifluisce e la sua card cresce
a 374,59: la dichiarazione di equalizzazione resta inefficace, Figma rappresenta **l'intento
del markup**». Ora è **Σ 0,09**, +0 alle quattro bande. Diario in
[`scratchpad/schermata-posteid.md`](scratchpad/schermata-posteid.md).

> **Se la ragione di una divergenza è «è una corsa temporale», il controllo che la smentisce è
> cambiare ciò da cui la corsa dipenderebbe.** Qui i font: misurato a cache **fredda**,
> **calda** e **calda una seconda volta**, il kit rende **369 / 374,59** e il documento
> **1484,8594** — tre corse identiche alla cifra, `document.fonts.status` a `loaded` in tutte e
> tre. E non è un fotogramma: dopo che `doEqualize` ha scritto il `min-height` nessuno lo
> ritocca più, quindi 369/374,59 **è** lo stato finale della pagina, quello che vede ogni
> visitatore. Il transitorio stava *dentro* la misura di `doEqualize`, non nella resa. Sonda:
> `scratchpad/sonda-posteid-equalize.mjs`.

> **E il numero che Figma portava non era nemmeno quello dell'intento.** L'intento —
> l'equalizzazione **ri-eseguita** a font pronti — dà **375 / 375 → 1491,27**; Figma dava
> 374,6 / 374,6 → 1490,2. *Prima di accettare uno scostamento dichiarato, calcola il valore
> della cosa che dichiara di rappresentare: se non combacia con nessuno dei due, la
> dichiarazione non descrive nessuna decisione.*

**Fatti del kit da non ri-derivare** (`doEqualize`, `utilita.js:315`, che prende `Math.max` di
`Math.ceil(height)`):

| banda | naturale org. | naturale oper. | `min-height` scritto | reso |
|---|---:|---:|---:|---|
| xs | 584,59 | 433,59 | — (a xs è **spenta**) | 584,59 / 433,59 |
| sm | 368,59 | 374,59 | **369** = ceil(368,59) | **369 / 374,59** |
| md | 392,59 | 398,59 | **393** | **393 / 398,59** |
| lg | 368,59 | 374,59 | **369** | **369 / 374,59** |

Cioè: quando l'equalizzazione gira, **entrambe** le card sono ≤ 368,59; il titolo Operatore
rifluisce dopo, la sua card cresce di 5,594 e nessuno ripareggia. **Il kit rende due card
disuguali, per costruzione.** Costa altezza di pagina a **sm sola** perché lì sono impilate; a
md e lg stanno affiancate e la riga vale `max`, quindi alzare la prima non muove nulla — ed è
il motivo per cui il difetto si vedeva a una banda su quattro.

Riprodotto con **`minHeight` sull'elemento** — che è letteralmente ciò che il kit scrive, e la
ricetta già scritta qui per `doEqualize` — invece di congelare l'altezza. A lg è servito
togliere anche il `FILL` verticale della `col-md-7`, che stirava la card all'altezza della riga
(il «trucco per banda» che questo file scarta).

> ⚠ **`minHeight` SI SCRIVE sulle istanze dentro uno SLOT di pagina.** La nota «*cannot be
> overridden in an instance: min-size*» vale per la **struttura interna** di un'istanza; le card
> di `posteid` sono contenuto autorato nello slot di `layout/page-shell` e la scrittura passa
> senza storie. È la conferma, sul campo `min-size`, della regola già misurata il 16/08 per
> `layoutMode`/`minWidth`/`maxWidth`. *Il discriminante non è il tipo di nodo né la profondità:
> è chi possiede il nodo.*

> **A xs le due card erano `FIXED` al valore GIUSTO**, e portarle a `HUG` non ha mosso un pixel.
> Non è un no-op inutile: un `FIXED` al numero giusto è l'alibi che questo progetto ha già
> pagato tre volte (blocco 2 di `landing`, la riga di `card-picture`, il footer di
> `milano-cortina`). Il modello ora è onesto a tutte e quattro le bande.

### Il residuo si è chiuso perché è stato nominato, non perché era piccolo

Chiuse le card restava **−0,26 identico alle quattro bande** — una causa sola, e la
scomposizione per blocco la nomina in una riga: la **fascia PosteID** rende **64,27** nel kit e
**64** in Figma; gli altri due blocchi combaciano.

> **Il logo `posteID@2x.png` è 342×96**, quindi a 172 di larghezza — la misura che il kit gli dà
> — rende **48,2807**, e la colonna `py-2` fa `8 + 48,28 + 8 = 64,28`. In Figma l'istanza remota
> stava alla sua scatola **arrotondata** 172×48. *La scatola è quella del kit, non quella
> dell'asset* — la regola scritta per gli equivalenti di libreria vale identica per l'asset
> esatto, e 0,27 di arrotondamento su un logo resta un numero che nessuno spiega finché non lo
> si misura.

**Cancello**: 200/200 frame, zero monche, zero stantie, zero sbordamenti, e **ognuna delle
quattro parti del dump si è mossa solo del delta di `posteid`** — nient'altro nel file
(555.594,8827 → 555.590,4052). Il cancello visivo dà **12,78 / 8,38 / 8,04 / 7,01 %** senza
nessuna differenza di contenuto: il confronto a scorrimento trova minimi fra −3 e +3 su tutte le
regioni in testa, il titolo dell'hero a lg ha **inchiostro largo 770 in entrambi** (un pixel di
scarto), e la **firma delle fasce** conferma la correzione con un metodo che non guarda le
altezze — fondo della prima card 697 (kit) contro 698 (Figma), stacco a 705 in entrambi.

> **Il 12,78 % a xs non è un difetto**: le regioni più accese, guardate a scala 1, hanno
> contenuto identico — compreso il refuso **del kit** «Dati dell'**dell'**Organizzazione», che
> Figma riproduce fedelmente. *La percentuale dice dove guardare, non quanto sei lontano*, e su
> una banda stretta e densa di testo parte alta per costruzione.

⚠ **Passo 0 non eseguibile in questa sessione**: `FIGMA_TOKEN` non è nell'ambiente, quindi i
commenti aperti non si leggono (`tools/gate/commenti.py` li prende dalla REST, e nessun tool MCP
li espone). Il thread «da rivedere tutta» su `posteid` risulta aperto dal 23/08 e va chiuso a
mano nell'interfaccia.

> ⚠ **E una nota di igiene pagata in questo stesso giro**: la working directory di Bash
> **persiste fra una chiamata e l'altra**, quindi un `cat >> CLAUDE.md` scritto dopo un `cd`
> dimenticato finisce in `scratchpad/CLAUDE.md`. Non fallisce, e il file sbagliato è
> plausibile. I percorsi di scrittura si scrivono **assoluti**.

## Il nodo che dipinge non è il nodo che misuri (27/08, `form-privacy` e `.btn-xs-expand`)

`form-privacy` era **`✅⚠`**: chiusa sui numeri col cancello visivo **ereditato, non
eseguito**. Σ era e resta **0**. Eseguito il gate, ha trovato un difetto che nessun numero
poteva vedere — e non di una schermata, di **quattro**. Diario in
[`scratchpad/schermata-form-privacy.md`](scratchpad/schermata-form-privacy.md).

**Fatto del kit da non ri-derivare.** `.btn-xs-expand` (`core.css:13477`, dentro
`@media (max-width: 767px)`) dà al bottone `width: 100%` + `text-align: center` +
`display: block` e azzera i margini con `!important`. Vale **solo a xs**: misurato su
`form-privacy`, i tre bottoni del `.btn-container` rendono **390 · 390 · 390** a xs e
**201,8 · 109,69 · 248,5** a sm·md·lg. Figma a xs rendeva le larghezze di **sm+**.

> **Una scatola giusta un livello sopra nasconde quella sbagliata un livello sotto.** La
> struttura è `btn-container → FRAME → INSTANCE → wrap`, e **l'istanza era già larga 390**:
> a essere `HUG` era il `wrap` interno, cioè **il nodo che dipinge la pillola**. Chi avesse
> letto la larghezza dell'istanza avrebbe trovato il numero del kit e chiuso il caso. *Il
> nodo da misurare è quello che dipinge, e i due non coincidono.*

> **Un difetto di sola LARGHEZZA è invisibile all'intero cancello numerico, per
> costruzione.** Il bottone resta alto 52, il contenitore verticale 188, la pagina 3093 — e
> infatti dopo la correzione **le quattro somme di parte sono identiche alla cifra**. Anche
> il diff a blocchi lo mostrava appena (18,56 → 17,14 %): su una banda stretta e densa di
> testo la percentuale è dominata dall'antialiasing. L'ha trovato **guardare la pagina**.

> **Il censimento dei consumatori si fa sul RESO, non sul markup.** `.btn-xs-expand` compare
> in 8 file del kit; su `carte` e `conti` gli elementi che la portano misurano **0×0** a xs,
> cioè non si rendono. I consumatori veri sono **nove bottoni su quattro schermate**
> (`form-01` 3, `form-02` 1, `form-privacy` 3, `vol-01` 2) — e tre delle quattro erano già
> passate dal ciclo.

> ⚠ **E il censimento ha evitato un errore vero.** `vol-01` ha **due** `btn-container` a xs,
> e il secondo — «Avanti», dentro l'accordion — nel markup **non porta la classe**. Un
> selettore su `btn-container` l'avrebbe allargato; quello che tiene è `btn-container-flow`,
> la classe che i quattro consumatori condividono. *Prima di applicare una correzione per
> nome di nodo, elenca i candidati e confrontali col markup.*

> **Tre dei nove non muovono un pixel visibile, e non è una ragione per saltarli**: sono i
> `.btn-default`, a fondo trasparente, di cui si vede solo l'etichetta — già centrata. La
> scatola però era 247 invece di 390: area cliccabile, che nessun render mostra.

**La leva**, trovata con una prova controllata (scritta, letta, **ripristinata**):
`wrap.layoutSizingHorizontal = 'FILL'` dà `388 + 2 di bordo = 390` e l'etichetta esce
centrata a `195 = 390/2`, che è il `text-align: center` della stessa regola del kit.
Nessun numero inventato.

### L'antialiasing sub-pixel del kit contro quello in scala di grigi di Figma

Il residuo del 17 % a xs non è un difetto, ed è utile saperne la forma: **lo scatto del kit
usa antialiasing SUB-PIXEL** (Chromium), **l'export di Figma è in scala di grigi**.
Campionando la stessa riga di testo, il kit porta pixel `(40,77,148)` e `(153,84,43)` — le
frange colorate — accanto al `(26,28,30)` dominante; Figma porta solo grigi attorno allo
stesso `(26,28,30)`. **Il colore del testo è identico nei due.**

> È la ragione per cui su una pagina di solo testo il confronto a scorrimento trova
> `dx=+1` **uniforme su ogni regione** mentre i **bordi d'inchiostro coincidono a 0**: il
> `+1` è il posizionamento sub-pixel dei glifi dentro la stessa scatola, non uno
> spostamento. *Un `dx` costante su tutte le regioni si verifica misurando i bordi
> d'inchiostro, non accettandolo come spostamento.* E conferma, dal lato della causa, la
> regola già scritta il 06/08: **uno screenshot ridotto non è una misura di colore** — qui
> le frange facevano sembrare **blu** un'etichetta che è `#1A1C1E`.

⚠ **Aperte, nominate**: `.btn-xs-expand` **non ha un carrier** — la correzione è un override
d'istanza su nove nodi, invisibile a qualunque censimento, e la classe può ricomparire su un
consumatore nuovo senza che niente lo dica; e queste quattro pagine **non usano
`button-group/default`** (il `.btn-container` è un FRAME grezzo, e ogni bottone è avvolto in
un altro FRAME grezzo **che porta il nome del componente**).

### Seguito (27/08): l'asse `Full Width At Xs`, e la property che c'era già

Direttiva dell'utente: *«per i button andrebbe prevista la variante»*. Costruendola è venuto
fuori che **l'intenzione era già scritta nel file**: `button/default/on-light` dichiarava
`Full Width At Xs` come **BOOLEAN**, default `false`, e **zero nodi la referenziavano** su
tutte e 16 le varianti. Sesta occorrenza della classe «una property che esiste, è impostata
giusta e non pilota niente» — dopo `.atom/user`, `has border`, `has CTA`, `Icon Type` di
`link/default`, `heading` di `simple/icon`.

> **Non poteva funzionare, e la ragione è meccanica: una BOOLEAN di componente pilota
> `visible`, `characters` e `mainComponent` — non `layoutSizingHorizontal`.** Per una
> differenza di **sizing** l'unico portatore che Figma offre è la **variante**. Chi l'aveva
> dichiarata aveva individuato il fatto del kit e scelto il carrier che non poteva portarlo.
> *Quando una property sembra orfana per disattenzione, chiedi prima se il suo tipo era in
> grado di fare la cosa: a volte l'orfana è la diagnosi, non il difetto.*

**L'asse è `Full Width At Xs = false | true`, ortogonale a `Size`** — e non per eleganza:
`includes-da/header/header-content-extra.html:13` combina **`.btn-xs` con `.btn-xs-expand`**
sullo stesso bottone, quindi come *valore* di `Size` la combinazione sarebbe inesprimibile.
`button/default/on-light` 16 → **32** varianti, `button/text/default` 16 → **32**; metà
`false` tutte `HUG`, metà `true` tutte `FILL`.

> **Aggiungere un asse a una famiglia con centinaia di istanze è sicuro perché rinominare
> una variante non ne cambia l'id.** Le esistenti puntano ai nodi rinominati
> (`…, Full Width At Xs=false`) e non se ne accorgono: **le quattro somme di parte del dump
> sono rimaste identiche alla cifra** dopo aver toccato due delle famiglie più usate del
> file. È la stessa proprietà già sfruttata per `Card/picture/stretch` il 21/08.

> **`clone()` perde i `componentPropertyReferences` dei discendenti**: ogni clone li ha
> ripristinati copiandoli dalla sorgente **per percorso** (`indice:nome`), con la guardia
> `rimessi === attesi.size` che si rifiuta. Il conto per metà — **59/59** e **51/51** — è la
> prova che nessun legame property⇄nodo è andato perso, e va contato, non guardato.

> **La trappola di `setProperties` morde solo quando variante e testo si scrivono NELLA
> STESSA chiamata.** La nota vecchia («cambia una VARIANTE azzera le property di testo») è
> vera in quella forma: scrivendo **solo** la variante in una chiamata separata, etichette,
> `Has Icon`, `Is Link` e `Icon Type` sono sopravvissuti su tutte e nove le istanze —
> verificato contro una cattura fatta prima.

> **E l'override d'istanza che il portatore sostituisce non sopravvive allo scambio**, che è
> esattamente quello che si vuole: riportando un'istanza a `=false`, `wrap` legge `HUG`,
> cioè segue il main — non resta un forzante nascosto che renderebbe `=false` una bugia. La
> prova va letta in una **call pulita**: il `resa: 390` letto nella stessa call della
> scrittura era la rilettura stantia.

**Il cancello di un cambio di portatore è che NON muove niente**: resa 390 su tutti e nove
(kit 390), diff a blocchi **17,14 %** e bottoni a `12..401` in entrambi — **identici al
risultato ottenuto con l'override**. L'ancora (`.btn-xs-expand`, `core.css:13477`, la banda,
i consumatori censiti sul reso, la nota sulla BOOLEAN sostituita) sta ora nella descrizione
di tutti e due i set.

### Chi DECIDE una proprietà e chi la può PORTARE sono due domande diverse (27/08)

Due proposte dell'utente sul portatore di `.btn-xs-expand` — *«varianti del contenitore,
vedendo se è sempre quello»* e *«se è solo xs, forse un component set a parte»* — misurate
prima di rispondere. Sonda: `scratchpad/sonda-btn-container-expand.mjs`.

**La premessa del contenitore regge**: su 50 pagine, i sei `.btn-container` che hanno
`.btn-xs-expand` ce l'hanno su **tutti** i loro bottoni — **zero contenitori misti**. È
davvero una proprietà del gruppo.

> **Ma non è deducibile dalla classe del contenitore, e la scorciatoia era pronta.** Stavo
> per concludere «è sempre `btn-container-xs-center`, quindi lo decide la classe»: sei file
> portano quella classe con **zero** `btn-xs-expand` (i tre `pills-light-wizard`,
> `cerca-risultati`, `a02`, `b02`). *Una correlazione perfetta su sei casi si verifica
> cercando l'implicazione inversa, non contando ancora gli stessi sei.*

> **E il contenitore non può portarla comunque.** L'ipotesi economica — `wrap` sempre `FILL`
> sulla main, e a decidere è il sizing dell'istanza, che il contenitore controlla — è
> **falsa**, misurata in chiamata pulita: con `wrap` a `FILL`, l'istanza portata a **`HUG`
> resta 390**. Il figlio `FILL` rende il vincolo degenere e Figma tiene la larghezza. Quindi
> la distinzione deve stare **dentro** il componente: un contenitore decide il sizing delle
> istanze del proprio slot, ma non raggiunge il `wrap` interno del bottone, e un componente
> non può impostare le *property* di istanze che la pagina ha messo nel suo slot.
>
> *Chi decide una proprietà e chi la può portare hanno risposte diverse, e solo la seconda è
> vincolata dal motore.*

**Sull'errore delle matrici incomplete**, verificato col prodotto cartesiano contro le
varianti presenti: `button/default/on-light` è **completo** (32/32) e lo era prima (16/16);
`button/text/default` era **già** parziale per costruzione (16 su 32 — realizza solo le
combinazioni che il codice usa, la pratica dichiarata di questo file) ed è ora 32 su 64, cioè
la stessa forma raddoppiata. **Ogni combinazione preesistente ha il suo gemello `true`**: la
condizione «asse usato solo su alcune varianti» non è stata introdotta.

Un **set a parte** sarebbe invece la famiglia parallela che questo file scarta per la ragione
economica già scritta — *con N famiglie ogni fix dal kit si paga N volte* — e non
risolverebbe niente che l'asse non risolva.

> ⚠ **Due timeout di fila su uno script leggero in sola lettura sono un segnale sul FILE, non
> sullo script**: qualcuno lo sta scrivendo. Nello stesso giro il dump ha riportato
> `cerca-spedizioni — lg` a **100** e `index · MyPoste — md` a **630** mentre le altre 98
> righe erano identiche alla cifra — comprese md e lg delle quattro schermate appena
> toccate. Una modifica di componente colpisce **tutte** le bande, non una banda di due
> schermate scorrelate: quei due valori **non sono stati scritti nella base**, e i frame non
> sono stati toccati. *Un censimento su un file che qualcun altro sta scrivendo non è un
> censimento* — e la prova che discrimina è quali righe NON si sono mosse.

## `clone()` in una griglia eredita la CELLA, e il ritaglio sta due tier più su (27/08)

Rilievo dell'utente: *«forse non le vedo le varianti perché clippate dal contenitore?»* — e
aveva ragione sul meccanismo prima che io avessi guardato. Dettaglio in
[`scratchpad/schermata-form-privacy.md`](scratchpad/schermata-form-privacy.md) §6. Cancello:
**200 frame su 200, le quattro parti del dump identiche riga per riga a quelle in repo,
checksum 555.590,4052** — aggiungere un asse a due delle famiglie più usate del file non ha
mosso un pixel.

> **I set di questo file sono `layoutMode: 'GRID'`, e `clone()` copia
> `gridRowAnchorIndex`/`gridColumnAnchorIndex`.** I 16 cloni sono finiti nella **stessa cella**
> della sorgente, sovrapposti al pixel: invisibili, e senza che niente fallisse. Tutte le mie
> verifiche erano strutturali — 32 varianti, riferimenti di property 59/59 e 51/51, sizing del
> `wrap` — o rese **attraverso le istanze di pagina**, che risolvono una variante alla volta e
> quindi non vedono mai la tavola. *Un censimento che interroga il componente non guarda il
> canvas, e la sovrapposizione è una proprietà del canvas.* Il rilevatore costa una riga:
> celle uniche contro numero di figli.

> **La griglia si estende in due passi, e l'ordine conta.** `gridRowSizes` è vincolato a
> `gridRowCount` (*«Grid track sizes must be the same length as the grid row count»*), quindi
> si alza prima il conteggio; e siccome le righe sono `FLEX 1` dentro una scatola `FIXED`, va
> fatto il `resize` in altezza **prima**, altrimenti otto righe si stringono nello spazio di
> quattro. E `setGridChildPosition(riga, colonna)` è un metodo del **FIGLIO**: chiamarlo sul
> set con il figlio come primo argomento dà *«Property "rowIndex" failed validation: Expected
> number, received object»*, che è l'errore che nomina la firma giusta.

> **Un `absoluteRenderBounds === null` su un nodo `visible: true` coi campi identici al
> gemello che rende non è un valore sbagliato: è un ritaglio, e il numero dice dove.** Otto
> varianti non rendevano e il set si fermava a 427 su 670. `564 + 427 = 991`, cioè **il fondo
> esatto dell'antenato `corpo`** — `clipsContent: true`, `HORIZONTAL`, con l'altezza (il
> **counter**) `FIXED` a 491 mentre il contenuto era a 774. Né il round-trip del `resize` né il
> toggle di `visible` lo sciolgono, perché non era geometria stantia: era un contenitore che
> dichiarava meno dei suoi figli. *Prima di dare la colpa al ricalcolo, cerca l'antenato che
> ritaglia e confronta la sua altezza col naturale dei figli — e su un frame orizzontale
> l'asse da guardare è il counter.*

> **La stessa modifica ha prodotto due esiti opposti su due set gemelli, e il discriminante non
> stava nei set.** `button/text/default` non aveva il difetto perché il suo `corpo` era già
> abbastanza alto per altre ragioni. Correggere solo il set che si vede rotto avrebbe lasciato
> in footer la causa, pronta a mordere al prossimo componente che cresce in quella colonna.

> ⚠ **E il gate d'igiene va rieseguito subito, perché la crescita lo sporca.** I due set sono
> cresciuti di 307px ciascuno e sulla page `Action` due sezioni sbordavano: `Buttons` a −558
> (307 miei, 251 preesistenti) e `Links` a −64, che non avevo causato io. La convenzione di
> `Action` non è quella di Foundations: frame a filo, margini `[0,0,0,0]`, gutter **76**.

> ⚠ **Le due righe anomale del giro precedente si sono smentite da sole.**
> `cerca-spedizioni — lg` (100) e `index · MyPoste — md` (630) sono rientrate a 4425,55 e
> 4280,64 senza che nessuno abbia toccato quei frame. Erano un fotogramma di un file che un
> altro autore stava scrivendo, e la scelta di **non** scriverle nella base era quella giusta:
> *una riga che non sai spiegare non si scrive nella base, si riporta.*

## Un `FIXED` che coincide col kit è un difetto che aspetta il ricalcolo (27/08)

Tre schermate **dichiarate chiuse** si sono mosse in un giorno — `brand` (+249 sm, +47,53 lg),
`serv-online-spedizioni` (+849 sm, +136 md, +184 lg) e `home` — e la causa è **una sola**:
celle di griglia con `layoutSizingHorizontal: FIXED` alla larghezza della **main** invece che
`FILL`. Diari in [`scratchpad/schermata-brand.md`](scratchpad/schermata-brand.md) e
[`scratchpad/schermata-serv-online-spedizioni.md`](scratchpad/schermata-serv-online-spedizioni.md).

> **Un `FIXED` che coincide col valore del kit è indistinguibile da uno sbagliato finché
> nessuno ricalcola.** Le card di `brand` erano `232` (la larghezza della main) e la pagina
> rendeva il numero giusto: il valore veniva da una scatola non ricalcolata, non dal modello.
> Al primo ricalcolo la cella torna a ciò che le è scritto e la riga va a capo dove il kit non
> lo fa. Con `FILL` quello stato **non esiste**, quindi la correzione non è «rimettere 224»: è
> **togliere il numero**. E le altezze vengono da sé — 249 · 169 · 145 su `brand`, senza
> scriverne una.

> **La conversione a `FILL` porta con sé la propria verifica.** Dove il valore era già giusto
> (`brand` a md: 297,33) la conversione è **neutra**, e questo prova che ciò che si è mosso a
> sm e lg è il difetto e non la scrittura. *Una correzione che non muove il caso sano è più
> credibile di una che muove tutto.*

> ⚠ **E il 26/08 avevo chiuso questi stessi numeri chiamandoli un artefatto della sonda.** La
> nota diceva: «dopo una scrittura su un `imageHash` il dump ha riportato sette bande mosse su
> tre schermate chiuse — `brand` +249 a sm, `serv-online-spedizioni` +849 — rimisurate con la
> camminata completa erano ferme». Sono ricomparsi **identici** e il confronto col kit dice che
> il difetto era vero. *Due numeri che ritornano uguali a giorni di distanza non sono rumore: e
> la spiegazione che li fa sparire senza toccare niente è la prima da sospettare.*

> **Il tier lo decide il censimento delle varianti, non l'istanza che hai in mano.** Su
> `picture/stretch` (8 varianti, 3 consumatori) il difetto era **nel set**: 4 varianti
> `stacked` con l'immagine `FIXED 185` su un figlio da 195, e 3 `stretch` su 4 col `wrap`
> esterno `FILL`. L'**incoerenza fra fratelli** (la quarta `stretch` era `HUG`) nomina il
> difetto senza il kit; il kit dice poi quale dei due è giusto. Corretto il set, tre bande di
> `home` sono tornate esatte e gli altri due consumatori non si sono mossi di un pixel.

> **I token della ricetta esistevano già, e cercarli costa meno che inventarli.**
> `tech/grid/wrap/xs-1-sm-2` (su `minWidth`) + `tech/grid/width/content/recipe/xs-12-sm-6` (su
> `maxWidth`) sono la coppia dichiarata per `col-xs-12 col-sm-6`, con l'ancora in descrizione:
> le card escono `(riga − gutter)/2` a ogni banda senza un numero nuovo.

> **Il cappio `FILL` dentro `HUG` ritaglia invece di adattare.** Il contenitore `p` della card
> era `FILL` in un `wrap` `HUG`: riceveva 50 mentre il TEXT — con `maxLines: 3`, cioè il
> modello giusto — ne chiedeva 72. A **xs** l'assorbimento non serve (`doEqualize` è spenta,
> l'altezza *è* il contenuto), quindi il carrier corretto è `HUG`.

> **Lo stesso difetto è invisibile su un consumatore che l'ha congelato.** Su `home` la card
> era `FIXED 234`, cioè il valore giusto, e nessun cancello poteva vederla; su `brand` era
> `HUG` e mostrava 204. *Togliere il congelamento e vedere che il numero non cambia è la
> verifica che il modello, non il numero, è tornato onesto.*

**Fatti del kit da non ri-derivare.** Su `brand` convivono **due famiglie incrociate** di
`.content-heading`: con `text-left text-sm-center` è **left a xs e center da sm**; **nuda** è
**center a xs e `start` da sm** (`core.css:12874`). Le card di «Servizi online utili» sono
`col-xs-12 col-sm-4` → 224 · 297,33 · 364; le slide del carosello Notizie sono
**345 · 372 · 322 · 388** (card = slide − 24) e la pista `.slick-list` misura
**426 · 756 · 976 · 1176** a `x = −6 · 6 · 24 · 79`, cioè **contenuto + 12** (`margin: -8 -6` +
`padding: 8 6 15 6`) — non la scatola del `.container`. `.panel-cards-picture` in `stacked` ha
`.picture-wrap` **195** (card 383) e in `stretch` a lg **190** con `.panel-wrap` 190 (card 192).

⚠ **Censimento aperto, con i numeri**: sulle 200 bande restano **177 nodi** con
un'equivalente di libreria dichiarata nel nome dove l'asset vero ora esiste — `sim` 20,
`ppay` 30, `document` 100, `risparmio` 27, su sei pagine. `ico-generic-sim` e
`ico-generic-ppay` sono stati creati nella page `Asset` (terzo gradino della cascata) e i 17
nodi di `brand` sostituiti a misura invariata.

## I commenti aperti: 62, di cui ~15 vivi (27/08)

Con `FIGMA_TOKEN` in ambiente: **491 commenti · 372 radici (62 aperte) · 119 risposte**.
Quadro completo e proiezione sui nodi in
[`scratchpad/commenti-aperti-2026-08-27.md`](scratchpad/commenti-aperti-2026-08-27.md).

> **Il conto che conta non è 62 ma 15.** Per gli altri `getNodeByIdAsync` sull'ancora risponde
> `null`: sono pin del 2024-2025 su nodi cancellati o rifatti. «Aperto» lì non vuol dire
> azionabile, vuol dire che nessuno ha mai chiuso il thread — ed è la ragione per cui il passo 0
> va fatto **proiettando**, non leggendo l'elenco.

> **La proiezione va fatta dai FIGLI della page, non dalla page.** Una PAGE non ha
> `absoluteBoundingBox`, quindi una ricerca che parte da lì esce al primo confronto e risponde
> «nessun nodo» su tutti i pin — che si legge come «i commenti non sono su questa schermata».

### Chiuso: «1.6s cursore spostato» — e il commento parlava di un tempo, non di un nodo

Il pin cadeva su `cursor · toggle` di `Motion / Form interactions`. La guardia già scritta —
*proietta il punto d'arrivo e prendi il nodo più piccolo che lo contiene; se è il contenitore,
il cursore è fuori mira* — ha trovato **tre** cursori fuori mira su undici (`input focus` e
`toggle` in quella scheda, il secondo bersaglio dell'accordion) e **due comparse senza gesto**:
un cursore che l'opacità accende due volte con un solo gesto appare fermo a riposo e fa il tap
nel vuoto.

> **A 1,6 s l'opacità di quel cursore è a metà e la traslazione è ancora zero: si vede comparire
> dove non deve stare.** È la stessa forma di tutti gli altri, quindi il difetto non era la
> comparsa — era che il gesto, quando parte, atterra sul **contenitore** invece che sul pomello.
> *Una guardia che chiede «su cosa atterra» risponde a un commento che parla di quando.*

Verifica finale su tutti e 11: `comparse == gesti`, **0 derive** (ogni ritorno a riposo è uno
scatto ≤2 ms con opacità ≈0 agli estremi), **0 keyframe oltre la durata**, e ogni bersaglio è un
elemento, mai un contenitore.

⚠ **Il token non si scrive su file tracciato**, e `commenti.py` lo dice già: si passa in
ambiente alla singola chiamata.

## Il colore GREZZO di un paint legato è quello che RENDE (27/08)

Rilievo dell'utente in un commento Figma: «check border color», pinnato sul bordo destro di
`Box-message/frame` `type=H, breakpoint=xs`. Il bordo era **già legato** a
`color/display/border/default`, che risolve a `#E2E2E6` — e il kit dà `1px solid #e2e2e6`
costante (`core.css:11198`; misurato dal DOM su `myposte-index` a 414/768/1024/1334:
`rgb(226,226,230)` a tutte e quattro). Ogni lettura dell'API diceva che era a posto.

**Renderizzava nero.** Campionato il PNG a scala 1 dentro il frame genitore, i quattro lati
erano `(0,0,0)`: il **grezzo** del paint. Legame ben formato sul paint *e* sul nodo
(`boundVariables.strokes: [VARIABLE_ALIAS]`), variabile locale, catena di alias sana
(`color/display/border/default → color/gray/90 = #E2E2E6`), collection viva con un modo solo.

> **Il rilevatore è «paint legato in cui grezzo ≠ risolto», e nessun censimento fatto finora
> poteva trovarlo.** Quelli sui **letterali** filtravano i paint *non legati* per costruzione;
> quelli sui **valori** leggono il risolto e lo trovano giusto; quelli sulle **geometrie** non
> vedono un colore. È il gemello esatto della nota già scritta per gli effetti — *«`style.effects`
> legge i valori grezzi, non quelli risolti»* — ribaltata: qui è il **render** a leggere il
> grezzo, e l'API a mostrare il risolto.

Passato su tutto il file: **381 casi, ora zero.**

| dove | n | firma | che cosa rendeva |
|---|---|---|---|
| `Box-message/frame`, gli 8 stroke | 8 | `#000000 → #E2E2E6` | bordo **nero** |
| Data display, testi | 366 | `color/neutral/10`, `#000000 → #1A1C1E` | **nero puro** |
| Data display, righe tabella | 6 | `color/neutral/97`, `#FFFFFF → #F5F5F7` | bianco |
| `.atom/tag` `tone=recommended` | 1 | `color/feedback/background/accent`, `#F2F2F2 → #EEDC00` | **grigio invece del giallo** |

Corretti riscrivendo il grezzo col valore risolto e ri-legando con `setBoundVariableForPaint`.
Verificato sul render (bordo `(226,226,230)` sui quattro lati; il testo di Data display dava
`(0,0,0)` sui pixel più scuri). Le altre sette page e i 200 frame di pagina: **0 divergenze su
~40.000 paint legati esaminati**.

> **E il «nero puro» era la stessa classe che tornava per la terza volta.** Le due passate
> precedenti (20/08 e 26/08) avevano chiuso ~930 TEXT con la guardia «un solo paint, SOLID,
> visibile, **non legato**»: i 366 di Data display avevano il legame, quindi erano invisibili a
> quella guardia **per costruzione**. *Quando una classe di difetti ricompare dopo essere stata
> chiusa, il sospettato non è chi l'ha riaperta: è il predicato che l'ha chiusa.*

## Il nome Figma era l'unico dei tre vocabolari a dire un'altra cosa (27/08)

Commento: «supporto o card wizard??» sul blocco `support` della page Card. Risposta: **card
wizard**, e il file la sapeva già in due punti su tre. La vetrina del kit dice «Cards Wizard»
(`ui-elements-cards.shtml:1267`), la cascata `.panel-cards-wizard`, la descrizione del set
apriva con «Card wizard:», e il template Code Connect si chiama `pattern-card-wizard`. Solo il
**nome Figma** diceva `support`.

> **«Support» non era arbitrario: era il CONTESTO, non il componente.** La copia di produzione
> vive nel pannello Assistenza (`includes-da/navigation/right-side-offcanvas.html:112,155,198`,
> incluso da ~50 pagine), e da lì il nome. Ma nessuna classe né titolo del kit dice «support»:
> *il posto in cui un componente viene usato non è il suo nome*, e chi lo battezza così lo rende
> irreperibile a chi parte dal markup.

Rinominati set (`support/default` → **`wizard/default`**), sezione, blocco e titolo, più la riga
`// component=` del template. Rinominare non cambia gli id, quindi istanze e template (che legano
per `url=`) non se ne accorgono. La ragione sta nella descrizione del set.

## La famiglia sbagliata si vede dal colore, e l'override corregge metà sintomo (27/08)

Commento: «colore icona sbagliato» su `index · MyPoste — sm`. Il pin cadeva sul `Vector` del
bottone «Contatta» dentro `box-message/head-my-poste` `breakpoint=lg-sm`. Il bottone era
un'istanza di **`button/text/on-intro`**, che modella il **caso 2** di `.btn-default` — dentro
`.concept-b` o `.panel-cards-trendy`, etichetta **neutra** `#1a1c1e`. Nel kit quel bottone è
`a.btn.btn-xs.btn-default.m-0` dentro un `.box-frame`: nessun antenato concept-b, quindi **caso
1**, cioè **blu**. Misurato: `color: rgb(0,71,187)` sull'`<a>` e `fill: rgb(0,71,187)` sull'svg
(segue `currentColor`) a tutte e quattro le larghezze.

> **La firma è che qualcuno aveva già corretto METÀ del sintomo.** Sull'istanza l'etichetta
> portava un override blu (`color/text/accent`) e l'icona era rimasta neutra: due portatori dello
> stesso colore, uno solo aggiustato a mano. *Un override che ripara un pezzo di un difetto è la
> prova che il difetto sta un tier più su* — e correggere il solo `Vector`, che è ciò che il
> commento chiedeva, avrebbe lasciato in footer la famiglia sbagliata.

Swap a `button/text/default` **sulla main**, più le due istanze di pagina che portavano
l'override. L'altro ramo (`breakpoint=md-xs`) era già giusto: `button/icon Type=tertiary Size=xs`
30×30 blu, e a xs·md il kit nasconde l'etichetta (`hidden-xs hidden-md`) rendendo 34×30.
Censimento dei 22 consumatori vivi di `on-intro` prima di scrivere: `home` ×12 e `menu`/`b01` ×8
sono **corretti** (trendy e concept-b), i due sbagliati erano solo i «Contatta».

> **`base/001b-arrow-forward-m` non è un ghost.** L'avevo sospettata per analogia con la X
> dell'header (`base/009a-close-small` → variante di `dettaglio`): nella library dei 2932
> componenti **non esiste** nessun `dettaglio/001b-arrow-forward-m`, e `base/` è il suo spazio di
> nomi legittimo. *`mainComponent.parent === null` su un componente remoto non prova niente da
> solo: si guarda il catalogo.*

## La cascata degli asset, terzo gradino ×6 (27/08)

Chiusi due commenti di importazione, e in tutti e due i casi il buco era più largo del pin.

**`login`** — «importare placeholder del qr». `.Asset/Web/QRcode` esiste in library e **non è
pubblicato**, quindi non è istanziabile; nella page `Asset` non c'era. Colmati anche i due
launcher sotto, che stavano nella stessa condizione (`.Launcher · Type=pp` non pubblicato;
**nessun** launcher BancoPosta in library). Tre COMPONENT nuovi — `qr-login` 240×240,
`login-bp` e `login-pp` 72×72, tutti dall'@2x — e **9** segnaposto sostituiti (3 asset × 3 bande;
a xs la colonna è `hidden`).

**`cerca-mappa` / `cerca-risultati-luoghi`** — «importare illu kit». Il segnaposto era **uno** e
il kit rende **tre** pin: `ico-pin-pt` 35×43, `ico-pin-puntoposte` 35×43, `ico-pin-locker`
**34×42** (che compare tre volte nella legenda). Tre COMPONENT nuovi e **36** segnaposto
sostituiti.

> **Un segnaposto solo per tre asset diversi non è un'approssimazione: è una domanda mai posta.**
> Il nodo si chiamava «ico-pin» al singolare su tutti e cinque i posti della legenda — e la
> legenda è esattamente il blocco in cui il kit **distingue** i tre pin. Il segnaposto cancellava
> l'unica informazione che quel blocco esiste per dare.

⚠ **La segnalazione alla library resta viva su tutti e sei.** *Una copia nella page `Asset` rende
la pagina leggibile, non fa entrare l'asset nel design system.* `SEGNALAZIONE-LIBRARY.md` §3 e
§13 aggiornate.

**Cancello di tutto il giro**: 200 frame su 200, `ok: true`, zero sbordi, zero stantie, e le
**quattro somme di parte identiche alla cifra** (167.922,6424 · 130.124,0096 · 129.016,3335 ·
128.567,4197 → **555.630,4052**), con p0 confrontata riga per riga col baseline. 381 legami di
colore, due cambi di famiglia e 45 istanze di asset: **zero pixel**. È la direttiva del 19/08 in
forma di conto — *attenzione alle cose che sfuggono alle misure ma non a una comparazione visiva
accurata*, e stavolta a nominarle sono stati i commenti dell'utente.

## Un `col-*-md-*` legato al gemello senza infisso sborda a sm (27/08, `hub-scheda`)

Commento: «sborda ancora». Sbordava, e la causa era **a sm**, non nel video su cui cadeva il
pin. Il markup è `col-md-10 col-md-push-1 col-structure` (`hub-scheda.shtml:107,128,147,166`)
e **l'infisso `md` non si applica sotto 992**: misurato dal DOM, a 768 la colonna sta a `x=12`
ed è larga **744** (tutta la riga), da 992 vale `x=110,33 · w=803,33`.

In Figma erano legate le variabili **senza** infisso — `maxWidth` su
`tech/grid/width/content/col-10` (596 a sm) e `paddingLeft` della riga su
`component/main/col-push-1/offset` (62 a sm). A sm: colonna **596** con dentro una `main-pills`
**FIXED 720**, cioè **124px di sbordo con l'altezza giusta**. Ricablate sulle due gemelle per
modo, che esistevano già con l'ancora in descrizione: **390 · 720 · 779 · 946**, push
**0 · 0 · 80 · 97**, zero sbordi, altezze ferme (la pillola era già larga 720, usciva e basta).

> ⚠ **`component/main/col-push-1/offset` (0/62/80/97) è un doppione «di comodo» di
> `container/col-md-push-1` col valore di sm sbagliato, e sta su 118 nodi in 16 schermate.**
> Non ricablabile in blocco: alcuni consumatori possono essere `col-sm-push-*`, dove il 62 a sm
> è giusto. Si fa per schermata, leggendo il markup — è la stessa forma della regola già scritta
> per `col-md-10`: *una classe Bootstrap con l'infisso di breakpoint è un alias per modo*, e il
> difetto non è mai il numero, è **dove** si applica.

## Un modello che rende il numero giusto per coincidenza non è verificato (27/08, `glossario`)

Commento: «verificare correttezza equalizzazione». I numeri erano già esatti — `minHeight`
**assente a xs** (dove `doEqualize` è spenta) e **312 · 240 · 216** a sm·md·lg, cioè alla cifra
il `min-height` che il JS scrive — e il carrier era quello giusto.

Il difetto era **inerte, e a xs**: le quattro card erano `layoutSizingVertical: FILL` dentro una
riga `HORIZONTAL + WRAP`. Rendevano bene solo perché a 390 ogni card sta **da sola sulla propria
linea**, quindi «riempi la linea» coincide col naturale. Ma `FILL` lì *dice* «pareggiati coi
vicini» esattamente dove il kit l'equalizzazione la spegne: due card sulla stessa linea si
sarebbero pareggiate. Portate a `HUG` — 248 · 176 · 224 · 200 prima e dopo.

> **Un modello che rende il numero giusto per una coincidenza di larghezza non è verificato: è
> non ancora smentito.** Il rilevatore non è la misura (che torna), è la domanda «questa
> proprietà che cosa direbbe se la larghezza cambiasse?».

## Il segnaposto era del kit, e il grigio era nostro (27/08, `bacheca-messaggio`)

Commento: «qui non manca qualcosa?», sul rettangolo grigio dentro il contenuto DEM. Non manca
niente: `bacheca-messaggio.shtml:117` scrive `<img src="//fakeimg.pl/1090x300?font=noto">`, un
segnaposto servito da un **host esterno** — unica occorrenza in tutto il kit. `.DEM_contenuto`
misura **1573,97** nel kit a 414 e **1574** in Figma; ci sono tutti e sei i `<p>` **coi
grassetti come range**, il `.btn-container` e la nota legale in corsivo.

> **Il `#DDDDDD` non veniva da fakeimg.pl: è la tinta del NOSTRO generatore locale**
> (`tools/gate/eager.mjs`, che intercetta la richiesta perché in container la rete non c'è).
> Una coincidenza che nessuno aveva scritto da nessuna parte, e che rendeva il nodo
> indistinguibile da un asset mancante. Ora sta nel nome, con la ragione: la scritta «1090x300»
> che il servizio stampa dentro è **del servizio**, non del design, e non si riproduce.

⚠ Difetto del kit trovato di passaggio: `spacer-xs-top-40 spacer-xs-bottom-40` sul
`.DEM_contenuto` sono **CSS morto** — nessuna regola in tutto il kit, `padding 0` a ogni banda.

## I trim del breadcrumb sono DUE, e la property ne modellava uno (27/08)

Commento: «rendere ellipsis kit secondo proprietà figma». L'asse `trim` di
`.atom/breadcrumbs-item` era **booleano** e rendeva una troncatura
(`textTruncation: ENDING` su un `label-clamp`). Il kit ne ha **due**, e tutte e tre le classi
sono scopate a `li + li:not(:last-child)` — mai la prima voce, mai la corrente:

| | che cosa fa | chiede `data-trim`? |
|---|---|---|
| **trim-A** (`-xs-trim-a`, `-sm-trim-a`, `core.css:8946 · 13049 · 13910`) | `a::after { content: "..." }` **appende** tre punti dopo l'etichetta, che resta intera | **no** |
| **trim-B** (`-md-trim-b`, `core.css:8963 · 13063 · 13924`, e `:14224` in **banda chiusa 992–1199**) | lo `<span>` diventa `inline-block; vertical-align: middle; max-width: 60px; text-overflow: ellipsis` | **sì** |

Asse ora **`false | dots | clamp`**. Chi usa cosa, censito su markup e DOM: `data-trim="trim"`
sta su **16 pagine**, dove il breadcrumb rende **0×0 sotto 992** e da md vale il B (su `a01` a
1024 lo span è `max-width 60px`, largo 45,33 e alto 24, e il `<li>` sale a **25,19**; a 1334
torna `inline` e il `<li>` a 24 — il contenitore fa **34,19 a md** e **33 a lg**);
**`bacheca-messaggio` non ha `data-trim`** ed è l'unica pagina il cui breadcrumb rende a
xs/sm, cioè l'unica consumatrice di `dots` (l'`<a>` di mezzo passa da 58,34 a **74,03**, +15,69
di soli puntini, e lo `<span>` non cambia mai).

> **Ho sostituito il clamp coi puntini, e il cancello ha nominato l'errore prima che lo vedessi
> io: 15 bande a md, ognuna −1,1875.** È esattamente il `<li>` che passa da 25,19 a 24. **Le due
> trim non sono alternative, convivono su pagine diverse** — e una property booleana non poteva
> dirlo, perché costringe a scegliere quale delle due significa `true`.

> ⚠ **CORREZIONE a due note di questo file.** Il censimento del 06/08 diceva «`trim-a` non rende
> mai»: falso — `a::after` **non chiede** `data-trim` e rende sempre. La nota del 22/08 diceva
> «nel kit nessuno di questi span porta l'attributo»: vero per `bacheca-messaggio`, **falso per
> le altre 16**. Erano state scritte guardando *una* pagina.

> **Residuo dichiarato**: Figma rende «...» a **13** dove Chromium ne rende **15,69** — è
> l'avanzamento del punto in due **build diverse di Inter** (0,286em contro 0,373em): il kit
> carica il proprio `.ttf` via `@font-face`, Figma usa il suo. Non si corregge senza congelare
> una scatola, e sta nel nome del nodo.

⚠ Trappola API: **rinominare il valore di un asse variante non cambia gli id**, quindi le
istanze seguono (verificato su 36); ma **`clone()` di una variante perde i
`componentPropertyReferences` dei discendenti**, e il ripristino va indicizzato **per nome di
nodo**, non per posizione — un percorso di indici sbaglia bersaglio e l'errore che ne esce
(*«Cannot attach 'TEXT' component property reference on a node that does not accept references
of that type»*) non nomina la causa.

## I token del bottone PIENO su un bottone trasparente (27/08, `b01` e `menu`)

Commento: «questo dovrebbe essere bianco», sulla CTA dell'hero di `b01`. Il kit dà
`#content-abstract` di `b01` (e di `menu`, che *è* `b01`) la classe **`mode-dark`**, e
`.mode-dark .btn-default` rende **`#ffffff`** — il **caso 3** dei tre di `.btn-default`
(`core.css:10057-10085`). Misurato: `rgb(255,255,255)` su `b01` e `menu` a 414 e 1334, contro
`rgb(26,28,30)` su `b03`, che è `mode-light`.

La main di `button/text/on-intro` lega già **`Theme/text`** (#1A1C1E chiaro / **#FFFFFF** scuro) e
`hero/intro` ha già il pin `Theme = dark`. A rendere blu erano **8 istanze** (4 bande × 2 pagine)
con un **legame proprio** verso `interaction/label-on-fill` e `interaction/icon-on-fill`, che in
`dark` valgono #0047BB.

> **Sono i token del bottone PIENO, e su `b02` sono giusti.** `b02` è l'altra Concept B
> `mode-dark` e lì il kit usa davvero `.btn-primary`: fondo bianco, etichetta blu, `rgb(0,71,187)`
> — cioè esattamente quei due token. Qualcuno ha copiato la coppia del pieno su un bottone
> **trasparente**. *Un token può essere giusto sul fratello e sbagliato qui: il discriminante non
> è il tema, è se il bottone ha un fondo.*

> ⚠ **E la descrizione del set diceva «il caso 3 non è modellato in Figma» — falso, ed è
> probabilmente ciò che ha portato a cercare il bianco fra i token `on-fill`.** Il caso 3 *è*
> modellato: è il modo `dark` della collection `Theme`, nessuna variante nuova. Riscritta.
> *Una nota sbagliata in una descrizione non resta ferma: qualcuno la usa.*

Terza volta che un **legame d'istanza divergente** produce un difetto: non compare in
`overrides`, si vede solo confrontando l'**id della variabile** fra istanza e main.

## Uno scalino di 1px che è del kit (27/08, il breadcrumb di `b01 — md`)

Commento: «disallineato», col pin **sulla sottolineatura di «Pacchi»**. Campionati i due render
a scala 1: sottolineatura di «Home privati» alla riga **167 in entrambi**, quella di «Pacchi»
alla **168 in entrambi**; gruppi orizzontali dei glifi entro **1px** su tutti e sette.

La causa nel kit è il **trim-B**: `-md-trim-b` dà allo `<span>` di mezzo `display: inline-block;
vertical-align: middle`, e un inline-block alto 24 dentro una line box da 24 si posa **1,19px più
in basso** — il `<li>` sale da 24 a **25,19** e lo span da `y 149` a `y 150,19`. Le tre voci del
kit stanno a 152 (la prima è `inline`, quindi la sua scatola è il glifo) · **150,19** · 149; in
Figma 149 · **150,19** · 149.

> ⚠ **Stesso numero, causa diversa: è una coincidenza, e va dichiarata.** In Figma il 25,19 nasce
> dalla scatola del TEXT con `maxLines: 1`, non da un `vertical-align`. Per la regola già scritta
> qui — *un modello che rende il numero giusto per una coincidenza non è verificato, è non ancora
> smentito* — la coincidenza sta ora nella descrizione del set invece di passare per modello.

> **Quando la misura dice che il difetto è del kit, la decisione torna a chi possiede il
> sistema.** Allinearlo sarebbe una scelta *contro* il kit: si riporta il numero e si chiede,
> non si corregge d'ufficio.

## La conversione all'auto-layout «CSS Flexbox» (27/08) — `scratchpad/conversione-flexbox.md`

L'utente ha convertito page per page dall'interfaccia; io ho fotografato prima,
misurato dopo e riparato. **Esito: 295 `wrap` portati alla ricetta, censimento
finale a zero su tutte e 18 le page, 200 bande su 200 al baseline** (somma
555.630,4053 contro 555.630,4052).

- **Il Plugin API non espone nessuna proprieta' di versione dell'auto-layout** —
  131 chiavi di un frame scaricate, nove nomi plausibili provati, tutti *«no such
  property»*. Non si converte via script e **non si legge nemmeno quali frame
  siano gia' convertiti**: la conversione e' dell'interfaccia.
- **Che cosa cambia: un tratto `OUTSIDE` con `strokesIncludedInLayout: false`
  PRIMA occupava scatola, ora no.** E' corretto lato CSS (un tratto esterno e' un
  `outline`); a poggiare sul vecchio motore era il file. Prova controllata:
  `OUTSIDE/false` → 128×50, `INSIDE/true` → **130×52**, il valore del kit.
  La ricetta della superficie gia' scritta qui — *`INSIDE` +
  `strokesIncludedInLayout: true` **e'** il `border-box`* — e' anche l'unica
  fedele, e 295 nodi non la seguivano.
- ⚠ **`OUTSIDE` + `incl: true` NON occupa** (misurato su Overlay: il frame
  huggava 50 e dava 50, ora hugga 52 e da' 52). Il flag conta solo per `INSIDE`
  e `CENTER`: **non c'e' un gemello speculare dal lato esterno.**
- **Il conto per page non misura la sua complessita', misura quanti suoi nodi
  dipingevano un bordo con la ricetta sbagliata**: Action 196 (i bottoni non
  erano mai stati portati alla ricetta), Navigation 43, Feedback 21, Overlay 12,
  Card 11, Containment 8 (immune: gli 88 pannelli erano gia' a posto dall'08/08),
  Data display 4. Input, Section, Layout, Asset: niente da convertire.
- **Le celle di tabella restano `INSIDE` + `incl: false` di proposito** —
  `border-collapse` e' asimmetrico, con `true` la cella perde mezzo pixel e
  l'intestazione va a capo (lezione di `approfondimento`). Il predicato del
  censimento cerca **`OUTSIDE`**, e va tenuto stretto: allargarlo a «tutti i
  tratti non inclusi» prenderebbe quelle 38 celle.
- **Gli unici due superstiti del censimento finale sono giusti**: stanno nella
  sezione **Focus** di Foundations e sono i campioni dell'anello di fuoco, dove
  `OUTSIDE`/non-incluso *e'* la semantica di un `outline`.

### La riconciliazione, e le tre leve (due sono trappole)

Corretta una main, le istanze prendono il valore nuovo nei **campi** e non nella
**scatola**, e **nessuna lettura la smuove**: serve una scrittura di
perturbazione. Misurato su `a04 — xs`: per id, senza camminata, 2115; dopo la
perturbazione **2117**, il kit.

> ⚠ **Dentro un'istanza, due scritture consecutive sulla stessa proprieta' non
> sono garantite: la prima passa, la seconda cade in silenzio, e la rilettura
> nella stessa call CONFERMA il valore che non e' stato scritto.** Le tre leve
> provate, e il loro esito:
> - `primaryAxisSizingMode` `AUTO→FIXED→AUTO`: **lascia il nodo `FIXED`
>   all'altezza catturata a meta' assestamento**. Costo: `picture-wrap` a 359,03
>   dove il kit dice 187,99 (+171 a pagina, ×3 su `landing`) e `Content` a 24 con
>   dentro un TEXT da 48 (−24, la seconda riga sparisce). Cioe' il rimedio
>   produceva **l'alibi che doveva togliere, in tutte e due le direzioni**.
> - `visible` `false→true`: **lascia il nodo spento**. Un bottone spento su
>   `scheda-default — lg` e' costato −2 a pagina e una diagnosi sbagliata (sotto).
> - `itemSpacing` **+0,01 e ritorno**: l'unica che regge — ~22.000 tocchi, **0
>   residui**. E non per fortuna: e' l'unica il cui valore di ritorno e' **un
>   numero rileggibile e confrontabile**, mentre `FIXED`/`AUTO` e `true`/`false`
>   si rileggono stantii. *Se una leva di perturbazione non ha una verifica
>   leggibile, non e' una leva: e' una scommessa.*
> ⚠ E si **saltano i nodi col gap legato a una variabile**: scrivere `itemSpacing`
> su un frame dentro un'istanza **cancella il legame** (verificato). Dove serve
> comunque: salva l'id → perturba → `setBoundVariable('itemSpacing', variabile)`.

Strumenti: `tools/gate/riconcilia_geometria.js` (la leva, a taglio interlacciato),
`tools/gate/dump_geometria_nodi.js` + `confronta_geometria.py` (la fotografia
nodo per nodo, in `scratchpad/ciclo-schermate/geometria/` — cartella **tracciata**,
perche' un undo che muore col container non e' un undo).

### Tre regole di misura pagate in questo giro

> **Le 200 altezze non bastano per un cambio di motore.** E' la lezione piu'
> ripetuta del repo — *un contenitore congelato al totale giusto e' l'alibi
> perfetto* — e un cambio di motore rompe esattamente li': **dentro, a totale
> invariato**. Serve la fotografia **nodo per nodo** (scatola relativa al frame,
> ridotta a `n · Σw · Σh · FNV-1a`).

> **Dopo aver corretto una main, la verifica va fatta in una chiamata SUCCESSIVA
> a quella che ripara.** Su `vol-01` il fix sembrava non essere arrivato — la
> riconciliazione dava `0 mossi` e il nodo leggeva 34 — e una chiamata dopo lo
> stesso nodo leggeva 36 e le due bande erano al baseline **senza che avessi
> scritto niente**.

> **Il diff fra due bande che il kit dichiara UGUALI e' il rilevatore piu'
> economico che ci sia.** `vol-01 md` e `lg` valgono entrambe 1713,9063:
> camminandole in parallelo con lo stesso percorso di indici, il colpevole
> (`button/default` a 34 contro 36) e' uscito alla profondita' 4 di `panel-body`,
> senza confrontare niente col kit.

> ⚠ **`figma.skipInvisibleInstanceChildren` vale `true` per DEFAULT in questo
> runtime, non `false` come dice la documentazione.** Costo reale: il censimento
> della geometria non setta il flag, quindi un sottoalbero spento **spariva dal
> conteggio** e la firma diceva «quattro nodi in meno» — cioe' *cancellati*, che
> e' una diagnosi diversa e manda a cercare un'altra cosa. Erano invisibili, e li
> avevo spenti io con la leva `visible`. *Una prima diagnosi puo' essere giusta
> nella conclusione («non e' la conversione») e sbagliata nella causa, e la
> seconda meta' e' quella che decide dove vai a cercare.*

### Che cosa e' migliorato, e che cosa no

**Le misure non sono migliorate: sono tornate dov'erano** — il baseline era gia'
il valore del kit. **A migliorare e' il modello**: il fondo ora arriva sotto il
bordo come in CSS (`background-clip: border-box`), il raggio non e' piu' gonfiato
di 1px (un tratto `OUTSIDE` su una pillola di raggio 30 disegna un anello di
raggio **31**), e la ricetta della superficie e' finalmente **unica** su pannelli,
card, bottoni, chip e link. *Il numero giusto adesso viene dal meccanismo giusto*
— fino a ieri quei 295 nodi rendevano bene per una ragione che non esiste piu'.

## La fase architetturale, e i tre censimenti che la aprono (27/08)

Direttiva in **`PIANO-ARCHITETTURA.md`** (22 sezioni + §23 sui letterali). Non è più
riallineamento della resa: è riordino del sistema — variant contro variabile, tassonomia,
naming, slot, pulizia del debito. La gerarchia in caso di conflitto: **(1) non alterare la resa
validata, (2) il kit resta sorgente di verità, (3) ergonomia Figma, (4) migliorare davvero, non
conservare per inerzia.** *Audace sull'architettura, prudente sulla resa.*

### Gli assi: `tools/gate/censimento_assi.js`, e la domanda che decide il portatore

Per ogni component set, asse per asse: **tenendo fissi tutti gli altri assi, questo asse cambia
la STRUTTURA?** Se no ed è deciso dal *contesto* (breakpoint, tema) → variabile per modo. Se no
ma è deciso *per istanza* (`Size`, `State`, `Type`) → **la variant resta l'unico portatore**,
perché una variabile Figma non si sceglie per istanza. Se sì → variant giustificata.

Esito su **195 set di 10 page**: gli assi `breakpoint` sono **quasi tutti giustificati** — su
~45, **tre soli** sono strutturalmente invarianti (`wizard/default`, `.atoms/carousel-b-item`,
`abstract/search`) più quattro parziali. *Il numero che sposta la stima non è 45, è 3.* E **23
set hanno una firma strutturale sola su 86 varianti**: è una misura di **coerenza**, non una
lista di collassi.

> ⚠ **La prima firma includeva il NOME DELLA RADICE**, che in una variante porta gli assi
> (`Size=default, Type=primary, …`): ogni variante risultava unica **per costruzione** e il
> censimento assolveva qualunque file gli si desse. Si tiene la radice e se ne sostituisce il
> **nome** con `(ROOT)` — scartarla del tutto è l'errore opposto, già pagato il 27/08.

### Le variabili: i tre carrier, e la popolazione legittima

Alias fra variabili · stili · legami di nodo, su tutto il file. I legami di nodo si raccolgono
come **bitmap sull'indice ordinato degli id** — 320 caratteri per page invece di 32 kb, con
guardia sulla lunghezza. «Pagine di esempio» va in timeout se camminata intera: taglio
interlacciato 4+4+4+3 su 15 figli.

> **I salti di tier passano da 78 a 15 escludendo Foundations**, che i primitivi li documenta di
> mestiere. *Prima di chiamare difetto una regolarità, cerca la popolazione legittima che
> condivide quella struttura* — qui era un'intera page, e senza escluderla il rapporto avrebbe
> ordinato di ricablare 63 campioni corretti. Dei 15: **dieci** hanno un semantico (ma con più
> candidati — `spacing/1` ne ha sette — quindi la scelta è di **ruolo** e non è automatizzabile),
> quattro sono i gradienti già dichiarati fuori dalle fondamenta, uno è un buco vero.

⚠ **26 rampe `utility/spacing/*` su 33 non hanno un solo legame.** Non è inventario morto: il
kit quelle utility le usa 2799 volte. È **cablaggio non finito**, e le due letture dello stesso
zero — «togliamola» contro «colleghiamola» — si distinguono **solo guardando il kit**.

### I letterali: 6010, e sono tre popolazioni

`tools/gate/censimento_letterali.js`, coi sette predicati e la ragione di ognuno in testa.
Spaziatura 2646 · colore 1118 · raggio 788 · morsetto 636 · stroke 558 · tipografia 264.

> ⚠ **Il predicato v1 sovracontava di quattro volte in due modi**: contava i quattro angoli e i
> quattro lati come quattro letterali invece di uno **per nodo**, e **scendeva dentro le
> istanze** — su 7746 nodi di Section **5742 stanno dentro un'istanza**, quindi tre quarti del
> conteggio non era di quella page. *Il contenuto di un'istanza si censisce dove vive il suo
> main*; fa eccezione lo SLOT, che è autorato sul posto.

⚠ E **non si confronta con i numeri dell'08/08** (2162 spaziature su Section contro 638): non è
il file migliorato, è il predicato che è un altro.

**Il colore si divide in tre, e solo un terzo è un difetto del design system**: quelli che il
token ce l'hanno già (nero puro compreso — chiuso tre volte sulle 200 bande, **mai sulle page di
libreria**, dove ce ne sono 247); **l'arredo di Figma e il materiale incollato** (`9747ff` coi
suoi `ddd5fb`/`f7f5ff`/`7a5af8`/`8a38f5`, `d9d9d9` che è il fill di default di un rettangolo,
`4b5563` che è Tailwind gray-600 — **nessuno di questi deve avere un token**); e i buchi veri.

> **Il 55 % dei letterali di colore e il 76 % di quelli tipografici stanno su materiale
> SCIOLTO**, cioè l'arredo delle page. Il 26/08 Foundations è passata da 1154 TEXT senza stile a
> 172 costruendo la corsia `.doc/*`; **le altre nove page non hanno mai avuto quel giro**. Fino a
> che il cartiglio è letterale, ogni censimento di colore sulle page di libreria è dominato dalla
> mobilia.

### I due colori senza token, e uno dei due non era un buco

- **`ff0000`** — due ELLIPSE `icon-alert` nell'header, **9,6 × 9,6** = `0.6rem` esatti. Il kit lo
  scrive `background-color: red` (`core.css:7935`), **la parola chiave CSS**: unica occorrenza in
  tutto `core.css`, ed è la ragione per cui nessuna ricerca per esadecimale lo trovava. Creati
  `color/red/notification` — **fuori dalla rampa e nominato per ruolo**, col precedente
  `color/orange/focus` che sta lì per la stessa ragione — e il semantico che lo aliasa, con
  scritto che **il bordo del pallino non gli appartiene**: lo dà il contesto (`#eedc00` in
  navbar, `#f2f8ff` in fedbar).
- **`047b42`** — non era un buco, era **un valore sbagliato**: il verde di successo del kit è
  `#006d36` (dieci occorrenze, tre come `fill:` su SVG) e Figma ce l'aveva già. Legati a
  `color/feedback/icon/success`. ⚠ Questa **cambia il colore reso**.

> **La stessa lista conteneva un buco e un difetto, e li distingue solo la ricerca kit-side.** Il
> controllo che rende leggibile un «non c'è» è il **positivo**: `#1a1c1e` compare **61 volte** in
> `core.css`, quindi la grep funziona e l'assenza è una prova, non un selettore rotto.

### `.Personas` rimossa (decisione dell'utente, 27/08)

**399 variabili, 1276 → 877.** Era privata (`hiddenFromPublishing: true`), zero alias entranti,
zero stili, zero pin di modo, **una sola** variabile legata a un nodo. Schema in
`scratchpad/personas-schema.md`; va rifatta in un altro file, e non traslocata — ogni campo
esisteva due volte (valore e `-label`, e le etichette non variano fra i due modi) e lo stesso
indirizzo era modellato **sei volte**.

> **Su una libreria pubblicata la guardia che autorizza una cancellazione è
> `hiddenFromPublishing`**, non il conteggio dei consumatori: solo per una collection privata
> «zero consumatori in questo file» *è* zero consumatori.

⚠ **Trappola API nuova**: `node.layoutGrids` **solleva** su un nodo SECTION invece di rispondere
`undefined`, e con lui ogni campo che quel tipo non ha. Ogni lettura di censimento passa da un
`get(n,p)` con try/catch.

## La corsia della documentazione, e il tetto che risponde «niente» (27/08)

Arredo delle page di libreria: **122 TEXT dei cartigli portati a stile** su 61 cartigli in
quattro page (Card 23, Containment 26, Action 10, Section 2) — pill su `.doc/tag-bold`,
titolo su `.doc/block-title`, creato per l'occasione insieme a
`.Documentation::typography/size/15` e `text/block-title` = `#1a1c1e`. Censimento completo
e decisioni aperte in
[`scratchpad/arredo-documentazione.md`](scratchpad/arredo-documentazione.md).

**Cancello**: le quattro parti del dump identiche **riga per riga** al baseline — non solo
la somma ma l'**FNV** di ogni parte (`ccec9be` · `a7a84647` · `1fca469c` · `bbd1dd61`),
totale 555 630,4052. *Su una passata che tocca solo l'arredo il cancello non può muoversi:
è la prova più forte disponibile, e confrontare l'hash invece della somma la rende
insensibile a due errori che si compensano.*

> **Il tetto di profondità di una camminata è un filtro che non si dichiara — terza volta,
> dopo `depth=6` del censimento Code Connect e `d>14` di `tile/field`.** La prima passata
> cercava i cartigli con `d <= 3` e ha risposto `testateTrovate: 0` su tutte e quattro le
> page: non un errore, un **no-op** che si legge come «non c'era niente da fare». Le header
> stanno a profondità **5** (page > SECTION > container > `blocco` > `Frame 1` > `header`)
> e **6** su un cartiglio di Section. Il confine giusto non è la profondità, è il **tipo**:
> ci si ferma su `INSTANCE`, che è ciò che davvero separa l'arredo dal materiale.

**Fatti dell'arredo da non ri-derivare** (censimento sui TEXT sciolti senza stile, esclusi
istanze, componenti e set): Data display, Feedback, Input e Layout sono **a zero**;
Foundations è al 96 %; **Asset ha 172 TEXT e nessuno stile**. Il `desc` del cartiglio è
Regular 16/AUTO su tutte e tre le page e **il colore no** — `#000000` su Card e Containment
(49 nodi), `#737373` su Action (9). Il titolo di page è **Bold 32 · 28 · 40** su tre page
per lo stesso ruolo; il sottotitolo di sezione **16 su Action e 15 su Asset**; la didascalia
di catalogo **12 per 122 schede e 14 per 34**. Section ha ancora **13 blocchi senza
cartiglio**, col titolo come TEXT nudo Semi Bold 24 `#000000`.

> **Il nero puro sta anche nei token della corsia doc, ed è il motivo per cui la passata si
> ferma qui.** `text/default`, `text/faint`, `text/muted`, `text/on-swatch` e
> `section/color/border/main` valgono tutti e cinque `#000000`: cinque **ruoli** su un
> valore che nessuno ha scelto, accanto a `#1f1f1f`, `#333333`, `#595959`, `#1a1c1e` e
> `#6e6e6e` senza una scala dichiarata. Legare l'arredo prima di aver deciso la scala
> **cementa l'incoerenza**: un token creato adesso rende definitiva una differenza che
> nessuno ha ancora scelto, e ogni censimento successivo la legge come voluta.

> **E il colore «nuovo» non è per forza quello giusto.** La tentazione era portare i 49
> `#000000` sul `#737373` che la generazione più recente (Action) usa: su `#f2f8ff`, il
> fondo del cartiglio, `#737373` rende **4,39** — sotto il 4,5 che SC 1.4.3 chiede a un
> testo da 16px, mentre `#1a1c1e` rende 16,0. *Fra due valori in disaccordo, il più recente
> è un indizio di intenzione, non una prova di correttezza: la prova è la misura.*

## L'arredo unificato: quattro generazioni su una (27/08)

Direttiva dell'utente — *«uniformiamo come possibile»*. Le quattro generazioni di arredo
delle page di libreria convergono sulla più curata, **Foundations**, e ciò che restava di
divergente è tokenizzato. Esito: **nove page su dieci a ZERO** (nessun TEXT sciolto senza
stile, nessun colore letterale); Foundations resta a 53, tutti **dichiarati** — 47 sono la
UI *simulata* dentro le schede Motion, 4 i campioni dei tagli di Inter, 1 il campione «Aa»
di un colore. Dettaglio in
[`scratchpad/arredo-documentazione.md`](scratchpad/arredo-documentazione.md).

**Cancello**: le quattro parti del dump identiche **riga per riga** al baseline dopo ognuno
degli otto passi — FNV `ccec9be` · `a7a84647` · `1fca469c` · `bbd1dd61`, **555 630,4052**.

> **Un text style di Figma NON porta il fill, e questa è la ragione per cui una passata di
> stili non chiude un difetto di colore.** I 61 titoli di cartiglio avevano lo stile giusto
> e il colore ancora letterale, e il censimento «senza stile» diceva zero. Nel file
> **nessuna** delle 24 variabili di colore della corsia doc è consumata da uno stile: tutti
> e ~1.500 i legami sono **sul nodo**. Le due domande — «che metriche ha?» e «da dove viene
> il colore?» — hanno due carrier diversi e vanno contate separate.

> **La generazione di riferimento non è la più recente: è la più curata — e anche lei aveva
> un difetto di tier.** Foundations vestiva il proprio timbro, titolo e sottotitolo con
> `body/extrasmall/bold`, `heading/large` e `body/medium/regular`, cioè **stili DI
> PRODOTTO**: l'arredo cavalcava la rampa del kit, quindi una correzione tipografica al
> prodotto muoveva la documentazione e viceversa. Le metriche erano giuste, il carrier no.

**Scala dei quasi-neri: sei valori → tre.** `ink/strong` #1a1c1e · `ink/muted` #595959 ·
`ink/faint` #6e6e6e, coi dieci ruoli di testo che ci aliasano sopra (1.300 nodi).
`#000000` non era una scelta (il default di Figma; `#000` compare **una volta** in tutto
`core.css`, come fondo di un segnaposto); `#1f1f1f` e `#333333` erano a un gradino da
`#1a1c1e`. E **`#737373` — il valore della generazione più recente — non è stato adottato**:
su `#f2f8ff` rende **4,39**, sotto il 4,5 che SC 1.4.3 chiede a 16px. *Fra due valori in
disaccordo, il più recente è un indizio di intenzione, non una prova di correttezza.*

**Il tier è un vocabolario con DUE presentazioni.** `tier/<public|internal|example>/{surface,
border,pill,label}` per il **cartiglio** (74 blocchi su Card, Containment, Action, Section —
il colore codifica il livello); `tier/lane/*` per la **corsia** (Data display, Feedback —
neutra, il livello lo dice l'etichetta). I due token vecchi si chiamavano `tier/surface` e
`tier/border-color`: dicevano «tier» senza dire *quale presentazione*, ed è per questo che
nessuno si era accorto che le due famiglie non parlavano della stessa cosa. Le tre
divergenze note si sono chiuse **per costruzione**, legando i token del livello.

> **Un invariante verificato sull'esistente è ciò che permette di COSTRUIRE senza
> indovinare.** «L'etichetta della pill è derivabile dal nome del set» (`.atom/*` → ATOM,
> `.building-blocks/*` → BUILDING BLOCK, senza punto → COMPONENTE) regge su **61 cartigli su
> 61**: da lì i 13 blocchi della generazione vecchia di Section sono stati ricostruiti col
> cartiglio senza scegliere niente a mano — e l'invariante ha anche trovato **due
> mal-etichettati**, due `.atom/*` che nel nome del blocco si dichiaravano COMPONENTE.

> **Un selettore per PREFISSO di contenitore si mangia l'intestazione di page.** Su Asset il
> contenitore delle sezioni è `Asset / <nome>` e quello dell'header è `Asset / Intestazione`:
> `/^Asset \//` li prende tutti e due, e il titolo di page è stato declassato a titolo di
> sezione. Non fallisce — il conteggio esce 7 dove le sezioni sono 6, ed è quell'uno di troppo
> il solo segnale.

> **L'hue che porta informazione non si collassa.** Le 13 tinte d'accento ad hoc di
> Foundations sono diventate **quattro** ruoli (`accent/info` #0f52e0, `warning` #994000,
> `success` #2e7d45, `notice` #bd268b), non uno: nelle tavole il colore *è* la tassonomia —
> verde BODY contro blu HEADING, magenta GAP contro blu MARGIN/PADDING. Si collassano i sette
> blu che dicono la stessa cosa, non i quattro ruoli che dicono cose diverse.

> **Il discriminante fra arredo e contenuto simulato è «porta uno stile».** La passata sui
> colori di Foundations ha legato solo i nodi già stilati (263), lasciando intatti i 57
> senza stile — che sono la UI simulata delle schede Motion, materiale che *imita il
> prodotto* e non deve indossare gli stili della documentazione. Un predicato sul valore del
> colore li avrebbe presi tutti.

**Altre unificazioni dello stesso giro**: titolo di page **28 · 32 · 40 → 28**; sottotitolo
di sezione **16 · 15 → 16**; didascalia di scheda su Asset **12 · 14 → 12**; titolo di
sezione **28 → 24**, che è la metrica di Foundations, Layout e Feedback e restituisce la
gerarchia (page 28 > sezione 24); e un timbro che diceva **«LIBRERIA UI - POSTE.IT»** dove
gli altri diciannove dicono «UI LIBRARY - POSTE.IT».

⚠ **Restano due cose, e non sono arredo.** Le schede Motion vestono ancora `heading/small`
— stile di prodotto — sul titolo; e la UI simulata usa dieci grigi diversi: unificarla
vorrebbe dire decidere se la simulazione debba usare i colori del kit o restare una scala
di grigi neutra. La presentazione **a corsia** e quella **a cartiglio** restano due:
unificarle è una scelta di layout, non di colore, e ora costa una riga perché il
vocabolario è comune.

## `FILL` senza `minWidth` distribuisce, e il predicato giusto è la classe Bootstrap (27/08)

Regressione introdotta e chiusa nello stesso giro; dettaglio e tabelle in
[`scratchpad/censimento-morsetti.md`](scratchpad/censimento-morsetti.md). Il cancello ha
smesso di stare fermo su **cinque righe di tre schermate chiuse** — `brand` sm −322 e lg
−290, `serv-online-pagamenti` md **+909,55** e lg **+981,55**, `assistenza-chiamaci` sm −16.

> **La deriva non era una: erano due classi di segno opposto, e il totale le sommava a
> +493,30.** Nessuna somma poteva dirlo. Le separa la **scomposizione per blocco contro il
> kit**, che in un passo mette tutto il Δ di `brand` in `content-main (Catalogo prodotti)` e
> tutto quello di `serv-online-pagamenti` in `content-main`.

> **Il difetto grosso era mio, e la sua diagnosi «zero righe agganciate» era falsa.** Una
> passata «le celle `FIXED` e larghe uguale di una riga `WRAP` vanno a `FILL`» aveva
> riportato zero e l'avevo archiviata come non applicata: aveva agganciato quattro righe. Su
> `serv-online-pagamenti` le otto card sono finite **tutte su una linea a 96,5** col testo a
> capo fino a 1536 di altezza; su `brand` le due `col-xs-12` che il kit impila si sono messe
> **affiancate a metà riga**.

> **Il predicato che avrebbe evitato tutto è la classe Bootstrap, non la forma del nodo.**
> «Figli tutti `FIXED` e larghi uguale» descrive tanto tre `col-sm-4` (dove `FILL` è giusto e
> dà esattamente la larghezza del kit) quanto due `col-xs-12` (dove `FILL` è la rovina). In
> Figma le due righe sono indistinguibili; a separarle c'è solo il kit. Ripristinato
> calcolando la cella dalla riga — `(larghezza − gutter × (perLinea − 1)) / perLinea`, con
> `perLinea` letto dal markup — mai scrivendo un numero.

**E i −16 di `assistenza-chiamaci` erano un morsetto tolto che nascondeva un difetto di
modello.** `card/call/default breakpoint=sm` aveva un'**incoerenza fra fratelli dentro la
stessa variante**: la prima riga di contatto senza il `paddingBottom: 8` che la seconda — e
tutta la variante `md` — hanno, compensata da un `gap` 16 al posto di 8 e da un `Heading`
senza il suo `padding-bottom`.

> **Due errori che si annullano su un caso e restano sull'altro.** Con *due* contatti i due
> modelli danno lo stesso numero (`36+16+84+16+116 = 44+8+92+8+116 = 268`), quindi
> `cards-default-call-02` era esatta e nessun confronto su di lei vedeva niente. Il difetto
> compare **solo** sulla card a un contatto, dove i due 16 diventano uno: 136 contro i 144
> del kit. È per questo che il `minHeight: 144` sulla radice sembrava un valore corretto:
> teneva in footer il caso in cui il modello sbagliava. *Un clamp che regge un modello
> sbagliato non si ripristina: si corregge il modello.*

> ⚠ **Il `gap` era un override d'istanza, e la correzione della main è arrivata a metà.**
> Le quattro istanze hanno preso `Heading` e riga 1 e **non** il gap: la pagina è salita a
> 2983 (+48 invece di +16) prima di scendere a 2935 quando l'override è stato tolto. *Una
> correzione che arriva a metà non è parziale: produce un terzo numero, che non è né il prima
> né il dopo, e che si legge come una diagnosi sbagliata.*

Fatti del kit da non ri-derivare (`.equalize-wrap-1` di `assistenza-chiamaci`, **identici a
sm e md**): colonna di testo **144** = `panel-heading 36` + `h3 margin-bottom 8` +
`row mt-2 8` + riga di contatto **92** (= `h4 28` + 8 + testo 48 + 8); card **194**. Con due
contatti + 8 + **116** = 268, card **318**. La colonna dell'illustrazione è
`col-md-3 hidden-sm hidden-xs`, quindi **a sm non esiste** e l'altezza la detta il testo.

**Cancello**: 200 frame su 200, zero sbordi e zero stantie, quattro somme di parte identiche
alla cifra al baseline (167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197 =
**555 630,4052**), e le tre schermate al kit al pixel — `brand` 6489,24 · 5401,25 · 5617,25 ·
5087,25, `serv-online-pagamenti` 4020,39 · 2978 · 3066 · 2954, `assistenza-chiamaci` 3726 ·
2935 · 3183 · 3199.

## Il ciclo per famiglia: `header` chiusa sul lato variabili (27/08)

Cambio d'asse: non più una classe di difetto su 232 famiglie, ma **una famiglia portata a
termine** — token orfani, rampe, vocabolario, descrizioni. Prima: `header` (set 2889:15493,
su tutte e 50 le pagine). Dettaglio in
[`scratchpad/famiglia-header.md`](scratchpad/famiglia-header.md).

**28 token: 18 → 20 vivi, 10 → 0 orfani non dichiarati, 8 deprecati con la ragione scritta.**
Cancello: quattro somme di parte identiche alla cifra (555 630,4052). *Una famiglia si chiude
senza muovere un pixel: tutto ciò che c'era da cambiare era invisibile alle altezze.*

> **Il set aveva DUE generazioni al proprio interno, e si distinguono dal portatore.** Nella
> variante `logged-user=no, area=public` le azioni della fedbar sono **istanze** di
> `.atom/top-menu-action` con la property `label` legata; nelle varianti loggate e nella slim
> sono **FRAME copiati dall'atomo**, con l'etichetta spenta **a mano**. Il render sbagliava a
> lg su ogni pagina loggata, e nessun cancello numerico poteva vederlo — l'header è alta 64
> fissi. Le due orfane `top/show-label-{help,login}` erano i nomi della prima generazione.

> **Il token più citato di questo file era a zero consumatori.** `component/header/cta/label`
> è citato da agosto come *la* forma raccomandata per «cambia col breakpoint ma non è
> struttura» (STRING per modo legata alla property), e il TEXT della barra CTA diceva **«Invia
> ora» a codice fisso** — il valore di xs a tutte le bande, dove il kit ha due bottoni
> `hidden-xs`/`visible-xs` (`header-content-extra.html:11-12`). Stessa firma di
> `component/button/group/responsive-size`, anch'esso citato come esemplare e anch'esso orfano.
> *Quando un token è documentato come esempio, nessuno controlla che sia usato: la
> documentazione fa da prova.*

> **Due token con la stessa forma e valori quasi uguali non sono un doppione finché non hai
> guardato QUALE include li rende** — e la mia prima correzione era sbagliata su sei pagine su
> sette. Il nome utente ha **due** regole nel kit: fedbar loggata `fedbar-object-login
> sr-xs-only` → da **sm** (misurato 114,72 a 768 su `appuntamenti-home`); navbar loggata
> `navbar-object-login sr-xs-only sr-sm-only` → da **md**. E le pagine le usano in esclusiva:
> `myposte/*` **non include nessuna fedbar**, `appuntamenti-home` è l'unica col fedbar loggato.
> F/T/T/T e F/F/T/T differiscono di una banda sola, e unificarli era la mossa ovvia.

> **Il gruppo nel nome di un token è un'affermazione verificabile, e due erano false.**
> `fedbar/show-assistenza-label` → **`show-assistenza-label`**: non è di una barra, è
> letteralmente la stessa tripla `sr-xs-only sr-sm-only sr-md-only` nella fedbar *e* nella
> navbar loggata (la slim ha invece la sua, `sr-xs-only sr-sm-only`, da md — seconda ancora,
> non convergenza). `top/show-label-user` → **`main/show-label-user`**: stava nel gruppo della
> fedbar e descrive la navbar. *Chi cerca la regola della navbar sotto `main/` non la trovava e
> ne creava una nuova — è così che nascono i doppioni che questo stesso giro ha deprecato.*

> ⚠ **Un predicato «TEXT senza legame di `visible`» non distingue un'etichetta vecchia da una
> governata da un altro carrier.** Correggendo i due «Assistenza» rimasti sui bottoni notifiche
> (nel kit dicono **«Bacheca»**, con `sr-only`, quindi non si vedono mai) ho preso anche il
> TEXT dentro `.atom/top-menu-action`, che è un'**istanza** e prende il testo dalla property
> `Etichetta`: scriverne i `characters` crea un override che scavalca la property. Ripristinato.
> *Prima di scrivere su un TEXT, guarda se sta dentro un'istanza.*

**Fatti del kit da non ri-derivare** (mappa include ⇄ varianti, con i consumatori):
`header-content-fedbar.html` 36 pagine · `-logged` **1** (`appuntamenti-home`) ·
`navbar-content-default.html` 35 · `-logged` **6** (`myposte/*`) · `navbar-content-app.html` 4 ·
`-app-flusso` 2 (`vol-01`, `login`) · `-landing` 2 · `header-content-extra.html` 14 ·
`navbar-content-carrello.html` 1. ⚠ `navbar-content-iniziative.html` **non è incluso da nessuna
pagina**. Il `#content-fedbar` porta `hidden-xs` su **una pagina su 37** (`banner.shtml:22`) —
è una scelta per pagina, non per modo, ed è la ragione per cui `top/show-bar-from-sm` è stata
ritirata invece che cablata.

⚠ **Aperta**: `header` — la famiglia che sta su tutte e 50 le pagine — **non ha un template
Code Connect**. La mappa include ⇄ variante qui sopra è ciò che serve per scriverlo.

## Un censimento che legge tre carrier su quattro (27/08) — e la famiglia `button-group`

Seconda famiglia del ciclo. Dettaglio in
[`scratchpad/orfane-variabili.md`](scratchpad/orfane-variabili.md) §correzione. Cancello:
quattro somme di parte identiche alla cifra (**555 630,4052**).

> **Il rapporto sulle orfane contava alias fra variabili, legami da stile e
> `node.boundVariables` — e mancava il quarto carrier, gli ALIAS SU PROPERTY**
> (`instance.componentProperties[k].boundVariables.value`, che compare anche aggregato sotto
> `node.boundVariables.componentProperties`). È la trappola già scritta qui il 06/08 —
> *«un censimento che guarda un carrier solo accusa chi usa quello migliore»* — e il rapporto
> ci è caduto dentro nello stesso modo del predecessore che quella nota descriveva. Misurato
> su tutte le page di libreria (31.307 nodi) e sui 200 frame (85.446): **quattro** variabili
> vivono solo di quel carrier, e **due erano nell'elenco delle 104**. Conto rivisto: **102**.

> **Il rapporto trovava sorprendente proprio il caso esemplare, ed era il predicato.**
> `component/button/group/responsive-size` — «citata più volte come *la* forma raccomandata …
> che sia a zero consumatori è il segnale più interessante dei 54» — è consumata dalle due
> varianti `responsive=true` **e da ~68 istanze di pagina**. *Quando un censimento accusa
> l'esempio che il tuo stesso file addita come modello, sospetta di te.*

> ⚠ **E una deprecazione era stata scritta su quel dato.** `component/header/top/show-bar-from-sm`
> l'avevo ritirata come «portatore sbagliato: è una scelta per pagina, non per modo». La scelta
> *è* per pagina — `banner` è l'unica delle 37 che dà `hidden-xs` al `#content-fedbar` — ma il
> modo in cui la pagina la esprime è **l'alias del token per modo sulla property d'istanza
> `show-top-bar`**, cioè esattamente la composizione «BOOLEAN di componente × BOOLEAN
> responsive» che questo file documenta. Revocata.

**La famiglia `button-group/default`**, chiusa con tre incoerenze fra le quattro varianti:

- le due `layout=stacked` **non portavano `component/button/group/margin`**, e tutti e sette i
  loro consumatori scrivevano lo stesso 8 a mano, banda per banda — la firma già nota di una
  main sbagliata. Legato sulla main e sulle sette istanze: zero pixel mossi.
- `responsive=false, layout=stacked` era **`HUG` in larghezza** dove le altre tre sono `FILL`.
  Il kit dà al `.btn-container` la larghezza del suo box (misurato: 390 su `gamma`, **183** su
  `b01` e `menu`, che lo hanno in una colonna): con `FILL` quelle due bande escono **183**, il
  valore del kit, dove prima erano 164 e 209.
- il template Code Connect leggeva ancora **due istanze figlie fisse** e non lo SLOT `Bottoni`,
  che c'è dal 19/08 — la property risultava «non letta» al gate.

> ⚠ **Legare un padding sulla main non fa ereditare il LEGAME alle istanze che avevano un
> override numerico uguale al vecchio valore: fa ereditare il NUMERO risolto nel contesto
> della main.** Le due istanze `sm` avevano `paddingBottom: 0` come la main; legata la main,
> hanno letto **8** — il valore del token al modo di *default* della collection — mentre
> `resolveForConsumer` sul nodo dava correttamente 0. Si ripara legando anche l'istanza, e la
> firma è che i due numeri non coincidono: *quando `n.paddingBottom` e `variabile.resolveForConsumer(n)`
> divergono, il nodo porta un letterale, non il legame.*

**Fatti del kit da non ri-derivare** (`.btn-container` con `block-xs`, misurato su `b03`,
`b01`, `gamma`, `menu` a 414 e 768): a xs il container è **104** con `margin` 16/0/**8**/0, gli
span sono 52 (btn 36 + margini 8/8) e sono impilati; a sm il container è **52**, margine
16/0/**0**/0, e gli span tornano inline. La larghezza è quella del box: 390 su `gamma`
(colonna piena), **183 a x=219** su `b01` e `menu` (colonna destra). ⚠ `.btn-responsive` è una
classe del **`.btn`**, non del contenitore.

## Un gate che legge un dump stale non è silenzioso: è verde (28/08)

Rigenerati `component-props*.json` col token (**303 → 325 bersagli, 0 non
risolti**), i due gate Code Connect hanno smesso di tacere: **sei derive e quattro
`// component=` stale**, tutte con la stessa causa — modifiche di design arrivate
in Figma e mai arrivate ai template, quasi tutte mie, delle ultime due settimane.
Dettaglio in [`scratchpad/famiglia-header.md`](scratchpad/famiglia-header.md).

| deriva | quando l'ho introdotta |
|---|---|
| `link/default` legge `Label Text`, la property si chiama **`Label`** | rifacimento della property di testo, 27/08 |
| `link/default` non mappava `pressed` · legge `Is Link`, non più dichiarata | idem |
| `button/default`: `getBoolean` su **`Full Width At Xs`, che è un asse VARIANT** | 27/08 |
| `navbar/object`: `State` mappava `pressed`, **morto** | ritiro dello stato vuoto, 26/08 |
| `button/text/on-intro`: `State` mappava `disabled`, che il set non ha | — |
| `.atom/tab/tab-item`: `tab state` non mappava `hover` | costruito il 27/08 |

> **Il costo non è teorico: `getBoolean` su un asse variante restituisce
> `undefined`, cioè la classe `btn-xs-expand` non veniva emessa MAI.** È lo stesso
> difetto che il 14/08 era già costato un giro — allora la property era *sparita*,
> ora ha *cambiato tipo* — e la firma è identica: il markup resta valido, il
> browser non protesta, e nessuno dei gate di allora lo vedeva perché `tsc` tratta
> i nomi di property come stringhe.

**`Is Link` ripristinata su `link/default`** (BOOLEAN non visiva, default `true`):
è l'idioma delle altre sette famiglie che emettono `.btn`, misurato il 05/08 — il
tag non è fisso (50 `<a>` e 22 `<button>` di produzione) e la resa è identica in
22 combinazioni su 23. Corretta anche l'apertura della descrizione del set, che
diceva **`a.btn.btn-xs…`**: quell'`a` è proprio l'affermazione che quella misura
smentisce, e mandava chi verifica dalla parte sbagliata.

> **Un `// url=` che punta a una VARIANTE mappa una variante sola.**
> `atom-carousel-serviceso` puntava a `size=large, State=enabled` invece che al set:
> la mappatura non valeva per `size=default` né per `hover`. Il censimento rifatto
> dice che era **l'unico** dei 325 in quella condizione — i 152 «punta a un
> COMPONENT» sono componenti senza varianti, che un set non ce l'hanno.

### La copertura, chiusa a 232 su 232

`copertura_cc.mjs` — il censimento fatto dall'**altro lato**, che cammina le page e
sottrae i citati — riportava **22 scoperti produttivi**: venti asset aggiunti alla
page `Asset` in due settimane (cascata degli asset, terzo gradino) e due componenti
costruiti in questa stessa sessione (`scrim`, `.atom/carousel-indicator`).

> **Un censimento che parte dal codice non può vedere un componente NUOVO — ed è la
> forma più comune del buco.** `dump_component_props_rest.mjs` prende i bersagli dai
> `// url=`, quindi la sua copertura è «tutto quello che ho già mappato»: è verde per
> costruzione.

Fatti del kit emersi scrivendo i 22 template, da non ri-derivare: **quattro asset su
venti non sono `<img>`** — `ico-generic-{sim,ppay,chiamaci,vieniinposte}` sono
`background-image` **inline** (sullo `.keybtn-wrap` i primi due, sul
`.cards-wrap.panel-wrap` gli altri), serviti **solo in @2x**, senza `srcset` e senza
testo alternativo; `qr-login` sta nel kit in **due versioni divergenti**, e quella con
due attributi `class` vive in `pills-light-login.html`, che **nessuna pagina include**;
i due launcher si chiamano `login-bp`/`login-pp` in Figma e `bp@1x.png`/`pp@1x.png` nel
kit, quindi dal nome del componente il file non si trova.

> **Gli stili calcolati di un elemento RITAGLIATO sono giusti come valori e non sono
> un rendering.** `.atom/carousel-indicator` modella un elemento che il kit **non
> dipinge**: l'`<ol class="carousel-indicators sr-only">` è `position:absolute` con
> `clip: rect(0,0,0,0)`, `height: 1px`, `overflow: hidden`, `margin-left: −400,19`. Il
> 27/08 avevo misurato 12×12 pieno bianco e 10×10 contornato e li avevo scritti come
> resa: erano `getComputedStyle` su nodi che il clip cancella. **E la prova era nella
> riga che avevo scritto io** — «la `ul` è alta 1 (i `li` sono inline-block e
> sbordano)»: l'altezza 1 non erano i figli che sbordano, era il clip. Il set resta
> (zero istanze, non va composto in `hero/content-double`), la descrizione è corretta,
> e va nel blocco «Dichiarato e non reso» di Foundations.

**Cancello**: `tsc` pulito, i due gate senza drift, copertura **232/232 e zero
orfani**, e le quattro parti del dump identiche alla cifra al baseline
(167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197 = **555 630,4052**), zero
stantie e zero sbordi.

## Gli stati pressed, misurati (28/08) — e il difetto sta dove non lo cercavi

Commento dell'utente del 27/08: *«misuriamo bene gli stati pressed sul kit... sia per
label che icone, sfondi ecc.»*, pinnato sull'`icon-wrap` di `link/default`. Misurato
dal DOM con `forcePseudoState` **sull'elemento ancorato**, per etichetta · icona ·
fondo, sulle cinque famiglie che hanno un `State=pressed`.

| famiglia | ancora | che cosa cambia col pressed |
|---|---|---|
| `button/default` | `.btn-primary` · `.btn-secondary` | **solo il fondo** — `#0047BB → #4270E4` (hover, focus) → `#00297A`; etichetta e icona **bianche in ogni stato** |
| `button/text/default` | `.btn.btn-xs.btn-default` | hover **non cambia colore**, aggiunge la **sottolineatura**; pressed `#00297A` senza; icona mai |
| `link/default` | `.btn.btn-link` | hover `#4270E4` + sottolineatura; pressed `#00297A` senza; icona mai |
| `button/icon` | `.btn-icon` | solo il fondo |
| **`button/text/on-intro`** | `.concept-b .btn-default` | **bordo 1px `#1A1C1E` sul box**, e **pressed è identico a hover** |

Le prime quattro **combaciavano già**. Il difetto era nella quinta, ed era doppio: il
**segno** (Figma metteva una sottolineatura del testo dove il kit mette un bordo del
box — su un bottone con padding i due non coincidono) e uno **stato dichiarato che non
rendeva niente**, perché `pressed` era identico a `enabled`.

> **Due blocchi CSS che dichiarano le stesse identiche righe rendono lo stesso stato, e
> lo dice il sorgente prima della sonda.** `.concept-b:not(.mode-dark) .btn-default:hover`
> (`core.css:10238`) e il gemello `:active` (`:10248`) portano tutti e due
> `border-color: #1a1c1e; color: #1a1c1e` e nient'altro: nel kit **pressed *è* hover**.
> Non è una semplificazione del modello, è un fatto — e va scritto, altrimenti il primo
> che vede due varianti uguali ne cancella una.

> **Accendere un bordo che c'è già a `opacity: 0` non sposta un pixel** — è il
> `border-color: transparent` del kit, che occupa scatola da sempre. Le quattro parti del
> dump sono identiche alla cifra prima e dopo: è la verifica che rende sicuro correggere
> uno stato su una famiglia con consumatori vivi.

> **E la conferma più forte è arrivata da ciò che NON si è mosso.** `a:hover { color:
> #4270e4 }` (`core.css:153`) esiste ed è la ragione per cui `link/default` va a `#4270E4`;
> su `.btn-xs.btn-default` **non vince**, e l'etichetta resta `#0047BB`. Figma modellava
> già la differenza — `label/hover` sull'uno, `label` sull'altro — e a verificarla è stato
> il paragone fra le due misure, non la lettura del CSS: nessuna delle due regole *dice*
> chi vince.

⚠ **Difetto del kit trovato di passaggio** (`SEGNALAZIONE-LIBRARY.md` §14): dentro
`.box-messages`, la regola `.box-messages-large.box-messages a:hover` (specificità
**0,3,1**) batte `.btn-primary:hover` (0,2,0) e porta l'etichetta a **`#0047BB` sul fondo
`#4270E4`** — blu su blu, contrasto ≈ 1,7:1 — mentre l'icona resta **bianca**, perché la
regola sull'svg non viene toccata. Nello stesso bottone convivono due colori per lo stesso
ruolo. **Non si modella in Figma**: è un effetto del contesto, e una variante che lo
riproducesse renderebbe permanente un difetto.

> **Il grep non dice chi vince, e qui la differenza era l'intera diagnosi.** Cercando
> `#0047bb` fra le regole di hover non si trova niente di pertinente: la regola che vince
> non nomina né `btn` né `primary`. L'ha nominata `CSS.getMatchedStylesForNode` con lo stato
> forzato, che elenca le regole **nell'ordine in cui la cascata le applica** — l'ultima è
> la risposta.

## La ricetta del pannello applicata a `main` (28/08) — `scratchpad/famiglia-main.md`

Ciclo per famiglia, `component/main/*`: 30 variabili, **8 deprecate · 1 cablata · 1
ricetta rimessa a posto altrove**. Cancello: le quattro parti del dump identiche alla
cifra (**555 630,4052**), zero sbordi.

> **Sei token su otto erano la ricetta del PANNELLO applicata al contenitore di pagina.**
> Raggio 8 da sm, bordo grigio da sm, ombra `raised` da sm, niente a xs: riga per riga, la
> superficie di una card, sul nodo `main`. I valori sono internamente coerenti — per questo
> nessun censimento sui *valori* poteva vederli — e a condannarli è stata l'**ancora**: il
> DOM dà `0px` di raggio, `0px` di bordo, `none` di ombra e `0px` di margine orizzontale su
> **36 campioni** (4 pagine × 2 larghezze), e in `core.css` le uniche tre righe che nominano
> `.content` sono i suoi margini.

> **La firma che chiude il caso non è che i valori siano strani: è che siano PLAUSIBILI e
> nella stessa combinazione di un'altra famiglia.** Il grigio da sm era **`#F0F0F3`**, cioè
> lo stesso valore sbagliato di un gradino già rimosso il 01/08 come
> `component/card/default/border-color`. Due token di famiglie diverse che portano lo stesso
> errore vengono dalla stessa generazione, e si condannano insieme.

> **Un token orfano può esserlo perché il suo consumatore è nato dopo.**
> `component/main/multiwrap/pattern-band-height` (28, `core.css:8157-8173`) dichiarava in
> descrizione che «la fascia decorativa **non è ancora disegnata**»: falso dal 19/08, quando
> le onde sono state costruite come `.atom/content-multiwrap-pattern` — con un **28
> letterale**. Il difetto non era nel token né nel componente: era che il secondo è nato
> senza sapere del primo, e la descrizione del primo continuava a dichiarare un'assenza
> finita.

### `section/shadow`: l'unica con consumatori, ed erano loro a sbagliare

Non era fra le otto perché aveva **dodici legami** — le sei varianti di `pill-showcase`
(`.main-pills.main-pills-showcase`), che portavano un'ombra **letterale** (raggio 8, spread
8, **offset 0,0**) col solo *colore* legato al token. Il kit su `brand` dà la ricetta
standard: a xs nessuna ombra + bordo `#E2E2E6`, da sm `rgba(0,0,0,.05) **2px 2px** 8px 8px`
+ bordo `#F3F3F3`. Applicato lo stile condiviso **`elevation/responsive`**; il token è
rimasto orfano ed è stato deprecato con gli altri sette.

> **Un'ombra letterale non è solo un modello sbagliato: nasconde un valore sbagliato.**
> L'offset era `0,0` dove il kit dà `2,2`, e nessuna misura di geometria poteva vederlo — un
> ombra non impagina. Adottando lo stile il difetto si è chiuso **come effetto collaterale**,
> che è il modo in cui un carrier condiviso ripaga sé stesso.

> ⚠ **E per un attimo lo stile è sembrato vuoto.** `elevation/responsive` legge
> `r0 s0 0,0 trasparente`, perché tutti e cinque i campi sono legati a variabili e
> `style.effects` restituisce i valori **grezzi**: la trappola già scritta l'08/08, ripassata
> sopra. Uno stile non si giudica dai suoi `effects`.

**Censimento delle ombre letterali** (DROP_SHADOW senza `effectStyleId`, page di libreria):
restano quattro gruppi — 29 sciolti su Foundations (arredo della documentazione), 10 su
`modal` (è l'ombra di Bootstrap, valore del kit), 1 su Section (decorazione) e **1 su
`wizard/default`**, corretto. `outcome` e `banner-campaign` — le altre due voci aperte
l'08/08 — non ne hanno più: erano state portate allo stile senza che la voce venisse chiusa.

> **Il bordo di xs era legato al token COSTANTE dove il kit è responsive.** Su
> `wizard/default` la variante xs usava `color/display/border/default` e la sorella sm il
> gemello responsive: siccome ogni variante pinna il proprio modo, **tutte e due rendono il
> numero giusto**. A divergere era il *significato* — e un token costante su una proprietà
> che il kit fa variare è la firma di chi ha scelto il valore invece del ruolo.

**Fatto del kit da non ri-derivare**: `.panel-cards-wizard` **non ha nessuna regola in
`core.css`** — la sua superficie è quella di `.panel-cards` (`:8999-9012`), che a xs
`.panel-cards:not(.panel-cards-basic)` porta a `box-shadow: none` + bordo `#E2E2E6`
(`:13160-13167`). `.panel-cards-basic` è **escluso** da quella regola e non dipinge
(`:9038`), quindi le sue varianti restano senza bordo e senza ombra a tutte le bande.

## Deprecata vuol dire cancellata (direttiva utente, 28/08)

> **Se una cosa è deprecata, la tengo nel diario ma la elimino da Figma.**

Sostituisce la prassi precedente, scritta il 26/08 su `hero/scheda-prodotto/*` e ripetuta sui
token di `main` — «nessuna cancellata: la library è pubblicata, quindi *zero consumatori in
questo file* non è zero consumatori». Il rischio che quella prassi proteggeva resta reale, e
la mitigazione è la stessa che rendeva sicura la sezione «Deprecati»: il **censimento sui
quattro carrier prima di cancellare**, non la sopravvivenza del nodo. Eseguito su 27 variabili
(21 già marcate `⛔ DEPRECATA` + 6 nuove): alias fra variabili **0**, legami da stile **0**,
`node.boundVariables` e alias su property su **146.008 nodi** (31.307 di libreria + 114.701 di
«Pagine di esempio» in quattro parti interlacciate, `skipInvisibleInstanceChildren = false`)
**0**. Variabili locali **906 → 879**, cancello a delta zero. Diario in
[`scratchpad/orfane-stato-28-08.md`](scratchpad/orfane-stato-28-08.md) §terzo giro.

> **Un fatto vero del kit non basta a salvare un token: serve una proprietà Figma che SIA
> quella quantità.** Tre delle sei nuove hanno un'ancora corretta e nessun carrier possibile,
> e la ragione è diversa ogni volta. `card/call/number/has-border-left`: il `border-sm-left`
> del kit c'è, ma la presenza la porta già la **variante** — `call/default` partiziona per
> `breakpoint`, e `xs` non ha i due `col-fixed` bordati mentre le altre tre sì. `form/row/gap`:
> da sm **è** `tech/grid/gutter-width`, e lo `0` a xs non descrive un gap ma il fatto che le
> colonne si **impilano** — che in Figma è layout (`WRAP`), non un valore, e legato a
> `itemSpacing` azzererebbe il gap *verticale*. `footer/logo/height`: il `wrap-logo` è lo
> *slot*, non il logo, e a `pubblica` hugga — l'altezza è **derivata**, che è la resa giusta.
> Cancellarle non perde nessuna misura: la misura vive dove è portata.

> **La regola del tier vale in due direzioni, e il secondo verso è quello che nessun
> censimento guarda.** Un censimento delle orfane chiede *«chi consuma questo token»*; quello
> che ha trovato i tre difetti veri di questo giro chiede l'opposto — *«il nodo che questo
> token descrive, a che cosa è legato adesso?»*. `component/button/margin-top` (8) doveva
> servire un `paddingTop` legato a **`spacing/margin`**, un primitivo;
> `component/advantage-detail-spec/border-color` un `strokes` legato a **`color/neutral/80`**,
> primitivo. Tutti e due portavano il numero giusto, quindi nessuna misura di resa poteva
> vederli: a essere sbagliato era il **livello**. Cablati (2 varianti e 9 varianti), più
> `component/message/panel-padding` sul `wrap` di 23 varianti di `box-message` — che era
> letterale — e `component/cerca/filter/button-width` sui quattro `content-filter-button` di
> `cerca-mappa`, che erano `FIXED` coi numeri giusti e nessun legame.

> ⚠ **Un `use_figma` andato in timeout aveva applicato TUTTO** — quarta occorrenza. La
> rilettura in chiamata pulita ha trovato i quattro `content-filter-button` già cablati.
> Dopo un timeout si rilegge lo stato, non si ri-esegue.

**Fatti del kit da non ri-derivare.** `.box-messages` ha padding **24 verticale costante** alle
quattro bande (56 orizzontale su `-large`, 44 su `-medium` per la ricetta del gutter già
documentata su `vol-01`); `-small` è un'altra cosa (8/8/8/50,4) e non lo consuma.
`.content-filter-button` è **110 a xs e 100 da sm** (`assets-da/app/cerca/css/cerca.css:99-103`
e `:126-182`). `component/feedback/message/max-width` **non ha ancora**: `max-width` non compare
mai su `.box-messages` in tutto il CSS del kit e il DOM rende `none` su 5 pagine × 4 larghezze —
la larghezza è fluida e segue la colonna.

⚠ **Aperta, con la misura**: `component/advantage-detail-spec/boxed/padding-y` (4·16·16·16). Il
set `boxed` **non ha un asse `breakpoint`**, quindi la variabile per modo sarebbe il carrier
giusto; ma il nodo porta `17/5` con `strokesIncludedInLayout: false`, cioè i 16/4 del kit **più
il pixel di bordo sommato a mano**. La forma giusta è la ricetta della superficie (`INSIDE` +
`strokesIncludedInLayout: true`, padding esatti, totale invariato) — ma a xs il valore attuale
è **26px più alto del kit**, quindi la correzione muove la resa e chiede prima la misura dei
consumatori (`b04`, `b05`, `a05`). E sul `contenitore` convivono **tre portatori** della stessa
presenza: il nodo `border` spento con un `maxWidth: 1` residuo del morsetto, il suo `visible`
legato a `component/card/detailed/advantage-has-border-left` — un token di un'**altra
famiglia** — e la property orfana `has border`, che ha default `true` e accenderebbe un bordo
su ogni istanza (il kit ne ha 21 su 36 senza).

## I morsetti si ordinano per «morde», non per «letterale» (28/08) — `scratchpad/morsetti-card.md`

Page Card: **208 morsetti, 64 letterali → 5**, cancello a delta zero su tutte e quattro le
parti. I 5 rimasti sono i `maxHeight` dei `line-clamp`, che portano la ragione nel nome.

> **Il predicato che ordina il lavoro non è «è un letterale»: è «morde».** 166 dei 208 sono
> legati a una variabile, cioè hanno già una ragione. Dei restanti, quello che discrimina è
> *il nodo è `FILL` e il genitore avrebbe più spazio?* — se sì il morsetto decide qualcosa
> (difetto o regola del kit), se no è inerte e si toglie senza guardare nessuno. Su 43
> `maxWidth`: **29 mordevano, 14 no.** Senza quella colonna il censimento è una lista di 64
> lavori indistinti.

> **Su un nodo `FIXED` un morsetto è ridondante per costruzione**, e ne sono usciti 17 in una
> passata sola: la larghezza è già fissa, il tetto non decide niente. Zero pixel, zero
> domande da porre al kit.

> **Nel kit non esiste NESSUNA `max-width` su card, pannelli o intestazioni**, e il numero
> ricorrente — 508 su cinque famiglie diverse — non compare mai in `core.css`: è la larghezza
> della tela di autorazione. Tolti 27 `maxWidth` da altrettanti TEXT: **17 si sono allargati e
> nessuno ha cambiato altezza**, perché un testo `FILL` prende la larghezza dal genitore e il
> tetto serviva solo a fermarlo prima. *Un `maxWidth` su un TEXT `FILL` è quasi sempre un
> residuo d'autorazione, e il modo di riconoscerlo è che lo stesso numero ricorre in famiglie
> che non hanno niente in comune.*

> **Un `maxHeight` su un nodo `FILL` in verticale è una contraddizione, e il tetto vince.** Il
> `label` di `call/default` a lg era clampato a 30 dentro una riga alta 36. Tolto, la scatola
> torna 36 — e le 200 altezze non si muovono, perché un testo `FILL` non guida la riga. Era
> l'unico dei 64 che mordesse davvero.

**Due token nuovi, dove il morsetto aveva un'ancora vera.**
`component/card/trendy/min-height` = **360 costante** (`.panel-cards-trendy`,
`core.css:9464-9466`, nessuna media query) e `component/advantage-detail-spec/row/min-height`
= **46 costante** (`core.css:8822`) — ⚠ quest'ultima con la regola **scopata** a
`#content-abstract .abstract-advantage.abstract-advantage-list`, non a ogni
`.advantage-detail-spec` del kit.

> **L'incoerenza fra fratelli si è vista legando, non censendo.** Sei varianti di
> `trendy/single` avevano `minHeight: 360` e **due — le `xs` — avevano `null`**, dove il kit
> lo dichiara costante. È inerte (le xs rendono 526 sulla main e 518,62 su `home`), quindi
> legarla non muove un pixel; ma finché manca, il modello afferma che a xs quel minimo non
> esiste.

> **Un letterale può essere il valore giusto di UNA banda.** `trendy/stretch` portava
> `maxWidth: 558`, che è `tech/grid/width/content/col-6` **a lg**: la card sta in
> `col-xs-12 col-sm-6` (`home.shtml:365`), quindi la rampa è `743 · 348 · 458 · 558` e il file
> la porta già come `tech/grid/width/content/recipe/xs-12-sm-6`. Legata: **nessun numero
> nuovo**, e il morsetto smette di essere giusto per coincidenza a una banda sola.

## Il carrier di uno sfondo è l'ASSET, non la scatola che deve coprire (28/08, trendy)

Rilievo dell'utente: *«ho portato il bg da 1138 a 1140 px perché non arrivava a coprire il
fondo, ma non so se ho fatto bene»*. Misurato: **1138 è giusto, 1140 no** — e nello stesso
giro è uscito il difetto vero, che non era la misura ma **l'ancoraggio**.

**Fatti del kit da non ri-derivare** (`.panel-cards-trendy`, DOM di `home` a 414·768·992·1334,
identici a tutte e quattro): `background-size: **auto**` → l'asset non si scala **mai**;
`background-position: **100% 100%**` → ancorato in **basso a destra**; `background-repeat:
no-repeat`; `background-origin: **padding-box**`, `background-clip: border-box`,
`box-sizing: border-box`, bordo **1px trasparente** sui quattro lati; `min-height: 360`
(`core.css:9464-9466`, nessuna media query); fondo `#00297A` (dark) / `#E2E2E6` (light).
L'asset è **1138×1138** — misurato sui tre file e dichiarato da `ASSET-GRAFICI.md` p.53.

Ne discende l'inchiostro, in coordinate della card: `x ∈ [W−1−1138, W−1]`, `y ∈ [H−1−1138, H−1]`.

| banda | card W | inchiostro x | |
|---|---:|---|---|
| xs | 390 (fluido) | −749 … 389 | taglia **749** a sinistra |
| sm | 720 | −419 … 719 | taglia **419** |
| md | 940 | −199 … 939 | taglia **199** |
| lg | **1140** | **1 … 1139** | intero, **1px per lato** |

> **La scatola da coprire e la misura dell'asset sono due quantità diverse, e il numero che
> si somigliano rende lo scambio invisibile.** 1140 è la larghezza della **card a lg**, 1138
> quella dell'**asset**: a lg differiscono di 2px, cioè esattamente il bordo, e portare il
> carrier a 1140 sembra «far quadrare» qualcosa. Fa invece due cose che il kit non fa —
> scala l'immagine dello 0,18 % e le fa coprire il bordo, che nel kit resta al
> `background-color` (`background-clip: border-box` con `border-color: transparent`).

> **Il difetto vero non era quello su cui cadeva la domanda.** Sei varianti su dieci
> (xs · sm · md × light/dark e le due `stretch`) avevano il vincolo **`MIN/MAX`**, cioè
> ancorate in basso a **SINISTRA**, dove il kit ancora a destra: sotto lg la card è più
> stretta dell'asset, quindi Figma mostrava **la porzione opposta** della fotografia — fino a
> 749px di scarto a xs. Le due `lg`, le uniche che l'utente aveva guardato, erano già `MAX`,
> ed è per questo che lì il sintomo era solo un filo di 2px. *Quando un rilievo nomina un
> numero piccolo su un caso, misura la stessa proprietà su tutti gli altri: il caso guardato
> è quasi sempre quello in cui il difetto si vede meno.*

> **E il 1px di inset non è tolleranza: è `background-origin: padding-box`.** L'immagine si
> posiziona nel padding box, non nel border box, quindi a lg entra **esatta** (1138 = 1140−2)
> e resta un filo di fondo su destra, sinistra e basso. In Figma: `bg-wrap` 1138×1138
> `ABSOLUTE`, vincolo `MAX/MAX`, `x = W−1−1138`, `y = H−1−1138`. La card ha già la ricetta
> della superficie (stroke 1px `INSIDE`, `strokesIncludedInLayout: true`) con lo stroke a
> **opacità 0**, che è il `rgba(0,0,0,0)` del kit: il modello combacia senza aggiungere nulla.

Corrette tutte e dieci le varianti; **cancello a delta zero alla cifra** sulle quattro parti
(167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197 = **555 630,4052**) — uno strato
decorativo `ABSOLUTE` non può muovere un'altezza, ed è esattamente la classe di difetti che il
cancello numerico non vede. La misura, la ragione e l'avvertimento sul 1140 stanno ora nella
descrizione dei due set e di `.atom/media/trendy/background`, e nel nome dei nodi.

> **La didascalia di una slide e il suo disegno si contraddicevano, e ha ragione il disegno.**
> Avevo aperto una «tensione fra documento e CSS»: p.53 scrive «Area focus: **basso sx**
> 334*360» e il CSS ancora a destra, quindi sotto lg il taglio avrebbe mangiato proprio la
> focus. Il rilievo dell'utente — *«a me torna che il focus fosse a destra»* — ha mandato a
> rileggere il **diagramma** invece della didascalia: il rettangolo 334×360 è disegnato **a
> filo dell'angolo in basso a DESTRA** (misurato sul PDF: distanza dal bordo destro 0, dal
> bordo basso 0). Documento e CSS **concordano**: la focus è esattamente la parte che
> `background-position: 100% 100%` conserva a ogni banda, perché la card più stretta è 390 >
> 334. Il conflitto era un refuso di due lettere, e la mia sintesi aveva trascritto la
> didascalia. *Quando una specifica ha una didascalia e un disegno, sono due sorgenti: se
> divergono vince quella che il codice conferma, e la sintesi deve dire quale delle due ha
> letto.* Refuso registrato in `CENSIMENTO.md` §14 (difetto della linea guida, non del kit).

### La verifica visiva dello sfondo trendy: 1138 non taglia niente (28/08)

Rilievo dell'utente dopo la correzione — *«riportati a 1138 ora sembrano tagliati»*. Verificato
a scala 1 su **tutti** i livelli, e lo sfondo combacia col kit ovunque.

| confronto | diff medio del canale | scostamento |
|---|---:|---|
| variante `trendy/stretch` 743×554 ⇄ kit a **767** | **0,001 – 0,003** | dx 0, dy 0 |
| `home` xs · 3 card, strisce sx e dx | 0,03 – 0,59 | dx 0 |
| `home` sm · 3 card | 0,02 – 0,73 | dx 0 |
| `home` md · 3 card | 0,01 – 0,74 | dx 0 |
| `home` lg · 2 card stretch, 200×200 di sfondo puro | **0,00 – 0,01** | dx 0 |

E la prova che il modello è quello giusto non viene dal confronto con Figma ma dal **kit contro
l'asset**: cercando su tutta l'immagine 1138×1138 la finestra che minimizza la differenza con un
riquadro di sfondo del kit, il minimo cade a **colonna 582, riga 938** su tutte e due le card di
`home` a lg — che è *esattamente* ciò che predice l'ancoraggio in basso a destra al padding box
(`582 = 653−1137+1138−32…`, cioè `x − (W−2) + 1137`). Con l'ancoraggio a sinistra il minimo
sarebbe a colonna 0, e la ricerca lo scarta.

> **La decorazione dell'asset sta nel quarto in basso a destra; il resto è gradiente liscio.**
> Guardando `cards-trendy-bg-02` per intero: strisce diagonali e retini nel quadrante
> basso-destro, e in alto a sinistra nient'altro che la sfumatura. Quindi l'ancoraggio corretto
> mostra **più** pattern, non meno — ed è anche la conferma indipendente che la focus area è a
> destra. *Quando un ancoraggio sembra «tagliare», guarda dove sta l'inchiostro dell'asset: se
> la parte disegnata è quella che resta, non stai tagliando, stai inquadrando.*

> ⚠ **L'indice del file non segue l'ordine delle card.** `cards-trendy-bg-01` è **blu**, `-02`
> **giallo**, `-03` il gradiente verde-blu; su `home` la card gialla usa il **02** e la blu il
> **03** — il 01 non compare. Il mio primo confronto metteva la card gialla contro il 01 e dava
> un diff di 172: sembrava che il modello fosse sbagliato di brutto, e stavo per disfare la
> correzione. *Un diff enorme fra due immagini che dovrebbero coincidere non è sempre un
> disallineamento: prima controlla di stare confrontando le cose giuste.*

> **Il residuo del 24 % di blocchi accesi era mio: avevo ritagliato una riga più in alto.**
> Allineato correttamente scende a **9 %**, che è antialiasing su foto e testo, e la scatola del
> soggetto esce **identica alla cifra** in entrambi (x 256..499, y 277..618). *Un confronto a
> scala 1 fatto su un ritaglio disallineato di un pixel produce un numero plausibile e una
> diagnosi falsa* — è la stessa lezione dei ritagli ridotti, in versione aritmetica.

⚠ **Nota d'igiene**: `scatta_pagine.mjs --larghezze=767` scrive comunque in
`scratchpad/ciclo-schermate/kit-altezze.tsv`, che è base derivata del ciclo per schermata e in
questa sessione è **in sola lettura**. La riga aggiunta (`home 767`) è stata ripristinata con
`git checkout`. L'opzione `--out` sposta i PNG, **non** il TSV.

### Il filo scuro ai bordi è del kit, e Figma non lo aveva (28/08)

Rilievo dell'utente su uno screenshot **del kit**: *«vedo queste righe nere ai bordi»*. Ci
sono, sono del kit, ed è **corretto** che ci siano — ma la misura ha trovato il difetto dal
lato opposto a quello sospettato.

Campionati i pixel del bordo, kit e Figma, sulle tre card trendy di `home`:

| | sinistra | destra | basso |
|---|---|---|---|
| kit, `single dark` a lg | **`#00297A`** | **`#00297A`** | **`#00297A`** |
| kit, a xs · sm · md | immagine (sborda) | `#00297A` | `#00297A` |
| Figma, **prima** | bianco | bianco | trasparente |

È il `background-color` che si vede là dove l'immagine non arriva: `background-origin:
padding-box` la posiziona nel padding box, `background-clip: border-box` lascia il colore sotto
il bordo di 1px trasparente. A **lg** la card è 1140 e l'asset 1138, quindi il filo compare su
**tre** lati; sotto lg l'asset sborda a sinistra e restano destra e basso. Ancore:
`.panel-cards-trendy { background-color: #e2e2e6 }` (`core.css:9468`) e
`.mode-dark { background-color: #00297a }` (`:9478`) — e la riga sopra, `background-position:
bottom right` (`:9466`), è la conferma testuale dell'ancoraggio che avevo misurato.

> **Le dieci varianti trendy non avevano NESSUN fill: tutta la superficie la dipingeva
> l'immagine.** Regge finché l'immagine copre tutto, e nel kit non copre mai del tutto —
> per costruzione, non per accidente. Creati `component/card/trendy/surface-{light,dark}`
> (alias di `color/gray/90` e `color/blue/20`) e legati ai `fills` delle dieci varianti: dopo,
> i bordi rendono `(0,41,122)` e `(226,226,230)` **identici al kit** su tutti e tre i lati.

> **L'asse è `background-color`/`theme` VARIANTE, quindi il carrier non può essere una
> variabile per modo `Theme`**: entrambe le varianti risolverebbero al modo del contenitore e
> renderebbero lo stesso colore. Due costanti in `Component`, una per variante — è la forma
> dei fratelli `component/card/service/surface-accent`.

> ⚠ **E la trappola del 27/08 era in agguato a due righe di distanza.** La prima scrittura
> costruiva il paint con `figma.util.solidPaint('#FFFFFF')` e ci legava sopra la variabile: il
> **render legge il grezzo**, quindi il bordo sarebbe uscito **bianco** con ogni lettura
> dell'API che diceva «legato al token giusto». Riscritto il grezzo con
> `tok.resolveForConsumer(nodo).value` prima di legare, e verificato sul raster — che è l'unico
> giudice di questa classe.

> **Il difetto stava esattamente dove la mia verifica precedente non guardava.** Avevo
> confrontato strisce di sfondo larghe 60px a partire da `x+2`, cioè **saltando i due pixel di
> bordo** — e avevo concluso «nessun taglio» a 0,001 di scarto, che era vero e incompleto. *Una
> striscia di controllo che comincia dopo il bordo non può vedere un difetto di bordo: il
> perimetro va campionato a parte, pixel per pixel.*

Cancello: **200 frame, quattro parti identiche alla cifra** (167 922,6424 · 130 124,0096 ·
129 016,3335 · 128 567,4197 = **555 630,4052**), zero sbordi — un fill sotto un'immagine opaca
non muove niente, e infatti l'unica cosa che cambia è il pixel di perimetro.

## Un pin di modo su una variante che copre DUE bande è sbagliato per costruzione (28/08)

Ripreso il ciclo architetturale dalle quattro voci lasciate aperte sui morsetti. Erano la punta
di un'altra popolazione: i morsetti sulla **radice di una variante**, che non sono un residuo
ma una convenzione — **51 set hanno un asse `breakpoint`, 32 portano un morsetto di radice, 19
no**, su 171 varianti. Dettaglio in
[`scratchpad/censimento-morsetti.md`](scratchpad/censimento-morsetti.md).

> **Sono DUE convenzioni con gli stessi campi, e il predicato ingenuo le confonde.** Una
> dichiara la **banda del viewport** (`360..767 · 768..991 · 992..1199 · 1200..9999`: gli
> `abstract/*`, `hero-homepage`, `modal`, `footer`); l'altra la **larghezza di colonna**
> (`336..743 · 348..720 · 458..940 · 558..1140`: `bg/*`, `picture/*`, `trendy/single`,
> `banner-campaign`). Il mio primo censimento confrontava ogni `minWidth` coi confini di banda
> e accusava sette set di avere «minW 348 sotto la banda 768»: stava confrontando la larghezza
> di una colonna con la larghezza di uno schermo. *Un censimento che accusa un terzo della
> popolazione sta descrivendo il suo predicato* — terza volta, e stavolta la popolazione
> legittima non era una page ma **una seconda convenzione dentro lo stesso campo**.

> **Il predicato che ordina il lavoro resta «morde», non «è letterale».** Camminati i 200
> frame: **603 istanze vive dei 32 set, 10 morsi, tutti dello stesso componente.** Nove sono
> il modello *giusto* — nel kit `.slick-list` è larga quanto la **scatola** del `.container`
> (contenuto + 24) e sborda di 12 per lato, perché la `.row` che la contiene ha `margin: 0
> -12`; misurato su `brand`, `.slick-scroll` 390 · 720 · 940 · 1140 e `.slick-list`
> **414 · 744 · 964 · 1164** a `x` = contenuto − 12.

**Il decimo era un difetto da 200px.** La variante `md-lg` di `carousel-services` copre due
bande in cui quella larghezza **diverge** (964 e 1164); il morsetto è legato a
`tech/grid/width/container/col-12`, che i due valori li porta già, ma la variante pinnava
**`Responsive = lg`** — quindi risolveva 1164 sempre, e le cinque istanze a md (`home`,
`myposte-index`, `brand`, `carte`, `conti`) rendevano **1164 dentro 940**.

> **Un pin di modo su una variante che copre più di una banda non può essere giusto: qualunque
> modo scelga, sbaglia su tutte le bande tranne una.** È il gemello della classe già chiusa il
> 14/08 («il pin del modo che contraddice la propria pagina»), in una forma che quel
> censimento non poteva vedere: lì il pin contraddiceva il frame che lo conteneva, qui
> contraddice **il proprio nome**. Il rilevatore è di una riga e non chiede il kit: *una
> variante il cui nome elenca due bande non deve pinnare un modo.*

Tolto il pin: le cinque istanze passano a **964**, il kit al pixel, i morsi vanno a **0**, e le
quattro parti del cancello restano identiche alla cifra (**555 630,4052**) — una larghezza non
muove le altezze, ed è esattamente la ragione per cui 200px di sbordo erano sopravvissuti a
ogni cancello numerico su tre schermate dichiarate chiuse.

⚠ Costo dichiarato nella descrizione del set: senza pin la variante rende sulla tela al modo di
**default della collection** (`xs`), quindi 767 con le voci ritagliate. Le sorelle `xs` e `sm`
il pin lo tengono, perché coprono una banda sola.

⚠ Aperte e nominate (nessuna morde, quindi sono voci di coerenza): la **sentinella `9999`**
come «nessun tetto» su 4 set, dove `null` direbbe la stessa cosa senza mentire; **intervalli
duplicati fra sorelle** (`hero-homepage` `md` e `md-wide` valgono entrambe 992..1199, quindi il
morsetto non le discrimina); **convenzione parziale** su 4 set; **`sizH` misto fra sorelle** su 6.

### La sentinella e le finestre di `hero-homepage` (28/08)

Chiuse due delle quattro voci lasciate aperte dal censimento delle radici. Cancello identico
alla cifra su tutte e quattro le parti; sei larghezze ferme.

**Sentinella `9999` → `null`** su quattro varianti `lg`. Era inerte (nessun contenitore è largo
9999) e le larghezze non si muovono: un numero magico che mentiva solo a chi lo legge.

**`hero-homepage`: la descrizione conteneva la misura giusta e i campi non la seguivano.** Le
sei varianti mappano le tre finestre strette in cui `core.css:7474-7492` spegne le frecce del
carosello (768–818, 992–1042, 1200–1250), misurate dal DOM su `banner` a 12 larghezze e scritte
in descrizione dal 12/08. I morsetti dicevano altro: `sm-wide` senza `minWidth`, `md` con tetto
1199 invece di 1042, `md-wide` con base 992 invece di 1043 — cioè `md` e `md-wide` dichiaravano
**lo stesso intervallo**, che è la firma con cui il censimento le ha trovate.

> **Non è il caso di «una descrizione che promette una rampa che il valore non ha»: qui la
> descrizione era esatta, completa e datata, e nessuno aveva riportato i suoi numeri nei
> campi.** *Una misura scritta in prosa e non messa in un campo è una misura che il file non
> usa* — e il rilevatore che la trova non ha bisogno del kit: due varianti sorelle che
> dichiarano lo stesso intervallo non possono essere discriminate da quell'intervallo.

### `sizH` misto fra sorelle, e perché la convenzione dei morsetti non si completa (28/08)

Chiuse le ultime due voci del censimento delle radici. Cancello identico alla cifra.

Sei set avevano varianti sorelle con `layoutSizingHorizontal` diverso. **Misurate le istanze
prima di toccare**: sul `footer` — il componente con più consumatori del file — le 25 istanze a
md rendono tutte **1024 = larghezza del frame, in `FILL`**, quindi il `FIXED` della main non
morde. Corretti i due casi con una maggioranza chiara (`footer pubblica, md` → `FILL` +
`992..1199` come la gemella `privata`; `carousel-services xs` → `FILL`), lasciati e dichiarati i
quattro senza.

> **Il criterio non è la simmetria, è il verso: `FIXED` → `FILL` sblocca e si verifica da sé;
> `FILL` → `FIXED` congela, e un congelamento al valore giusto è indistinguibile da uno
> sbagliato finché nessuno ricalcola.** Per questo gli `abstract/*` — dove la famiglia è
> `FIXED` e la maggioranza mancherebbe — restano come sono.

**E la convenzione dei morsetti di radice non viene completata.** Quattro set la portano a metà;
la misura dice perché lasciarli: su **603 istanze vive il morsetto ha morso 10 volte**, nove
delle quali per portare un fatto del kit (lo sbordo della pista del carosello). Altrove è
documentazione — utile da leggere, mai esercitata. Completarla sui parziali sarebbe simmetria
estetica; estenderla ai 19 set che non ce l'hanno e funzionano, di più.

> **Resta utile il RILEVATORE, non la convenzione.** Due sorelle che dichiarano lo stesso
> intervallo, o una sola che diverge nel sizing, sono incoerenze leggibili senza il kit — ed è
> così che sono usciti i 200px di `carousel-services` e le tre finestre di `hero-homepage`.
> *Un censimento può valere per le domande che sa porre anche quando la risposta è «non fare
> niente».*

## Il collasso di un asse si giustifica con la partizione, non col conteggio (28/08)

Ripreso il §6 del piano — *variant oppure variabile*. Il censimento degli assi lasciava tre set
col `breakpoint` sospetto invariante; il primo chiuso è **`.atom/carousel-b-item`: 15 varianti →
5**, asse `breakpoint` eliminato, quattro variabili per modo al suo posto. Le 200 altezze non si
sono mosse di un centesimo.

**Il kit, misurato dal DOM su `home` a 414 · 768 · 1024 · 1334**
(`#content-abstract-hero .slick-dots li button`):

| banda | attivo | non attivo | altezza |
|---|---:|---:|---:|
| xs | **28** | **16** | 13,19 |
| sm | 46 | 46 | **8** |
| md | 46 | 46 | **6** |
| lg | 46 | 46 | **8** |

Raggio 13,2 costante. Il riempimento di avanzamento è **1px** in `empty` a tutte le bande, il
**42 %** in `partial` (11,76 · 19,32 · 19,32 · 19,32) e il **100 %** in `full`.

> **La ragione del collasso non è che le varianti fossero tante: è che la partizione del kit è
> NON CONTIGUA.** `xs | sm+lg | md` — il puntino è dichiarato in tre blocchi chiusi
> (`core.css` 7356 · 7394 · 7456) e md sta **in mezzo** a due bande uguali. Come asse variante
> costringe al nome `sm-lg`, che mente sull'ordine dei breakpoint e che nessun lettore può
> verificare; come variabile per modo è esatta, e i quattro valori si leggono in fila. *Un asse
> variante sa esprimere solo partizioni contigue: quando il kit non lo è, il carrier è la
> variabile — e questo vale anche se le varianti fossero due.*

> **Due dei tre valori non hanno avuto bisogno di niente**, ed è il conto che ha reso l'affare
> buono: `empty` è 1px costante, `full` è il 100 % e quindi **`FILL`**. Quattro variabili per
> togliere dieci varianti. *Prima di contare quante variabili serviranno, guarda quali valori
> sono costanti e quali sono una frazione dell'intero: le une non chiedono un carrier, le altre
> chiedono `FILL`.*

**La sequenza sicura, e la prova che l'ha autorizzata.** Prima le variabili legate alle cinque
varianti `xs`; poi la rilettura, che ha restituito **gli stessi numeri di prima** (il modo di
default della collection è `xs`) — cioè la verifica che il legame è giusto senza muovere nulla.
Poi una **prova controllata su una sola istanza**: scambiata su `home — md`, ha reso 46×6 con
progress 19,32, identica ai quattro fratelli non ancora scambiati. Solo dopo lo swap di tutte,
la cancellazione delle dieci e la rinomina delle cinque.

> **Le istanze di pagina erano quasi tutte EREDITATE, e questo ha ridotto il lavoro di
> cinque volte.** Scambiati 35 nodi sulla page `Section` — dentro `.atoms/carousel-b`,
> `hero/intro` e `hero-homepage` — le cinque pagine consumatrici si sono aggiornate da sole:
> sui venti frame è rimasto **un solo gruppo autorato** (`home — sm`). *Prima di programmare
> una passata su N istanze, chiedi quante vengono dal main: il censimento per page lo dice, e
> qui il numero vero era 40 invece di 145.*

⚠ **`swapComponent` dentro un'istanza annidata invalida i fratelli**, quindi la passata va
scritta **idempotente** — cammina, scambia quel che riesce, ripeti finché un giro non ne fa
più. Ha chiuso in **2 giri** ogni volta, con zero falliti; e la stessa forma è servita come
verifica finale, perché una passata idempotente che riporta zero *è* il censimento dei residui.

## Quattro varianti identiche tenute distinte dal solo pin del modo (28/08, `abstract/search`)

Secondo dei tre set col `breakpoint` sospetto invariante: **4 varianti → 1**, e qui il collasso
non ha richiesto **nessuna variabile nuova**.

Le quattro erano identiche: stessi 12 nodi, stesso layout, stesso stile di testo, e **gli
stessi legami sugli stessi nodi** — `paddingTop`/`Bottom` su `component/abstract/search/{row/
margin-top, form/padding-bottom}`, il `container` su `tech/grid/margin` e
`tech/container/{min,max}-width`, `col-structure` e `col-field` sui `component/abstract/search/*`,
il titolo sullo stile responsive `heading/extralarge`. A distinguerle c'era **solo il pin del
modo**: ognuna ne pinnava uno e gli stessi legami risolvevano numeri diversi.

> **Un asse variante i cui valori si distinguono solo per il modo pinnato non è un modello: è
> un'anteprima messa dentro il componente.** Il file ha già la convenzione per le anteprime —
> le colonne per modo — e lì stanno bene; dentro il set moltiplicano le varianti senza
> aggiungere informazione, e il costo si paga a ogni correzione, quattro volte.

Tolto il pin dalla superstite, l'istanza risolve al modo del frame. Verificato sulle **24
istanze** (6 pagine del gruppo Cerca × 4 bande): 414 · 768 · 1024 · 1200, `col-structure`
390 · 720 · 779,33 · 946, corpo del titolo **28 · 28 · 36 · 48** — identiche a prima, e le 200
altezze ferme alla cifra.

> **Il 48 a lg non c'era sulla main e non è un difetto**: sulla tela la variante rende al modo
> `default` di `Typography Variant`, nelle pagine il blocco pinna `pop`, e `heading/extralarge`
> a lg in `pop` vale 48. *Una main e la sua istanza possono rendere due numeri diversi senza
> che nessuno dei due sia sbagliato: il modo di una seconda collection lo decide il contesto.*

**L'incoerenza fra sorelle ha ripulito due residui nello stesso giro**: la `width` legata a
`tech/viewport/default-width` sulla **sola** variante `sm`, e il `minWidth` letterale del
text-field (336 / null / 642 / 776 fra le quattro), ridondante perché `col-field` porta già il
`maxWidth` legato.

⚠ **Un COMPONENT_SET esige la sintassi `chiave=valore` sul nome di ogni variante, anche quando
ne resta una sola.** Rinominata `responsive` nuda, il set va in *«Component set has existing
errors»* e ogni lettura di `componentPropertyDefinitions` solleva. La variante si chiama
`breakpoint=responsive`, e il valore dichiara che il componente vale a tutte le bande.

> **E la chiamata che ha sollevato ha annullato TUTTO, cancellazioni comprese.** La rilettura
> mostrava le quattro varianti ancora al loro posto: `use_figma` è transazionale anche quando
> l'errore arriva alla fine, dopo scritture riuscite. È il verso giusto in cui fallire — ma
> vale la regola gemella già scritta: *dopo un errore si rilegge lo stato, non si ri-esegue.*

## Un valore impostato e inerte è peggio di uno mancante (28/08, `wizard/default`)

Chiusi gli offcanvas sul lato struttura — X, slot, immagini — e il difetto della colonna
immagine di `wizard/default`. Cancello identico alla cifra su tutte e quattro le parti
(**555 630,4052**). Dettaglio in
[`scratchpad/drawer-assistenza.md`](scratchpad/drawer-assistenza.md) §5-6.

> **`primaryAxisAlignItems: 'SPACE_BETWEEN'` rende INERTE l'`itemSpacing`, e con un figlio
> `FILL` si mangia il gutter in silenzio.** La riga di `wizard/default` aveva **già**
> `itemSpacing 24`: il mio log ha stampato `gap 24→24`, che si legge come «era già giusto»,
> e a 342 il contenuto usciva **213,5 invece di 189,5** — esattamente 24 di troppo. Portata
> a `MIN`, la prova controllata dà `img 128,5 · content 189,5`, il kit alla cifra. *Un
> censimento che legge il valore di un campo non sa se quel campo governa qualcosa*: è la
> stessa firma di `has CTA`, di `.atom/user` e dell'allineamento del `button-group`, vista
> su una proprietà di layout invece che su una property.

> **Una frazione non è un valore per banda, e Figma non sa esprimerla.** La colonna immagine
> è `col-xs-5 col-sm-4`, cioè `riga × 5/12` o `× 4/12` meno il gutter, con
> `riga = card − 2×padding + 24`: misurata su **due consumatori × tre bande** torna al
> centesimo, e cambia col consumatore (128,47 nel drawer, 153,30 nella demo a lg). Figma
> divide lo spazio libero fra i `FILL` in parti **uguali**, quindi il carrier che resta è una
> larghezza fissa per variante e per modo — e allora **la formula va nella descrizione**, non
> solo il numero: un 128,5 senza la regola che lo genera è arbitrario, e il prossimo resize
> lo rende falso senza che niente fallisca.

> **La regola dell'ancora vale sui commenti HTML — terza volta, dopo `home` e
> `scheda-default`.** `ico-device` è nel markup del drilldown e **non va in Figma**: il DOM
> rende `#layer-01` con **4 `drilldown-section-obj` su 5** e `.drilldown-menu img` risponde
> zero a tutte e quattro le bande, perché il blocco che la contiene è aperto da `<!--`. Ci
> ho speso sei sonde cercando una media query o un handler proprio perché **i due controlli
> positivi passavano**: dentro il drawer `.panel-cards-basic` risponde 1 e sulla pagina `img`
> risponde 8 — il selettore funzionava, l'elemento non c'era.

> **La stessa coppia di token posiziona un figlio da 24 e uno da 32, perché il carrier
> allinea invece di posare una coordinata.** La X degli offcanvas sta a `top 20 / right 20` a
> xs e `top 36 / right 22` da sm; `x`/`y` non si legano a una variabile, quindi il portatore
> è un `close-wrap` largo quanto il guscio, `ABSOLUTE` `STRETCH/MIN`, col distacco come
> **padding legato** e il figlio allineato a destra. Su `bacheca`, che ha un disco
> `icon-round-white` da 32 invece della X nuda, `548 − 22 − 32 = 494` esce da sé — il valore
> del kit, senza un secondo token.

> ⚠ **Arrotondare alla fine invece che per riga cambia il totale di due decimillesimi**, e su
> un cancello che si legge alla cifra è indistinguibile da un movimento: la mia prima corsa
> ha dato 167 922,642**6** contro i 167 922,642**4** del baseline. Il protocollo è quello
> dello script — si arrotonda **la riga** a 4 decimali e poi si somma.

> ⚠ **Quarto tetto di profondità che costa un giro.** Cercando `wizard/default` con `d > 5`
> la page `Card` ha risposto **zero component set**: stanno a profondità **8-9**. Non
> fallisce, risponde «non c'è» — e la conclusione ovvia («l'ho rinominato male ieri») manda a
> cercare tutt'altro.

## Un censimento che conta i morsetti e non guarda il CAMPO conclude l'opposto (28/08)

La voce 5 del piano letterali diceva: *«i morsetti delle tabelle non si correggono, si
**scrivono** nella descrizione dei due set»* — 366 su Data display, «`minWidth`/`maxWidth`
sulle celle, che portano le proporzioni di `table-layout: auto`, quindi un modello dichiarato».
Ri-misurata prima di eseguirla, **era falsa su tutti e tre i punti**, e l'azione giusta era
quella opposta — già eseguita il giorno prima.

- Erano **`minHeight: 51`**, senza ancora e senza ragione scritta, e **inerti**: il kit dà alla
  cella `padding: 24px` + `line-height: 1.5rem` (`core.css:11860-11870`), quindi una cella a
  una riga misura **72** e il pavimento a 51 non poteva mordere. L'unico caso in cui mordeva è
  la cella vuota, dove teneva 51 contro i 48 del kit.
- Erano già stati **rimossi il 27/08**, con la ragione e il divieto di ri-aggiungerli scritti
  in tutte e tre le descrizioni dei set.
- Le **larghezze** proporzionali non le portavano loro. Le porta una **variabile per modo
  legata alla `width` della cella, sulla main, con l'ultima cella `FILL`** — che è esattamente
  il carrier che il file aveva previsto quando aveva scritto *«l'unico carrier possibile è una
  variabile per modo su una main»*. Misurato sui consumatori vivi: `row-bordered columns=2` di
  `approfondimento` lega `component/table/column/label-width` (280,17 · 309,88 · 337,36 ·
  414,56 = il **46,27 %** costante) e `row-cap` di `cerca-risultati-luoghi` lega i tre
  `component/table/cap/col-N-width`, rendendo 312,56 / 382,17 / 217,2 / 228,07 a lg, cioè il
  27,42 / 33,52 / 19,05 / 20,00 % del kit. **Nessuna tabella viva è a colonne uguali.**

> **L'equipartizione che si vede aprendo il set NON è la resa.** La prima variante di
> `.building-blocks/table/row` mostra sei celle a 133,33 — il default della variante, con tutte
> le celle `FILL` — e da lì avevo concluso una regressione a `table-layout: fixed`. Sui frame di
> pagina le stesse celle escono proporzionali, perché il legame vive sulle varianti che i
> consumatori usano davvero. *Una main si legge per capire il modello, mai per giudicare la
> resa: le due cose divergono per costruzione ogni volta che il carrier è per variante.*

> **Il predicato che ordina il lavoro è «morde», non «è un letterale» — e vale all'indietro
> sulle proprie liste.** La regola era stata scritta poche ore prima sui morsetti di Card, e non
> l'avevo applicata alla voce che avevo in coda. Il numero — 366, concentrato su due set — era
> coerente con la spiegazione sbagliata, ed è questo che l'ha tenuta in footer: *una lista di
> lavori scritta su un conteggio va ri-misurata prima di eseguirla*, quinta volta in questo
> file.

## Il diff che esclude la larghezza assolve due varianti che differiscono solo per quella (28/08)

Provata e **revocata** la voce §5 del censimento architetturale: collassare i due valori in
più dell'asse `breakpoint` di `Card/bg/default` (`md-col-8`, `lg-col-8`) da 12 a 8 varianti.
Dettaglio in [`scratchpad/censimento-architettura.md`](scratchpad/censimento-architettura.md) §5.

Tutto puntava al collasso, e cinque misure indipendenti dicevano di sì: le cinque famiglie
sorelle `bg/*` portano **tutte** il morsetto standard a quattro bande e `bg/default` era
l'unica con due valori in più (incoerenza fra fratelli, che non chiede il kit); i due valori
differiscono per il solo `maxWidth` legato — `tech/grid/width/content/col-8` invece di
`tech/container/inner-max-width`; quel morsetto **non morde** su nessuno dei quattro
consumatori vivi; l'asse è **incompleto** (esiste a md e lg, non a xs e sm, mentre la
variabile porta tutte e quattro le bande); e le quattro varianti `-col-8` hanno **zero
istanze** su tutte le page di libreria.

**Ed era sbagliato.** Scambiate le due istanze di `home`, a md la card è passata da 184 a
**160**, e il kit dà 184. A divergere non era solo il morsetto: era la **larghezza interna** —
`card-content` modella la `col-sm-9` della riga (`(riga+24)·0,75−24`), quindi la larghezza
della variante decide **dove la lista va a capo**. Ripristinato al pixel, cancello identico
alla cifra su tutte e quattro le parti.

> **Escludere una proprietà dal confronto è cieco solo in un regime — e qui il regime era
> l'unico che contava.** Il diff strutturale girava su 31 campi, scendeva fino alle foglie e
> rispondeva «identiche, escluse la sola larghezza»: la larghezza era l'unica differenza, e
> non nel senso innocuo di «quanto è grande la tela della variante» ma in quello di «quanto è
> larga la colonna interna». La regola era già scritta il 06/08 sui pallini di carosello — *la
> firma teneva fuori la scatola con una ragione giusta per una card e falsa per un pallino,
> dove la scatola È il rendering* — e l'ho ripetuta tale e quale.

> **Un morsetto che non morde non prova che la variante che lo porta sia ridondante.** Il
> predicato «morde?» ordina bene il lavoro sui morsetti (28/08, page Card) e **non risponde
> alla domanda se la variante serva**: qui il morsetto era davvero inerte e la variante no.
> Due predicati diversi, e il primo somiglia abbastanza al secondo da sostituirlo per sbaglio.

> **La prova che nessuna lettura del file poteva dare l'ha data il kit.** `.panel-cards-bg` non
> dichiara nessuna larghezza (`core.css:9299-9303`: solo background e `min-height: 166`),
> quindi gliela dà la colonna Bootstrap del **contesto**: `-col-8` nomina il caso della
> vetrina (`ui-elements-cards.shtml:1003`, `col-sm-12 col-md-8`), mentre `home` sta in
> `col-md-7` e riusa quel valore ridimensionando. *Quando un componente non ha una larghezza
> propria nel kit, ogni variante che ne porta una sta modellando il consumatore — e non è per
> questo eliminabile: è l'unica forma esprimibile, perché Figma non sa fare proporzioni.* È la
> stessa conclusione già raggiunta per le righe di tabella.

> ⚠ **`setProperties` che cambia il valore di un asse VARIANT resetta la larghezza
> dell'istanza a quella della variante d'arrivo** — anche su un'istanza `FIXED` autorata di
> pagina, dove `resize` funziona benissimo. Si aggiunge alle trappole già note su
> `setProperties` (azzera le property di testo se scritte nella stessa chiamata, svuota lo
> SLOT se la variante d'arrivo ne ha uno diverso). Dopo ogni scambio la larghezza va riscritta
> e riletta in **chiamata pulita**.

> **E un round-trip completo è la sola cosa che rende reversibile un esperimento distruttivo.**
> Lo stato di partenza — variante *e* larghezza, catturate prima di scrivere — è ciò che ha
> permesso di tornare a `538,33×184` e `655×160` esatti. *«Stampa lo stato di partenza» non è
> igiene, è l'undo*, e questa volta era stato fatto.

## L'ancora su tutte le famiglie: 199 su 199 (28/08)

Chiusa la voce §7 del censimento architetturale. *La descrizione con l'ancora (classe +
`core.css:riga`) è il prerequisito di ogni censimento* — è scritto qui dal 01/08, e senza di
essa una correzione al tier giusto resta **non falsificabile**. Cancello identico alla cifra
sulle quattro parti (555 630,4052): una descrizione non muove un pixel, ed è ciò che rende
questa la classe col miglior rapporto valore/rischio della fase.

> **Un proxy che misura la LUNGHEZZA al posto del contenuto sbaglia in entrambe le direzioni,
> e la direzione che costa è quella che assolve.** Il censimento diceva «13 set senza ancora»
> usando come predicato `descrizione < 200 caratteri`: sei dei tredici l'ancora ce l'avevano
> (`posteid/logo-spid` la porta in **50** caratteri), e fuori dalla lista ne restavano
> **ventuno**, con descrizioni fino a 2546 caratteri e nessun riferimento a un file. I 13
> accusati erano mezz'ora di lavoro; i 21 taciuti erano il lavoro vero, e stavano tutti
> **sopra** la soglia. *Prima di ordinare un lavoro su una soglia, chiedi che cosa la soglia
> sta approssimando e se sai misurarlo direttamente* — qui bastava cercare un `file:riga`.

> **E il predicato giusto va scritto tollerante alle notazioni che il file usa davvero.** La
> mia prima rete cercava `core.css:NNN` e accusava **36** set: il file scrive anche
> `core.css 12200-12223` con lo spazio. Allargata a `\.css[: ]\d` più `.shtml`, `.scss`,
> `.html`, `.js` e `@ancora`, i mancanti sono 21. *Un censimento sulle descrizioni misura la
> convenzione di chi le ha scritte, non il file: la seconda rete (cita almeno un selettore?)
> serve a separare «manca la riga» da «manca tutto», ed erano 17 contro 4.*

**Due fatti del kit trovati scrivendo le ancore, e uno è un difetto di dichiarazione.**

- ⚠ **`.panel-cards-picture-stretch` è CSS MORTO — e `Card/picture/stretch` lo dichiarava
  come propria ancora.** La regola esiste (`core.css:9101` e `:9109`) e **nessun markup la
  porta**: zero occorrenze in `includes-da/` e in `pages/`. L'ancora viva è
  `.panel-cards-picture` più uno dei quattro `mode-{xs,sm,md,lg}-stretch` (5 `lg`, 3 `md`,
  2 `xs`, 1 `sm`), che è poi la ragione per cui il 21/08 quella famiglia ha preso un asse
  `layout = stretch | stacked` **ortogonale** a `breakpoint`. *Un'ancora falsa è peggio di
  un'ancora mancante: manda chi verifica su una regola che non rende, e ciò che trova — o non
  trova — lo attribuisce al modello.*
- **`panel-cards-default-up` non ha nessuna regola CSS in tutto il kit**: è una classe di
  solo markup, e la resa delle due card appuntamento è quella di `.panel-cards-default`. Chi
  la cerca in `core.css` non la trova e conclude che l'ancora sia sbagliata; ora è scritto
  che non lo è.
## La page `Extra`: due oggetti di produzione che nel kit non ci sono (28/08)

Richiesta: cercare nel kit il bottone «Guarda il TGPoste», il player PIP del TGPoste e il
banner dei cookie, e ricostruirli su una page `extra`. **Nel kit non c'è nessuno dei tre**
— e la parte utile della ricerca è cosa c'è al loro posto, perché è quello che fa sembrare
che la risposta esista. Diario, misure e prove in
[`scratchpad/extra/RAPPORTO.md`](scratchpad/extra/RAPPORTO.md).

- «TG Poste» nel kit è **il marchio in fedbar** (`header-content-fedbar.html:29`, con la
  voce testuale accanto **commentata via**), una voce del drawer siti, e basta.
- Il **banner cookie** nel kit è il solo link «Preferenze Cookie» del footer
  (`footer-content-extra.html:15`). Il banner è un widget **TrustArc**
  (`domain=posteitaliane.com`, `noticeType=bb`) iniettato da Adobe Launch: nel markup di
  poste.it esistono solo i due contenitori vuoti, `#consent_blackbar` in cima al `<body>`
  e `#teconsent` nel footer.
- Il **player PIP non esiste**, in nessuno dei tre posti. Su tgposte.poste.it il video è
  un iframe di terze parti (`tgposte-service.postestreamhub.net/acn_player`). *Ciò che
  flotta su poste.it è il bottone, non un player* — ed è quasi certamente l'origine del
  ricordo.

> **Due oggetti che flottano insieme non hanno lo stesso perimetro.** Il bottone TG Poste
> sta **sulla sola home** (modulo `test-tgposte`); il banner cookie sta su **tutte** le
> pagine, **404 comprese**. Verificato su cinque URL, e costa un `grep` per pagina: senza,
> si costruisce un componente dichiarandolo globale quando ha un consumatore solo.

Misure dal DOM su riproduzione locale, quattro larghezze (non ri-derivare): il bottone è
**238,95 × 52 identico alle quattro bande** (nessun asse responsive) — radius 30, padding
2/24 + bordo 1px, ombra `1px 1px 5px rgba(50,50,50,.65)`, logo 92,67×32 (inchiostro
82,67×30), etichetta 16/46 Semi Bold `#222427`; il banner cookie è **518 · 325 · 277 ·
253**, fluido e **in flusso** in cima al documento, con `#trustarc-banner-overlay` nero al
30 % fisso dietro.

> **`resize()` su un'istanza di icona non scala il vettore se il vettore ha vincoli
> `CENTER`.** Il `play_circle` di libreria ha un `Vector` 20×20 con
> `constraints: CENTER/CENTER` dentro un componente 24: allargare l'istanza a 30 **ricentra
> il glifo e lo lascia a 20**. Non solleva, e la scatola cambia davvero — quindi nessuna
> misura di scatola può vederlo, e il render dà un'icona più piccola del kit (21 contro 26
> di inchiostro). La leva è **`rescale()`** sull'istanza riportata alla sua misura naturale:
> `resize(24,24)` + `rescale(1.25)` → box 30, vettore 25, il kit alla cifra.

> **Dopo un cambio di `layoutMode` non basta riscrivere il sizing: cambia QUALE asse è il
> primario.** Portata a `VERTICAL` la riga dei bottoni del banner, i due figli si sono
> impilati alle `y` giuste e la riga continuava a dichiarare l'altezza che aveva da
> orizzontale (61 invece di 110), con la pagina a 469 invece di 518. **Non era geometria
> stantia**: né la perturbazione dell'`itemSpacing` né il round-trip di
> `counterAxisSizingMode` la scioglievano, perché su un frame verticale l'altezza la governa
> `primaryAxisSizingMode`. Riscritti entrambi, la pagina è uscita a 518 alla cifra. *Quando
> una leva di sblocco non funziona, chiedi se il campo che stai perturbando è ancora quello
> che porta la quantità.*

> **Il doc root di una riproduzione locale è un parametro della misura.** `core.min.css`
> dichiara le facce Inter con URL **assoluti dalla radice del sito**
> (`/assets-da/core/fonts/inter/…`): servendo una cartella diversa da
> `kit_posteit_current`, il carattere non si carica, il browser ripiega sul sans-serif di
> sistema e **ogni numero esce diverso senza che niente fallisca** — il bottone 238,69
> invece di 238,95, il banner a xs **470 invece di 518**, cioè due righe di testo in meno.
> È successo spostando le sonde dentro il repo, e a smascherarlo è stato solo il confronto
> con i numeri di prima. `scratchpad/extra/riproduzione.mjs` copia la riproduzione in
> `kit_posteit_current/__extra/` e la ripulisce dopo.

> **Un widget di terze parti ha una tipografia che non è quella del sistema, e va detto
> invece di forzato.** Titolo 18/24 e corpo 15/24 del banner non stanno nella scala del
> kit: gli stili `component/cookie-banner/{title,body,button}` portano valori **letterali
> dichiarati in descrizione**. Stessa scelta per il fondo `#EEDC00` del bottone TG Poste,
> che resta letterale perché fra i sei semantici che valgono quel colore **nessuno ha il
> ruolo «fondo interattivo accent»** — legare a un ruolo sbagliato nasconderebbe il buco.

> **La sottolineatura si calibra sul render, non si deriva.** `textDecorationOffset: AUTO`
> metteva i link del banner a 372 dove Chromium li mette a 370; in `PIXELS` a 2 usciva 371,
> a **1** esce 370. Vale sul nodo e sull'intervallo (`setRangeTextDecorationOffset`).

Cancelli: **200 altezze delle Pagine di esempio ferme alla cifra** (555.630,4052, quattro
parti identiche al baseline); igiene della page `Extra` a `[80,80,80,80]` su entrambe le
sezioni; cancello visivo a scala 1 — bottone **7,47 %** di blocchi, banner **11,52 %** a lg
e 17,40 % a xs, con i residui classificati per scostamento (minimo a `(0,0)` sul paragrafo
e sui bottoni: antialiasing, non contenuto).

⚠ **Chatbot: cercato e non modellato, per decisione dell'utente in corsa.** Il pallino di
chat, il tooltip e il pannello «Parla con Poste Italiane» sono il widget **S2S** di
`widget.poste.it/cloud/js/custom.js`, caricato da Launch (`[BOT] - Assistente Digitale`)
secondo una mappa per URL; nel kit `assets-custom/oneweb-js/chatbot.js` si limita ad
aprirlo da `#btn-chatbot`. Non è stato scritto niente in Figma. Scritto qui perché la
prossima ricerca non ricominci da zero.

## L'equalizzazione del mosaic sono DUE funzioni, e il 26 è un vincolo (28/08, `home` a Σ 0,06)

`home` chiusa: **6702,84 · 5236,54 · 5569,69 · 5138** contro il kit 6702,80 · 5236,53 ·
5569,69 · 5138. Il +40 a lg stava tutto in un blocco (`content-main`, il mosaic) e dentro il
blocco in **una riga sola**. Dettaglio in
[`scratchpad/schermata-home.md`](scratchpad/schermata-home.md).

**Fatto del kit da non ri-derivare.** `start-script.js:32` →
`equalizeCycle('.equalize-mosaic-wrap', '.mosaic-wrap', mosaicPictureHeight)` fa due cose:
`doEqualize` pareggia i **tre** `.mosaic-wrap` — il `panel-wrap` della card grande *e* i due
`panel-wrap-right` delle affiancate — a `P` = max dei naturali; poi `mosaicPictureHeight`
(`utilita.js:371-379`) scrive sulla `.mosaic-picture-wrap` `min-height = P + 26`. Da cui
card grande `2P+28`, card affiancata `P+2`, colonna 1 `2P+52`, colonna 2 `2(P+2)+48 = 2P+52`.
`P` = **210 a md** (comanda la card grande: il suo `<p>` è `line-clamp-3` e in una colonna da
458 va su tre righe; le affiancate ne chiedono 186) e **190 a lg** (i tre naturali coincidono).

> **Il 26 non è un'altezza: è il numero che rende uguali le due colonne** — `2·2 + 24 − 2`.
> Chi lo legge come una misura lo cerca nel CSS e non lo trova; chi lo legge come vincolo
> capisce perché la riga chiude per ogni `P`. Il giro del 26/08 aveva scritto 236 e 216 come
> letterali: numeri giusti, ragione mancante — e senza la ragione il giro dopo non sa se
> ricalcolarli.

> **Un `FIXED` copiato dalla banda accanto è l'alibi perfetto due volte, e la firma è che a
> muoversi è il nodo GIUSTO.** A lg le due colonne erano tutte e due `FILL` e a guidare
> restava il **210 congelato** nel `wrap` delle card affiancate, cioè il valore di md:
> `212+24+212+24 = 472`. La card grande aveva già dentro i valori esatti (picture 216,
> pannello 190 in `HUG`) e usciva 448 **perché si adeguava**. Cercare il difetto dove si vede
> il numero sbagliato porta al nodo sano.

La correzione non contiene **nessun numero**: colonna 1 `HUG` (guida), colonna 2 `FILL`, le due
card affiancate `FILL` in verticale — cioè l'equalizzazione, nella forma che il file usa già.
A **md** la stessa forma è **zero pixel** (504 · 472 · 472, card 448 · 212 · 212 identiche):
là il 210 congelato *era* il valore equalizzato, quindi il difetto era di meccanismo e si vede
solo cambiando banda. Cancello: 200/200, `ok: true`, zero stantie e zero sbordi, parti 0·1·2
identiche alla cifra e **solo la parte 3 mossa, di −40 esatti** (totale **555.590,4052**).

> **Correzione a una mia voce di backlog: delle tre cause che elencava, due non esistevano.**
> «`paddingTop` 32 dove il kit dà 24» è falso — il 32 è `margin-bottom: 8` della `h2` più
> `margin-top: 24` della `.row-space`, due margini che non collassano perché il primo è dentro
> una colonna che galleggia; e il `paddingBottom` di coda vale 41 = `−24 (.row-fix) + 32 + 32
> + 1`, esatto anche lui. *Quinta volta che una voce ri-misurata prima di eseguirla cambia il
> conto delle cause* — e qui le due false erano numeri letti senza il loro meccanismo.

⚠ **Limite dichiarato nella descrizione dei due set**: con la colonna 1 in `HUG` il driver è il
naturale della card **grande**, non il massimo dei tre. Sui consumatori vivi coincidono; se una
card affiancata diventasse la più alta, il kit alzerebbe anche la grande e Figma no. E il
**210 che le varianti md/lg portano nel `wrap` è l'altezza autorata, non un contratto**: sulle
istanze di pagina quel nodo è `FILL`.

⚠ Corretta anche l'ancora dichiarata di `picture/mosaic-stretch`, che citava
**`.panel-cards-picture-stretch`** — la stessa classe **CSS morta** già trovata il 27/08 su
`Card/picture/stretch` (la regola esiste, `core.css:9101` e `:9109`, e nessun markup la porta).
L'ancora viva è `.panel-cards-picture` + `mode-{md,lg}-stretch`.

## I commenti letti col token, e i tre predicati che hanno dovuto stringersi (28/08)

Passo 0 eseguito: **514 commenti · 379 radici (56 aperte)**. Le azionabili recenti erano
**quattro**, lavorate tutte; dettaglio in
[`scratchpad/commenti-28-08.md`](scratchpad/commenti-28-08.md).

**Materiale sciolto sulla page `Asset`** (i due «sistemare»): su **38 COMPONENT**, **34 stanno
nella propria scheda e 4 hanno `parent: PAGE`** — due a **(0,0)**, cioè sovrapposti all'origine
del catalogo. Sono i quattro che i pin indicavano. Depositati; e le due schede `payments-*`
contenevano un'**anteprima duplicata** (FRAME 352×196 con lo stesso `imageHash` del main), che
il main ha sostituito.

> **La convenzione di un catalogo non si sceglie, si conta.** 34 schede su 38 hanno la stessa
> forma — FRAME `VERTICAL`, padding 12, gap 12, larghezza 376, il COMPONENT alla **misura
> naturale**, didascalia clonata da una sorella così porta stile e sizing senza sceglierli. Il
> rapporto 34:4 *è* la regola, e i 4 sono la lista dei lavori.

> **I conteggi dichiarati nelle didascalie erano stale su cinque sezioni su sei** (`Card e
> pill` 25→34, `Illustrazioni` 12→48, `Pattern` 22→15, `Background` 14→12, intestazione «116
> asset unici»→«152 schede»). Rigenerati dai nodi, e la frase dice ora **che cosa** conta:
> *schede*, che è derivabile, invece di «asset unici», che non lo è. ⚠ E la guardia
> `if (focus !== 6) throw` ha fermato la mia prima scrittura, che ne contava 4: *una didascalia
> rigenerata da un conteggio sbagliato è peggio di una stale, perché sembra fresca.*

**«colore icona»**: il `Vector` di un `button/default Type=primary` legato a
**`🎨 Illu_Cross/Nero`** — nero su fondo blu — dove il main lega `interaction/icon-on-fill`.

> **Il predicato ovvio accusa la popolazione legittima.** «Nodo legato a una variabile REMOTA»
> illumina centinaia di nodi sani: icone e illustrazioni della library portano i propri colori
> per contratto. Quello che discrimina aggiunge il **contesto** — un `VECTOR` legato a un colore
> di libreria **dentro un'istanza di `button/*` o `link/*`**, dove i nostri main legano sempre
> un token di ruolo locale. Con quello: **497 vettori censiti, 2 sbagliati**, tutti e due su
> `cerca-risultati` (xs e sm; md e lg erano già giuste).

**«check posizionamento dots (vale per tutti)»**: sul nodo pinnato non c'era niente da
correggere — il contenitore *è* auto-layout e la posa combacia col kit (primo puntino a x 33
contro 33, contenitore a y 8043 contro 8043, residuo 0,59 di centratura). Ma il censimento
delle **50 istanze** dà **tre forme**: `ABSOLUTE` 36, `AUTO` con gap 15 **6**, `AUTO` con gap 0
**8**. E il kit dà `ul.slick-dots` **`position: absolute`** ovunque, `home` compresa e a tutte
e quattro le bande.

> ⚠ **Misurato e non corretto, di proposito.** Le 14 in flusso occupano 24px (più 15 in sei
> casi) che nel kit non esistono, e stanno su `home`, `brand` e `index · MyPoste` — **tutte a
> Σ ≈ 0**. Se quei pixel non si vedono nel totale, **esiste un compensatore**: è la firma dei
> due difetti che si annullano, e correggere la posa senza trovarlo prima sposterebbe tre
> schermate chiuse. *Un censimento che apre un giro con la misura già fatta vale più di una
> correzione affrettata.*

> **L'incoerenza fra bande della stessa pagina è il rilevatore che non chiede il kit**: su
> `home` i puntini stanno a gap 15 a xs e a gap 0 da sm. Una delle due è sbagliata per
> costruzione — il kit dice tutte e due.

⚠ **Il token si passa in ambiente alla singola chiamata, mai su file tracciato.** E `commenti.py`
**legge soltanto**: le risposte ai thread vanno scritte a mano nell'interfaccia.

## Il compensatore era dentro la riga, e valeva 8 (28/08, i puntini dei caroselli)

Chiusa la voce che il giro precedente aveva lasciato aperta di proposito: «14 istanze di
`carousel-dots` in flusso occupano 24px (39 col gap) che nel kit non esistono, e le tre
schermate sono a Σ ≈ 0, quindi c'è una compensazione altrove». **Non c'era**: stava dentro la
riga, e il difetto vero era un decimo di quello descritto. Dettaglio in
[`scratchpad/commenti-28-08.md`](scratchpad/commenti-28-08.md) §4-bis.

**Fatti del kit da non ri-derivare** (DOM su `home`, `brand`, `myposte-index` × 4 larghezze):
`ul.slick-dots` è **`position: absolute` sempre**; `dots.y = slickList.y + slickList.h + **8**`
(**14 casi su 14** — slick scrive `top: <altezza della lista>` e la lista parte 8px sopra lo
slider per il suo `margin-top: -8`); e `rowSpace.h = slickList.h + **16**`. Da cui la regola
senza numeri per banda: `row.bottom = slickList.bottom + 24`, quindi **il fondo dei puntini sta
16px sopra il fondo della riga e i puntini sbordano di 8**. I 24 sono
`.slick-slider.slick-dotted { margin-bottom: 32 }` meno il `margin-bottom: -8` della lista.

> **I 24 dei puntini in flusso occupavano ESATTAMENTE i 24 che il kit lascia sotto la lista.**
> Per questo il blocco chiudeva al pixel — nove blocchi su nove di `home` con `y` e `h`
> identici al kit — e i puntini rendevano 8px più in alto. *Il modello sbagliato metteva la
> cosa giusta nel posto sbagliato*, che è la forma di difetto che nessun cancello di altezza
> può vedere: la riga è giusta, e ciò che è spostato sta tutto dentro.

> **«Manca il compensatore» e «il compensatore è dentro» sono due lavori diversi, e la voce di
> backlog aveva scelto il primo.** Cercare fuori dal blocco 39px che non esistono è costato
> zero solo perché la prima cosa misurata è stata il blocco. *Prima di cercare una
> compensazione altrove, chiudi il contenitore più piccolo che contiene il difetto* — nove
> confronti di blocco l'hanno detto in un passo.

> **In flusso quella posa non è esprimibile, ed è la ragione dell'`ABSOLUTE`.** I puntini
> devono sbordare la riga di 8: in flusso o si perde lo scarto o la riga cresce. Il vincolo è
> **MAX** e non MIN, perché la costante è il `paddingBottom` (24) mentre il `paddingTop` è il
> margine responsive della `.row-space`.

Fatto: 14 istanze ad `ABSOLUTE`/`MAX` con `y = row.height − 16` e il `paddingBottom` della riga
aumentato di `gap + 24`. **Ogni riga invariata** (guardia `hPrima === hDopo`, 14 su 14), ogni
puntino spostato di **+8 esatti**, e la `y` risultante combacia col kit su tutti e 14 (residui
≤ 0,04 di float). Cancello: 200 frame, quattro parti a **555 590,4052**, la p0 confrontata riga
per riga col baseline.

> **La verifica che vale non è il raster: è la `y` contro il kit.** Un raster di 14 puntini
> spostati di 8px annega nell'antialiasing del diff a blocchi; il confronto numero-contro-numero
> chiude in una chiamata e dice anche di quanto si è sbagliato.

⚠ **Aperta, e nominata dalla stessa misura: la pista `slick-list` è modellata in DUE modi.**
Otto righe come la scatola CSS (`padding 8/·/15/·`, `clipsContent: true`); sei — `home xs` ×2 e
tutte e quattro le bande di `brand` — **senza il padding del vendor**, quindi 23px più corte, e
**tre di quelle non ritagliano affatto** dove nel kit `.slick-list` è uno dei due soli elementi
che ritagliano. La correzione è a geometria invariata (padding 8/15 alla pista, `−8`/`−15` alla
riga) ma **cambia il render**, perché il ritaglio nasconde contenuto che oggi si vede: va
misurata prima la larghezza, che in quelle sei è modellata in un terzo modo ancora
(`0/12/0/12` su brand contro `8/18/15/18` su myposte).

## Un clamp mancante su una `FIXED` giusta non muove un pixel (28/08)

Trovato aprendo il giro sui puntini. `.pattern/card/picture/mosaic` porta `.line-clamp-3`, cioè
`max-height` **72 · 72 · 72 · 81** — un fatto già misurato il 26/08 e scritto in una tabella di
questo repo. In Figma il `maxHeight` stava su **una variante su quattro**: a xs il `<p>` di
`home` rendeva **96** (quattro righe invece di tre) e la card usciva **413 dove il kit dà 389**.
Messo sulle tre mancanti: `home xs` a 389, le altre tre bande ferme (il clamp è **inerte** sui
consumatori di oggi, testo 72 e 52), cancello identico alla cifra.

> **La pista era `FIXED 389` — il numero del kit — con dentro 413.** L'alibi perfetto,
> l'ennesima volta: nessuna altezza di pagina poteva vederlo, e la card semplicemente sbordava.
> A nominarlo non è stato il confronto col kit ma **l'incoerenza fra le tre card della stessa
> pista**: due a 389 e una a 413. *Un difetto contenuto in una scatola giusta si trova
> confrontando i fratelli, non il totale.*

> **Una misura scritta in prosa e non messa in un campo è una misura che il file non usa** —
> gemello di `hero-homepage`, dove le tre finestre strette erano misurate, scritte in
> descrizione e mai riportate nei morsetti. Ora i quattro numeri stanno nella nota `[clamp]`
> del set, che prima descriveva il meccanismo e taceva la rampa.

> **E l'incoerenza fra fratelli aveva la maggioranza dalla parte del torto**: tre varianti senza
> clamp contro una con. Il rilevatore apre il caso senza il kit; a dire chi ha ragione è il kit,
> e stavolta era la minoranza.

⚠ **Il modello del clamp è `HUG` + `maxHeight`, non `FIXED`**: col `maxHeight` il taglio morde
solo se il testo lo supera, che è ciò che fa `max-height` in CSS. *Un clamp che manca è un
difetto che aspetta il primo contenuto più lungo*, ed è la ragione per cui va messo anche dove
oggi è inerte.

### La pista `slick-list`: tre convenzioni, misurate e non unificate

**Il kit** (`core.css:12694`, senza media query): `margin: -8px -6px`, `padding: 8px 6px 15px 6px`,
`overflow: hidden`. Quindi la **scatola** della pista è `container box + 12` e la sua area di
contenuto è **esattamente il container box** — cioè, in Figma dove le card stanno nella pista con
`gap 24`: **pista = card + 36 in larghezza (18 per lato = 6 del vendor + 12 di mezzo gutter),
+8 sopra, +15 sotto, `x = −18`, ritaglia.** `index · MyPoste` la modella già così su tutte e
quattro le bande; `home` sm·md·lg ha il verticale e non l'orizzontale; `brand` ×4 ha `0/12/0/12`;
`home` xs ×2 ha `0/0/0/0` **e non ritaglia**. Tutte e quattro mettono la prima card nello stesso
punto: cambia solo il margine di ritaglio.

> **Prima di unificare un modello, chiedi che cosa il modello sbagliato sta PERDENDO — e qui la
> risposta ha cambiato la priorità.** Su queste 14 righe **non c'è nessuna ombra da proteggere**:
> le card sono `.panel-cards-basic`, che il kit esclude dalla regola dell'ombra e che non
> dipinge, e `:not(.slick-active) .panel-cards { box-shadow: none }` la toglie anche alle altre.
> Censito: zero effetti su `news/default` e `picture/default`, e l'unico `DROP_SHADOW` trovato ha
> **spread 0 e raggio 0**. L'unica differenza di resa che resta è quanti pixel della card
> successiva si vedono al margine destro — 18 nel kit, 12 o 0 in Figma.

⚠ **E resta un 8 senza causa, che va chiuso prima di eseguire.** A xs la slide del kit è
`card + 8` (422 contro 414 su Notizie, **costante** a 360 · 375 · 600 · 767), mentre da sm
slide == card. Non è margine (`margin: 0` sulle `.panel`), non è padding, non è discesa di riga
(`float: left`): è un'altezza che **slick scrive inline** sulla slide e sulla colonna. Su
`content-main`, dove la slide è 389 come la card, non c'è.

## Il predicato per nome che perde una famiglia intera (28/08) — i dots, secondo rilievo

Rilievo dell'utente subito dopo il giro sui puntini: *«a me pare che qualche problemino coi
dots ancora ci sia»*, con lo screenshot che mostrava una selezione **1317 × 24**, e poi *«ma
poi è ancorata in alto»*. Aveva ragione su tutti e due i punti, e **nessuno dei due era fra le
14 istanze che avevo appena sistemato**: erano 22 nodi in più.

| difetto | dove | n |
|---|---|---|
| `w 1317` in un genitore da 940, `x −188,5` | le due varianti **`breakpoint=md`** di `banner-campaign` (sulla MAIN) | 14 istanze |
| `w 1317` in un genitore da 940 | `scheda-default — md`, contenuto di pagina | 1 |
| vincolo **`MIN`** dove la regola è `MAX` (l'«ancorata in alto») | gli 8 caroselli comparison di `a02` e `scheda-default` | 8 |

> **Il selettore per nome trova oggetti diversi — e stavolta l'ho commesso io, chiudendo un
> giro sullo stesso oggetto.** Il mio censimento cercava `^slick-dots`; questi otto si chiamano
> **`.atoms/carousel-dots (11 pagine: …)`**, cioè portano il nome del COMPONENTE invece di
> quello dell'elemento del kit. Il predicato non ha fallito: ha risposto «35 nodi, tutti a
> posto». Rifatto con `/dots/i` sono **78**, e i 43 in più contengono tutti e otto i difetti.
> *Un censimento appena eseguito con esito «zero» è il momento in cui il predicato va allargato,
> non quello in cui si chiude la voce.*

> **L'incoerenza fra fratelli li nominava tutti, senza il kit.** Sei varianti su otto di
> `banner-campaign` hanno `x 0` e la larghezza del pannello, due no; `a02 — md` ha 940 e la
> gemella `scheda-default — md` 1317. *Due gemelli che divergono su un numero sono il rilevatore
> più economico che esista.*

> **Larghezza sbagliata e vincolo sbagliato sono invisibili ai tre cancelli numerici INSIEME**:
> le altezze non li vedono (i puntini sono `ABSOLUTE`), le fasce non li vedono (non toccano i
> due bordi), il diff a blocchi li annega. A nominarli è stato qualcuno che **guardava il
> file**, col numero della scatola sotto gli occhi — ed è la direttiva del 19/08 in forma di
> contro-esempio: il cancello visivo l'avevo eseguito sulle altezze e sui blocchi, non sugli
> **attributi geometrici dei nodi**.

**La verifica che ora chiude la classe** è un invariante solo, misurato come **sbordo sotto il
genitore**: **8** per i caroselli `slick-h-scroll` e **39** per la campagna (15 sotto il
pannello + 24 di altezza). Due famiglie, due numeri, nessun terzo valore — su **78 nodi su 78**,
tutti `ABSOLUTE`, `x 0`, larghezza uguale al genitore, `STRETCH/MAX`. Cancello identico alla
cifra (**555 590,4052**).

## Metà famiglia con la property cablata e metà no (28/08, `carte` chiusa)

`carte` era `✅⚠` — chiusa sui numeri, cancello visivo **ereditato** da `conti`. Eseguito:
blocchi 8×8 **10,99 / — / — / 7,23 % → 10,76 / 8,94 / 8,42 / 6,94 %**, e le **200 altezze
identiche alla cifra dopo ognuna delle tre correzioni** (555 590,4052). Dettaglio in
[`scratchpad/schermata-carte.md`](scratchpad/schermata-carte.md).

> **Settima property che esiste, è impostata giusta e non pilota niente — e stavolta era
> cablata su METÀ famiglia.** `.atom/button-group/chip/single` dichiara `Label`: le quattro
> varianti `shape=default` la referenziano, le quattro **`shape=round`** no, quindi le tre
> chip di «Risultati per pagina» rendevano il default del set invece di 10 · 20 · 50. Un
> censimento che interroga *il set* la trova cablata; si vede solo confrontando le property
> dichiarate coi `componentPropertyReferences` **variante per variante**. *L'incoerenza fra
> varianti sorelle è il rilevatore, e non chiede il kit.*

> **Il default di una property è indistinguibile da una scelta finché non lo confronti col
> markup.** Sedici bottoni «Scarica lista movimenti» portavano `Icon Type = 019a-plus-m`,
> cioè il default, dove il kit dà `017a-file-download-m` — la stessa firma già pagata su
> `bacheca`.

> **Un asset aggiunto alla page `Asset` chiude il buco solo per i consumatori che qualcuno va
> a ricablare.** Il censimento del 27/08 contava **177** nodi con un'equivalente di libreria
> dichiarata nel nome mentre l'asset vero era ormai in catalogo; 17 chiusi su `brand`, gli
> altri **160** (`document` 93 · `risparmio` 27 · `ppay` 24 · `sim` 16) su sei schermate.
> *La cascata degli asset si percorre per consumatore, non per asset* — e il conto atteso
> (177 − 17 = 160) è stato anche la guardia: un residuo diverso sarebbe stato la domanda.

> **`carte` si chiude e `conti` no, benché abbia ricevuto le stesse tre correzioni**:
> condivide i blocchi, quindi ha preso i fix, ma il suo cancello visivo non è stato eseguito.
> *Ereditare un gate non è eseguirlo* — è la ragione per cui esiste la marca, e vale anche
> quando le due pagine sono lo stesso markup a meno di tre blocchi. ⚠ E la marca non è la
> stessa: `RIAPERTE_VISIVO` esce da `CHIUSE`, quindi rende **⬜ nella fascia «da fare»**,
> mentre `✅⚠` è l'altro insieme (`SENZA_GATE`, che sono `landing`, `premium` e
> `scheda-default`). Due trattamenti per due stati diversi, e vanno chiamati col loro nome.

## Il verde che non si vede a scala ridotta (28/08, `conti` chiusa)

`conti` era l'ultima riaperta per il solo cancello visivo. Eseguito: blocchi 8×8
**14,46 / 10,53 / 9,50 / 7,56 % → 14,45 / 10,44 / 9,49 / 7,50 %**, e le **200 altezze
identiche alla cifra** (555 590,4052, quattro parti confrontate col baseline committato).
Trentesima schermata chiusa col gate eseguito. Dettaglio in
[`scratchpad/schermata-carte.md`](scratchpad/schermata-carte.md).

**Fatto del kit da non ri-derivare**: `.text-success` è `color: #006d36 !important`
(`core.css:428`) e sta sull'importo delle sole righe **in accredito** — 5 occorrenze in tutto
il kit (`conti` ×2, `carte` ×2, più una nella vetrina). Le due sorelle nel CSS,
`.text-evidence` (`:432`) e `.text-error` (`:436`), sono **CSS morto**: zero occorrenze nel
markup delle 50 pagine.

> **Un colore sbagliato su un testo allineato a destra in colonna stretta non si vede a scala
> ridotta, e infatti l'avevo mancato il giorno prima su `carte`, che avevo dichiarato chiusa
> col cancello visivo.** I 40 importi delle due pagine erano tutti `#1A1C1E`, **legati** —
> quindi invisibili a ogni censimento sui letterali e a ogni censimento sui legami, perché il
> legame c'era ed era ben formato. Lo trova solo il confronto a **scala 1** più il
> campionamento dei pixel della regione: `(0,109,54)` contro `(26,28,30)`. *Un cancello
> visivo eseguito non è un cancello visivo che ha guardato tutto* — e la prova che discrimina
> non è l'occhio, è il `Counter` sui pixel.

> **Creata `utility/text/success` invece di riusare `color/feedback/label/success`**, che ha
> lo stesso identico valore (alias dello stesso `color/green/40`) e un'altra ancora: quello
> descrive «un messaggio o campo in stato di feedback», `.text-success` è una **utility di
> testo**. Quarta applicazione della regola — dopo `utility/border/color`,
> `component/header/slim/label` e `typography/heading/weight/h4`: *due ancore diverse che
> convergono sullo stesso numero restano due token.*

> **Un `<br>` autorato nel markup è contenuto, e l'incoerenza fra le consumatrici lo nomina
> senza il kit.** `Preventivo<br>luce e gas` è l'unica delle dieci etichette del carosello
> «Operazioni veloci» a portare un a capo, su tre pagine; in Figma otto nodi su dodici lo
> avevano e quattro no — **tutti e quattro della stessa pagina**. Corretto: altezza 40 e
> larghezza invariate su tutte e quattro le bande, perché il testo sta su due righe in
> entrambi i casi. È esattamente la classe che nessuna misura può vedere.

> **La guardia (b) sul numero di immagini varia in Figma e non nel kit, ed è ATTESO qui.**
> Kit: **2 `<img>` e 6 blocchi `main > .content` costanti** alle quattro bande (e il
> censimento su tutte e 50 le pagine dice «0 in cui il kit stesso varia»). Figma: blocchi 13
> costanti, immagini **8 · 10 · 12 · 12** — scomposte, sono quattro riempimenti costanti più
> le icone delle operazioni veloci, **4 · 6 · 8 · 8**, cioè quante ne mostra il carosello per
> banda. Nel kit quelle icone sono `background-image` inline sullo `.keybtn-wrap`: è il
> limite già dichiarato della guardia, lo stesso caso di `profilo`.

## Uno scostamento che cade sul bordo del raggio non è una misura: è il raggio (28/08, `form-01`)

`form-01` era a Σ 0 sui numeri e riaperta per il solo cancello visivo. Eseguito: blocchi 8×8
**15,87 / 12,05 / 8,56 / 6,95 % → 12,37 / 9,25 / 6,13 / 5,42 %**, **200 altezze identiche
alla cifra** dopo ognuno dei tre interventi. Dettaglio in
[`scratchpad/schermata-form-01.md`](scratchpad/schermata-form-01.md).

> **Il difetto grosso erano DUE PADDING SCAMBIATI, e la loro somma è ciò che li nascondeva.**
> La `ul.list-icon` ha `margin: 8px 0 16px`; il wrapper che in Figma li porta (non dipinge,
> quindi è il portatore convenzionale) aveva **`paddingTop: 16` e `paddingBottom: 8`**.
> `16+8 = 8+16`: altezza di pagina esatta, altezza del wrapper esatta, e **il blocco intero
> 8px più in basso**. È la firma già scritta dei due errori che si annullano, vista su una
> coppia di padding dello stesso nodo.

> **La prima corsa di `scostamento.py` mentiva, e lo diceva.** Le tre regioni più calde
> minimizzavano a `dy=+4` con **il raggio della ricerca esaurito** (default 4) e diff ancora
> alto (25÷31): allargando a 14 il minimo è **`dy=+8` esatto su tutte e tre** e il diff crolla
> a 6,7÷8,9. *Un minimo sul bordo del dominio non è un minimo* — e il controllo costa un
> parametro. Poi una scansione della `y` lungo la pagina dà il **perimetro** della banda
> spostata (allineata fino a 1670, spostata da 1680, riallineata da 2080), cioè il nodo.

> **Il kit ha due pattern di campo e questa pagina li usa tutti e due**, a due righe di
> distanza: `form-group form-group-abs` + `label.control-label` = label flottante **dentro**
> (`content=none`), e lo stesso più **`.stable`** = label **sopra** (`content=placeholder`,
> col `placeholder` vuoto). Il Telefono è il secondo e in più ha un `.input-group-addon`
> `+39`: modellato `content=none` rendeva «+39  Telefono» sulla stessa riga. E `label-container`
> è `FIXED 28`, quindi lo scambio **non muove un pixel** — la ragione per cui era sopravvissuto.

> **`setProperties` va scritto una property per chiamata**: prima la variante, poi il testo.
> Nella stessa chiamata il cambio di variante azzera le property di testo — regola già nota,
> e qui il campo aveva undici property da conservare.

⚠ **Il default di una property è indistinguibile da una scelta** — terza volta in due giorni:
il campo in errore portava `has-trailing-icon: true` con `Icon Type` al **default del set**
(`062a-my-location-m`), dove il kit l'icona ce l'ha **dentro la label** e in coda non ha
niente.

## Il segnaposto che aveva una sorgente (28/08, `vol-01` chiusa)

Trentesima schermata col gate eseguito. Blocchi 8×8 **12,50 / 8,85 / 7,13 / 5,71 % → 12,37 /
8,74 / 6,93 / 5,58 %**, **200 altezze identiche alla cifra**. Un difetto solo, e di colore.
Dettaglio in [`scratchpad/schermata-vol-01.md`](scratchpad/schermata-vol-01.md).

**Fatto del kit da non ri-derivare**: `img.cart-promoimg` (`vol-01.shtml:97`) punta a
`cart-promo@2x.png`, un PNG **320×320** che contiene un **disco pieno `#D8D8D8`** su fondo
trasparente — il segnaposto **del kit**, senza artwork. Reso **100×100 a xs·sm e 160×160 a
md·lg**.

> **Il nome del nodo dichiarava un buco che si poteva chiudere.** Le sei ellissi di
> `abstract/vol` si chiamavano «segnaposto — cart-promo.png (asset di pagina, **non in
> library**)» e dipingevano `#E2E2E6`, cioè il grigio di *Figma*: geometria giusta al pixel,
> colore sbagliato di dieci livelli. «Non in library» era vero e incompleto — l'asset esiste
> nel kit, e la **cascata** dice che quando non è in library né in catalogo lo si mette in
> catalogo. *Il vocabolario del segnaposto va usato per ciò che non ha una sorgente, non per
> ciò che nessuno è ancora andato a prendere.*

> **La sesta ellisse si chiamava `Ellipse 6`.** Cinque nodi su sei portavano «segnaposto —
> cart-promo»; il sesto — variante `breakpoint=sm, accordion=open` — aveva il **nome di
> default di Figma**, stessa misura e stesso `#E2E2E6`. L'ha trovato il confronto **struttura
> contro struttura fra le sei varianti del set**, non un altro `grep`. *Un censimento per
> nome non trova gli stessi oggetti neppure dentro un solo component set* — quarta volta, e
> la prima dentro un perimetro così piccolo.

⚠ I conteggi della page `Asset` si rigenerano dai nodi e sono stati aggiornati:
«Illustrazioni, mappe e UI» **49 schede**, intestazione **153**.

## Un difetto scritto nel diario non è un difetto archiviato (28/08)

Domanda dell'utente: *«ma tutte le segnalazioni da fare ai ragazzi dell'html le stiamo
archiviando per bene vero?»*. **No, non del tutto**, ed è il controllo che l'ha detto:
`CENSIMENTO.md` §«Difetti del kit da segnalare al team» ne aveva **14**, e **dodici** voci
misurate nei giri di agosto vivevano **solo in prosa qui dentro** — le quattro funzioni del
drilldown commentate (`utilita.js:496-559`) con CSS e markup vivi su 31 pagine; 37 pagine con
`aria-controls="drilldown-menu"` dove l'elemento esiste su una; `#content-cart`; il refuso
`bordeer-sm-bottom-not`; `.gap-5` = 1rem contro `.mt-5` = 2rem; la famiglia `spacer-xs-*` che
nessun CSS definisce; `.text-evidence`/`.text-error` dichiarate e mai usate; le due
`transition` di `.panel-cards` senza `:hover`; `.panel-cards-picture-stretch` e
`.keybtn-extralarge` morte; `pills-light-login.html` con due `class` e nessun consumatore.
Recuperate come **15-26**, ognuna ri-verificata sul kit prima di scriverla.

> **Il diario tramanda il metodo; l'archivio produce la lista.** Sono due destinatari
> diversi, e una voce che sta solo nel primo è invisibile a chiunque cerchi «cosa dobbiamo
> segnalare» — compreso me stesso, che l'avevo scritta. Il passo mancante costa una riga:
> **quando un giro trova un difetto del kit, la voce si scrive in `CENSIMENTO.md` nello
> stesso giro**, e il diario ci rimanda.

> **E lo smistamento fra i due archivi è una regola, non un'abitudine: difetto del KIT in
> `CENSIMENTO.md`, buco della LIBRARY in `SEGNALAZIONE-LIBRARY.md`.** Due voci stavano nel
> file sbagliato — il contrasto di `.box-messages` in hover e il claim divergente del badge
> «Crescere sostenibili» — e in un file indirizzato a chi possiede le icone nessuno le
> avrebbe mai lette. I due file portano ora il rimando incrociato.

> **Ri-misurare prima di archiviare ha corretto un numero mio.** Avevo scritto «37 pagine»
> per l'`aria-controls`: il conto vero è 35 (`navbar-content-default`) + 2
> (`navbar-content-landing`) = **37 pagine**, ma il grep ingenuo ne trova **3 file** — sono
> include. *Il numero che serve a chi riceve la segnalazione è quello delle pagine rese, e non
> è quello che il grep restituisce.*

## Il token sbagliato lo dichiarava da sé, nel proprio AMBITO (28/08)

Rilievo dell'utente sull'affiancamento di `appuntamenti-home` a xs: *«le icone hanno colore e
gap diverso»*. Vero tutti e due, e **nessuno dei due muoveva un pixel** — la riga è alta 28 in
entrambi i casi e la colonna che la contiene è `FILL`, quindi il cancello delle altezze non
poteva vederli (Σ resta 1,81, il residuo di `doEqualize` già argomentato). Dettaglio in
[`scratchpad/schermata-appuntamenti-home.md`](scratchpad/schermata-appuntamenti-home.md).

**Fatti del kit da non ri-derivare** (`cards-default-appuntamento-up.html`, DOM a 414 e 1334,
**identici alle due bande**): glifo **`#1A1C1E`** (`.icon.icon-black svg`, `core.css:7886`);
`<li>` **34** = `padding: 0 5px` + icona 24; **4,5** di whitespace fra due inline-block →
passo icona ⇄ icona **38,5**; `ul.list-inline` **111** = `5 + 24 + 14,5 + 24 + 14,5 + 24 + 5`,
col bordo destro sul contenuto della colonna e l'ultima icona **5** dentro.

> **Il token sbagliato lo era due volte, e la seconda la dichiarava lui stesso.** I tre
> `VECTOR` erano legati a **`color/text/hint`** (`#5D5E61`), la cui descrizione dice «Ambiti:
> **TEXT_FILL**»: un token di testo su una forma. Il gemello giusto esisteva già con l'ancora
> nel nome — `color/interaction/default/icon/neutral`, `#1A1C1E`, «Ambiti: SHAPE_FILL,
> STROKE_COLOR» — e non lo consumava nessuno. *Prima di modellare un ruolo, chiedi chi lo porta
> già*; e quando un legame sembra sbagliato, **lo scope del token è la prova più economica**,
> perché non chiede il kit.

> **Il colore è propagato dalla main e il gap no: l'asimmetria È la firma dell'override.**
> Corretti i tre valori sulla main, alla rilettura il padding era arrivato (wrap 84 → 90) e
> l'`itemSpacing` era ancora 4. Non era geometria stantia — le quattro istanze portano un
> override di `itemSpacing` su quel nodo, **invisibile perché coincideva col valore della
> main**. Si vede solo in `instance.overrides`, e si ripara scrivendo il *valore della main*
> sull'istanza: azzerare non toglie l'override, lo crea. *Quando di due scritture sulla stessa
> main una propaga e l'altra no, il sospettato non è la propagazione ma il campo.*

> **Il censimento che dice se è un caso o una classe costa una chiamata.** `VECTOR` legati a
> `color/text/hint` in tutto il file: **8** — i 3 di questa card e **5 sui `Close button` dei
> modali**. Quei cinque **non sono stati toccati**: sono un'altra ancora, e nel kit il glifo
> del `button.close` non ha nessuna classe di colore, quindi rende al **nero di default
> dell'UA**. Né `#5D5E61` né `#1A1C1E`: un terzo valore, da misurare sul modale — che rende
> solo sulla pagina di galleria. *Correggere il secondo gruppo con la misura del primo sarebbe
> stato il difetto che questo giro stava chiudendo.*

E ne esce una voce per il team HTML (`CENSIMENTO.md` **27**): `.icon svg` (`core.css:7806`)
non dichiara nessun `fill`, quindi **un'icona senza modificatore di colore rende `#000000`** —
misurato sui quattro `button.close` dei drawer, presenti su quasi tutte le 50 pagine.

## `appuntamenti-home` chiusa (28/08) — la ricetta del multiwrap sbagliato

Trentacinquesima schermata col cancello visivo eseguito: blocchi 8×8
**11,94 / 8,01 / 8,95 / 6,80 % → 11,56 / — / — / 6,37 %**, Σ **1,81** (il residuo intero di
`doEqualize`, già argomentato), e le **200 altezze identiche alla cifra** dopo ognuno dei tre
interventi — 167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**, con
p0 confrontata riga per riga col baseline. Dettaglio in
[`scratchpad/schermata-appuntamenti-home.md`](scratchpad/schermata-appuntamenti-home.md).

**Fatti del kit da non ri-derivare.** `ico-consulente.png` è **51×51** e il kit lo rende a
51×51 a tutte e quattro le bande: 102×102 è la scatola del file **@2x**, e un `<img>` senza
`width` prende la dimensione naturale del **1x**. `.content-wrap.content-bg { padding-top: 32 }`
(`core.css:8010`); `.content-multiwrap .content-wrap:first-of-type .content-heading
{ margin-top: 0 }` (`:8131`) — cioè il multiwrap **azzera** il margine che `h1,h2,.h1,.h2`
porterebbero; e le due rampe convivono perché
`.content-multiwrap.content-multiwrap-pattern .content-wrap:first-of-type` (0,3,0) **batte**
`.content-wrap.content-bg` (0,2,0), quindi sulle pagine col pattern il `padding-top` è 16.

> **Un blocco può essere modellato con la ricetta della classe VICINA, e la somma lo
> nasconde.** Il titolo stava 8px più in basso con l'altezza del blocco esatta: Figma dava
> `16 (first-padding-top del PATTERN) + 24 (heading margin-top)`, il kit dà `32 (content-bg) + 8
> (heading margin-bottom)`. `16+24 = 32+8`. È la stessa firma di `form-01` — *due errori che si
> annullano* — con in più che i due numeri sbagliati sono **token veri, con l'ancora giusta
> nella descrizione**: appartengono all'altra classe. *Un token con l'ancora corretta applicato
> al selettore sbagliato non lo trova nessun censimento sui valori né sui letterali.*

> **Il censimento dice dove la stessa ricetta è giusta, e la risposta non sta nel nome del
> nodo.** `component/main/multiwrap/first-padding-top` è legato su **12 nodi per banda, 11
> pagine**; misurato dal DOM quale multiwrap porti davvero `-pattern`, **otto pagine su undici
> sono corrette** e le tre non-pattern sono `appuntamenti-home`, `landing` e `premium`. Corrette
> tutte e tre nello stesso giro (12 nodi) **a pagina invariata** — un difetto di distribuzione
> non muove il totale, ed è per questo che due schermate chiuse potevano portarlo.

> **La cascata degli asset si percorre per CONSUMATORE, e il gradino può essere cambiato.** La
> voce §10 di `SEGNALAZIONE-LIBRARY.md` era del 21/08, quando la regola vigente era
> «equivalente di libreria alla stessa dimensione»; la cascata del 19/08 dice che se l'asset
> non è in library **né** nella page `Asset`, lo si aggiunge lì. Fatto — e la richiesta alla
> library resta aperta, perché *una copia nella page `Asset` rende la pagina leggibile, non fa
> entrare l'asset nel design system*. ⚠ Ri-misurando è caduto anche il numero che quella voce
> dichiarava: «reso a 56×56» era la scatola dell'@2x, non la resa.

> ⚠ **`upload_assets` non dipinge sempre il nodo che gli passi.** Con `nodeId` sul COMPONENT ha
> risposto `placedOnNodeId` di un frame **400×300 creato su un'altra page** («Cover»). Si
> rimedia leggendo l'`imageHash` dalla risposta, scrivendolo a mano nei `fills` del componente
> e rimuovendo il nodo posato — ma va **verificato**, perché la risposta dice «success» in
> entrambi i casi.

## `bacheca-messaggio` chiusa (28/08) — l'occhio ha detto il contrario della misura

Trentaseiesima schermata col cancello visivo eseguito. Σ era già **0,05** (float) dal giro sui
numeri; mancava il gate. Blocchi 8×8 **21,33 / 17,60 / 12,37 / 9,24 % → 20,53 / 16,96 / 11,63 /
8,58 %**, **200 altezze identiche alla cifra** (555 590,4052 su tutte e quattro le parti).
Dettaglio in
[`scratchpad/schermata-bacheca-messaggio.md`](scratchpad/schermata-bacheca-messaggio.md).

Un difetto solo: il `.btn-container` del DEM era allineato a **sinistra** su tutte e quattro le
bande dove il kit lo centra — `btn-container-center` (`bacheca-messaggio.shtml:156`), bottone a
144,02 · 321,02 · 439,02 · 594,02 misurato dal DOM. Corretto a `CENTER`: 144 · 321 · 439 · 594,
altezze invariate. Censimento su tutti i 200 frame: **zero altri** `btn-container-center` o
`mode-center` non centrati.

> **L'occhio ha detto il contrario della misura, e la misura aveva ragione.** Nell'affiancamento
> a xs il bottone *sembrava* centrato in tutti e due; campionando l'inchiostro blu, il kit lo dà
> a **144..269** e Figma a **29..154**. In una striscia stretta un bottone largo un terzo si
> legge come «più o meno al centro». *Il confronto visivo sceglie dove misurare, mai il
> verdetto* — e qui il rischio non era archiviare un residuo, era **chiudere una banda che il
> difetto ce l'aveva.*

> **Il nome del nodo dichiarava l'ancora e il nodo non la seguiva — seconda volta in due
> giorni.** Il frame si chiama `p.btn-container.btn-container-center.my-3 · padding 16 = 8 di
> my-3 + 8 di margine del .btn`: qualcuno aveva letto la classe, scritto la ragione del padding
> e non applicato l'allineamento che quella stessa classe porta. Nessun censimento sui valori lo
> vede, perché il nodo è internamente coerente.

> **Il diff a blocchi resta al 20 % su una schermata senza difetti, e la causa è il CORSIVO.**
> Il blocco legale del DEM è ~500px di testo in corsivo a xs: il kit lo rasterizza con
> antialiasing **sub-pixel** (frange colorate) e Figma in **scala di grigi**, e su glifi tutti
> diagonali quella differenza è massima. A 4× le due rese sono identiche per forma e posizione,
> e le righe di base coincidono (1484 · 1508 · 1532 · 1556 …). *La percentuale dice dove
> guardare, non quanto sei lontano* — e su una pagina che è per due terzi prosa in corsivo
> parte alta per costruzione.

> **Il segnaposto `fakeimg.pl` combacia perché il `#DDDDDD` è NOSTRO.** La banda 455..553 a xs
> è identica nei due lati: quella tinta la produce `tools/gate/eager.mjs`, che intercetta la
> richiesta perché in container la rete non c'è. È una coincidenza documentata, non una prova
> che l'asset sia giusto.

**Passo 0**: 55 radici aperte sul file, proiettate tutte — nessuna cade su questa schermata.

## Il modello lo aveva già la minoranza (28/08, `a01` chiusa)

Trentasettesima schermata col cancello visivo eseguito. Σ era **0** dal giro sui numeri;
mancava il gate. Blocchi 8×8 **12,02 / 9,28 / 9,00 / 8,73 %**, e le **200 altezze identiche
alla cifra** prima e dopo (167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 =
**555 590,4052**). Dettaglio in
[`scratchpad/schermata-a01.md`](scratchpad/schermata-a01.md) §cancello visivo.

Due difetti, tutti e due di **contenuto** e tutti e due a zero pixel.

> **Prima di progettare come si modella una cosa, cerca chi la modella già bene — e qui la
> minoranza corretta era il contratto.** I tre link inline di
> `pills-light-description-02.html` (`Poste Delivery Web`, `servizi Instant`,
> `Cerca Spedizioni`, resi `#0047BB` sottolineati) erano testo corrente su **nove pagine su
> undici**; `a03` li aveva giusti, e con lui `gamma` e `scheda-default`, che consumano un
> include **diverso** con le stesse frasi. Non c'era niente da decidere: si copiava. *Il
> rilevatore è l'incoerenza fra consumatori dello stesso include, e non chiede il kit.*

> **Il conteggio dei consumatori si fa sul kit, e un grep sull'include che hai in mano ne
> perde due — entrambe schermate chiuse.** Le tre frasi vivono in **tre** include
> (`pills-light-description{,-01,-02}.html`): fermarsi al primo lascia fuori `gamma` e
> `scheda-default`. Una correzione parziale su una famiglia condivisa è indistinguibile da
> una sbagliata.

> **Un'etichetta di CTA non è libera: è una partizione, e va censita prima di scriverla.** Il
> kit dà **«Spedisci online»** a `a01`, `a02`, `a06` e `b02` e «Acquista online» alle altre
> sette concept. Corretta su tre pagine e **verificata su 44 frame su 44** col valore atteso
> per pagina — che è anche il modo di scoprire che le altre 41 erano già giuste.

> ⚠ **La seconda occorrenza di «Poste Delivery Web» NON è un link, e a garantirlo è la forma
> del ciclo.** `indexOf(fr)` senza continuazione tocca solo la prima; un
> `while (i >= 0) i = indexOf(fr, i + 1)` avrebbe sottolineato anche il testo corrente su 40
> frame, **senza muovere un pixel e senza fallire**. Quando si scrive per intervalli, il
> numero di tocchi atteso è parte della guardia.

> **Nessuna delle sedici regioni in testa al diff è contenuto, e a dirlo è lo scostamento.**
> L'intestazione minimizza a **`(0,0)`** con diff 6,09; il corpo a **`dy=+1`**, con la
> differenza che si dimezza (14,80 → 7,02; 12,44 → 4,82; 13,52 → 4,18). I bordi d'inchiostro
> delle quattro regioni di testo coincidono entro 1–2 px e i punti di andata a capo sono gli
> stessi. `a01` è quasi tutta prosa, quindi il diff parte alto per costruzione —
> l'antialiasing **sub-pixel** del kit contro quello in **scala di grigi** di Figma.

> ⚠ **Il predicato `^content` prende anche lo SLOT `Content`.** La guardia di forma dava 18
> blocchi a md·lg contro 17 a xs·sm, cioè una varianza che non esiste: il nodo in più si
> chiama `Content` ed è la property di uno slot. Il confine di un censimento di blocchi è il
> **nome del blocco del kit**, non qualunque nodo che cominci per «content». Con quello:
> Figma 2 nominati più l'hero (che si chiama `hero/intro`, non `content-abstract`),
> invariante alle quattro bande, e le altezze tornano col margine ripiegato — `content-main`
> 828 + 16 = **844** a xs e 672 + 32 = **704** a lg.

⚠ **Aperta, e nominata dal censimento**: `a02` porta le tre frasi in Figma e nel kit **non ha
nessuno dei tre include**. I due TEXT hanno `absoluteRenderBounds === null` — un antenato è
spento — quindi non rendono e il suo Σ 0 resta intatto: è materiale morto dentro un
`main-pills` invisibile. Va tolto nel giro di `a02`, che è la prossima del grappolo.

## Un valore inerte è un difetto che aspetta il meccanismo (28/08, `a02` chiusa)

Trentottesima schermata col cancello visivo eseguito, e la più pulita del ciclo: blocchi
8×8 **3,12 / 1,84 / 2,70 / 2,44 %**. Σ era **0** dai numeri (2475 · 2125 · 2451,1875 ·
2412, il kit alla cifra); le **200 altezze sono rimaste identiche dopo ognuno dei quattro
interventi** (555 590,4052). Dettaglio in
[`scratchpad/schermata-a02.md`](scratchpad/schermata-a02.md).

> **Una scatola che contraddice i propri figli è sempre un ritaglio che aspetta.** La prima
> voce di `.list-check` rendeva una riga dove il kit ne fa due: il TEXT dichiarava 48 e
> `absoluteRenderBounds` ne dava **19,7**, perché il frame `Content` dentro `list/item` era
> `FIXED 24` con `clipsContent`. L'item era `FIXED 56` — **il valore giusto** — quindi
> nessuna misura di altezza poteva vederlo, ed è il quarto alibi di questo tipo in un mese.
> La main è corretta (`Content` `HUG` su tutte e 17 le varianti): a divergere era un
> override d'istanza su `primaryAxisSizingMode`, che su un auto-layout **verticale** *è*
> l'altezza.

> **Il morsetto stava sull'elemento invece che sullo SPAN, e il kit lo dice in una riga.**
> `-md-trim-b` mette `max-width: 60px` sul `<span>`; in Figma stava sulla **radice**
> dell'item, che usciva 60 in tutto contro i 72,78 del kit, con `label-clamp` a sbordarci
> dentro a 94. Spostato sul `label-clamp` della main: **17 istanze su 17** corrette da sé —
> label a 60 dove il testo è lungo, naturale (46, 39) dove è corto. *Quando un morsetto
> produce un overflow invece di un troncamento, non è il valore a essere sbagliato: è il
> nodo.*

> **⚠ `-md-trim-b` sta in una BANDA CHIUSA** — `@media (min-width: 992px) and
> (max-width: 1199px)` (`core.css:14029` → `:14224`): vale **solo a md**, mai a lg. Corregge
> la nota del 27/08, che diceva «md+». È la non-contiguità di `core.css` già documentata, e
> qui decide 16 frame.

> **Un valore sbagliato e INERTE non è un valore innocuo: è un difetto che aspetta la
> correzione del meccanismo che lo esercita.** A lg sedici frame portavano `trim=clamp` —
> senza effetto, perché nessuno clampava — e il morsetto nuovo li ha fatti troncare tutti
> insieme, in un punto in cui il kit non tronca. Il sintomo compare **nello stesso giro**
> della correzione e si legge come una sua regressione. Portati a `trim=false`, con le
> etichette verificate contro md su 34 schermate (**zero divergenze**).

> **Un backup spento non è materiale neutro: è un censimento che risponde il falso.** Il
> primo censimento dei link inline aveva accusato `a02` di portare tre frasi che nel kit non
> ha — vero, ma i due TEXT stavano dentro `__backup content-main · offerta errata`,
> `visible: false`, con `absoluteRenderBounds === null`. *Un predicato che non filtra su ciò
> che RENDE conta il materiale morto insieme a quello vivo* — e lo stesso predicato, su
> `gamma`, ha prodotto sette accuse di cui **sette dentro sottoalberi spenti** (TEXT larghi
> **1**). Cancellati i quattro backup, a pagina invariata.

⚠ **Aperte, con la misura.** Il **separatore del breadcrumb** è 3–4px più largo del kit su
34 schermate (kit `/` **12,78** e `→` ~18,9 con **4,5** di whitespace fra i `li`; Figma
`wrap` 16 e 23 con `itemSpacing` 0): a lg la terza voce parte a 294 dove il kit la mette a
297,95 — correzione di famiglia, solo orizzontale. E **`brand` ha sei voci di lista
ritagliate** con la stessa firma di a02, ma la causa a monte è una **larghezza**: il TEXT è
331 dove il kit dà 356,83, quindi va a capo dove il kit non lo manda, il ritaglio nasconde
la conseguenza e la pagina torna — su una schermata **chiusa**.

## Ottanta onde che non dipingevano niente (28/08) — `scratchpad/onde-multiwrap-pattern.md`

Trovata aprendo il cancello visivo di `a03`: il bordo fra il bianco e il blocco cyan è
**curvo nel kit e dritto in Figma**. Il difetto è su **10 pagine × 4 bande × 2 onde = 80
nodi**, otto delle quali **dichiarate chiuse**. Cancello: **200 altezze identiche alla
cifra** (555 590,4052), zero sbordi.

Fatto del kit da non ri-derivare (`core.css:8157-8176`):
`.content-multiwrap.content-multiwrap-pattern` disegna **due** onde — `::before` sul primo
`.content-wrap` a `top: -28`, `::after` sull'ultimo a `bottom: -28` — alte **28**, larghe
100 %, con l'asset `bg-pattern-content-0N-cyan.png` **3300×100** a grandezza naturale,
`background-position: center`.

> **`absoluteRenderBounds` non nullo non prova che il nodo dipinga qualcosa.** Le istanze
> erano larghe **9374** (fino a 10982) dentro genitori da 1334: con `STRETCH` la scatola
> conserva gli scostamenti dai bordi, e il rettangolo interno — vincolato `CENTER` — scala
> con lei fino a `x = −33450`. L'onda «renderizzava» 1334×28 alla `y` giusta (è il *frame di
> pagina* a ritagliarla) e nel raster non arrivava **nessun inchiostro**. Ciò che rende è la
> **scatola**, non il contenuto: il predicato che discrimina è la larghezza contro quella del
> genitore.

> **Il diff a blocchi non lo vede, e non è questione di soglia.** Fra un bordo curvo e uno
> dritto la differenza è una falce di 20px su 1334: `a03` lg dava **2256 blocchi prima e 2256
> dopo**. La prova è il **profilo del bordo campionato ogni 95px**, che passa da «piatto a
> 765 su tutti e 15 i punti» a identico al kit su tutti e 15.

> **La `y` dell'`::after` non è l'altezza del genitore.** Il `Wrap` include il
> `margin-bottom: 32` dell'ultimo `.content-wrap` nel proprio padding, quindi `p.height`
> sbaglia di 32. Il kit dice `bottom: -28` **rispetto all'ultimo wrap**: la posizione si
> **deriva dai fratelli in flusso** (`primo.y − 28`, `ultimo.y + ultimo.height`), non si
> scrive.

**E il titolo che portava il margine dentro l'interlinea.** Su `a03`–`a06` × 4 bande il TEXT
`content-heading` era **`24/44` senza stile** (28/50 a lg) dove il kit dà 24/36 (28/42) più
`margin-bottom: 8`: il margine era stato sommato all'**interlinea**. Il totale tornava —
container 44 e 50 su entrambi i lati — quindi nessuna misura di altezza poteva vederlo; a
divergere era la posizione del testo dentro la scatola, 4-5px più in basso. Corretti con
`component/section/heading` + `paddingBottom: 8` sul container: **16 nodi, zero pixel**.

> *Un margine ripiegato nell'interlinea è la firma di chi ha copiato il numero invece del
> meccanismo* — terza volta in tre giorni, dopo i padding scambiati di `form-01` e la ricetta
> del multiwrap sbagliata di `appuntamenti-home`. La somma è giusta, la distribuzione no, e il
> cancello numerico approva.

⚠ **`a03` resta aperta**, con la misura: nella tabella le etichette sono 16/24 dove il kit dà
**20/24 da sm** (`core.css:8826`, e `:13004` sotto 768 — e 20/24 non è `body/large`, che è
20/28), e il prezzo è nero dove `.price-detail.text-emphasis` lo vuole **`rgb(0,71,187)`**
(469 pixel blu campionati nel kit, zero in Figma). L'asse `color = default | accent` esiste su
`advantage-detail-spec/**contenitore**`, non su `…/riga type=price`, che è il nodo che porta
questo prezzo. Vale per `a03`–`a06`.

## Un asse si giustifica perché DISCRIMINA, non perché ci sono molti consumatori (28/08, `a03`)

Aperta `a03` (Concept A tabella), Σ **0** sui numeri e blocchi 8×8 a lg **5,07 % → 4,64 %**,
con le **200 altezze identiche alla cifra** (555 590,4052) dopo ognuno degli interventi.
Dettaglio in [`scratchpad/schermata-a03.md`](scratchpad/schermata-a03.md).

**Fatti del kit da non ri-derivare** (`#content-abstract .abstract-advantage.abstract-advantage-list`):
`.advantage-detail-spec` è **46 · 59 · 50 identica alle quattro bande** (`min-height: 46`,
`core.css:8822`); `.abstract-advantage-list-item` è **16/24 a xs e 20/24 da sm**
(`core.css:8826`, e `:13004` sotto 768); `.previous-offer` è **16/24 costante**;
`.btn.btn-responsive` è **36 (14/30) a xs·sm e 52 (16/46) da md**, largo 169,6 e 258,9.

> **Un asse su due consumatori si giustifica proprio perché li DISCRIMINA.**
> `.text-emphasis` sul prezzo è una utility **opzionale** — 6 `.price-detail` su 13 la
> portano — e fra i due consumatori di `advantage-detail-spec/riga type=price` il kit dà
> accent a `a03` e default a `b03`. Con un override sarebbe stato invisibile a ogni
> censimento; con l'asse, la differenza è *dichiarata*. Realizzata **solo la combinazione che
> il codice usa** (`type=price, color=accent`), che è la pratica del file.

> **Due stili con nomi vicini e ancore diverse non si riusano l'uno per l'altro.**
> `component/abstract/advantage/list-item` esisteva già e sembrava il portatore: modella
> `.list-check` — **un altro elemento** — con un'altra rampa (16 fino a md, pop a lg). La
> cella della tabella chiede 16 → 20 con interlinea **24 costante**, quindi nemmeno
> `body/large` (che è 20/**28**) va bene: creato
> `component/abstract/advantage/spec-item` con la sua variabile per modo. *Quando il corpo
> cambia e l'interlinea no, la rampa `body/*` è esclusa per costruzione.*

> **Un `<br>` si porta con `U+2028`, non con `\n`** — un a capo vero fa scattare il
> `paragraphSpacing` dello stile. Applicato su 8 nodi: altezze identiche prima e dopo, cambia
> solo **dove** la riga va a capo, che è esattamente ciò che il gate visivo vede e i numeri no.

> **Il gate visivo di una schermata trova difetti che appartengono a un'altra.** Dei cinque
> interventi, quattro toccano anche `b03` (le due concept «tabella» sono le uniche pagine con
> `.abstract-advantage-list`) e due — l'onda e il titolo — valgono per dieci pagine, otto
> delle quali **dichiarate chiuse**. *Aprire una schermata è il modo in cui questo progetto
> scopre i difetti di famiglia: il perimetro del giro non è il perimetro del difetto.*

⚠ `a03` **resta aperta** (`🔄`): dopo il giro l'inchiostro coincide in orizzontale — prima
riga della tabella `102..255` su entrambi i lati (era 102..224), sottotitolo `99..395` — e
resta uno scarto **verticale di 2-3px** dentro la riga (kit 398..411, Figma 400..414), da
misurare contro il centraggio verticale di `.advantage-detail-spec`.

## `a03` chiusa a Σ 0 (28/08) — lo slack di un `min-height` sta SOTTO, non intorno

Altezze **2368 · 1850 · 2048,1875 · 2151**, il kit alla cifra; blocchi 8×8 **12,69 / 8,96 /
9,48 / 8,37 % → 12,05 / 8,50 / 9,07 / 8,06 %**, e le **200 altezze identiche alla cifra**
(555 590,4052 su tutte e quattro le parti) dopo entrambe le correzioni. Dettaglio in
[`scratchpad/schermata-a03.md`](scratchpad/schermata-a03.md).

**Fatti del kit da non ri-derivare** (`.advantage-detail-spec`, DOM su a03 e b03, quattro
larghezze, **identici**): `display: block`, `padding: 8/4`, `min-height: 46`, border-box;
il flex interno parte **sempre** a `riga.y + 8` e dentro di lui `align-items: center` centra
il contenuto. Righe **46 · 59 · 50**, testo a **+8 / +17 / +13**. Il `border-bottom` di 1px
sta sulle prime due righe e **non** sulla riga prezzo.

> **Un `min-height` che eccede il contenuto in un blocco CSS lascia lo slack SOTTO; in
> auto-layout centrato Figma lo spartisce.** La riga a una riga sola chiede 40 e ne rende 46:
> nel kit i 5px avanzano tutti sotto il testo, in Figma diventavano 2,5 sopra e 2,5 sotto. La
> correzione non è l'allineamento — che sulle altre due righe è giusto, perché lì a centrare è
> il flex **interno** — è il **padding**: tutto lo slack come `paddingBottom`. *Prima di
> cambiare un allineamento, chiedi quale nodo del kit stai modellando: la riga Figma è il
> `.flex` interno, non il blocco che lo contiene.*

> ⚠ **Con `strokesIncludedInLayout: true` lo stroke SI SOMMA alla scatola**, quindi il conto è
> `pt + contenuto + pb + stroke`. Il primo tentativo (`paddingBottom: 14`) ha dato 47 invece
> di 46, e il pixel di troppo era il filetto.

> ⚠ **Una verifica letta nella chiamata subito dopo quella che ripara è stantia — e qui ha
> prodotto un FALSO POSITIVO.** `b03` risultava a `+2,5` su tre bande su quattro; riletta una
> chiamata più tardi, senza scrivere niente in mezzo, dà `+8` su tutte e quattro.
> `absoluteBoundingBox` non era ancora stato ricalcolato. *La regola vale in entrambi i versi:
> non solo «una correzione che sembra non arrivare», anche «un difetto che sembra comparire».*

### Il filetto: stesso markup, due colori, e a discriminare è una classe sull'antenato

Lo stroke delle righe era legato a **`color/interaction/default/border/neutral`** (#1A1C1E),
cioè un token con il **valore giusto per un consumatore e il ruolo sbagliato per tutti e due**.
L'ancora è l'utility `border-xs-bottom border-sm-bottom` → `1px solid #c6c6c9`
(`core.css:2575`), e il token esisteva già: `component/advantage-detail-spec/border-color`.

Ma `core.css:2599-2604` dà `.mode-light .border-xs-bottom { border-color: #1a1c1e !important }`,
e **`b03` è `mode-light` mentre `a03` non ha nessuna classe di modo**: misurato dal DOM,
`rgb(198,198,201)` contro `rgb(26,28,30)` con **markup identico riga per riga**. Creato il
gemello `component/advantage-detail-spec/border-color-mode-light` (alias di `color/black/10`);
la main porta il caso base, le 8 righe bordate di `b03` portano l'override. Censimento sui 200
frame: **24 istanze, 12 su a03 e 12 su b03, zero altrove**.

> **Una collection di tema non è un carrier universale del tema: lo è finché i suoi modi
> partizionano gli stati che il kit distingue davvero.** Qui gli stati sono **tre** — nessuna
> classe (#C6C6C9), `.mode-light` (#1A1C1E), `.mode-dark` (#C6C6C9: la regola non lo tocca) —
> e `Theme` ne ha **due**. Il modo `light` di Figma copre sia «nessuna classe» sia
> `.mode-light`: per il TESTO i due coincidono, per il BORDO no.

> **Quando i consumatori sono uno e uno, a rompere la parità è la cascata.** La main porta il
> **caso base** del kit e l'istanza porta la sovrascrittura — non «la maggioranza», che qui non
> esiste. È la forma di `content-pattern` (*main per il meccanismo, istanza per la scelta*)
> applicata a un colore.

> **Il difetto non muoveva un pixel, e a nominarlo è stato il campionamento di UN pixel.** Un
> filetto di 1px al posto giusto con il colore sbagliato è invisibile alle 200 altezze, alle
> fasce (non tocca i due bordi) e, dentro un diff a blocchi su testo antialiasato, quasi
> invisibile anche lì: la regione minimizzava già a `dx=0, dy=0`. Si vede confrontando
> `im.getpixel((x, y))` sui due lati alla riga che il DOM dichiara.

## `a04` chiusa (28/08) — un vincolo `CENTER` centra bene sul numero sbagliato

Altezze **2117 · 1663 · 1833,1875 · 1888**, Σ 0; blocchi 8×8 **12,13 / 8,80 / 8,64 / 8,59 %
→ 11,58 / 8,03 / 8,64 / 8,43 %**, e le **200 altezze identiche alla cifra** dopo ognuna delle
tre correzioni. Due delle tre erano difetti di **sistema**. Dettaglio in
[`scratchpad/schermata-a04.md`](scratchpad/schermata-a04.md).

**Fatto del kit da non ri-derivare**: `h2.content-heading.text-left.text-sm-center` è **left
a xs** e center da sm (misurato: x 12/24/42/97, w 390/720/940/1140); l'`h1` dell'hero è il
contrario — center a xs, left da sm — ed è la regola delle undici pagine concept.

### Le onde: 38 nodi su 80 larghi male, e a nasconderlo era la diagnosi ovvia

L'affiancamento mostrava la **foto dell'hero sopra il blocco successivo**, cioè la firma
dell'ordine di disegno già pagata il 13/08. **Non era quello**: in Figma `hero/intro` è
l'indice 0 e `content-main` l'indice 1, quindi l'onda dipinge sopra **per costruzione** — se
la foto si vedeva, l'onda non arrivava fin lì. Era larga **336 su un frame da 768**.

> **Un vincolo `CENTER` ricentra il contenuto e non corregge la scatola: se la scatola è
> sbagliata, il contenuto è centrato con precisione sul numero sbagliato.** Il rettangolo
> 3300×100 si ricentra da sé a ogni resize — il componente è giusto, e infatti tre istanze su
> quaranta erano esatte. A sbagliare era la **larghezza scritta sull'istanza**, presa dal
> genitore in un momento in cui portava ancora la misura di un'altra banda.

> **La FASE di un motivo ripetuto è un rilevatore migliore della sua ESTENSIONE.** «Manca metà
> onda» si vede solo dove qualcosa dietro la tradisce; il punto in cui la curva sale o scende è
> invece sbagliato lungo tutta la parte che c'è, e si legge campionando il bordo superiore a
> undici x fissi — senza sapere quanto sia larga, e senza il kit per aprire il caso.

> ⚠ **`absoluteBoundingBox` resta stantio anche dopo una camminata di ricalcolo, e la lettura
> sbagliata cambia la DIAGNOSI, non solo il numero.** Dava `x = −1024` su sei nodi, cioè
> un'intera larghezza di frame a sinistra: si legge come «il nodo è fuori dal frame», che è un
> difetto diverso e manda a cercare un'altra cosa. `n.x` — il valore di layout relativo al
> genitore — diceva `0` o `−176`, e su quello il conto torna.

### La sottolineatura dei link inline: 132 segmenti su 92 nodi

Il paragrafo coi link minimizzava a `dx = 0, dy = 0` con diff 16,5 — allineato e diverso — e
campionando la riga di sottolineatura: kit **1026**, Figma **1028**. `textDecorationOffset:
AUTO` disegna ≈ 0,21 em sotto la baseline, Chromium ≈ 0,07 em; a **`1 PIXELS`** la riga esce
1026 con 143 pixel in entrambi.

> **Il predicato che isola la classe è «TEXT con più di un segmento».** Le sottolineature di un
> nodo intero appartengono a un componente (`link/default` e sorelle) e vanno calibrate al loro
> tier, con la loro taglia: sono 12 sulle 200 bande e restano fuori di proposito. Gli inline
> sono 132 in due sole taglie — 16/24 (90) e 18/26 (42, tutte a lg, il corpo `display-pop`).

> **La stessa calibrazione vale per tutte e due le taglie, e la verifica lo dimostra invece di
> assumerlo.** A 18/26: kit `glifi 802..814, filo 816`, Figma `glifi 803..815, filo 817` — la
> riga intera è più bassa di 1 per rasterizzazione e la **distanza filo − glifi è 2 in
> entrambi**. *Prima di ritarare, chiedi se a essere spostata è la sottolineatura o tutta la
> riga.*

## `a05` chiusa (28/08) — un asse costruito bene e senza consumatori

Altezze **2179 · 1761 · 1959,1875 · 2006**, Σ 0; blocchi 8×8 **12,39 / 8,59 / 9,57 / 8,13 %
→ 11,62 / 7,67 / 9,05 / 7,64 %**, e le **200 altezze identiche alla cifra** dopo ognuna delle
tre correzioni. Dettaglio in [`scratchpad/schermata-a05.md`](scratchpad/schermata-a05.md).

**Fatto del kit da non ri-derivare**: `.text-emphasis` sui valori dei box
(`.advantage-detail-spec-boxed`) compare **solo su `a05`** — `b04` e `content-hero-00` (che
serve `home`, `banner`, `milano-cortina`, `landing`, `premium`) danno `fs-medium fw-bold mb-0`
nudo. E la nota è `mt-1 mt-sm-2` su **tutti e sette** i consumatori, cioè 4 a xs e 8 da sm.

> **Un asse costruito bene e mai usato non è una property orfana.** `value-emphasis =
> True | False` esisteva, la variante `True` rendeva `#0047BB`, e **84 istanze su 84 erano
> `False`**: ogni censimento strutturale lo trova sano, perché a mancare non era il carrier ma
> il **consumatore**. Lo nomina solo il kit, e sono 12 istanze su 84.

> ⚠ **`setProperties` che cambia una variante invalida i FRATELLI, e ricamminare da una radice
> ri-fetchata NELLA STESSA CHIAMATA non basta.** I tre box sono fratelli dentro lo stesso
> SLOT: la prima passata ne ha scritti 4 su 12 e gli altri 8 hanno risposto «Node not found»
> anche ri-risolvendo per id. La forma che regge è la **passata idempotente** — raccogli gli
> id, prova a scrivere tutti, ripeti finché non ne resta nessuno: qui due giri, 4 + 8.

### Due errori che si compensano dentro lo stesso blocco

La nota era **8px più in basso**, con l'altezza del blocco esatta: `Box.paddingBottom = 8`
**più** `nota-wrap.paddingTop = 16` faceva 24 dove il kit dà 8 + 8, e il `btn-container` ne
aveva 8 in meno (24 invece di 32) — quindi il **bottone era al posto giusto** e il totale pure.
Corretto sulla main, altezze delle varianti invariate (206 · 222 · 222).

> **A xs era già giusto, e la somma lo dice: `Box.paddingBottom = 0` + `nota-wrap.paddingTop =
> 20` è lo stesso totale del kit (`mb-3` 16 + `mt-1` 4) portato da un nodo diverso.** Il difetto
> esisteva solo dove i due addendi non si sommavano allo stesso numero — cioè la firma di
> «distribuzione sbagliata, totale giusto» vista dentro un contenitore invece che fra due.

> **Il censimento delle utility PER CONSUMATORE è ciò che autorizza la correzione sulla main.**
> Sette pagine usano `template=boxed` e tutte danno alla nota `mt-1 mt-sm-2`: nessuna
> differenza da lasciare come override. *Quando i consumatori chiedono la stessa cosa il tier è
> la main; quando chiedono cose diverse, la main porta il comune.*

> ⚠ **Dopo la correzione la geometria è rimasta stantia su tre bande su quattro, e la firma è
> un nodo che si contraddice**: `nota-wrap` dichiarava `paddingTop: 8` e `h: 52` (che sarebbe
> 44). Né la camminata di ricalcolo né `absoluteBoundingBox` la sciolgono — serve la
> **scrittura di perturbazione** (`itemSpacing ± 0,01` e ritorno, ripristinando dopo il legame
> a variabile, perché scriverlo dentro un'istanza lo cancella).

## `a06` chiusa (28/08) — quello che si vede non è l'elemento, è chi gli sta sopra

Trentanovesima schermata col cancello visivo eseguito. Σ era **0** dai numeri
(2335 · 1889 · 2025,1875 · 2080, il kit alla cifra); blocchi 8×8
**14,40 / 8,39 / 9,03 / 8,83 % → 13,11 / 8,32 / 8,92 / 8,75 %**, con le **200 altezze
identiche alla cifra dopo ognuno dei quattro interventi** (555 590,4052, zero stantie).
Dettaglio in [`scratchpad/schermata-a06.md`](scratchpad/schermata-a06.md).

> **`itemReverseZIndex` è un ordine di disegno, e nessuna misura di geometria lo vede.** A
> xs l'`h1` non compariva: non era spento, non era fuori posto, non era del colore del
> fondo — a coprirlo era la sagoma bianca, perché il frame `row` aveva
> `itemReverseZIndex: true` e faceva dipingere `col-picture` per ultima. Il rilevatore che
> l'ha nominato è l'**incoerenza fra fratelli dentro il set**: tutte le `concept-a` a
> `false`, tutte le `concept-b` a `true` con le colonne in ordine opposto, e una sola
> variante fuori riga. Il kit è servito solo a dire quale dei due ordini fosse giusto
> (`#content-abstract.concept-a .abstract-wrap:not(:has(.picture-wrap)) { z-index: 3 }`,
> `core.css:12966`, contro il `z-index: 2` della sagoma).

**Fatti del kit da non ri-derivare** (`concept-a.mode-promo` a xs, `core.css:13008-13032`,
tutto dentro `@media (max-width:767px)`): `.picture-wrap` ha `padding-top: 260px !important`,
`picture` è assoluta a `top:-24 left:50%` con `translateX(-50%)`, e `picture::before` —
il cerchio di Concept A — è **spento** (`background-image: none`). I due pseudo della sagoma
stanno su `.picture-wrap`, ma **il loro blocco contenitore è `.abstract-wrap`**, l'unico
antenato posizionato: a 414 x 0..414 e y 120..380, quindi larghezza `1,1 × 414 = 455,4` e
fondo a **y 356** (`bottom: 24`). Formula e controllo in
`scratchpad/calcola-mode-promo.py`; scatola risultante **704 × 100 a (−100, 312)**, 11
colonne su 13 esatte contro il kit e 2 a 1px.

> **Uno script che porta la FORMULA invece dei vertici non è solo documentazione che non
> marcisce: a volte è l'unica forma che entra in una chiamata.** La polilinea ha 1410
> vertici e il suo `d` è **19 kB** — oltre il limite di `use_figma`. Le sei righe di
> geometria ci stanno, e con loro ci sta anche la ragione.

> **La sagoma non è invariante di scala, e il vincolo `SCALE` è un'approssimazione da
> dichiarare.** Larghezza e raggi sono percentuali del blocco, ma gli offset delle due ombre
> sono **assoluti** (−90 e +180): a 375 e a 414 la falce ha forma diversa, non solo taglia
> diversa. I valori scritti sulla **main** sono quelli di pagina divisi per `390/351`, così
> lo `SCALE` li riporta esatti alla banda che il cancello confronta — e la main resta una
> anteprima proporzionale, non una seconda verità.

**Il prezzo era nero dove `.text-emphasis` lo vuole blu** — l'asse `color = default | accent`
di `advantage-detail-spec/contenitore` esisteva già, quattro istanze da spostare, e i sei
testi sopravvivono al cambio di variante. **E md e lg portavano il contenuto di default**
(`Advantage · 7 · ,00 · Lorem ipsum dolet` invece di `A partire da · 250 · mila · fino al
31/12/2016`): otto TEXT scritti con la passata idempotente, una scrittura per sottoalbero
per giro.

> **Il censimento della famiglia è ciò che rende la correzione una correzione.** Chi porta
> un prezzo sulle 200 bande e con quale colore: `a06`, `scheda-default`, `vol-01` →
> `accent`; `a01`, `b01`, `menu`, `cerca-risultati`, `assistenza-chiamaci` → `default`. È
> il kit voce per voce — `text-emphasis` sta su sei include e su nessun altro.

### L'intestazione a sinistra a xs: 20 occorrenze, 13 pagine, un difetto

`content-heading text-left text-sm-center` è **left a xs e center da sm** (l'utility batte
il `text-align: center` di `core.css:12874`). Censite le 20 occorrenze del kit su 13 pagine
e joinate **per testo** sui frame xs: **25 corrette, una sola sbagliata — `a05`**, chiusa il
giorno prima col suo cancello visivo eseguito. Corretta nello stesso giro (xs 11,62 →
11,35 %).

> **Il join per testo trova oggetti che non sono quello che cerchi, e va letto guardando il
> NOME del nodo trovato.** Le due «divergenze» su `scheda-default` erano un `h3` e una
> `label` che contengono la stessa stringa: non intestazioni di blocco. Il join per nome e
> quello per testo sbagliano in direzioni opposte — qui serviva il secondo per trovare i
> nodi, e il primo per scartarne due.

⚠ Il secondo `content-heading` di `a06` («Lorem ipsum title») è **dentro un commento HTML**,
quindi non va in Figma — e infatti non c'è. *La regola dell'ancora vale sui commenti come
sul CSS morto*, terza volta dopo `home` e `scheda-default`.

> **E i due portatori dello stato divergevano di nuovo, su 11 schermate su 50** — nove marcate
> ⬜ mentre erano chiuse (`a01`, `a02`, `appuntamenti-home`, `bacheca-messaggio`, `carte`,
> `conti`, `form-01`, `posteid`, `vol-01`) e due marcate ✅⚠ mentre il gate era stato eseguito
> (`brand`, `form-privacy`). Riallineati **derivando il marcatore dagli stessi insiemi della
> tavola**, non a mano. *Una cache scritta a mano diverge ogni volta che qualcuno chiude una
> schermata e aggiorna solo il file*, e il costo è che aprendo il file si legge lo stato
> sbagliato — la stessa voce del 26/08, ripagata a un mese di distanza.
>
> ⚠ Nel riallineare, la mia prima passata ha portato a `✅` anche le tre `✅⚠`: lo `slug`
> spogliava `⬜✅🔄✂` e **non `⚠`**, quindi `'✅⚠ landing'` dava slug `⚠` e non combaciava con
> nessun insieme. La guardia che l'ha nominato è il **conteggio per marcatore**, che è uscito
> `41 ✅` dove la tavola dice `38 ✅ + 3 ✅⚠`: *quando si deriva una vista da un insieme, si
> conta la vista e la si confronta con l'insieme, non si guarda l'elenco.*

## `assistenza-recupero-credenziali` chiusa (29/08) — due coppie di errori che si annullano

Quarantesima schermata col cancello visivo eseguito. Σ era **0** dai numeri
(1441 · 979 · 1022 · 1050); blocchi 8×8 **18,53 / 14,05 / 10,94 / 9,94 % → 9,11 / 7,96 /
7,09 / 6,54 %**, con le **200 altezze identiche alla cifra** (555 590,4052, zero stantie)
dopo ognuno dei sei interventi. Dettaglio in
[`scratchpad/schermata-assistenza-recupero-credenziali.md`](scratchpad/schermata-assistenza-recupero-credenziali.md).

> **Dieci frame `lg` su cinquanta sono larghi 1200, non 1334 — ed è la convenzione, non un
> difetto.** `kit-altezze.tsv` ha **210 righe** perché per quelle dieci pagine il kit è
> misurato a **entrambe** le larghezze. Il gate va eseguito contro il PNG a 1200, che la
> corsa di default di `scatta_pagine.mjs` **non produce**: va chiesto con `--larghezze=1200`.
> *Confrontare un frame da 1200 con uno scatto da 1334 non fallisce — `blocchi.py` avverte e
> confronta l'area comune — e il numero che ne esce è plausibile.*

**Due volte nella stessa schermata il totale era giusto e la distribuzione no.** Nella card:
`wrap.paddingTop` 16 dove il kit dà **24** (il `margin-top` della `.picture-wrap`, costante)
contro un `button-group` con `paddingTop` 8 e un bottone `Size=default` da 52 dove il kit dà
`8 + 8` e un `.btn-xs` da **36** — −8 e +8, card 252 · 284 · 260 · 260 esatta in entrambi i
modelli. Nella pillola: il contenitore dei due testi con `gap 16` e `paddingBottom 0` dove il
kit dà `margin-bottom: 8` sull'`h2` **e** 8 sul `<p>` — stesso 76, paragrafo 8px più in
basso. *La verifica che la correzione è una correzione è che le altezze non si muovono.*

> **A xs la pillola era già giusta, e l'incoerenza fra bande della stessa pagina l'ha
> nominata senza il kit** (`gap 8 / pb 8` a xs contro `gap 16 / pb 0` da sm).

> ⚠ **Risalendo dall'inchiostro al contenitore, `TEXT.parent` è il wrapper del TITOLO, non il
> contenitore dei due testi**: la prima scrittura ha aggiunto 8px a tutte e quattro le bande.
> Il nodo giusto è quello che contiene **entrambi** i figli fra cui vuoi la spaziatura, e si
> riconosce perché la sua altezza è quella che stai confrontando col kit.

**Il segnaposto era del KIT, e riprodurlo è fedeltà.** `cards-reactive-03.html` carica
`ico-generic-placeholder.png` — un disco giallo su cerchio azzurro, 64×64 a tutte le bande —
e Figma montava `Badge-80x80/Prodotti Type=Luce`, una lampadina. La cascata si è chiusa al
**secondo** gradino: l'asset era già nella page `Asset`, già 64×64. *Un segnaposto dichiarato
dal kit non è un buco da colmare con altro: è il contenuto.*

**L'hero a sinistra, e il discriminante è una classe dell'antenato.**
`#content-abstract .abstract-heading { text-align: center }` (`core.css:12886`, sotto 768) e
`#content-abstract.concept-app .abstract-heading { text-align: left }` (`:12898`), che vince.
Censiti i **dieci consumatori** di `abstract/default-12col`: **due** hanno `concept-app`
(questa pagina e `profilo`, che l'override ce l'aveva già) e **sette** no. Quindi la main
resta `CENTER` — è giusta per sette su nove — e la correzione è un override d'istanza su una
pagina sola. *Il censimento dice il tier prima di scrivere, e qui ha impedito di muovere
sette schermate per correggerne una.*

**Terza firma del contenuto di default dello slot** (dopo `Card/picture` che lo *sovrascrive*
e `simple/default` che lo *subisce*): otto CTA con **due bottoni mai autorati** dove il kit ne
ha uno. Il secondo si spegne, non si rimuove — un figlio di slot dentro un'istanza non si
toglie.

## Il pattern dietro al soggetto dei Concept B (29/08) — e i due sfondi che il gate ha trovato

Rilievo dell'utente: *«nei concept b, in parecchie manca il pattern dietro al soggetto»*.
Mancava in **tutte e venti le bande**: `.picture-pattern` non esisteva in Figma su nessuna
delle cinque pagine. Costruito, e le **200 altezze sono identiche alla cifra**
(555 590,4052) — un decoratore assoluto dentro un frame `layoutMode: NONE` non può muovere
una scatola, ed è la ragione per cui l'assenza era sopravvissuta a ogni cancello numerico.
Dettaglio, geometria e censimento in
[`scratchpad/concept-b-pattern.md`](scratchpad/concept-b-pattern.md).

> **Il grep sul markup dice che `b05` ha pattern e bolle; il DOM dice di no, e ha ragione il
> DOM: i due blocchi sono dentro un commento HTML.** Quarta volta che la regola dell'ancora
> vale sui commenti come sul CSS morto (dopo `home`, `scheda-default`, `a06`) — e stavolta il
> commento mi ha fatto scrivere una nota che contraddiceva una mia misura giusta di due
> settimane prima. *Quando un censimento sul markup e uno sul reso divergono, non è una
> contraddizione da arbitrare: il markup dice cosa è scritto, il DOM cosa esiste.*

**Fatti del kit da non ri-derivare** (`core.css:8771-8810`, più `:12984` per xs e `:13779` per
sm). Il blocco contenitore **non è `.picture-wrap`** — che da sm è alto **0** — ma la colonna
`.abstract-wrap`, cioè in Figma la scatola che `animation-objgroup` già occupa (`col-picture`
allargata di 12 per lato). `bottom: -40px` a tutte le bande, `left: 0` da sm, `left: 50%` +
`translateX(-50%)` a xs. Box **880×270** a xs (`background-size: auto 270px` → inchiostro
**540×270**), **940×405** a sm, **940×470** da md; i sei asset sono tutti **940×470 nativi**.

> **A sm `FILL` non basta: centra dove il kit ancora in basso.** Il box è 940×405 e l'immagine
> 470: il kit taglia i 65px in **cima**, Figma con `FILL` ne taglia 32,5 per parte. Si esprime
> solo con **`CROP`** e la trasformazione `[[1,0,0],[0,405/470,65/470]]` — e il precedente
> dell'hero (`hero-slide`, `bg-pattern-abstract-04`) quella scelta non l'aveva fatta.

> **`-dark-` non dipende dalla pagina, dipende dal FONDO.** `pattern-02` rende
> `bg-pattern-abstract-02` o `-dark-02` a seconda di `.mode-dark` sulla sezione
> (`core.css:8797`): chi mappa classe → asset senza guardare il modo sbaglia su tre pagine su
> quattro.

Modellato come RECTANGLE **primo figlio** di `col-picture` (= dipinge sotto a tutto, il
`z-index: -1` del kit) nelle cinque varianti `concept=b` di `hero/intro`, **spento di
default** — la stessa forma che `animation-objgroup` usa già lì: *main per il meccanismo,
istanza per la scelta*. `b05` resta spento e non si muove di un pixel. Gli asset erano **già
tutti e tre nella page `Asset`**: cascata chiusa al secondo gradino, senza caricare niente.

### E verificando il pattern sono usciti due sfondi sbagliati

`b03` e `b04` portavano tutt'e due lo stile **`bg-05`**, che è quello di `b05`; `b01` e `b02`
avevano il gradiente **letterale** invece dello stile `bg-01`. Corretti a `bg-04`, `bg-02` e
`bg-01`: campioni identici al kit a ≤1 livello, e `b03` a lg passa da **31,33 % a 7,55 %** di
blocchi accesi.

> **Tre pagine su cinque con lo stesso stile sbagliato è una firma, non tre casi**: `bg-05` è
> il default di chi ha duplicato una banda da `b05` senza cambiare il fondo. I due letterali
> di `b01`/`b02` sono l'altra metà della stessa storia — un valore **giusto** messo a mano
> invece che preso dallo stile, quindi invisibile a ogni censimento sui valori e a ogni
> censimento sui letterali *di colore*, perché un gradiente non è un colore.

## Due fotografie nella stessa scatola (29/08, `b01` chiusa)

Quarantunesima schermata col cancello visivo eseguito. Σ era **0** dai numeri
(2261 · 1809 · 1979,1875 · 2034, il kit alla cifra); blocchi 8×8 **13,93 / 14,28 / 16,28 /
8,49 % → 13,41 / 8,14 / 8,87 / 8,49 %**, con le **200 altezze identiche alla cifra**
(555 590,4052, zero stantie e zero sbordi) dopo entrambe le correzioni. Nessuno dei due
difetti era di questa schermata: valgono per **tutte e cinque le Concept B** più `menu`.
Dettaglio in [`scratchpad/schermata-b01.md`](scratchpad/schermata-b01.md).

**Fatti del kit da non ri-derivare.** La `<picture>` dell'hero di `b01 b02 b03 b04 menu` ha
partizione **`xs | sm-md | lg`**: `limitless-xs-02` (767×270), **`limitless-sm-02`
(580×470)**, `limitless-02` (580×470). `b05` non è di quella famiglia: `promo-xs-01.jpg`
(767×271) a xs e `content-abstract-promo-01` (**940×471**) da sm. E `a01`–`a05` hanno un file
solo (`content-abstract-01`, nessun `<source>`), `a06` la partizione `xs | sm-md-lg`.

> **Due file con la STESSA scatola possono essere due fotografie diverse, e allora nessuna
> misura di geometria può vederlo.** `content-abstract-limitless-02` e `-sm-02` sono entrambi
> 580×470 e differiscono su `(10, 0, 457, 470)`. Figma dipingeva il primo a sm e md, dove il
> kit serve il secondo. Il controllo che discrimina è **campionare il reso** e confrontarlo
> coi due candidati: a sm il kit sta a 72,95 da `-sm-02` e 118,32 da `-02`, Figma
> esattamente al contrario. *Il valore assoluto del diff non dice niente (le PNG hanno alpha
> e il fondo compositato lo domina): dice tutto il suo ORDINE fra i due candidati.*

> **Il carrier di una banda è la main quando il set ha la variante di quella banda.**
> `hero/intro` ha `breakpoint = xs | sm | md | lg` distinti, quindi la partizione ci sta
> tutta: due scritture sulle main `sm` e `md` di `concept=b` sono arrivate a **24 frame su
> 24** senza un solo override e senza muovere un pixel.

> **La mezzaluna di `concept-b` a xs è LO STESSO blocco CSS di `concept-a.mode-promo`.**
> `core.css:13012-13039` elenca i due selettori insieme — `width:110%`, `height:100`,
> `border-radius:0 0 50% 50%`, ombre `−90px 56px` e `+180px 56px` — e **l'unica differenza è
> `bottom: 0` invece di `bottom: 24`**, che la regola successiva dà al solo `concept-a`.
> Quindi la sagoma calcolata per `a06` il 28/08 valeva già, non ricalcolata ma **traslata**:
> dipende solo da `W`, `Ws`, `RX`, `RY`, `ALT`, `DY`, e `YB` la sposta soltanto. *Quando due
> selettori condividono un blocco di dichiarazioni, condividono la forma: la domanda non è
> «come si modella» ma «quale delle due l'ha già modellata».*

> **Il difetto lo ha nominato il PROFILO, non l'estensione.** Figma una sagoma ce l'aveva —
> un'approssimazione 375×120 — e a occhio la fascia finiva curva in tutti e due i lati.
> Campionando il bordo inferiore a 13 colonne: arco profondo **28** contro i **34** del kit,
> e 3÷8px più in alto. Il modello ricalcolato riproduce il kit entro **1,13px su 13 colonne**,
> e dopo la scrittura il reso combacia **13 su 13 con |Δ| ≤ 1** — più **9 colonne su 9** su
> ciascuna delle altre quattro pagine b, che è la verifica gratuita di una correzione di
> famiglia.

> ⚠ **`x` e `y` di un figlio sono relativi al GENITORE, e sbagliarlo si legge come «il
> vettore non renderizza».** Ho scritto le coordinate assolute due volte di fila — sul frame
> e sul vettore dentro di lui — e il sintomo è stato che il bordo della fascia è diventato
> **piatto**: la sagoma esisteva, era bianca, era visibile, e stava 500px più giù. La
> diagnosi ovvia («il path non si applica», «il fill è sbagliato») manda a guardare i posti
> giusti per un difetto che non c'è. Il controllo costa una riga: rileggere `absoluteBoundingBox`
> del nodo scritto e confrontarlo col valore che si intendeva.

> ⚠ **Sesta volta che un predicato di selezione risponde «niente» senza fallire**: i
> marcatori di stato dei 50 gruppi stanno su nodi **FRAME**, non `GROUP`, e la passata di
> riallineamento ha riportato `cambi: []` con un'aria di «era già tutto a posto». La guardia
> che l'ha smascherata è il **conteggio per marcatore** confrontato con la tavola (40 ✅ ·
> 3 ✅⚠ · 6 ⬜ · 1 ✂): un elenco vuoto e un conteggio vuoto non sono la stessa cosa.

⚠ **Aperta per il giro di `b05`, con la misura**: quella pagina dipinge gli hash limitless su
tutte e quattro le bande e ha la scatola della foto a 580×470 dove il kit dà **938×470** (e
738,42×370 a sm, 764,16×270 a xs — altezza vincolata, larghezza in proporzione all'asset). Le
due schede promo sono già nella page `Asset`, quindi il *fill* si chiude al secondo gradino
della cascata; la **scatola no**: prova controllata su `b05 — md`,
`resizeWithoutConstraints(938, 470)` dà `err=nessuno` e rilettura **580** — il no-op
silenzioso della struttura interna di un'istanza. Il carrier naturale è un valore
`concept = b-promo` sul set, perché il kit marca `b05` **`concept-b mode-promo`**.

## `mode-promo` su concept-b non ha nessuna regola CSS (29/08, `b05` chiusa)

Ultima delle cinque Concept B, e quarantaquattresima schermata col cancello visivo eseguito:
**2039 · 1697 · 1919,1875 · 1946**, il kit alla cifra; blocchi 8×8
**12,87 / 7,98 / 9,00 / 8,18 %**; 200 altezze **555 590,4052**, zero stantie e zero sbordi.
Dettaglio in [`scratchpad/schermata-b05.md`](scratchpad/schermata-b05.md).

**Fatto del kit da non ri-derivare**: su `concept-b` la classe `mode-promo` **non ha nessuna
regola CSS** — le undici occorrenze in `core.css` sono tutte scopate a `concept-a`. La
differenza di scatola viene solo dal **rapporto d'aspetto dell'asset**
(`content-abstract-promo-01` 940×471 contro i 580×470 del limitless) dentro il modello di B:
altezza vincolata per banda (270 · 370 · 470), larghezza in proporzione. Foto misurate:
**764,16×270 @ −175,08** a xs, **738,42×370** a sm, **938×470** a md e lg. E il kit **centra**
l'`<img>` nel `.picture-wrap`: `(390 − 764,16)/2 = −187,08`.

> **Un vincolo `CENTER` conserva lo scostamento dal centro, non ricentra — quindi la
> correzione si calcola sulla main e si VERIFICA sull'istanza.** La main teneva `pic-holder`
> a −208 su una colonna da 351, cioè 1,42 fuori centro, e l'istanza rendeva −177 contro i
> −175,08 del kit. Messa al centro esatto (−206,58), l'istanza è uscita a **−175,58**: fra
> main e istanza c'è un arrotondamento che nessuna aritmetica prevede, e con −206,08 la foto
> esce esatta. *Il valore che si scrive non è quello che si vuole leggere.*

> **La variante che serviva era già esatta: non c'era niente da costruire, solo da montare.**
> I 14px di xs erano **due difetti in uno** — l'istanza di `.building-blocks/abstract-advantage`
> montava `breakpoint=lg` invece di `xs` (bottone 52 dove `.btn-responsive` a xs dà 36) *e*
> aveva `nota=false` mentre il kit la nota la rende a tutte e quattro le bande. La variante
> `template=base, breakpoint=xs` porta `nota` con `p=4/0` e `btn-container` con `p=24/16`:
> **22 + 76 = 98**, il kit alla cifra. *Prima di progettare un pezzo mancante, apri la
> variante: la differenza fra «modello incompleto» e «istanza montata sulla banda sbagliata»
> è tutto il lavoro.*

> ⚠ **Il modello di Figma DISTRIBUISCE i margini diversamente dal kit e i totali tornano lo
> stesso.** A sm il kit fa `8 + 18 + 24 + 52 + 0 = 102`, Figma `nota 34 (8+18+8) + btn-container
> 68 (24+36+8) = 102`. Confrontare i *pezzi* invece del totale accusa un modello sano — è la
> regola dei margini ripiegati nei padding, vista dal lato di chi verifica.

> **Residuo dichiarato, e costa zero pixel**: a lg — e solo a lg, dove il corpo passa a 24/36
> per il `pop` — il sottotitolo va a capo altrove. Scatola **558** in entrambi, Inter Regular
> 24/36 ls 0 in entrambi, stringa identica, **altezza identica (72, due righe)**: Chromium non
> spezza dentro `18cent/min/SMS.` e Figma spezza dopo la prima `/`. È la classe già dichiarata
> su `vol-01` — *a scatola identica il line-breaking non si riproduce.*

## `node.description` si ri-scappa a OGNI scrittura (29/08)

Scrivendo una descrizione, Figma **HTML-escapa** `&`, `<`, `>`, `'` e `"`; leggendola, li
restituisce escapati. Quindi ogni giro **leggi → modifica → riscrivi** aggiunge un livello, e
il testo degrada da solo: su `hero/intro` `<picture>` era diventato
**`&amp;amp;amp;amp;amp;lt;picture&amp;amp;amp;amp;amp;gt;`** — sei livelli, cioè sei
manutenzioni.

- **Censito: 98 descrizioni su 105** portano entità accumulate, fino a **4 livelli**.
- La forma **stabile** è un testo che non contiene nessuno dei cinque caratteri: si scioglie
  ripetendo `&amp;` → `&` finché non cambia più, si decodificano le entità, e si sostituisce
  ciò che resta con caratteri tipografici (`«picture»`, `’`, `”`) e con i simboli veri
  (`&euro;` → `€`), che è anche documentazione migliore.

> **È il gemello del difetto che nasce dal costruttore**: nello script non c'è nessuna riga
> che scrive `&amp;`, quindi rileggendo il proprio codice non si trova niente — si trova solo
> interrogando il nodo. E la firma è il **numero di livelli**: se sono più di uno, quella
> descrizione è stata riscritta da qualcuno che l'aveva letta.

## Due file omonimi in due cartelle, e la scheda lo dichiarava nella misura (29/08)

Rilievo dell'utente: *«su b04 il pattern non è quello»*. Vero — e la causa stava **nel
catalogo**, non nella pagina. Dettaglio in
[`scratchpad/schermata-b04.md`](scratchpad/schermata-b04.md).

`bg-pattern-abstract-02.png` esiste in **due** cartelle del kit e le due immagini non si
somigliano nemmeno: `assets-da/core/img/bg/` è 940×470 di **macchie organiche**,
`assets-da/publisher/img/prodotto/generic/` è 1880×940 di **frecce e trattini blu-grigi**.
Il CSS di `.picture-pattern` usa la prima; la scheda della page `Asset` aveva caricato la
seconda, e con lei le **nove varianti di `hero/intro`** che la portano come default.

> **È la regola del 20/08 — *il nome di un file non identifica un asset: la CARTELLA fa parte
> dell'identità* — vista dal lato del CATALOGO invece che del consumatore.** Lì un consumatore
> sbagliava asset; qui era la **scheda a non poter distinguere**, perché il suo nome la
> cartella non la diceva. Rinominata `core/img/bg/bg-pattern-abstract-02`: il percorso nel
> nome non è pedanteria, è ciò che rende la scheda falsificabile.

> **E la scheda dichiarava da sé di essere quella sbagliata: la didascalia diceva 1880×940**,
> cioè la misura del file `publisher`, mentre in `core/img/bg/` non esiste **nessun @2x**.
> *Un censimento delle schede fatto sulla sola MISURA dichiarata trova questa classe senza
> aprire un pixel* — sulle altre cinque `bg-pattern-abstract-*` le misure tornano, e l'unica
> ambigua per misura (`-01`, 940×470 in tutte e due le cartelle) si risolve al pixel:
> diff medio **1,56** contro il core e **10,83** contro il publisher.

> **Nessun cancello numerico poteva vederlo, e nemmeno il diff a blocchi**: 200 altezze
> identiche alla cifra prima e dopo, e a lg il diff è passato da **8,39 % a 8,39 %** perché
> la differenza cade dentro una regione che si legge già come antialiasing. L'ha nominata
> qualcuno che **guardava**, e la conferma è stata il `background-image` misurato dal DOM.

**Fatto del kit da non ri-derivare** (`core.css:8792-8800`): `.picture-pattern.pattern-02` è
`bg-pattern-abstract-02` e **solo** sotto `.mode-dark` diventa `-dark-02`. Le cinque pagine b:
`b01`/`b02`/`menu` sono `mode-dark` → dark-02; **`b04` è `mode-light`** → `-02`; `b03` porta
`pattern-03` (che non ha una variante scura); `b05` ha il nodo commentato via.

> ⚠ La correzione va sulla **main**: le nove varianti lo portavano come default e `b04` non lo
> sovrascriveva, quindi ha seguito da sé su tutte e quattro le bande, mentre `b01`, `b02` e
> `b03` non si sono mosse — il loro pattern è un **override d'istanza**. *Prima di ridipingere
> N istanze, guarda quante lo prendono dal main: qui erano tutte e quattro con una scrittura
> sola.*

> ⚠ `upload_assets` ha posato l'immagine su un frame **400×300 di una page «Cover»** invece
> che sul nodo chiesto: si legge l'`imageHash` dalla risposta, lo si scrive a mano nei `fills`
> e **si rimuove il nodo posato**, perché la risposta dice `success` in entrambi i casi.


## Due istanze della stessa main con `rb` diverso: il ritaglio si vede senza il kit (02/09)

Chiuso il commento «ombra croppata». Il kit da' alla `.slick-list` un box di
**contenuto + 36** — 18 di gioco per lato, costante alle quattro bande — perche' somma il
`padding: 8px 6px 15px 6px` col `margin: -8px -6px` (`core.css:12694`) e il padding 12
della `.col`. In Figma convivevano **quattro forme e una sola era quella**: `myposte` 18,
`brand` 12, `home` 0, `a02`/`scheda-default` 0 a sinistra e 18 a destra. Dettaglio in
[`scratchpad/piste-caroselli.md`](scratchpad/piste-caroselli.md).

> **Il rilevatore e' `absoluteRenderBounds` della prima card contro quello della seconda.**
> Due istanze della stessa main, nella stessa riga, box 298 tutte e due: la prima rendeva
> **316** e la seconda **330**. L'ombra e' 16 per lato; la prima ne rendeva 9, cioe' 7
> rasati dal bordo del ritaglio. La differenza *e'* il taglio, e si legge senza aprire il
> kit — che e' servito solo a dire **quanto** gioco serve.

> **Il predicato non discrimina a xs, e ha ragione lui.** Li' il `rb` della prima card
> coincide con la sua larghezza: il kit a xs l'ombra la toglie
> (`.panel-cards:not(.panel-cards-basic)` → `box-shadow: none` + bordo, `core.css:13160`),
> e la seconda card e' tagliata **per contratto** — a xs si vede una card e uno spicchio.
> Cinque «difetti» su diciotto che non lo sono: *un predicato che accusa dove il kit e'
> d'accordo con se stesso va letto, non eseguito.*

> **Il portatore di un margine negativo e' il CENTRAGGIO del genitore, non una
> coordinata.** Genitore auto-layout verticale a `counterAxisAlignItems: 'CENTER'` piu' la
> pista `FIXED` a `genW + 36`: la `x` esce **-18 da se'**, a ogni banda, senza un valore
> per modo. Le card passano da `x=0` a `x=18` dentro la pista e restano **alla stessa
> posizione assoluta**: cambia solo il rettangolo di ritaglio, e infatti le quattro parti
> del cancello sono identiche alla cifra. Ricetta, nell'ordine: genitore a `CENTER` →
> `minWidth`/`maxWidth` a `null` (su `brand` c'era il morsetto 964/964) → `FIXED` →
> `resize(genW+36, h)` → ripristino di `layoutSizingVertical` (⚠ `resize` congela il modo)
> → `padX 18/18` → `clipsContent = true`.

> **Il nome dichiarava una misura falsa, ed e' per questo che nessuno l'ha piu' messa in
> discussione.** Su `brand` i quattro nodi si chiamavano «pista = scatola del `.container`,
> non il contenuto»: una derivazione **fermata a meta'** — la `.row` e' contenuto+24, ma la
> `.slick-list` ci aggiunge il proprio `margin: 0 -6`. Il nome registrava il ragionamento
> di chi l'aveva scritto, e chi verifica eredita l'errore. Trentotto nodi portano ora lo
> stesso nome, con la scomposizione dei 18 e l'ancora.

⚠ **Il verticale resta aperto, con la misura**: il netto del kit e' **0 sopra / 7 sotto**,
e in Figma convivono `0/7` (giusto), `8/15` (+16, su `myposte` e `home`) e `0/0` (-7, su
`brand`). **Non e' un difetto di totale ma di distribuzione** — ogni consumatore ha
compensato nel proprio genitore e i totali tornano, sono tutte schermate a Σ 0 — quindi si
fa per schermata con la scomposizione, non in blocco. E porta con se' una tensione da
dichiarare: il **border box** della `.slick-list` e' `traccia + 23` (e' quello a
ritagliare, 8 sopra e 15 sotto) mentre lo **spazio occupato nel flusso** e' `traccia + 7`,
e in Figma un nodo solo non puo' essere tutti e due.

## Le entita' nelle descrizioni sono tornate, e il rimedio non era la passata (02/09)

`node.description` **ri-scappa** `&`, `<`, `>`, `'` e `"` a ogni scrittura, e li restituisce
scappati in lettura: ogni giro leggi → modifica → riscrivi aggiunge un livello. Il 29/08 ne
avevo sciolte 98 su 105; oggi sono **222 su 254**, fino a **sette livelli** — cioe' la classe
non e' solo tornata, e' peggiorata. Sciolte in forma stabile: **222 → 2**.

> **Una passata non chiude una classe che si rigenera a ogni scrittura: chiude solo le
> occorrenze di quel giorno.** Il 29/08 avevo scritto che «la forma stabile e' un testo che non
> contiene nessuno dei cinque caratteri» — la regola c'era, e ogni descrizione scritta dopo
> l'ha ignorata, perche' una regola in un diario non ferma nessuno. La forma stabile va usata
> **mentre si scrive**: `«picture»` invece di `<picture>`, `’` invece di `'`, `”` invece di
> `"`, `€` invece di `&euro;`. Sono anche piu' leggibili, il che e' la ragione per cui la
> convenzione regge senza doverla ricordare.

> **Il censimento e' di due righe e va rifatto dopo ogni giro che tocca le descrizioni**:
> `/&(amp|lt|gt|quot|#\d+|apos);/` su `description`, e il **numero di livelli** (quante volte
> si scioglie `&amp;` prima che smetta di cambiare) dice quante volte quella descrizione e'
> stata riscritta da chi l'aveva letta.

> ⚠ **La `&` si lascia stare, ed e' una scelta.** Le uniche tre occorrenze non-entita' sono in
> una query string (`&c=teconsent&language=it` su `.atom/cookie-banner`) e in «drag&drop»:
> sostituirla con `e` falsificherebbe una URL. Quelle due degradano di **un** livello alla
> prossima riscrittura, non accumulano, e valgono meno di un dato falso.

⚠ **Settimo tetto di profondita' che risponde «niente» senza fallire.** Un censimento delle
famiglie per page con `d > 6` ha riportato **zero** su Action, Card e Feedback: i set stanno
piu' a fondo (su `Card` fino a 9). Il confine giusto non e' la profondita' ma il **TIPO** — ci
si ferma su `COMPONENT_SET`/`COMPONENT`, e allora il tetto non serve. Col predicato giusto la
libreria conta **215 famiglie**: Section 46 · Card 36 · Navigation 33 · Containment 29 ·
Input 21 · Feedback 14 · Action 12 · Data display 11 · Layout 7 · Overlay 4 · Extra 2.

## L'involucro «puro» che era il portatore per-consumatore (02/09)

Giro di raffinamento dei componenti (direttiva utente: *«no annidamenti inutili — ad es. ci
sono spesso degli slot che hanno un padre inutile»*). Il censimento su 11 page di libreria
ha trovato **un solo** caso vero: su `hero-intro`, 18 varianti, lo SLOT `Advantage` dentro un
FRAME senza fill, senza stroke, senza padding, senza gap, senza legami, senza morsetti, senza
`componentPropertyReferences` e con **un solo figlio**. Rimosso, le 18 varianti sono rimaste
identiche al pixel — e il gate delle 204 altezze ha detto **+168 su 16 righe**. Diario, tabella
delle cause e chiusura in
[`scratchpad/involucro-slot-hero-intro.md`](scratchpad/involucro-slot-hero-intro.md).

> **Un involucro puro sul MAIN può essere il portatore di un valore PER CONSUMATORE, e la
> purezza del main non dice niente sull'uso.** `.abstract-advantage` **non ha padding proprio
> nel kit** — è scritto qui da settimane — e lo spazio glielo dà l'utility di pagina (`pt-3`
> su dieci pagine, `pt-2 pt-sm-3` su due, niente su quattro). Quindi quel nodo era a zero sul
> main *giustamente*, e portava il padding come override su ogni istanza. Il predicato che
> decide non è «questo nodo porta qualcosa?» ma «**questo nodo porta qualcosa su una qualunque
> delle sue istanze?**» — cioè `instance.overrides` su ogni consumatore, che è il censimento
> che questo progetto mette già prima di ogni scrittura su una main, e che qui ho saltato.

> **Un controllo positivo prova ciò che contiene.** La prova l'avevo fatta — main finto,
> istanza, contenuto autorato nello slot, spostamento, rilettura in chiamata pulita: verde. E
> inutile, perché aveva **un consumatore solo e nessun override sul nodo da rimuovere**, cioè
> non conteneva né il meccanismo che si è rotto né quello che ha rigenerato la property. Se il
> caso reale ha N consumatori con override e M varianti sorelle, il controllo deve avere N>1 e
> M>1.

> **Spostare uno SLOT fra genitori dentro un COMPONENT_SET rigenera l'identità della
> property.** Cinque varianti su diciotto hanno preso `Advantage2`…`Advantage6`: la prima
> processata si ri-aggancia, le altre no. Ripristinando l'involucro le dodici che l'avevano
> conservata si sono ri-agganciate.

> ⚠ **E il ripristino non ripristina: su una main con consumatori, una rimozione di nodo non
> ha un undo.** Il nodo nuovo ha un id nuovo e gli override d'istanza che vivevano sul vecchio
> sono persi — il gate dopo il ripristino era **identico** a quello dopo la rimozione. Ciò che
> resta è ricostruire i valori **dal kit**, che almeno li porta al tier giusto: qui il padding
> è tornato **legato** a `utility/spacing/3` e `utility/spacing/2-sm-3`, col nome del nodo che
> dichiara l'utility e il divieto di rimuoverlo — meglio dell'override muto di prima.

**Il resto del censimento, che serve al prossimo giro.** Gli altri 509 SLOT della libreria non
sono in questa classe, e il predicato lo dice: quando il genitore è un'**INSTANCE** lo slot è
quello della sua main (niente da rimuovere), quando è un **COMPONENT** è già figlio diretto
della variante. Restano **192 catene di FRAME monofiglio puri**, che si dividono in tre
famiglie: **meccanismi dichiarati** (i `binario` delle bolle, i `pic-holder`/`circle-holder`/
`shift` dell'hero, i portatori di vettore, il `::after flow anchor`) che stanno lì per una
ragione scritta nel nome; **ridondanza vera** (~40 frame `Heading N`/`p`/`title`/`col`/`row`
attorno a un solo TEXT); e **casi ambigui** dove l'involucro ha un sizing diverso dal figlio.
Prima di toccarne uno, va misurato che cosa portano le sue **istanze**.

### L'ultima riga si è chiusa contraddicendo la mia stessa diagnosi (02/09)

Delle 16 righe rotte dall'errore, 15 erano tornate al kit e la sedicesima — `a06 — xs`, **−4** —
l'avevo archiviata come «residuo dichiarato», scrivendo che il padding era quello *misurato* e
che il `price-info` di `a06` misura 24 dove il gemello di `a01` ne fa 28. Rimisurata sul kit:
la cella `.advantage-detail-spec py-1` è **134** a 414 con padding `4/0/4/0` e contenuto
**126**, di cui `price-info` **24** — cioè il padding era giusto e il numero che citavo come
anomalia era il valore del kit. A divergere erano i **testi**: i quattro nodi del prezzo
portavano i **default del set** e `Info` aveva interlinea **20** invece di 24. Copiati testi e
stili dalla banda `md`, la pagina esce **2335** e il gate torna a **559 878,4052** — quattro
parti identiche alla cifra.

> **Una diagnosi che nomina numeri veri e ne trae una conclusione falsa è più pericolosa di un
> residuo senza causa, perché nessuno la riapre.** «Il padding è quello misurato» chiudeva la
> voce; i 4px non stavano nella scatola ma nell'**interlinea di un testo che non era nemmeno
> quello del kit**. Il controllo che la smentisce non è rileggere la nota: è **scomporre la
> cella contro il kit voce per voce**, e le quattro voci tornano solo con le stringhe giuste.

> **E il gemello sano stava nella stessa schermata**: `sm`, `md` e `lg` di `a06` avevano i testi
> del kit, solo `xs` no. *L'incoerenza fra bande della stessa pagina è il rilevatore che non
> chiede il kit* — l'avevo davanti e ho cercato la causa nella geometria.

### Quando un involucro è ridondante, e quando nomina un elemento del kit

Chiusa la classe con **47 involucri sciolti e zero pixel mossi** (204 altezze identiche alla
cifra su tutte e quattro le parti). Il criterio non è la purezza del nodo — quella l'hanno
tutti e 108 i candidati — ma **se padre e figlio modellano lo STESSO elemento**:

- **si scioglie** un FRAME `Heading N` / `p` / `title` / `Container` attorno a un solo TEXT:
  in Figma il TEXT *è* quell'elemento, e il frame è il suo doppione. Il TEXT eredita il nome,
  che è ciò che porta l'ancora (`card-default-call` ×16, `card-picture-mosaic` e `-stretch`
  ×8, `card-wizard` ×4, `cosa-ti-serve` ×4, `media-wizard` ×4, `hero-homepage-slide` ×5,
  `.advantage-detail-spec-container` ×2, e altri quattro singoli);
- **non si scioglie** un involucro che nomina un **altro** elemento del kit — `row` che
  contiene una `col`, `panel-collapse` che contiene un `panel-body`, la cella che contiene
  l'istanza del suo contenuto: lì il livello in più *è* la griglia Bootstrap o la struttura
  del componente, e toglierlo perde informazione anche se in Figma non porta valori;
- **non si scioglie** dove il sizing di padre e figlio diverge (`HUG/FILL` su `FIXED/FIXED`,
  `FILL/FILL` su `FILL/HUG`): il figlio erediterebbe uno stiramento che prima non aveva.

> **Il predicato che autorizza la rimozione è sulle ISTANZE, e va scritto per campi.** Sui 108
> candidati, 90 hanno override — ma **88 sono solo `itemSpacing` + `primaryAxisSizingMode`**,
> cioè il rumore della perturbazione del 02/09 (*«la leva puntata sull'albero»*), che su un
> frame monofiglio puro non porta niente. Gli override **veri** sono **due**, tutti e due
> `visible` su `card-detailed-bg`. Un censimento che conta gli override senza guardarne i
> campi vieta 90 rimozioni su 90; uno che li guarda ne vieta 2.

> ⚠ E l'esecuzione va a **lotti con il gate in mezzo**, non in blocco: il primo lotto è la
> prova che il predicato regge sul file vero, e costa una misura.

## 38 componenti scollegati, ricomposti (02/09)

Seconda metà della direttiva sul raffinamento (*«componentizzazione delle strutture ripetute
in modo flessibile»*). Il censimento delle **firme strutturali** dei sottoalberi autorati
dentro i componenti dà 499 firme, **25 condivise fra due o più famiglie** — e le prime due,
con 8 famiglie e 95+81 occorrenze, sono `F:wrap(I:icona, T:label)` con e senza `E:motion`:
**l'anatomia interna di un bottone**, autorata a mano dentro famiglie che dovrebbero
istanziarlo. Diario in
[`scratchpad/componenti-scollegati.md`](scratchpad/componenti-scollegati.md).

> **Il predicato che isola la classe non è la firma, è il NOME: un FRAME grezzo che si chiama
> come un componente.** Su 11 page: **59 nodi in 11 famiglie**. Che siano istanze **scollegate**
> lo dicono due prove indipendenti — hanno l'anatomia completa (`wrap` raggio 999, `motion ·
> ripple`, `focus-ring`) e portano i nomi che i set avevano **prima della rinomina**
> (`button/default/on-light`, `link/default`, `button/download`), nomi che nel file non
> esistono più; e gli id sono un blocco contiguo, cioè un evento unico.

> **La variante si sceglie dalla VERNICE misurata, non dal nome.** `button/default/on-light`
> nasconde due varianti: nel `modal` i «Close» hanno fill `#ffffff` + stroke `#0047bb` →
> `secondary`, i «Save changes» fill `#0047bb` → `primary`; e la taglia la dà l'altezza (52 =
> `default`, 36 = `xs`). **38 ricomposti, gate identico alla cifra a ogni lotto.**

> **L'istanza rende la misura giusta solo se il grezzo modellava davvero quel componente — e
> il discriminante è la scatola.** I sei `link/default` di `card-default-icon` sono 190×**30**
> e l'istanza ne dà 142×**24**: non sono link, sono **titoli-link** (`<a>` dentro
> `<h3 class="cards-text-heading">`, ancora che `building-block-link` non copre). 24 è la
> scatola del link, 30 quella del titolo; chi li ha scollegati lo ha fatto per la tipografia.
> Restano grezzi finché la voce aperta non si chiude con la variante che manca.

⚠ Tre trappole: **`insertChild` dentro un COMPONENT rigenera gli id dei nodi vicini**, quindi
una lista raccolta prima delle scritture si invalida a metà passata — si ri-censisce per
nome; **`getNodeByIdAsync` su un nodo invalidato non solleva, solleva il primo accesso a un
suo CAMPO**, e l'errore nomina un figlio invece della radice; **`createInstance()` nasce alla
larghezza della variante e `layoutSizingHorizontal` copiato dal grezzo la congela lì** —
portate a `HUG`, le quattro istanze escono a **238**, la larghezza del grezzo alla cifra, che
è anche la prova che la ricomposizione è fedele.

## `navbar-object`: da 0 a 480 consumatori, e il padding che dipende dal figlio (02/09)

Ciclo per famiglia dentro il giro di raffinamento. La famiglia era stata costruita il 26/08
misurandone gli stati e da allora aveva **zero istanze**: gli undici bottoni dell'header
erano frame grezzi. Cancello: **204 altezze identiche riga per riga al baseline**
(559 878,4052), zero stantie e zero sbordi — le righe dell'header hanno altezza fissa,
quindi il gate qui è cieco e la verifica vera è il confronto delle **x** col DOM. Dettaglio
in [`scratchpad/famiglia-navbar-object.md`](scratchpad/famiglia-navbar-object.md).

> **Un censimento «per nome di componente» misura i nomi di OGGI.** Il giro del 02/09 ne
> aveva trovati 7; ne mancavano **4**, battezzati `navbar/object`, cioè col nome che il set
> aveva **prima della rinomina**. Il predicato smette di vederli senza fallire. Ogni rinomina
> di famiglia lascia dietro i grezzi col nome vecchio: si cercano anche i nomi storici — che
> il diario conserva — oppure la **firma strutturale**, che una rinomina non tocca.

> **Le posizioni rese combaciavano già col kit prima del giro**: era un difetto di **modello**,
> non di resa. Il valore non è un pixel spostato, è che una correzione alla famiglia adesso
> arriva a tutti e undici — e che i bottoni dell'header hanno finalmente gli stati e
> l'anello di fuoco che la famiglia porta.

**Fatti del kit da non ri-derivare** (DOM, `home` · `form-01` · `myposte-index` · `vol-01` a
414·768·1024·1334). `.navbar-object` ha `padding: 6px` (`core.css:8523`) e `6px 10px`
**solo se non contiene `.icon-round`** (`:8533`, `:not(:has())`) — cioè la radice non ha un
padding proprio, ce l'ha in funzione del figlio. Da qui l'asse `icona`:
`plain` (radice 6/10, icona 24×32 con `margin: 4px 0` da `:8537`) · `round`
(6/6, cerchio 32 giallo, `:7811` e `:7850`) · `round-menu` (come round più
`.icon-round-xs-trasparent` `:12734` e `.navbar-object-mainmenu span.icon` `:12721`, che a xs
dà `width:auto; padding:.25rem 0`). Misure: menu **36×44** a xs e **95,48×44** da sm; lente
**47,98×47**; assistenza slim 44×44 a xs·sm e **137,38×44** da md; assistenza loggata 44×44
fino a md e **137,38×44** a lg; bacheca **44×44** sempre; «Vai a Poste.it» **128,22×24** da sm
e 0×0 a xs — ed è `a.btn.btn-xs.btn-default.btn-link.m-0`, non un `.navbar-object`.

> **`round-menu` non chiede una variante per banda: due variabili per modo bastano.**
> `component/header/menu-icon/bg` (trasparente xs / giallo sm+, esisteva) sul fill e
> `component/header/menu-icon/padding-x` (0 xs / 4 sm+, creata qui) sul padding orizzontale —
> col cerchio in `HUG` la larghezza esce 24 a xs e 32 da sm da sé. Così il menu passa da
> **due nodi** (`collapsed` + `extended` accesi da due booleani) a **una istanza**, con
> `Has Label` legato per alias a `component/header/main/show-label-menu`.

> **Prima di sciogliere un involucro si guardano TUTTE E TRE le cose che può portare**: valori
> propri, override delle sue istanze, e `componentPropertyReferences`. `hamburger` era puro nei
> primi due e portava il terzo (`{visible: 'show-menu'}`) — sciolto spostando il riferimento
> sull'istanza. È il complemento dell'involucro di `hero-intro`, dove il portatore era invece
> un valore per consumatore.

> **La firma che distingue un override da una scatola stantia è che il ricalcolo non lo
> scioglie.** Il `right` della barra loggata restava a gap 16 (il kit dà **8**, più i 4 di
> `.ms-1` sul profilo) dopo una camminata completa su 12 227 nodi: erano **24 override di
> `itemSpacing`**, il residuo della perturbazione del 02/09. Si tolgono scrivendo *il valore
> della main* sull'istanza — azzerare non toglie l'override, lo crea. *Se il ricalcolo non
> basta, non era stantia.*

> **Modellare la resa di un difetto lo rende permanente; ignorarla rompe la fedeltà.** La
> stessa classe rende diversa su `<a>` e su `<button>` (`CENSIMENTO.md` §28: display block
> contro flex, altezza 47 contro 44, e lo spazio bianco del markup che diventa ~4px veri). Le
> varianti modellano la resa del `<button>`, che è quella voluta, e le due deviazioni — lente
> `paddingRight 9,98`, chiudi `padding 6/6` — stanno come **override dichiarati nel nome del
> nodo**, col difetto nell'archivio delle segnalazioni.

⚠ **Aperte**: `Is Link` non è fra le property di `building-block-link` (la nota del 28/08 la
dava ripristinata) — da riverificare col gate Code Connect, che quella property la legge; e
`component/header/main/show-{collapsed,extended}-menu` non pilotano più il menu, da censire
prima di ritirarle.

## Una property non visiva sopravvive solo se la sua ragione è scritta (02/09)

`Is Link` — la BOOLEAN che decide `<a href>` contro `<button type="button">`, costruita il
05/08 su otto set con la misura che la giustifica (22 combinazioni di classe su 23 rendono
identiche sui due tag) — **non era dichiarata da nessuna delle dieci famiglie della page
Action**, mentre **cinque template Code Connect la leggono**. Ripristinata su tutti e cinque
(`building-block-link`, `-button-default`, `-button-default-on-intro`, `-button-icon`,
`-button-solid`), gate a **559 878,4052**, invariato.

> **Il difetto è silenzioso perché il markup resta valido.** `getBoolean` su una property non
> dichiarata torna `undefined`, che è falsy: i cinque template emettevano **sempre
> `<button>`** dove il default è `<a>` e il kit ha 50 `<a>` contro 22 `<button>`. Nessun
> errore, nessuna differenza di resa in Figma, e nessun gate se ne accorge finché il dump
> delle property è vecchio. È la firma già pagata il 28/08 con `Full Width At Xs`.

> **La causa più probabile è un censimento delle property orfane, cioè uno strumento di
> questo stesso file.** `Is Link` è non visiva *per disegno* — nessun nodo la referenzia,
> perché a leggerla è solo Code Connect — quindi ogni predicato «dichiarata e mai
> referenziata» la trova e la propone per la cancellazione, con la stessa forma delle sette
> orfane vere già chiuse qui. La difesa non è ricordarsene: è **la ragione nella descrizione
> del set**, che è l'unico posto dove il prossimo censimento la legge prima di cancellare.
> Corollario per il predicato: «nessun nodo la referenzia» non è la definizione di orfana —
> la definizione è «nessuno la legge», e un lettore può stare fuori da Figma.

## Il titolo-link è un'altra famiglia, e lo dice il corpo del testo (02/09)

Chiusa la seconda coda del giro sui componenti scollegati: **59 grezzi → 0**. I sette
titoli-link di `card-default-icon` e `card-reactive` erano `link/default` **staccati per
cambiare la tipografia**, ed è quello il sintomo del componente mancante. Costruito
`building-block-title-link` (`18625:592`), clone di `building-block-link` ritipizzato.
Dettaglio in [`scratchpad/componenti-scollegati.md`](scratchpad/componenti-scollegati.md).

| | `building-block-link` | `building-block-title-link` |
|---|---|---|
| ancora | `.btn.btn-link` (`core.css:10322`) | `a` dentro `h3.cards-text-heading` |
| corpo · scatola | 16/24 · 24 | **20/30 Semi Bold · 30** |

> **Il corpo non viene da una classe della card.** `.panel-cards .cards-text-heading`
> (`core.css:9073`) dichiara solo `margin-top: 0` e `color: inherit`: il 20/30 è la regola
> base di `h3`, il blu la regola generica `a`, l'hover `a:hover`. Due ancore diverse danno
> due famiglie e non un asse `size` sulla stessa: il markup emesso è un altro, e vale **solo
> dentro** l'`h3` — che è la stessa forma della nota «il markup vale solo dentro
> `#content-navbar`» del template di `navbar-object`.

> ⚠ **La propagazione dello stile fra varianti sorelle NON è universale — e qui non
> avviene.** Su `link/default` una `setTextStyleIdAsync` su un'etichetta cambiava tutte e
> sei, e per quello l'underline di hover era stata dichiarata non scrivibile. Sul clone,
> scrivendo `heading/small` su tutte e sei e poi `heading/small-hover` sulle due hover,
> ognuna tiene il proprio stile. *La regola «va provata per famiglia» era già scritta, ed è
> l'unica ragione per cui questo stato è modellabile.*

> **`heading/small-hover` esisteva già, con zero consumatori** (20/30 Semi Bold, `UNDERLINE`):
> qualcuno aveva misurato lo stato del titolo-link e creato lo stile senza che ci fosse una
> famiglia da vestirci. *Prima di modellare un ruolo, chiedi chi lo porta già* — qui il pezzo
> mancante non era lo stile, era il componente.

> **Il predicato di un censimento di grezzi va tenuto stretto, e i due allargamenti provati
> lo dimostrano.** «Nome uguale a un componente vivo» dà **33** falsi positivi (esistono
> componenti chiamati `list`, `footer`, `steps`); «porta `focus-ring` o `motion · ripple`» ne
> dà **89**, perché quella è l'anatomia delle varianti dei bottoni stessi. Quello che
> discrimina è il **nome nello schema vecchio con lo slash**: un frame chiamato così è
> un'istanza scollegata prima della rinomina, un frame chiamato `footer` è un frame chiamato
> footer.

Il template `code-connect/action/title-link.figma.ts` e i due delle card che cercavano il
titolo (`card-simple-icon`, `card-reactive-default`) ora risolvono `title-link`. Il primo
dichiarava il difetto per esteso — *«il nodo è un FRAME staccato, quindi
`findConnectedInstance` non lo trova … se e quando tornerà a essere un'istanza»*: è tornato.
Gate 204 altezze **559 878,4052**, identico riga per riga.

⚠ **Aperta**: `component/header/main/show-{collapsed,extended}-menu` sono a zero consumatori
sui tre carrier di Navigation dopo che il menu è diventato una istanza sola, ma la
cancellazione chiede il censimento su **tutte** le page — non eseguito.

## Il guscio vuoto col nome di un componente (03/09)

Rilievo dell'utente: *«problemi su myposte index, prendi appuntamento, e sulle
trendy della hp»*. Tutte e tre la stessa classe — un **FRAME senza figli che
porta il nome di un componente vivo**, alla scatola esatta della card — e la
misura ne ha trovata una quarta (`scheda-default`). Sono **37**, con gli id in un
blocco contiguo: un evento unico, non un accumulo. Ricomposte 24 (home 8, index
12, appuntamenti-home 4), **gate identico alla cifra su tutte e quattro le parti**
(559 878,4052). Dettaglio in
[`scratchpad/gusci-vuoti/RAPPORTO.md`](scratchpad/gusci-vuoti/RAPPORTO.md).

> **È l'alibi perfetto in forma pura: il contenitore non è congelato al totale
> giusto, *è* il totale giusto.** Su `home` i gusci misurano
> 390×518,62 · 348×525,54 · 458×545,69 · 558×620 contro i 518,61 · 525,53 ·
> 545,69 · 620 del kit. Nessuna delle tre misure del ciclo poteva vederli: le
> altezze tornano, le fasce non li toccano, il diff a blocchi vede una card che
> manca come una regione di antialiasing in meno.

> **Nessuno dei due censimenti che avrebbero dovuto trovarli poteva.** Quello dei
> gusci vuoti (26/08) chiede «senza fill» e le otto trendy il fondo della card ce
> l'hanno; quello dei componenti scollegati (02/09) guardava le **page di
> libreria**. *Quando una classe chiusa ricompare, il sospettato è il predicato
> che l'ha chiusa* — e qui i predicati erano due, e sbagliavano in due modi
> diversi. Il predicato che li trova è il terzo: **FRAME senza figli col nome di
> un componente vivo**.

> ⚠ **E dieci portano il nome nello schema VECCHIO, con lo slash** (`bg/stretch`,
> `button-group/default`, `button/text/default`): nomi che nel file non esistono
> più, quindi il predicato non li vede. Su `scheda-default` il censimento dava 3
> bande su 4 — la quarta era lì col nome di prima. *Un censimento per nome misura
> i nomi di oggi; i nomi storici stanno nel diario, e vanno cercati anche quelli.*

> **L'altezza esce da sé, e vale più del gate.** Non è stato scritto un solo
> numero: `HUG` verticale sull'istanza produce 620 a lg, 545,69 a md, 525,54 a sm.
> Un totale si azzecca col valore sbagliato; tre altezze naturali diverse per
> banda no.

> **La variante `breakpoint` si sceglie dalla BANDA DEL FRAME, non dalla larghezza
> della card.** A lg la card del carosello di `index` è larga 558 e la variante
> `lg` del main 1135: a divergere è il contenitore. Quello che le varianti portano
> è il **padding-right, cioè la banda dell'immagine**, e quello sì cambia col
> breakpoint (240 a sm e lg, **180** a md sulla stretch).

> **Il +24 della prima lettura era CONTENUTO.** Appena create, le `bg-config-01`
> uscivano 208 a lg contro i 184 del kit: il paragrafo di default va su tre righe
> invece di due. Scritto il testo, l'altezza è scesa da sé. *Prima di ritarare una
> scatola appena ricomposta, mettici dentro il contenuto vero.*

> **In tutte e sedici lo slot `Bottoni` conteneva DUE bottoni**, uno il default
> mai autorato — quarta occorrenza della firma, dopo `Card/picture` (che lo
> sovrascrive) e `simple/default` (che lo subisce).

⚠ Difetto del kit registrato di passaggio (`CENSIMENTO.md` **29**):
`cards-trendy-03.html` scrive `Pu&egrave;` dove serve `Pu&ograve;` — riprodotto
per fedeltà.

## Le icone nere: il difetto era nei main, e il predicato deve filtrare sulla RESA (03/09)

Terza segnalazione dello stesso rilievo. Censimento dei `VECTOR` sui 204 frame in
due popolazioni: nero puro senza legame, e legato a **`🎨 Illu_Cross/Nero`**
(`#1a1a1a`, la variabile della library illustrazioni).

> **Filtrando su ciò che RENDE davvero — nodo e antenati visibili — i neri puri
> scendono da 28 a UNO.** Gli altri 27 stanno dentro l'icona segnaposto di
> `link-lever`, dove `icon-wrap` è spento e cablato a `Has icon` (default
> `false`) — e nel kit `.link-lever` **in produzione non ha nessuna icona**:
> l'icona esiste solo nella galleria. *Un predicato che non filtra sulla resa
> conta il materiale morto insieme a quello vivo.*

> **Il difetto vero era nei MAIN**: ~85 vettori su 20 famiglie legavano il colore
> che l'icona remota si porta invece del token di ruolo. Correggendo il main, ogni
> istanza che non lo sovrascrive segue — *source before instances*, e il conto
> passa da centinaia di istanze a 55 nodi.

**La ricetta viene dal kit e non si inventa**: `a svg { fill: #0047bb; color:
#0047bb }` (`core.css:149`), più `.icon.icon-black svg` → `#1a1c1e` e
`.icon.icon-blue svg` → `#0047bb`. Cioè **l'svg segue `currentColor`**: in Figma
l'icona prende il token **gemello** di quello del testo che le sta accanto
(`label/enabled` → `icon/enabled`, `label-on-fill` → `icon-on-fill`, `interaction/
label` → `interaction/icon`, `text` → `interaction/icon`).

> ⚠ **Ma il kit rende davvero nere alcune icone, e la ricetta non vale ovunque.**
> `.icon.icon-round` delle card service non è né `.icon-black` né dentro un `<a>`:
> cade sul nero dell'user agent, che è il **difetto del kit n. 27** già
> registrato. Il residuo sono le icone **scambiate** dal consumatore, dove il
> componente remoto nuovo arriva col proprio colore e il legame del main non lo
> raggiunge — il nodo è un altro.

## I commenti dicono una cosa sola, e un pin lo dichiara (03/09)

**145 radici aperte su 504, 70 scritte oggi**, e raggruppate per testo sono tre:
«sfondo» ~40 · «tagliato» 12 · «collocare / dovrebbero essere in layout» 7. Uno
dei pin lo scrive: **«sfondo (vale ovunque)»**.

> **Quaranta commenti che dicono la stessa parola non sono quaranta lavori: sono
> una decisione presa una volta.** Il valore del raggruppamento per testo non è
> l'ordinamento, è che riduce una coda di 145 voci a **tre domande**.

Proiettati, i pin cadono sul **contenitore del campione** (`col` figlio di
`corpo`, la struttura dei cartigli di libreria). Censimento su dieci page: **416
contenitori, 395 ritagliano, 404 senza fondo, 44 campioni in cui non dipinge
nulla**; per fondo del campione **347 trasparenti e 58 bianchi**.

> **Il trasparente è la norma, non l'eccezione — l'82 %.** Ed è corretto: un
> bottone dipinge dentro, il suo frame radice no. Quello che manca non è un fondo
> *al componente*, è un **piano di appoggio** che dica dove comincia e finisce.

Proposta e prova in
[`scratchpad/gusci-vuoti/STUDIO-sample-tray.md`](scratchpad/gusci-vuoti/STUDIO-sample-tray.md):
sample tray a **scacchiera** 16×16 in `TILE` + bordo 1px tratteggiato + padding 16 +
`clipsContent: false`. La scacchiera risponde da sé a «è bianco o trasparente?»
— la domanda scritta due volte nei commenti — e togliere il ritaglio chiude i
«tagliato» senza toccare una misura.

## Il sample tray, e tre correzioni al predicato che l'ha applicato (03/09)

**210 sample tray su 11 page di libreria** — bianco `sample/surface` + tratteggio 1px
`sample/border`, `clipsContent: false` — e il cancello delle 204 altezze
**identico alla cifra su tutte e quattro le parti** (559 878,4052). Dettaglio in
[`scratchpad/gusci-vuoti/STUDIO-sample-tray.md`](scratchpad/gusci-vuoti/STUDIO-sample-tray.md).

> **Il predicato onesto di «componente invisibile» e' la RESA, non la vernice
> dichiarata.** Il primo guardava `dipinge(camp)` e i suoi figli **diretti**: su un
> campione fatto di frame di raggruppamento (`bg` › `stretch` › le card) nessuno dei
> due livelli dipinge, e la scacchiera finiva sotto card bianche visibilissime. Con
> `absoluteRenderBounds === null` — nel raster non arriva un solo pixel — le 44
> scacchiere diventano **zero**. La classe che la scacchiera serve davvero e' l'altra:
> il campione **rende, e rende solo chiaro**, quindi su un sample tray bianco sparisce —
> **10 casi**. ⚠ E un paint **IMAGE o GRADIENT e' inchiostro**: contando i soli SOLID,
> quattro campioni che dipingono una fotografia risultavano bianco su bianco.

> **Il padding di un contenitore `FILL` non e' additivo: lo paga il figlio.** Il
> sample tray e' `FILL` in una riga la cui larghezza la decide un contenitore **FIXED**
> due livelli piu' su, quindi i 16+16 non allargano la riga — li perde il campione.
> La firma e' aritmetica e non chiede il kit: **24 sbordi su 33 valevano esattamente
> 32**. Padding orizzontale a 0, e il tratteggio traccia la scatola vera del
> campione — che e' anche documentazione migliore di uno spazio di respiro
> arbitrario.

> **Togliere un ritaglio non crea sbordi: li rende visibili.** I 12 rimasti dopo la
> correzione c'erano da mesi dentro `clipsContent: true` (Card `bg` Δ82, Action
> `button-default` Δ44, Extra `.cookie-banner` Δ468) — cioe' la classe dei dodici
> commenti «tagliato», e nessuna delle tre misure del ciclo poteva vederli. Il nodo
> che decide la larghezza e' il **contenitore di gruppo** FIXED sopra il blocco:
> allargato dello sbordo esatto, i blocchi (FILL) seguono. Sbordi **33 → 0**, margini
> di sezione non negativi su tutte e 11 le page.

## Sei domande sull'albero dei componenti, misurate (03/09) — `scratchpad/audit-semplificazione/PIANO.md`

Rilievo dell'utente sul raffinamento dei componenti, con l'invito a essere
contraddetto. Misure su **un quarto delle pagine di esempio** (51 frame su 204).

> **«Questo livello ha un figlio solo, quindi e' inutile» e' il predicato che il
> 02/09 ha rotto sedici righe su `hero-intro`**, dove l'involucro era puro sulla main
> e portava il padding come override su ogni istanza. Il test che regge ha tre
> domande: il nodo porta un valore su **una qualunque** delle sue istanze (guardando
> i CAMPI di `overrides`, non il conteggio)? nomina un elemento che il **kit** ha?
> e' il portatore di una **property** o di un riferimento? Tre no, e si scioglie.

- **Gli slot `wrap` e `content` sono giustificati, e a dirlo sono le FIRME.** `wrap`:
  158 istanze, 140 con un figlio solo — ma **18 firme distinte** e 18 consumatori con
  piu' di un figlio, che e' `.content-multiwrap`, una cardinalita' del kit. `content`:
  185 istanze, **55 firme**. *Il predicato che autorizza uno slot non e' «ha piu' di
  un figlio»: e' quanti contenuti DIVERSI ci mettono i consumatori.*
- **Il livello di troppo e' la coppia `container` [FRAME] + `content` [SLOT]** — lo
  slot non porta niente in 176 casi su 185, e un SLOT sa portare auto-layout e legami.
  ⚠ Ma ricrearlo sul container **rigenera l'id della property e svuota il contenuto
  autorato di 185 consumatori**: il disastro di `hero-intro` a dieci volte la scala, e
  senza undo. L'unica strada e' spostare **il nodo slot** conservandone l'identita', e
  va provata su materiale usa-e-getta con N>1 consumatori e M>1 varianti.
- **`col-*` non si componentizza, e il numero lo dice: 117 combinazioni di classi
  distinte** su un quarto del file (`col-md-10 col-md-push-1`, `col-xs-12 col-sm-6
  col-md-3`, …), cioe' ~200 varianti per un componente il cui unico lavoro e' una
  larghezza — e `width`/`minWidth`/`maxWidth` **non si scrivono dentro un'istanza**.
  *La griglia e' gia' componentizzata: come VARIABILI.* Stessa risposta per
  `panel-group`, che ricorre **9 volte** su 51 frame.
- ⚠ **Ma solo 128 `col-*` su 457 hanno la larghezza LEGATA: 329 portano un numero
  scritto a mano** (~1300 sul file). E' la forma piu' consequenziale dello spacing
  hardcoded — una larghezza sbagliata non muove l'altezza finche' il testo non cambia
  riga, quindi sopravvive a tutti e tre i cancelli. Il carrier esiste
  (`tech/grid/width/*` e i gemelli con l'infisso): manca il cablaggio, e si fa **per
  combinazione di classi**, perche' li' il nome del nodo *e'* la lista delle classi e
  la rampa attesa si deriva.
- **`row` non e' un livello inutile — nomina `.row` — ma 189 su 514 non portano
  niente** (ne' gap, ne' padding, ne' wrap) e 284 hanno un figlio solo. In Bootstrap
  una `.row` porta **sempre** `margin: 0 -12`: un `row` nudo e' il segnale che quel
  gutter e' modellato altrove (nel padding della `col`) **oppure che non lo e'
  affatto**. Sono una lista da verificare, non da cancellare.
- **1162 pin di modo `Responsive` sulle ISTANZE, 21 discordi dall'antenato.** La
  stragrande maggioranza ripete la banda che il frame di pagina gia' dichiara — vale
  la regola del 14/08. ⚠ Sulle page di **libreria** il pin non e' ridondante: li' non
  c'e' nessun frame che dichiara la banda.

> ⚠ **Un censimento per nome non vede i nomi STORICI, e il perimetro puo' essere piu'
> largo di quello che hai censito.** I «componenti scollegati» erano stati chiusi il
> 02/09 (59 → 0) guardando le page di **libreria**: sulle pagine di esempio ce ne sono
> **26 su 51 frame** (~104 stimati), e portano tutti il nome nello **schema vecchio con
> lo slash** — `button/default/on-light` ×14, `link/default` ×8 — cioe' nomi che nel
> file non esistono piu' e che un predicato scritto sui nomi di oggi non puo' trovare.

## Il cartiglio non era povero, era completo (03/09) — `scratchpad/tassonomia/RAPPORTO.md`

Domanda dell'utente su un rendering di esempio (un explainer a otto pannelli su
«Atom vs Building Block vs Component»): *«riusciremmo a fare anche noi una roba
carina?»*. Misurato prima di rispondere, e la risposta e' contro-intuitiva.

**210 cartigli su 11 page, una forma sola** (`pill` + `titolo` + `filo`, piu' una
colonna `desc` accanto al campione): descrizione sul canvas **210 su 210** (mediana
98 caratteri), set con l'ancora scritta **157 su 157**, colore per tier su
`surface`/`pill`/`border`/`label` **210/210**. Tier: 117 COMPONENTE · 53 ATOM ·
39 BUILDING BLOCK.

> **Quello che manca a un cartiglio rispetto a una tavola che insegna non e' un dato:
> e' l'impaginazione — e sono due oggetti con lavori diversi.** L'explainer si legge
> una volta e li' il respiro paga; il cartiglio si legge **210 volte**, e ogni pixel di
> decorazione si moltiplica per 210 e compete con lo spazio del campione, che e' la
> cosa per cui uno apre quella page. Fonderli fa del file una rivista e del campione
> un'illustrazione.

Costruita la sezione **Tassonomia** (`18786:38`, Foundations x 12600, 1320×1908,
margini `[0,0,0,0]`), clonando da `Accessibility` `_Status`, `Content` e `Divider` e
vestendo tutto con la corsia `.documentation/*`. Quattro blocchi: il **predicato**
(tabella livello · l'utente lo usa? · pubblicato · come si riconosce · N), i **tre
livelli** in colonne col colore vero del tier e un campione **istanziato**, la
**grammatica del nome**, le **eccezioni dichiarate**.

> **La scelta dei campioni e' meta' dell'insegnamento, e il criterio e' che
> SORPRENDANO.** Il primo trio aveva `navbar-object` come componente: rendeva un
> generico «+ Button», cioe' non insegnava nulla e per giunta si confondeva con un
> bottone vero. Il trio che tiene mette il **bottone fra i building block** — in pagina
> non ci va da solo, ci va dentro il gruppo che lo ospita — e un **campo di ricerca**
> fra i componenti. *Un esempio che conferma l'intuizione non insegna; uno che la
> corregge si'.*

> **E i tre campioni non sono una catena, di proposito**: il criterio della tassonomia
> e' l'USO, non l'annidamento. Una finta catena atom → bb → componente suggerirebbe un
> contenimento che il predicato non guarda.

> **Il colore della tavola non e' stato inventato per la tavola**: e' lo stesso
> `tier/<livello>/{surface,border,pill,label}` dei 210 cartigli. Chi legge impara un
> codice che poi ritrova ovunque, e se cambia, cambia nei due posti insieme.

**Le 19 label letterali, chiuse strada facendo.** Erano l'unica riga della tabella che
non tornava (191 su 210), tutte su `Data display` e `Feedback`. Legate deducendo il
livello dal **testo della pill**, con la guardia che confronta il colore **risolto**
col letterale prima di scrivere: 19 mossi, 0 saltati, **zero pixel** — il valore era
gia' giusto, a essere sbagliato era il portatore.

> ⚠ **Il diff grezzo del cancello accusava due movimenti che non esistono: erano due
> righe RIORDINATE NELL'ALBERO.** `a05` e `b03` comparivano in posizione diversa con
> valori identici — il dump segue l'ordine dei figli, quindi un riordino sulla page
> produce un diff che si legge come una misura mossa. Il controllo che discrimina e' il
> confronto **come insieme** (`diff <(sort a) <(sort b)`), e va fatto prima di aprire
> un'indagine su una schermata chiusa.

⚠ **La corsia si chiama `.documentation/*`, non `.doc/*`** — le note precedenti di
questo file usavano il secondo, che non esiste: `getLocalTextStylesAsync()` filtrato
su `.doc/` risponde **zero senza fallire**.

⚠ **Il gate d'igiene delle SECTION non vale su tutte le page.** Overlay e Card usano
FRAME di primo livello (`Popovers`/`Modals`/`Scrim`; `Default`/`BG`/`Picture`…), quindi
il controllo dei margini `[minY, w−maxX, h−maxY, minX]` sulle SECTION risponde `[]`,
cioe' «tutto a posto», **senza aver guardato niente**. Il predicato che regge su tutte e
undici e' lo **sbordo figlio-contro-genitore**, che non chiede di sapere come e'
costruita la page.

## Il `maxWidth` di Figma comprende il padding, il `left` del CSS no (03/09)

Voce 2 del piano di semplificazione — il building block di layout `content › row › col`
con slot, data per **−3 livelli**. Misurata, non si fa: il guadagno vero sarebbe **−1**, e
non è gratuito. Diario in
[`scratchpad/audit-semplificazione/voce-2.md`](scratchpad/audit-semplificazione/voce-2.md).

**Il censimento sulle cinque schermate form/VOL** (96 nodi `row` su 20 bande): **40 già
fuse** (`row > col-sm-12` e `row > col-sm-12 (box-editable-area)`), **24 righe vere** con
2-3 campi affiancati, **0 righe nude**, e **32 catene** in cui il figlio unico è una
`col-*-10 col-*-push-1`. Cioè: *il caso a colonna piena — quello che il piano dava per la
maggioranza — è già stato fatto tutto*, e quel che resta è il caso opposto.

> **La fusione riga+colonna è esatta solo quando la colonna è PIENA e senza push.** Su una
> `col-N-10 col-N-push-1` i due nodi portano due quantità che in Figma non stanno insieme:
> il **`maxWidth` di un frame COMPRENDE il suo padding**, mentre il `left` del CSS sposta
> la colonna *senza toglierle larghezza*. Un nodo solo chiederebbe
> `maxWidth = push + contenuto`. Le 40 già fuse lo sono perché lì il push è 0 e la colonna
> è piena — cioè l'unico caso in cui la somma coincide con l'addendo.

> **E il numero esiste, il che rende la decisione una scelta e non un impedimento.**
> `push-1 + col-10 = col-11` alla cifra a ogni banda (sm 62+596 = 658, md 80,33+779,33 =
> 859,67, lg 97+946 = 1043), e `tech/grid/width/content/col-11` è già nel file. Non si usa
> per due ragioni: **`col-11` non compare nel markup** (chi verifica cerca la classe e non
> la trova), e **il modello a due nodi è la convenzione dichiarata da questo file** — le
> descrizioni di `container/col-lg-push-1` e `col-md-push-1` dicono testualmente *«da usare
> come paddingLeft della riga»*. Fondere contraddirebbe due variabili nel punto in cui si
> spiegano. *Prima di rifare un modello, leggi che cosa dichiara di sé il carrier che stai
> per sostituire: qui la ragione per non farlo era scritta dentro la cosa da cambiare.*

> **E il push sulla riga non è l'errore di tier che sembra**: `x` non è legabile a una
> variabile, e un `paddingLeft` sulla colonna si mangerebbe la sua stessa larghezza — lo
> stesso meccanismo del `maxWidth`. Il push **non ha altro posto dove stare**.

**Consegnato invece il difetto che il censimento ha trovato: una classe Bootstrap, OTTO
firme.** Per la stessa `col-lg-10 col-lg-push-1` convivevano quattro carrier — push
letterale, `container/col-1`, o `container/col-lg-push-1`; larghezza assente, `width`
legata a `content/col-10` con `sizH: FIXED` (l'anti-pattern che congela invece di
limitare, già condannato due volte qui), o `maxWidth` legata a `content/col-lg-10`. **4
catene su 32 erano già nella forma giusta**: il precedente c'era e nessuno l'aveva esteso.
Unificate tutte e 32 → **firme 8 → 2**, una per classe, che è il numero giusto perché le
classi sono due. Creati i due gemelli **sm** che mancavano alla famiglia (md e lg c'erano):
`content/col-sm-10` = 743 · 596 · 779 · 946 e `container/col-sm-push-1` = 0 · 62 · 80 · 97,
per alias, così seguono da soli le ribasature. ⚠ Lo zero a xs è **letterale**, perché
`container/col-1` a xs vale **64** e non 0 — come nei gemelli md e lg.

**Cancello**: 200 righe, quattro parti identiche alla cifra al baseline (167 650,6424 ·
130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**), zero stantie e zero
sbordi; **32 catene su 32** alla x e alla larghezza del kit, rilette in chiamata pulita.
L'unificazione è render-preserving **per costruzione** — nel log della passata ogni
`pad prima→dopo` e ogni `w prima→dopo` sono identici.

> ⚠ **La regex con l'EM DASH non sopravvive al trasporto verso `use_figma`.** I frame di
> pagina si chiamano `slug — banda` (U+2014) e un `/^(.*) — (xs|sm|md|lg)$/` scritto
> letterale ha risposto **`frames: 0`** tre volte di fila, senza fallire: si legge come «la
> page è cambiata» e manda a cercare tutt'altro. Si costruisce da `String.fromCharCode(8212)`.
> E lo **slug del ciclo non è il nome del frame**: sono `form-01 · Form Funnel`,
> `bpol/carte · Carte`, `index · MyPoste (area clienti)` — un confronto per uguaglianza
> risponde di nuovo zero, serve il prefisso.

## Un difetto di sola larghezza non muove un'altezza (03/09) — 124px a sm su 19 pagine

Cercando il corpo della voce 2 su tutto il file è saltata fuori la voce **6**, che il piano
metteva sesta con la nota «nessun guadagno per il team, ma paga sulla fedeltà». È l'unica
delle prime sei a contenere un difetto di **resa**, ed è il più grosso di questa fase.
Diario in [`scratchpad/audit-semplificazione/voce-6.md`](scratchpad/audit-semplificazione/voce-6.md).

**Il difetto**: `col-md-10 col-md-push-1` a **sm** rendeva **596 con 62 di push** dove il
kit dà **720 senza push** (misurato: `x 12, w 744` di box → contenuto 24 · 720). La causa è
il **carrier senza infisso** — `content/col-10` (615·**596**·779·946) invece di
`content/col-md-10` (743·**720**·779·946), e `component/main/col-push-1/offset`
(0·**62**·80·97) invece di `container/col-md-push-1` (0·**0**·80·97). I due coincidono a md
e lg e sono inerti a xs: **divergono solo a sm**, ed è esattamente la firma trovata.

> **Su 17 delle 19 pagine il delta contro il kit a sm era ZERO, e restava zero col difetto
> dentro.** La colonna contiene una `main-pills` alta 74 il cui contenuto non va a capo né a
> 596 né a 720: *un difetto di sola larghezza non muove un'altezza finché il testo non cambia
> riga.* Le 200 altezze, le fasce e il diff a blocchi erano ciechi **per costruzione** — e
> infatti dopo la correzione il cancello resta a **delta 0 su tutte e quattro le parti**, che
> è insieme la prova che è arrivata e che era quella giusta.

> ⚠ **Le prime due corse del predicato erano rotte, e le due firme lo dicevano.** `dw +24 /
> dx −12` **uniformi su 136 catene su 140** — avevo usato il box CSS della riga dove il nodo
> Figma porta il **contenuto**; poi due sole catene a `dw −161` — la regex prendeva la
> **prima** classe di larghezza (`col-xs-12`) invece dell'**ultima attiva** (`col-md-10`).
> *Un censimento che accusa il 97 % della popolazione descrive il proprio predicato*, e la
> seconda firma è più insidiosa perché plausibile.

> **E per un momento la diagnosi giusta è stata quella sbagliata.** Misurando il kit su `a01`
> a 768 ho trovato una `main-pills main-pills-basic` a **x 86, w 596** — cioè quello che Figma
> rendeva — e ho concluso «il nome del nodo è sbagliato». Falso: su quelle pagine ci sono
> **due** pillole, in due colonne diverse — `tone=basic` in `col-sm-10 col-sm-push-1` (86·596,
> **già giusta**) e `tone=default` in `col-md-10 col-md-push-1 col-structure` (kit 24·720,
> Figma 86·596). Il controllo che le separa non è guardare meglio il nome: è **leggere gli
> antenati nel DOM**. Con la diagnosi sbagliata avrei rinominato 14 nodi corretti lasciando
> il difetto dov'era.

**Fatto**: 131 catene ricablate sui gemelli con l'infisso, derivando il carrier **dal nome
della classe** con una **guardia sul markup**: la classe di push dichiarata dal nodo deve
esistere in quella pagina (mappa slug → classi, estratta dai 50 sorgenti). 62 erano il
difetto vero, 48+4+5 zero pixel, **12 esclusi e dichiarati** (8 `p-0`, dove il padding della
colonna *è* il carrier, e 4 righe annidate). Creati i quattro gemelli mancanti, per alias:
`content/col-sm-10` 743·596·779·946, `container/col-sm-push-1` 0·62·80·97,
`content/col-sm-8` 743·472·619·752, `container/col-sm-push-2` 0·124·161·194 — ⚠ con lo zero
a xs **letterale**, perché `container/col-1` a xs vale 64.

> **Il doppione aperto dal 27/08 si è chiuso da sé, e il pezzo che mancava era una mappa.**
> `component/main/col-push-1/offset` stava su 118 nodi in 16 schermate e la nota diceva «non
> ricablabile in blocco: alcuni consumatori possono essere `col-sm-push-*`, dove il 62 a sm è
> giusto». Vero — e la domanda «quali?» ha una risposta meccanica: **quali classi di push
> compaiono nel markup di quella pagina**. Costruita la mappa, i consumatori si separano da
> soli. Ora è a zero sui quattro carrier ed è **cancellata** (925 → 924 variabili locali).
> *Un debito lasciato aperto perché «non si può distinguere» va riletto ogni tanto: a volte a
> mancare non è la possibilità, è un censimento di dieci righe.*

⚠ **Sesta volta che un `use_figma` andato in timeout aveva applicato TUTTO.** La passata di
ricablaggio è morta a 60 s; la rilettura in chiamata pulita ha trovato **disallineate 0** e
le 31 colonne già a 720. *Dopo un errore si rilegge lo stato, non si ri-esegue* — ed è la
ragione per cui ogni passata va scritta idempotente.

## Il ritaglio fuori dal suo perimetro, e la voce A misurata kit-side (03/09)

Ripresa della semplificazione. Diario in
[`scratchpad/audit-semplificazione/voce-A.md`](scratchpad/audit-semplificazione/voce-A.md).
**966 ritagli di pagina tolti e 14 gusci sciolti, con le quattro parti del
cancello identiche alla cifra** (167 650,6424 · 130 525,0096 · 129 174,3335 ·
128 995,4197 = **556 345,4052**) — eseguito due volte, dopo ognuna delle due
passate.

> ⚠ **Il taglio `i % 4` su frame ORDINATI PER NOME non dà quattro quarti: dà le
> quattro BANDE.** I frame si chiamano `slug — banda` e l'ordinamento raggruppa
> i quattro breakpoint di ogni slug, quindi ogni parte prende una banda di tutti
> e 50 gli slug. È un buon taglio (lo usa già `dump_altezze`), ma spiega perché
> quattro parti «disgiunte» riportavano 992 · 992 · 991 · 1008 frame e
> `col-md-10` = 47 in tutte e quattro: non era un errore d'interlacciamento, era
> la struttura che si ripete per banda. *Prima di stupirsi che quattro campioni
> coincidano, guarda che cosa il tuo ordinamento ha messo in ogni campione.*

**La taglia della semplificazione, misurata su tutte e 200 le bande**: **3983
frame strutturali di pagina** (fuori dalle istanze, dentro gli slot), 136
famiglie di nome, **1004 `row`**, e **178 monofiglio e nudi** — meno del 5 %.
Dei 65 `row` con un figlio non-colonna, **61 portano qualcosa**. *Il numero che
sposta la stima non è 178: è 3983.*

> **Due portatori inerti in più, che il predicato del §0 non elencava.** Con un
> figlio solo il **gap** e il **wrap** non fanno niente (già scritto per la voce
> 1); e l'**allineamento** è inerte solo se il figlio è `FILL` su quell'asse —
> con un figlio `HUG` un `CENTER` lo centra, quindi è un portatore vero.
> Aggiungere quest'ultima riga porta i `row` candidati da 13 a 10 per banda.

### Il ritaglio: la stessa classe fuori dal perimetro che l'aveva chiusa

`clip` era l'**unico** portatore su `main-pills-wrap` (9/banda), `fieldset` (7),
`tile-row` (4), `tile-col` (4), `col-sm-12` (3), `testo` (3): nodi non
dissolvibili solo perché ritagliavano, e il ritaglio è il **default di
`figma.createFrame()`**. Misurato il kit dal DOM su `vol-01` e `bacheca` a 414 e
1334: `fieldset` · `.main-pills-wrap` · `.box-editable-area` · `.form-group` ·
`.panel-group` · `.row` · `.container` · `.content-wrap` · `.btn-container` ·
`p` · `.tile-wrap` · `.tile-row` · `.tile-col` · `.panel-tile` · `.list-arrow`
= **visible su 100 elementi su 100**; ritagliano `main`, `.slick-list` e
l'`<img>` (`clip`, elemento sostituito), più un `h2` che è un `.sr-only`.

Il giro dell'08/08 aveva già chiuso questa classe su **1384 frame** — ma il suo
perimetro erano `.row` e `col-*`: `fieldset`, `main-pills-wrap`,
`box-editable-area`, `form-group` e i `tile-*` non c'erano. *Un censimento
chiuso è la fine di quella domanda dentro il perimetro che aveva*, sesta volta.

> **Un discendente conta solo se DIPINGE, e `visible !== false` non basta.** Alla
> prima corsa 37 nodi su 270 «sbordavano», e nel 90 % dei casi il figlio
> colpevole era `motion · ripple`: l'anello del bottone, `opacity: 0` a riposo.
> È visibile e non disegna. Col filtro giusto — opacità non nulla più almeno un
> fill/stroke/effect visibile, oppure un TEXT — gli sbordi veri scendono da 37 a
> **4** su quella banda.

Conto: **1104 ritagli · 75 legittimi (per nome) · 24 con raggio · 39 che
sbordano davvero · 966 tolti, 0 pendenti.** Il giro a secco e quello di
scrittura sono **lo stesso script con un flag**, e hanno dato la stessa
classificazione alla cifra.

> **Un ritaglio su un nodo con `cornerRadius > 0` va escluso a prescindere.** Non
> perché sborda, ma perché arrotonda: toglierlo squadra gli angoli di un figlio
> che il fill del genitore arrotonda, e la guardia dello sbordo non lo vede
> (niente esce dalla scatola).

> **La scatola dice che qualcosa sporge, il render dice se si vede — e la mia
> guardia scendeva solo 7 livelli.** Rimisurato senza tetto: **9 casi su 317** in
> cui il discendente che sborda sta più a fondo. E su tutti e nove
> `absoluteRenderBounds` **coincide** con `absoluteBoundingBox` — il discendente
> è trattenuto da un ritaglio *interno* che la guardia ha lasciato in footer — e
> il decimo ha `absoluteRenderBounds === null`, cioè non renderizza. *Un tetto di
> profondità è un filtro che non si dichiara: la sua zona cieca si misura
> rifacendo la misura senza tetto, non si argomenta.*

⚠ **Sei voci di contenuto nascosto** dai 39 sbordi veri, che sono un elenco di
lavori e non un residuo: `hub-scheda` `box-editable-area`/`Trascrizione del
video` (il figlio `Label` esce di **370 · 537 · 596 · 910** sulle quattro
bande), `approfondimento — xs` `box-editable-area` → `Rows` **248,94** (su una
schermata chiusa), `carte` → `Vector` **18,59** ×4 bande, `login — xs` →
`Vector` **16,33**, `documentale` → **2**, `assistenza-home — xs` → **151,5**.
Gli altri 33 sono emulazione di `hidden-*` (dove il ritaglio *è* il meccanismo
con cui Figma nasconde) e scorrimento per contratto (pista chip,
`.table-responsive`, drilldown, `img-estesa`): restano.

### La voce A: il piano non aveva fatto il passo 2 del proprio predicato

Diceva «`row` il cui unico figlio non è una colonna: si scioglie». Ma un `row`
nomina `.row`, e il passo 2 chiede se il kit ha quell'elemento. Misurato (202
file, token `row` **esatto** — `\brow\b` prende anche `flex-row`):

> **674 aperture di `.row`; il primo figlio è una `col-*` in 667 casi e non lo è
> in 7**, in tre forme sole (`right-side-offcanvas-bacheca`, `posteid` con
> `.container-spid`, `documentale` con `ul.list-file`). Fuori da quelle tre, un
> `row` con figlio non-colonna è un'**ancora falsa** — un `.row` che il kit non
> ha in quel punto — e allora si scioglie. Il predicato del piano era giusto e la
> sua conclusione no, e a separarle è bastata una misura di dieci righe.

**14 nodi sciolti**, `dx = dy = dw = dh = 0` su tutti.

> ⚠ **CORREZIONE alla regola di eredità della voce 1.** Quel giro aveva scritto
> «l'istanza eredita dal guscio il sizing, letto prima di muovere»: vale solo se
> il figlio era `FILL`. **Un guscio `FILL` con un figlio `HUG` non trasmette il
> FILL: lo consuma** — applicare la regola ha allargato un `link` di **1023 px**.
> La regola corretta è che **il figlio conserva il proprio sizing**, e lo
> scioglimento è geometry-preserving solo se (a) il figlio non è `FILL` su un
> asse su cui il guscio non è `FILL`, e (b) dove il figlio non riempie l'asse
> counter del nonno, il nonno allinea a `MIN`.

> **E il difetto non muoveva un'altezza — `dh` era 0.** Il cancello delle 200
> altezze non poteva vederlo: è la classe «difetto di sola larghezza», e a
> nominarlo è stata la misura `dx/dy/dw/dh` messa **dentro** la passata, prima e
> dopo ogni singolo scioglimento. *Su una passata strutturale la verifica non è il
> totale a fine giro: è il delta per nodo, calcolato dallo script che scrive.*

> **Lo stesso nodo può essere un guscio nudo a due bande e un portatore alle
> altre due.** `row (mostra altri)` di `glossario` porta `paddingTop: 8` a sm e
> xs e niente a lg e md: sciolto dove non porta, tenuto dove porta.
> L'«incoerenza fra bande» che ne risulta non è un difetto introdotto: è la
> conseguenza fedele di due bande che davvero differiscono, e il predicato va
> applicato **per banda** — che è ciò che un taglio interlacciato per banda fa da
> sé. ⚠ Resta aperta l'asimmetria di autorazione (8 contro 0) da verificare
> contro il kit nel prossimo giro di `glossario`.

⚠ **Un nodo Figma rifiuta una proprietà arbitraria**: `n.__fatto = true` solleva
*«no such property»*. Per marcare i nodi già visti in una passata idempotente si
usa un `Set` di id. La chiamata che ha sollevato non aveva applicato niente —
`use_figma` è transazionale.

**Che cosa resta della semplificazione meccanica: niente.** I 164 monofiglio
nudi che avanzano **nominano tutti un elemento del kit** (`col-sm-12 > TEXT`,
`col-xs-12 > FRAME`, `col-md-4 > INSTANCE`, `list-check`, `row > col`), e per il
passo 2 restano. L'unica famiglia con un nome che il kit non ha è `colonna`, **8
nodi**. E togliere i 966 ritagli non ha allargato l'insieme: ha reso nudi
soprattutto nodi con **più di un figlio** (`main-pills-wrap`,
`box-editable-area`, `fieldset`), che non sono dissolvibili.

⚠ **Voce nuova (E): i ritagli sui MAIN di libreria non sono censiti.** Il
perimetro di questo giro erano i nodi *di pagina*, e un `clipsContent` su una
main propaga a ogni sua istanza senza che nessuna camminata che si fermi agli
slot lo veda.

## Voce E: il ritaglio dentro una main è quasi sempre il meccanismo (03/09)

La voce A aveva per perimetro i nodi **di pagina**; restava la domanda gemella — *un
`clipsContent` su una main propaga a ogni sua istanza e nessuna camminata che si fermi
agli slot lo vede*. Censita: **1614 ritagli dentro le main di 13 page, 193 sbordi, 20 di
contenuto, 4 reperti.** Dettaglio in
[`scratchpad/audit-semplificazione/voce-E.md`](scratchpad/audit-semplificazione/voce-E.md).
Cancello identico alla cifra dopo ognuno dei tre interventi (**556 345,4052**).

> **Non è una classe di difetti, e le tre forme hanno tutte la loro ancora.**
> `.btn { overflow: hidden }` (`core.css:724`) ritaglia il ripple — 86 `wrap` su Action,
> zero sbordi; gli **angoli tondi + l'ombra propria** sono la decisione dell'08/08 (*un
> frame che non ritaglia rende la propria ombra come se lo spread fosse 0*) — 210 nodi
> con raggio su Card; e la **finestra di crop di un fondo sovradimensionato** spiega il
> grosso dei 193 sbordi, perché in CSS è `background-size: auto` + `background-position`
> e in Figma è un rettangolo più grande dentro chi ritaglia: **lì lo sbordo è il
> modello**. Legittimi anche `.slick-list`, `.table-responsive` (dx=440 = lo
> scorrimento) e la 22ª lettera della striscia tab, residuo già dichiarato.

> **Un nodo che il ritaglio nasconde è materiale che nessuna delle tre misure può
> vedere.** `progress-bar-circle state=100%` aveva **due** TEXT: quello reso, «100%», e
> una copia a `y = −96` con dentro «75%», residuo del clone da `state=75%`. Le altezze
> non lo vedono (non impagina), le fasce non lo vedono (non tocca i bordi), il diff a
> blocchi non lo vede (non arriva inchiostro). E tutti e quattro i TEXT del set si
> chiamavano «Progress bar blu stimato **25%**»: sullo stesso nodo convivevano **tre
> numeri diversi** — nome, contenuto e variante.

> **Il difetto che taglia il prezzo non era l'altezza: era la larghezza, due passi
> prima.** `advantage-detail-spec-boxed` era `122 × 55 FIXED` con 72 di contenuto, e del
> prezzo restavano **4px di glifo**. Il kit dà **124,67 × 54 a xs** e **175,28 × 78 a
> lg** con **contenuto 44 a tutte e due** (servizio 20 + prezzo 24): a cambiare è solo il
> padding verticale, che in Figma **era già legato** a
> `component/advantage-detail-spec/boxed/padding-y` (4·16·16·16). A 122 il contenuto è
> 112 contro i **114,67** del kit, e in 112 «Chiamate e SMS» va a capo → `servizio` 40
> invece di 20 → 64 di contenuto in una finestra da 55. *Quando un contenuto sfonda la
> sua finestra, il primo sospettato non è l'altezza: è la larghezza che ha mandato a capo
> il testo.*

> ⚠ **`primaryAxisSizingMode = 'AUTO'` che non attecchisce su una variante non è il
> morsetto.** `minHeight`/`maxHeight` interrogati per nome erano `null`; a vincere era
> **`layoutSizingVertical: 'FILL'`** — la variante riempie la cella della griglia del
> proprio set, e nessun `AUTO` può scavalcarlo. Ed è il modello giusto: nel kit il boxed
> è `flex: 1 1 0`. *L'altezza di una variante dentro un set auto-layout è la cella
> d'autorazione, non un contratto: ciò che si verifica è che il CONTENUTO ci stia.*

> **E il quarto reperto era l'opposto di ciò che la voce cercava: main sana, istanza
> congelata.** `table-caption` è `AUTO`/`HUG` a 64 e non ritaglia — l'aritmetica del
> `<caption>` di Bootstrap (8 + 24 + 24 + 8); a essere `FIXED 52` erano le **10 istanze**
> dentro lo slot `Caption`, con 12px tagliati e i discendenti della seconda riga rasati.
> *Un censimento che parte dalla main non lo trova: lo trova quello che parte dalla
> finestra di ritaglio e guarda che cosa ci sta dentro.*

⚠ **Aperta, con la misura**: `outcome breakpoint=xs` ha `T:Description` **390 × 144 a
x = −27** dentro una variante da **336** — l'inchiostro non esce (il ritaglio lo riporta
a 336) ma il punto di andata a capo è quello di 390. Il kit su `form-esito-01` a 414 dà
`#content-outcome` **largo 414** e il `<p>` a **x=12 w=390 h=48**: **390 è giusto**, a
essere stretta è la variante, e l'altezza (48 contro 144) dice che è anche contenuto
diverso. Quattro istanze vive: è il giro di `form-esito-01`.

## Voce 9: lo slot al primo livello, e il controllo positivo che conteneva la metà giusta (03/09)

Direttiva dell'utente: **se il team vuole meno attrito nella composizione, la strada non è
togliere frame — è esporre il contenuto come slot o property al primo livello.** Dettaglio
in [`scratchpad/audit-semplificazione/voce-9.md`](scratchpad/audit-semplificazione/voce-9.md).

Sulle cinque schermate form/VOL le foglie navigabili sono 23 e il cammino muore a
profondità **5**, su `content-wrap` — non perché lì finisca il contenuto, ma perché il
figlio diretto di quell'istanza è un **FRAME**, non uno slot. Sette espansioni prima del
contenuto, e **sei su sette sono elementi del kit**: l'unica riducibile è la coppia
`container`[FRAME] + `content`[SLOT]. Censita, la forma dà **22 casi, non 185**, e nessuno
è puro — ma `.layout-content-wrap` è il guscio di tutte e 204 le bande, con **744
consumatori**.

> **Uno SLOT sa portare tutto ciò che un container porta**, e il controllo positivo lo
> prova: `paddingLeft/Right`, `minWidth`/`maxWidth`, `clipsContent` e **`layoutGrids`**. E
> **spostarlo** al primo livello conserva id di nodo e id di property, quindi i consumatori
> conservano il contenuto autorato — mentre **ricrearlo** lo svuoterebbe. Su uno SLOT il
> nome del nodo **è** il nome della property: si chiama `container` perché *è* il
> `.container`, e il template Code Connect risolve `getSlot('container')`.

> ⚠ **Il controllo positivo prova ciò che contiene, e il mio conteneva la metà giusta.**
> Aveva N>1 consumatori con contenuto autorato nello slot — e infatti il contenuto è
> sopravvissuto, che era il rischio dichiarato. **Non aveva un consumatore con un override
> sul nodo da CANCELLARE**, ed è esattamente lì che si è rotto: −550 sul cancello. La regola
> era già scritta il 02/09 (*«il predicato non è "questo nodo porta qualcosa?" ma "porta
> qualcosa su una qualunque delle sue ISTANZE?"»*) e l'ho applicata alla main invece che ai
> 744 consumatori. *Il controllo deve contenere un consumatore che sovrascriva proprio il
> nodo che stai per togliere.*

> **Ma i 98 override orfani si dividono in due popolazioni disuguali, e i campi lo dicono:
> 94 su 98 sono `itemSpacing` + `primaryAxisSizingMode`** — il rumore della perturbazione
> del 02/09, che su un frame monofiglio non porta niente — e 4 portano `paddingLeft/Right`
> legati. A muovere le altezze è `primaryAxisSizingMode`: dove un consumatore aveva
> **congelato** il container, cancellarlo libera il contenuto.

> **E il congelamento era un alibi: dieci schermate chiuse erano due errori che si
> annullavano.** Su `a01 — xs` il `content-wrap (wizard)` era congelato a **66 con dentro
> 58**, e il kit dà **58**: Figma adesso è giusto, e la pagina tornava a 2323 perché *un'altra*
> fascia era corta di 8 — la bg-cyan del titolo, **52 contro i 60 del kit**, cioè
> l'`h2.content-heading` senza il suo `margin-bottom: 8`. Rimesso il margine come
> `paddingBottom` sullo slot (che è il container, quindi cade dentro la fascia cyan come nel
> kit) su **40 nodi**, `a01` torna a **2323, il kit al pixel**, e con lei le altre nove.

⚠ **Tre pagine restano fuori, misurate**: `landing` e `premium` (+24 / −23 / 0 / 0) e
`bacheca-messaggio` (−48 / −56 / −64 / −64). Sono difetti **preesistenti** che il
congelamento nascondeva. Su `landing` a xs le fasce divergono **238→222 · 1150→1190 ·
2048→2032**; su `bacheca-messaggio` il kit dà la fascia bg-cyan a **2275,16** (`padding
16/0/32/0`) e Figma **2227,17** con padding di radice **64** e contenuto **64 corto** — e
2227,17 è *esattamente* il contenuto del kit, cioè il modello è sfasato di un livello.
Ripristinare il congelamento avrebbe restituito l'alibi, e non era comunque disponibile:
l'override viveva su un nodo che non esiste più.

> ⚠ **E `p0` torna a delta 0 ESATTO per coincidenza**: `landing +24`, `premium +24` e
> `bacheca-messaggio −48` si annullano dentro la stessa somma di parte. *Il cancello non è
> il totale, è l'insieme delle pagine che non devono muoversi* — la firma dei due errori che
> si annullano, stavolta sulla somma di parte invece che dentro un blocco. Il confronto che
> tiene è **riga per riga**.

## I commenti: la REST sa rispondere ma non risolvere (03/09)

Misurato: **non esiste nessun endpoint di risoluzione**. `POST /comments/:id/resolve`, `PUT` e
`PATCH` sullo stesso id rispondono tutti e tre **404**, e `resolved_at` è in sola lettura. La
spunta la mette una persona nell'interfaccia — e quindi **la risposta è il verbale**: chi
riapre il thread deve trovarci scritto che cosa è stato misurato, che cosa è stato fatto e
dove sta la prova. `tools/gate/commenti.py --rispondi risposte.json` pubblica un lotto, con
la guardia che il bersaglio sia una **radice** esistente e non due volte nella stessa corsa —
una risposta pubblicata non si ritira.

> **Un thread chiuso senza risposta perde la ragione della chiusura**, che è l'unica cosa che
> serve a chi lo rilegge. Il file di lotto sta fuori dal repo: è materiale di lavoro, e
> permette di rileggere le risposte prima di pubblicarle.

## La convenzione della page risponde da sola (03/09, i due «spagina»)

Censiti gli sbordi di **arredo** sulle 13 page di libreria — un figlio che esce dal proprio
genitore, fuori dalle istanze, contando solo ciò che **dipinge** — erano **12**, e adesso
undici page su tredici sono a **zero**. Restano quelli di `Extra` (la riproduzione della DEM,
dove i testi escono da celle a larghezza fissa) e due su Foundations, di cui uno — la freccia
del popover — è per disegno, e uno è la dimostrazione dell'**area minima 24** di SC 2.5.8,
cioè il punto della tavola.

> **I due difetti che l'utente ha nominato erano i due nodi che rompono la convenzione della
> propria page, e il conto lo dice senza aprire il kit**: su Action **10 sample tray su 11 sono
> `HUG`** e l'unico `FIXED` è quello che sborda; c'è **una sola** `col` dentro un sample tray, ed
> è l'altra. *Quando una page ha una convenzione, l'eccezione è il difetto* — e la
> maggioranza va contata, non ricordata.

> **Il sample tray era rimasto indietro rispetto al set che contiene.** `button-default` è
> cresciuto il 27/08 con l'asse `Full Width At Xs` (16 → 32 varianti) e il contenitore
> `FIXED` no: 766 + 48 di padding in un sample tray da 759. È la firma di ogni contenitore fisso
> attorno a materiale che cresce, e il rimedio non è un numero nuovo — è `HUG`.

> **Una fascia dimostrativa `FIXED 1200` in una colonna da 1050 non dimostra niente di più di
> una `FILL`**: i suoi figli erano già `FILL`, quindi portarla a riempire la colonna non
> cambia che cosa mostra e toglie 150px di sbordo. *Prima di allargare la page per far stare
> un campione, chiedi se il campione ha bisogno di quella misura.*

**E la freccia appiccicata al bordo** (`card-default-icon`): il `titolo-link` era `HUG` a
**190 dentro una colonna da 167**, quindi arrivava a 294 su un pannello largo 295 mentre il
paragrafo sotto si fermava a 271. Messo a `FILL` su 4 varianti su 12 — le altre due lo erano
già, cioè l'incoerenza fra fratelli lo diceva senza il kit. **200 altezze a delta 0.**

**La famiglia `.layout-*` era etichettata ATOM su tutti e sette i cartigli, e nessuno lo
era** — chiusa il 03/09, decisione dell'utente: *correggi le pill e togli `layout` dal nome*.
Misurato sulle Pagine di esempio: `.body` ha **216** istanze composte **direttamente in
pagina** (= componente), `.content` **628**, `.content-multiwrap` 40 e `.content-wrap`
centinaia, tutte dentro uno **SLOT** (= building block). Fatto: sei rinomine, sette cartigli
riportati a COMPONENTE (`.body`, `.page-background`) e BUILDING BLOCK (gli altri cinque), coi
cinque legami di colore per tier al posto dei `tier/atom/*`, e i sei `// component=` dei
template Code Connect allineati. **204 altezze identiche alla cifra**, riga per riga.

> **La pill non e' un TEXT: e' un FRAME con dentro un TEXT** — la passata che cercava un nodo
> `TEXT` chiamato `pill` ha risposto `[PILL NON TROVATA]` su tutti e sette **senza fallire**, e
> il cartiglio e' rimasto in uno stato mezzo corretto (nome del blocco COMPONENTE, pill ATOM)
> che si legge come una svista invece che come un predicato sbagliato. *Un censimento sulla
> struttura di un cartiglio va scritto sull'albero vero, non su come te lo ricordi.*

> **E il nome del componente adesso E' il selettore.** Il valore della rinomina non e'
> estetico: chi parte dal markup cerca `.content-wrap` e lo trova, mentre `layout` era un
> segmento che esisteva solo in Figma. Un raggruppamento inventato costa una traduzione a ogni
> lettura, e quella traduzione nessuno la scrive.

## Le tre riaperte, richiuse: l'alibi tolto e la larghezza che nessuno guardava (03/09)

`bacheca-messaggio` da Σ 232 a **0,05**, `landing` e `premium` da Σ 47 a **0,05** ciascuna —
il kit al pixel su undici bande su dodici, e la dodicesima a 0,047 di float. Il ciclo per
schermata ha ora **zero pagine nella fascia «da fare»**. Cancello: le quattro parti confrontate
**riga per riga** col baseline, otto righe mosse e nessun'altra.

> **Il totale del cancello era INVARIATO, e le righe mosse erano tre.** `landing −24`,
> `premium −24`, `bacheca-messaggio +48`: si annullano dentro la stessa somma di parte, e p0 e'
> uscita identica alla cifra (167 650,6424). E' la seconda volta in due giorni che la somma di
> parte mente in questo modo — *il cancello non e' il totale, e' l'insieme delle righe che non
> devono muoversi*, e il confronto che tiene e' `diff` su TSV ordinati.

**`bacheca-messaggio`: lo SLOT rendeva l'altezza del FIGLIO.** La scomposizione mette tutto il
delta in `content-main` e, dentro, nel solo `container`: Figma dava **2227,17 · 1621,59 ·
1542,15 · 1507,20**, e 2227,17 e' **esattamente il contenuto del `.container` del kit**. Cioe'
il modello era sfasato di un livello — mancavano il `pt-5` (32) del `.container` e il
`margin-bottom` del `.main-pills` (16·24·32·32), che fanno 48/56/64/64, il delta alla cifra.
Legati a `utility/spacing/5` e `component/main-pills/margin-bottom`, che esistevano tutti e
due. ⚠ Il `paddingTop: 32` del `.content-wrap` **non** era il difetto: e' `16 propri + 16 di
`mt-3` del container`, ed era gia' dichiarato nel nome del nodo a lg.

**`landing` e `premium`: la `.row` era larga il CONTENUTO invece del BOX.** Il kit da' alla
riga `margin: 0 -12`, quindi e' larga `container + 24` — **414 · 744 · 964 · 1164** — e ogni
colonna restituisce il gutter col proprio `padding: 0 12`. Figma la faceva **390 · 720 · 940 ·
1140** e teneva il gutter nel padding delle celle, con `minWidth 248` (che e' la cella **col**
gutter). A sm tre celle da 248 non stanno in 720: wrap, e la terza collassava a **1px**.

> **A md e lg l'altezza tornava per caso, e a xs il difetto si vedeva al contrario.** Con le
> celle `FILL`, md e lg si adattano alla riga stretta e chiudono a delta 0; a xs le celle sono
> `HUG` e la card usciva 366 invece di 390, quindi il testo andava a capo di piu' e la pagina
> **cresceva**. Un difetto di sola larghezza produce +24 a una banda, −23 a un'altra e 0 alle
> altre due: nessuna delle tre misure del ciclo puo' leggerlo come un difetto solo.

> **La convenzione giusta era gia' viva nel file, sullo stesso `col-sm-4`.** Il censimento delle
> firme su tutti i frame `sm` da' sette forme, e quella di `bacheca` — cella a larghezza di
> **contenuto**, padding 0, gutter come `itemSpacing` legato — e' l'unica ancorata; le sei celle
> `12/12 · FILL · minW=248` erano **solo** landing e premium, cioe' il difetto. *Prima di
> progettare un modello, censisci le firme di chi risolve lo stesso problema: la maggioranza
> non decide, ma l'unica firma con un legame si'.*

Creato **`tech/grid/wrap/min-width/sm-4`** (xs→`content/col-6`, sm·md·lg→`content/col-4`): la
famiglia aveva `md-4` (che a sm impila ancora) e `sm-6-md-4` (due per linea a sm), e mancava
proprio «tre da sm». ⚠ La **soglia di wrap** si lega a `minWidth` e dice *quando* la riga va a
capo; la **ricetta di larghezza** si lega a `maxWidth` e dice *quanto* una cella puo' essere
larga. Coincidono da sm e divergono a xs, ed e' la ragione per cui sono due famiglie di token.

> **Nessun numero di altezza e' stato scritto, ed e' la verifica.** Corretta la larghezza, le
> celle escono **390 / 224 / 297,33 / 364** (il contenuto del kit alla cifra) e le altezze
> naturali seguono da se': riga **1166 / 482 / 466 / 442** e celle **370 / 426 / 370** a xs,
> dove `doEqualize` e' spenta e restano diverse. *Un totale si azzecca col valore sbagliato; tre
> altezze naturali diverse per banda no.*

## I due «fixare», misurati contro il kit (03/09)

Due commenti dell'utente col solo testo «fixare», sul chip `box-rack.bg-cyan` del tile e
sul `price-detail` dell'anteprima advantage. Decisione: *misuro contro il kit e correggo*.
Tutte e quattro le parti del cancello **identiche alla cifra** (556 345,4052).

> **Un commento che dice solo «fixare» non e' una diagnosi: e' un indirizzo.** Su tutti e
> due il pin cadeva su un TEXT, e su tutti e due il difetto era **fuori** dal TEXT — nel
> contenitore che lo misura e nello stile che indossa. La procedura che regge e' sempre la
> stessa: proietta il pin, prendi il nodo piu' piccolo che lo contiene, e da li' **misura
> ogni proprieta' che il kit dichiara** invece di cercare quella che sembra sbagliata.

**Il chip del tile** (`box-rack bg-cyan inline-block m-0 mt-1 py-2 pe-5`, 11 occorrenze,
tutte su `bacheca`): il kit rende **162,23×46 identico alle quattro bande**, padding
8/32/8/16, fondo `#F2F8FF`, raggio 8, `margin-top: 4`; dentro, `ul.list-file` e' 114,23×30 e
la voce e' un `<a>` con `padding: 3px 0 3px 35px` e un `background-image` **24px a left 2px**
(`core.css:11076` e `:11131`). In Figma la `ul` era **`FIXED` a 10** col TEXT che ci sbordava
dentro: il chip usciva **58**, cioe' 104 di larghezza in meno.

> **L'icona del kit non occupa spazio nel flusso, ma il suo posto si': il `padding-left: 35`
> E' l'icona.** Modellata nel flusso — istanza remota 24 + gap 11 — l'aritmetica torna
> identica e il modello dice **perche'** quel rientro esiste. ⚠ Il kit la posa a `left 2px`
> e in auto-layout cade a 3: un pixel, dichiarato nel nome del nodo.

**Il `price-info` ha DUE forme nel kit, e la mia prima passata le ha fuse.**

| markup | resa | dove |
|---|---|---|
| `price-info fs-small` | **14/20** | `cards-detailed-01`, `-bg-01`, `-recommended-01` |
| `price-info` **nudo** | **14/24** | l'advantage: a01 · a06 · b01 · menu · scheda-default · vol-01 |

L'anteprima su Section vestiva `body/small/regular` — cioe' l'utility `.fs-small`
**condivisa** — dove il kit da' lo stile dedicato `.component/pricing/info`, che **esiste,
porta l'ancora in descrizione ed e' quello che le pagine usavano gia'**. Corretti i 24
consumatori «nudi», ripristinati i 25 che il kit vuole `fs-small`.

> **Il building block `.advantage-detail-spec/contenitore` serve tutti e due i consumatori,
> quindi il main deve portare la forma della MAGGIORANZA e l'altro la sovrascrive.** La mia
> prima passata ha corretto il main: il gate ha risposto `gamma +12` (tre card detailed) e
> `cerca-risultati +4`. *Quando un building block ha due consumatori che il kit rende
> diversi, la domanda non e' quale valore sia giusto: e' quale dei due non sovrascrive.*

> ⚠ **E il primo gate dopo la scrittura era un FOTOGRAMMA.** Riportava `+4` e `+12`; riletto
> in una chiamata pulita, gli stessi frame davano il valore del kit. Il ricalcolo era ancora
> in volo. *Una verifica letta nella chiamata subito dopo quella che scrive non e' una
> verifica* — vale anche quando accusa invece di assolvere.

**E la correzione ha scoperto due difetti che si annullavano**, su `scheda-default — sm` e
`a06 — sm`: il `content` con padding **16/0** dove `.advantage-detail-spec py-1` da' 4/4, e
il `discount-info` senza il **`mt-sm-2`** del kit (`<span class="inline-block my-1 mt-sm-2
relative">`: margine 4/4 a xs e **8**/4 da sm). 16 + 126 = 142 contro i 138 del kit; con
4 + 130 + 4 torna. Il price-info corto di 4 li teneva in equilibrio.

> ⚠ **Il `content 16/0` a xs NON e' un difetto sugli altri consumatori**, ed e' il censimento
> a dirlo: `gamma`, `brand`, `cerca-risultati`, `menu`, `assistenza-chiamaci` hanno
> `pt-3 py-md-1 …`, cioe' padding 16/0 a xs **per contratto**. Una passata che avesse
> uniformato a 4/4 avrebbe rotto undici bande. *Il valore giusto di un padding non e' una
> proprieta' del componente: e' una proprieta' del markup di chi lo usa.*

> ⚠ **Due scritture consecutive sulla stessa famiglia di proprieta' dentro un'istanza non
> sono garantite**: `paddingTop` e `paddingBottom` nella stessa chiamata hanno lasciato il
> primo a 16 e il log diceva `16/4`. La seconda va in una chiamata sua.

Chiusa nello stesso giro l'incoerenza fra bande di `vol-01`, che aveva `SMALL` a xs e
`P/info` alle altre tre: il kit da' 14/24 a tutte e quattro (margine **2** a xs·sm e 4 da
md). Corretta a costo zero — il prezzo sta dentro l'accordion, che non e' guidato da lui.

> **I quattro `price-info` di `assistenza-chiamaci` non sono un difetto: non RENDONO**
> (`absoluteRenderBounds === null`), e il kit di quella pagina non ha ne' `price-info` ne'
> `advantage-detail-spec`. Materiale spento dentro un sottoalbero invisibile — la stessa
> classe dei backup di `a02`.

## Settantaquattro risposte, e la misura fatta per scriverle (03/09)

Direttiva dell'utente: **rispondere a tutti i thread aperti del 03/09**, e per i
chiusi aggiungere la risposta. Fatto: **74 risposte pubblicate**, i thread aperti
di quel giorno passano da 74 senza risposta a **zero**. ⚠ La REST **sa rispondere
ma non risolvere** — nessun endpoint (`POST /comments/:id/resolve`, `PUT` e
`PATCH` rispondono tutti e tre 404, `resolved_at` è in sola lettura): la spunta
la mette una persona nell'interfaccia.

> **Quando la spunta non è tua, la risposta È il verbale.** Un thread che qualcuno
> risolve senza risposta perde la ragione della chiusura, che è l'unica cosa utile
> a chi lo rilegge fra un mese. Per questo ogni risposta porta **la misura, la
> correzione e dove sta la prova** — e quelle che non chiudono niente lo dicono,
> invece di ringraziare.

**Il raggruppamento per testo ha ridotto 74 thread a cinque famiglie più sei
casi.** SFONDO 42 · TAGLIATO 12 · SPAZIO 7 · TIER 6 · LAYOUT 1, e sei specifici.
*Il valore del raggruppamento non è l'ordinamento: è che quaranta commenti che
dicono la stessa parola sono una decisione presa una volta* — e infatti uno dei
pin lo scrive («sfondo (vale ovunque)»).

**Il censimento rifatto per poter rispondere onestamente**: **213 sample tray, 10
scacchiere, 0 sbordi, 2 ritagli deliberati** — questi ultimi ora dichiarati nel
nome del nodo, perché un ritaglio voluto che non si dichiara viene tolto dal
primo censimento che passa (la regola già pagata sul grigio «Crescere
sostenibili»).

> **Una risposta a un rilievo va misurata come una correzione, e due volte la
> misura ha cambiato la risposta.** Su `abstract-default-6col` («sicuri che serva
> un componente a parte?») il conto dei consumatori — camminando **tutte** le
> page, non solo le 204 bande — dà **zero istanze**, e la descrizione del set
> dichiarava già che nel kit a distinguerlo non è un componente ma la **colonna**
> che lo ospita (`col-sm-6` contro `col-sm-12`, stessa ancora `#content-abstract`,
> stessa pagina di markup). Il rilievo aveva ragione, e la risposta al secondo
> pezzo della domanda («sarebbe un bb o un atomo») è che la domanda non si pone:
> la conclusione non è riclassificare, è ritirare.

> ⚠ **La camminata su tutte le page in una `use_figma` sola va in timeout**, e la
> lettura era in sola lettura quindi non ha lasciato niente a metà. Si spezza per
> page, dichiarando quanti nodi si sono visitati e se la coda è stata troncata:
> *un censimento che non dice di essersi fermato risponde «zero» con l'aria di
> aver guardato.*

> **E dove la misura non basta, la risposta chiede un dato invece di indovinare.**
> Tre thread restano aperti di proposito con una domanda dentro: il segnaposto di
> `.media-detailed-image-vertical` (l'asset esiste in tre cartelle con fotografie
> diverse — *la cartella fa parte dell'identità* — quindi quale mostri il campione
> è una scelta, non una misura), il set a cui si riferisce «mettiamo un "icon" nel
> nome» (il pin cade sulla descrizione del blocco, non su un componente), e se
> «cambiare quella del componente» su `figure-table` significhi il set o la
> variante. *Una risposta che indovina il bersaglio costa più di una che chiede.*

Stato dopo il giro: **155 radici aperte, 96 con risposta e 59 senza** — 15 recenti
(31/08–02/09) e 44 storiche del 2024-2025, che sono la popolazione già nominata
qui: *aperto non vuol dire azionabile*, e su quelle il pin in metà dei casi non
risolve più a nessun nodo.

## I quindici recenti, e il predicato che descriveva sé stesso (03/09)

Chiusi i thread aperti che restavano del 31/08–02/09: **zero commenti del 2026 senza
risposta** (155 radici aperte, 111 con risposta; le 44 mute sono tutte del 2024-2025,
la popolazione già nominata qui — *aperto non vuol dire azionabile*, e su metà di
quelle il pin non risolve più a nessun nodo). Cancello **identico riga per riga** al
baseline dopo ognuna delle tre correzioni.

> ⚠ **Correzione a me stesso: le bande del ciclo sono 200, non 204.** Le note recenti
> di questo file scrivono «204 altezze»; il dump misura `frameTotali: 200`, il TSV ha
> 50 righe per parte e il baseline in repo somma 200 righe. Il numero cambia con la
> page (196 mentre `menu` stava fuori, 200 dopo, meno `banner`, più `menu-detail`), e
> l'unico posto che se ne accorge è la guardia sul totale — che infatti dice 200.

**Sette pin su quindici non risolvono, e non è il caricamento delle page.** Riprovati
con tutte e diciotto le page caricate (`getNodeByIdAsync` risponde `null` su una page
non caricata, ed è la prima cosa da escludere): le tre ancore sono cancellate davvero.
Il rilievo però non si butta — dove il testo nomina una **classe** misurabile in
generale la si censisce, invece di indovinare il bersaglio.

> **Un FRAME con fill `tier/cs/surface` e stroke `#9747ff` dichiara di essere un
> COMPONENT_SET senza esserlo.** Quattro casi, tutti su Feedback, **id contigui** —
> cioè un evento unico, non un accumulo — ognuno con dentro **un solo COMPONENT**
> (`stepper`, `steps`, `progress-bar-divider`, `profile-completion-ring`). Non è
> arredo casuale: qualcuno ha vestito un frame col token della superficie di un set.
> Sciolti col predicato dei tre passi (non porta valori sulle istanze — non ne ha;
> non nomina un elemento del kit — ripete il nome del figlio; non porta property —
> sta in un sample tray): **campioni fermi al pixel**, sample tray che si stringono di 82.
> Il difetto si vedeva come un fondo bianco su `.steps`, che nel kit è **trasparente**
> a tutti e tre i livelli (`ol`, `li`, `span.step-desc`, misurato su `cerca-spedizioni`
> a 414 e 1334 coi collapse aperti).

> **Un censimento che accusa un terzo della popolazione descrive il proprio predicato
> — settima volta, e stavolta il colpevole era il MECCANISMO.** «Icona accesa, con una
> scatola, e `absoluteRenderBounds` nullo» dava **255 casi su 725**: 252 erano nodi
> **`isMask`** («Icon library mask»), che per contratto non dipingono — il colore lo
> mette il rettangolo fratello. Escluse le maschere restano **tre**, e sono due cose
> diverse: una voce del carosello fuori pista (attesa) e **due frecce vere**.

> **La tela di un COMPONENT_SET che ritaglia mozza ciò che una variante disegna fuori
> dalla propria scatola.** Le frecce di `carousel-services` rendevano **80×7** invece
> di 80×36 nella sola variante `xs` — e il modello era già giusto: lo slot `Services`
> ritaglia (è la `.slick-list`) e le frecce sono `ABSOLUTE` a `y=-45`, che è il
> `top: -53px` del kit. A tagliarle era il **set**, con `clipsContent: true` e la
> variante `xs` posata a 16px dal bordo. Il difetto compare su una variante sola
> perché è l'unica abbastanza vicina al bordo: le sorelle, più in basso, stavano
> dentro. *Il ritaglio di prodotto va sullo slot; la tela del set non è un contenitore
> di prodotto e non deve ritagliare.*

> **Il portatore del gap in un contenitore a slot è lo SLOT, non il COMPONENT.** Su
> `list family=icon` il componente dichiarava `itemSpacing 17,6` e il layout lo faceva
> lo slot `Items` con 16: ho scritto il valore giusto sul nodo sbagliato e la misura
> non si è mossa. Un COMPONENT con un figlio solo ha il gap **inerte** — e un valore
> impostato e inerte è peggio di uno mancante, perché il pannello lo mostra come se
> governasse il layout. Ora è a 0 e la ragione sta nel nome dello slot.

**`.list-icon` si riconduce a `list family=icon`, e la variante c'era già** — ma tre
valori divergevano dal kit e andavano allineati prima di poterlo dire: `meta` era
14/20 dove il kit dà **16/24 peso 400** (nel `.list-icon` il secondo `<p>` ha lo stesso
corpo del primo, cambia solo il peso del primo), il gap fra i due paragrafi era 4 dove
`li p { margin-bottom: 0 }`, e quello fra le voci 16 dove il `margin-bottom: 1.1rem`
dà **17,6** (e sull'ultima 0, che è esattamente ciò che fa `itemSpacing`). Dopo: voce
**54** a due righe e **78** a tre, e sul kit la lista di `form-01` fa
`54 + 17,6 + 54 + 17,6 + 78 = 221,19`, che è il numero del DOM. ⚠ La correzione dello
stile **non si è propagata** alle quattro varianti `file` sorelle — verificato dopo la
scrittura, ed è la ragione per cui questo stato era modellabile.

> **«Ombra croppata» era il kit, e l'aritmetica lo dimostra senza guardare.** Tre card
> comparison da 298 con gutter 24 chiedono **942** di contenuto e ne hanno **940**: la
> terza sborda di 2, e siccome l'ombra `2px 2px 8px 8px` si estende **18 a destra**
> (e 14 a sinistra), la sua ombra destra esce a 978 contro un ritaglio a 976. Nel kit
> le card stanno a `x = 18, 340, 662` dentro una `.slick-list` da 976, e in Figma
> **agli stessi identici numeri** — `absoluteRenderBounds` 330 · 330 · **328**.
> Allargare il gioco o togliere il ritaglio ci allontanerebbe dal kit.

## Il render bounds è un rilevatore che il ciclo non usava (03/09, `landing` e `premium`)

Cancello visivo eseguito sulle due schermate che erano `✅⚠` — chiuse sui numeri col gate
**ereditato** dalla gemella. `landing` **25,75 / 20,32 / 17,10 / 14,74 % → 7,96 / 6,46 / 5,96 /
4,58 %**, `premium` **→ 7,91 / 6,46 / 6,05 / 5,04 %**, con le **quattro parti del gate identiche
alla cifra al baseline** (556 345,4052) dopo ognuna delle sei correzioni: nessuna muoveva un
pixel. Dettaglio in [`scratchpad/schermata-landing.md`](scratchpad/schermata-landing.md).
Il ciclo per schermata è ora **47 chiuse verificate, 1 gate da rivalidare** (`scheda-default`),
0 in corso, 0 da fare.

> **`get_screenshot` che torna 755 su un frame da 414 è una misura, non un incidente.** Il
> render bounds di un frame include ciò che sborda, e il confronto con la scatola è un
> rilevatore di **sbordo orizzontale** che costa una riga e che il ciclo non aveva mai usato —
> le tre misure guardano tutte l'altezza. Censito sui 200 frame: **19 sbordano, tutti a xs,
> tutti di 341 px esatti**, cioè un evento unico.

> **La main di un COMPONENT_SET a xs è larga 743 (il tetto della banda), quindi un `FIXED` che
> coincide con la sua tela è invisibile sulla main e sbaglia su ogni istanza.** Il
> `footer-accordion` era `FIXED 743` in un `col-md-10` che è `FILL`: sulla variante (tela 767)
> i due valori coincidono, sull'istanza da 414 la colonna scende a 390 e l'accordion resta 743.
> Il kit dà al `.panel-group` del footer **la larghezza della colonna** (390 a 414, 720 a 768),
> cioè `FILL`. Due nodi corretti, **sbordi 19 → 0**.

> **Il modello giusto era già nel file su quattro consumatori su sei, e il suo NOME lo
> dichiarava.** I due margini del kit dell'accordion — `h2 { margin-bottom: 8 }` e
> `.panel-group { margin-bottom: 20 }` — erano ripiegati dentro la **prima voce**, con una
> distribuzione diversa a ogni banda (32/20 · 40/12 · 48/4) ma **somma sempre 52**. Su
> `serv-online-*` e `scheda-default` il nodo si chiama già `main-pills-wrap (gap 8 = h2 mb ·
> pb 20 = panel-group mb)`. *Il precedente c'era e nessuno l'aveva esteso*, e trovarlo è
> costato un censimento dei sette consumatori del set, non una decisione di modello.

> **Una distribuzione che varia per banda a somma costante è la firma di chi ha aggiustato a
> occhio.** Vale per l'accordion (52 in quattro modi diversi) come per i `mt-2` delle card
> reactive (8/16 a xs, 8/8 da sm dove il kit dà 16/8 e 16/0). Un valore sbagliato ma
> **costante** può essere una lettura del kit fatta male; uno che cambia per banda a totale
> invariato no.

> ⚠ **Un minimo sul bordo del raggio di `scostamento.py` non è un minimo.** Col raggio di
> default (4) le regioni davano `dy=±4` con diff ancora alto e si leggono come antialiasing; a
> raggio 14 il minimo vero è `dy=−8` con diff 5,12 contro 16,52 al vicino. Il controllo costa un
> parametro.

> ⚠ **E il predicato «il nome contiene un em dash» perde 16 pagine su 50 senza fallire.** I
> frame di pagina si trovano con la regex **completa** (`^(.*) — (xs|sm|md|lg)$`), non fermandosi
> al primo nodo che contiene il trattino: sedici pagine stanno dentro contenitori che l'em dash
> ce l'hanno nel proprio nome (`gamma — Gamma prodotto`, `home — Homepage`, `brand — Pagina
> Brand`, …), e una camminata che si ferma lì risponde **34** invece di 50 con l'aria di aver
> guardato.

**Fatti del kit da non ri-derivare.** `ul.list-check` ha **due** margini a seconda del
contenitore: `-4 0 4 0` dentro `.panel-cards-basic` (a tutte e quattro le bande) e `8 0 8 0`
dentro `.box-editable-area`. Delle tre card reactive di `landing`/`premium`, **la 1 e la 3
portano `mt-2` sul `.btn-container` e la 2 no** (`cards-reactive-03/07/08` contro `-05`). Il
`.btn-container` del form è `btn-container-left my-2 clearfix`, coi bottoni al bordo sinistro
del contenuto (x 29 · 49 · 67 · 219). Il footer di `landing` include `footer-content-main.html`
(senza accordion) e quello di `premium` `footer-content-info.html` (con): Figma modella
correttamente tutti e due.

## La `ul` è un componente, e lo slot ne contiene UNO (03/09)

Rilievo dell'utente sul thread 1905371651: *«perché qui usati direttamente li senza ul?»*, e
alla mia prima risposta — «il padre possiede e genera la `ul`, lo slot contiene gli item» —
la replica **«io ancora non lo vedo risolto. Devi usare il componente apposito per le ul»**.
Aveva ragione: lo slot `Voci` di `abstract-advantage` conteneva **quattro `list-item` nudi**,
e l'unico posto in cui la `ul` esisteva era il nome del nodo.

Struttura ora: `Voci [SLOT] → ul.list-check [INSTANCE di list family=check] → Items [SLOT] →
4 × list-item`. **8 varianti main + 36 slot autorati in pagina su 9 schermate**, verificati in
chiamata pulita (36 su 36 nella forma attesa, zero anomali), e le **quattro parti del cancello
identiche alla cifra** (556.345,4052).

> **Un componente che non compare nell'albero non è un componente: è un nome.** La mia prima
> risposta descriveva un modello coerente — il padre genera il tag, lo slot i figli — e il
> difetto è che quel modello non è verificabile da nessuna parte: chi apre il file vede quattro
> voci in un contenitore, e per sapere che c'è una `ul` deve credere alla nota. Con l'istanza,
> `padding 0` e `gap 0` sono **misure del componente**, non una convenzione tramandata.

> **Il costo zero è la verifica, non un effetto collaterale.** `list family=check` ha la `ul` a
> padding 0 e gap 0: sostituirla ai `li` nudi non può muovere un pixel, e se ne avesse mossi
> uno il portatore non sarebbe stato equivalente. *Un cambio di carrier si verifica dal fatto
> che NON muove niente* — quarta volta, dopo le utility di spaziatura, lo split `utility/` e la
> scala primitiva.

⚠ **Tre trappole, e due le ho pagate.**

> **Materializzare uno slot rigenera gli id di TUTTI i suoi figli, quelli di default compresi.**
> Avevo raccolto i quattro id da conservare e rimosso tutto il resto: dopo il primo
> `appendChild` gli id erano diventati `I…;…`, il `Set` non combaciava con nessuno, e ho
> cancellato **4 figli su 7** — una voce vera insieme ai tre default. Ricostruita clonando la
> gemella dalla banda accanto. La forma che regge non indicizza per id: si rimuovono i tre
> default **per posizione** (`items.children[0].remove()` tre volte) subito dopo il primo
> append, e poi si appendono gli altri.

> **Un figlio di slot che si può rimuovere è AUTORATO; uno ereditato no — e la prova è
> distruttiva.** Per sapere se lo slot di `scheda-default — sm` fosse autorato ho tolto il
> primo figlio: era rimovibile, quindi autorato, e quindi l'ho perso. La prova va fatta su
> materiale usa-e-getta, oppure si legge `overrides` dell'istanza invece di provare.

> **Rinominare un layer lo rinomina in TUTTE le varianti del set.** Il nome dello slot `Items`
> di `list` dichiarava «gap 17,6 = il `margin-bottom: 1.1rem` delle `.list-icon`» su uno slot
> il cui gap è **0** per `family=check`: un'ancora falsa. La correzione mirata alla sola
> variante non esiste — il nome è condiviso — quindi il nome deve essere vero per **tutto il
> set**, e ora elenca il gap per famiglia: 0 su check/arrow/arrow-large, 8 su
> inline/applfunction, 17,6 su file/icon (`core.css:10757`), 18,4 su bordered.

## Il cancello visivo di `scheda-default` (03/09) — sette correzioni, zero pixel

L'ultima delle tre `✅⚠`, cioè delle schermate chiuse sui numeri col gate **ereditato**
invece che eseguito. Blocchi 8×8 **10,47 / 8,47 → 8,41 / 8,32 → 8,29 / 7,62 → 7,32 %**, e le
**quattro parti del cancello identiche riga per riga al baseline (556 345,4052) dopo ognuna
delle sette correzioni**. Con questa il ciclo per schermata non ha più nessuna schermata da
rivalidare: `SENZA_GATE` è vuoto, e i 54 marcatori di gruppo sulla page concordano con la
tavola (48 ✅ · 2 ✂ · 4 ⬜, che sono i drawer e non sono schermate). Dettaglio in
[`scratchpad/schermata-scheda-default.md`](scratchpad/schermata-scheda-default.md).

**Quattro delle sette erano «totale giusto, distribuzione sbagliata»**, la classe già nominata
qui tre volte in tre giorni: il `button-group` di `card-reactive-icon` a `8/8` dove il kit dà
`16/0`; il gap di `card-bg-stretch` che contava **due volte** il `margin-bottom` dell'heading;
il suo `Corpo` a gap 8 e footer 52 invece di 16 e 44. Due erano **contenuto di default mai
autorato** (30 CTA comparison con icona ed etichetta «Button»; 12 illustrazioni
`Badge-80x80` dove il kit carica il **proprio** segnaposto, `ico-generic-placeholder`), e una
era il float del logo cdp, non modellato a sm.

> **Le coordinate assolute in Figma sono PER PAGE, quindi proiettare un pin fra page è
> aritmetica senza significato.** Tre commenti risultavano «dentro `scheda-default`» e due
> erano ancorati alle page `Card` e `Section`, dove la stessa `x` capita di sovrapporsi. Il
> passo che manca al censimento non è una tolleranza: è **risolvere la page dell'ancora** e
> restringere a quella. Con quello i pin veri erano uno.

> ⚠ **Un `return` dopo una corrispondenza di nome perde ciò che sta dentro.** Il censimento
> `/reactive/i` si fermava su un'istanza chiamata `content (reactive-basic)` che **contiene**
> le quattro card: quattro per banda invisibili. E il nome non è nemmeno una chiave affidabile
> — su `assistenza-recupero-credenziali` le stesse istanze si chiamano `cards-reactive-03`,
> cioè col nome dell'**include**. Il predicato che regge è `mainComponent`.

> **Tre righe si sono mosse mentre la somma di parte restava identica alla cifra, perché si
> annullavano dentro la stessa parte** (`assistenza-recupero-credenziali −16`, `landing +8`,
> `premium +8`). Le ha viste solo il `diff` riga per riga. La causa era per consumatore, e sta
> nel markup: `cards-reactive-basic-02` non ha `mt-2` (padding-top 8), e a **xs** ogni
> `.btn-container` porta il `margin-bottom: 8` di `core.css:12744`. *Il cancello non è il
> totale, e non è nemmeno la somma di parte.*

> ⚠ **`remove()` su un clone dentro un COMPONENT è vietato — e siccome `use_figma` è
> transazionale, la chiamata intera si annulla.** Le prove di rottura del testo (il punto in
> cui una riga va a capo) vanno fatte sulla page `sandbox` (`6650:2723`), non dentro il
> componente che stai misurando.

> **Cambiare `layoutMode` reinterpreta il sizing dei figli — quarta volta.** Il `FILL` scritto
> sulla riga del float è diventato «dividetevi l'altezza» appena il genitore è passato a
> `VERTICAL`, e il testo è collassato a larghezza 1. Dopo un cambio di `layoutMode` si
> riscrivono **tutti e due** gli assi su **ogni** figlio. E `figma.createFrame()` nasce
> ritagliando: nel kit `.row` non ritaglia.

> **La banda in cui sta un difetto si trova scansionando lo scostamento verticale in finestre
> lungo la pagina, non guardando il diff totale.** `scostamento.py` su una regione dice se è
> rasterizzazione (`dy = ±1` che dimezza la differenza) o contenuto (nessuno scostamento la
> abbassa); ripetuto su finestre successive, stampa il **perimetro** della banda spostata,
> cioè il nodo. È così che sono usciti i due −8 a lg.

⚠ **Voce di sistema aperta dal gate**: **69 bottoni su 9 pagine** portano a lg il contenuto di
default dello slot mai autorato — la firma è `Label Text === "Button"` **e** `Has Icon ===
true` insieme. È un giro di famiglia, non di schermata. E resta il marchio del footer a xs (117
contro 124), aperto dal 21/08 su tutte e 50 le pagine.

## Il kit ha TRE padding per lo stesso bottone, e a sceglierli è il FRATELLO (03/09)

Misurato aprendo la voce che il gate di `scheda-default` aveva lasciato in coda. Diario,
numeri e perimetro in
[`scratchpad/famiglia-button-default-padding.md`](scratchpad/famiglia-button-default-padding.md);
sonda nuova `tools/gate/sonda_btn_default.mjs` (50 pagine × 4 larghezze, **502 `.btn-default`
resi**, base in `scratchpad/btn-default-padding.json`).

**Fatti del kit da non ri-derivare.** `.btn-xs.btn-default:not(.btn-cta)` ha
`padding: 2px **0**` (`core.css:9967`); **`.btn + .btn-xs.btn-default:not(.btn-cta)`** ha
`2px **4px**` (`:9974`) — una regola sul **fratello adiacente**; `.btn-responsive.btn-default`
ha `2px **8px**` e raggio 10 nelle **due bande chiuse** xs e sm (`:13494` e `:13705`), e da md
cade sul `2px 24px` del `.btn-default` base. Resi: **164 · 64 · 10 · 22**.

> **Un grep sul markup non sa leggere una regola sul fratello adiacente, e la sua
> approssimazione è plausibile.** Il mio primo conteggio (tag `.btn` precedente entro 400
> caratteri nel file) dava 142/10/17; il DOM dà **164/64/10**. Il fratello adiacente nel DOM
> non è il tag precedente nel sorgente — fra i due c'è lo `<span class="block-xs">` che il kit
> mette attorno a ogni bottone. *La trappola dei fratelli era già scritta qui il 05/08, dal
> lato di chi misura; questa è la stessa vista dal lato di chi censisce.*

> **Prima di progettare un carrier, guarda se l'asse c'è già con un altro nome.** `button-default`
> ha `Margin = default | none`, e a `Size=xs` valgono **4** e **0**, cioè esattamente i due casi
> `.btn-xs` del kit. Il nome non suona come un asse di padding e per mezz'ora ho cercato dove
> aggiungere una taglia: a mancare non era il modello ma **chi lo usa**. Manca solo il terzo
> caso, il responsive (padX 8, 10 nodi su 5 pagine).

> ⚠ **Il padding orizzontale di questo bottone è la SOMMA di due wrap annidati, e leggerne uno
> solo dà un numero sbagliato.** `Size=default` è `wrap 16 + wrap 8 = 24` e combacia col kit al
> centesimo; leggendo solo il primo avevo concluso «padding 16 contro 24, distribuzione
> sbagliata» e stavo per aprire una voce che non esiste.

**Il difetto vero è che la ripartizione è INVERTITA.** Sulle 200 bande ci sono **183** istanze
rese di `button-default`: le 18 a `Size=default` combaciano col kit al centesimo, e le **165** a
`Size=xs` si dividono **133 `Margin=default` (padX 4) contro 32 `Margin=none` (padX 0)**, dove il
kit dà **64 contro 164**. Su `home` il kit dà `17/0/0` e Figma `0/10`: **ogni bottone è 8 troppo
largo**; su `bpol/conti` e `bpol/carte` il verso è opposto.

> **Un padding sbagliato qui non muove nessuna altezza: cambia solo la LARGHEZZA, e si vede solo
> se il testo va a capo.** Invisibile alle 200 altezze, alle fasce e quasi al diff a blocchi su un
> bottone corto — per questo sopravvive su tredici schermate chiuse a Σ 0.

### E la voce che l'ha aperto era falsa di quaranta volte

Il diario di `scheda-default` chiudeva con «69 bottoni su 9 pagine portano il contenuto di default
dello slot, firma `Label Text === "Button"` **e** `Has Icon === true`». Con
`skipInvisibleInstanceChildren = false` quei nodi sono 160 sulla **sola parte 0** — e
`absoluteRenderBounds` è `null` su **159 su 160**: sono i secondi bottoni dello slot `Bottoni`,
spenti **per contratto**. Filtrando su ciò che rende, la popolazione è **4 nodi su 3 pagine**
(`a03` sm, `b01` xs·sm, `b03` sm), corretti in una passata con le etichette del kit
(«Acquista con operatore», «Scopri di più») e **200 altezze identiche alla cifra**.

> *Una voce di backlog con un numero dentro va ri-censita prima di eseguirla* — sesta volta, e
> stavolta il numero era gonfio di quaranta volte. La firma giusta per questa classe non è
> `Label Text === "Button"`: è quella congiunzione **più** `absoluteRenderBounds !== null`. Senza
> il secondo termine il censimento descrive lo SLOT, non la pagina.

## Il vocabolario è in inglese, la prosa in italiano (direttiva utente, 03/09)

> **«Eliminiamo gli italianismi come "piede" al posto di footer ecc: sono ridicoli.»**

La regola che ne esce, e che è verificabile: **i NOMI — layer, componenti, varianti, property,
variabili, stili, file dei template — sono in inglese e portano il termine del kit dove esiste.
La PROSA — descrizioni, testo delle tavole, ragioni attaccate a un nome — resta in italiano.**
È la stessa cosa che il file già diceva in un'altra forma (*«il nome del componente È il
selettore»*): un nome tradotto costa una traduzione a ogni lettura, e quella traduzione nessuno
la scrive.

**⚠ E ha un'eccezione che vince su tutto: se il termine viene dal KIT, resta.**
`.menu-navigazione-item` (classe `.menu-navigazione`), `offcanvas-assistenza-content`
(`#assistenza-side`), `abstract-myposte-conti`, `abstract-vol`, `cosa-ti-serve` (nessuna classe
dedicata, il nome è il titolo dello showcase) e i valori `template=elenco|tabella` di
`abstract-advantage` (i nomi delle pagine del kit) **non si toccano**: lì l'italiano è il
selettore, e tradurlo romperebbe l'ancora.

Fatto in un giro, a **cancello identico riga per riga sulle quattro parti** (556 345,4052) —
una rinomina non muove un pixel, ed è la sola verifica che serve:

| | n |
|---|---:|
| nomi di layer | **1163** (`testata`→`header` 228, `corpo`→`body` 211, `sample tray`→`sample tray` 213, `Riga`→`Row` 77, `nota`→`note`, `binario`→`rail`, `bolla`→`bubble`, `campione`→`sample`, `freccia`→`arrow`, `pallino`/`puntino`→`dot`, `anello`→`ring`, `pista`→`track`, …) |
| component set | **8** (`banner-campagna`→`banner-campaign`, `carousel-servizi`→`carousel-services`, `advantage-detail-spec-riga`→`-row`, `.advantage-detail-spec-contenitore`→`-container`, `progress-livello-profilo`→`progress-profile-level`, `box-summary-riepilogo`→`box-summary-account`, +2 figli) |
| property | **44** (i `mostra-*` → **`show-*`**, che era già la convenzione della maggioranza; `Titolo`→`Title`, `Voci`→`Items`, `Righe`→`Rows`, `icona`→`icon`, `tipo`→`type`, `Corpo *`→`Body *`, `valore-in-evidenza`→`value-emphasis`, `chiusura-*`→`close-*`) |
| valori di variante | 4 (`body=paragrafo\|elenco` → `paragraph\|list`) |
| variabili | 7 (`component/carousel/**servizio**` e `**servizi**` erano due nomi per la stessa famiglia → `services`) |
| pill del tier | **121** `COMPONENTE` → `COMPONENT`, che allinea il trio con `BUILDING BLOCK` e `ATOM` |
| template Code Connect | 35 file, 7 rinominati; `tsc` pulito, zero drift di enum |
| documentazione | 426 occorrenze di `piede`/`testata` in 109 file, **residuo 0** |

> **Il censimento va fatto sui nomi SCELTI, e un TEXT non ne ha uno.** Il nome di un TEXT è la
> sua stringa: contandoli, «È il corpo del testo corrente…» risultava un nome con un
> italianismo. Escludendoli, il conto passa da 1383 a 1106 e descrive il vocabolario invece
> del contenuto.

> **Il vocabolario PUBBLICATO era quasi pulito, il difetto stava nei layer.** Su set,
> componenti, variabili e stili gli italianismi erano **due**; nei nomi dei layer 1106. È il
> contrario di quello che mi aspettavo, e cambia dove si guarda: la parte visibile a chi
> compone in Figma non è l'elenco dei componenti, è l'albero.

> **`mostra-*` non era solo un italianismo: era la minoranza incoerente.** L'header usava già
> `show-top-bar`, `show-menu`, `show-search`; i campi `has-*`. Diciotto property su `mostra-`
> contro decine su `show-`/`has-`: la traduzione e l'unificazione erano la stessa correzione.

⚠ **Trovato di passaggio, e non era una rinomina**: `hero-intro` aveva **due varianti con lo
stesso nome** (`breakpoint=xs, concept=a-promo, colonne=5+7`), identiche alla firma e con la
copia più recente a **zero istanze**, offset di (+16,+16) — un duplicato accidentale.
`componentPropertyDefinitions` **solleva** su un set in quello stato, quindi ogni censimento
che lo attraversa muore: è così che è saltato fuori. Rimossa la copia, 19 → 18 varianti.
*Un set con varianti in conflitto continua a rendere: non lo trova nessuna misura di geometria,
lo trova chi interroga le property.*

⚠ **Restano in italiano, dichiarati**: i nomi di file del `scratchpad/` (sonde e misure di giri
passati — `sonda-piede3.mjs`, `sonda-campagna*.mjs`), che sono materiale di lavoro citato nei
diari, non vocabolario del sistema.

## Legare una variabile su una MAIN sovrascrive l'override d'istanza (03/09)

Seconda metà della voce «niente valori hard coded»: dopo il cartiglio (3053 legami, arredo
della documentazione), il **prodotto**. Su 11 page di libreria, **4350 letterali di
spaziatura** dentro i component set; **540 legati**, con le quattro parti del cancello
identiche alla cifra al baseline (**556 345,4052**). Dettaglio, tabella per page e residuo in
[`scratchpad/spaziature-legate.md`](scratchpad/spaziature-legate.md); passata rieseguibile in
`tools/gate/lega_spaziature.js`.

> **`itemSpacing = 16` ha quattro candidati e la scelta dipende dal ruolo — tranne quando la
> STESSA famiglia lega già un token su quello stesso campo con quello stesso valore.** Lì
> l'ambiguità che rende non automatizzabili le spaziature l'ha già sciolta un essere umano
> dentro quello stesso componente, e il letterale accanto è una dimenticanza. È l'unica fetta
> automatica difendibile: **642 univoci su 4350**, e fuori da quella si riporta invece di
> scrivere (86 ambigui, **3622 senza precedente** — il backlog vero, che chiede la misura
> kit-side per famiglia).

> ⚠ **Un token PER MODO non si lega su questo criterio, e la guardia non è il valore: è la
> costanza.** `resolveForConsumer` sulla main risolve al modo della main; un'istanza che pinna
> un'altra banda leggerebbe un altro numero. Si segue la catena di alias e si scrive solo se
> **nessuna** variabile della catena varia fra i propri modi — le **102 rampe** trovate
> (`component/button/group/margin`, `component/card/default/panel-padding`, …) sono precedenti
> validi e vanno legate a mano, dove il consumatore la rampa la vuole davvero.

> ⚠ **E la guardia che mancava: scrivere `setBoundVariable` su un nodo di una MAIN CANCELLA
> l'override che un'istanza porta su quel campo.** La verifica «risolve al letterale» vale sul
> main; l'istanza che sovrascriveva con un valore *diverso* prende il valore del token. Costo:
> **5 righe su 200** — `login` −4 a xs·sm, `assistenza-recupero-credenziali` +6 a sm·md·lg —
> su due schermate **chiuse a Σ 0**.

> **Le altezze sono il rilevatore COMPLETO di questa classe per i campi che governano
> un'altezza**: un override sovrascritto con lo stesso valore non muove niente, uno con un
> valore diverso muove la geometria e il cancello lo vede. Il residuo è la **larghezza**, e si
> censisce a parte: dei **2246** nodi d'istanza con un override su un campo ora legato,
> **nessuno è un padding** (tutti `itemSpacing`) e **222** stanno su un contenitore orizzontale
> in `HUG`, cioè gli unici in cui il gap decide una larghezza. Sono **cinque nodi distinti,
> ognuno con un solo valore su tutte e 200 le bande**. *Un clobbering produce DUE valori per
> lo stesso nodo — le pagine che l'override ce l'avevano contro quelle che no: l'uniformità è
> la prova che non è successo.*

> **La riparazione non è rimettere l'override: è chiedersi perché l'istanza sovrascriveva.**
> Due volte su due l'override mascherava un difetto della **main** contro il kit.
> `abstract-login`: le varianti `md` e `lg` legano `component/main/heading/margin-bottom` (=8
> ai quattro modi), **`xs` e `sm` portavano un letterale 4** e `login` compensava con 8 — il
> kit dà `margin-bottom: 8` all'`h1` a ogni banda (`.abstract-heading` = 42+8+56+8+24+8 =
> **146**). `media-wizard layout=media`: `breakpoint=xs` gap 8 e **`sm` gap 16**, e il kit dà
> **8 a ogni banda** (a 768 `media-wrap` = 36+8+24+8 = **76**, `.media-wizard` **78**, cioè
> l'altezza dell'icona). *L'incoerenza fra varianti sorelle nominava tutte e due senza il kit;
> il kit ha detto solo quale delle due avesse ragione.*

> ⚠ **Il censimento dei consumatori si fa PER VARIANTE.** `media-wizard` ha due consumatori
> vivi — `assistenza-recupero-credenziali` (`layout=media`) e `cerca-risultati`
> (`layout=grid`) — e correggere le quattro varianti `media` non tocca l'altro di un pixel.
> Contarli per *famiglia* avrebbe fatto sembrare la correzione rischiosa quanto non era.

> ⚠ **Dopo aver corretto una main, le istanze restano stantie e NESSUNA LETTURA le scioglie**
> — nemmeno il BFS del cancello, che legge `absoluteBoundingBox` su ogni discendente: le
> quattro istanze di ARC davano 84 col gap già a 8. Le scioglie la **scrittura di
> perturbazione** (`itemSpacing = v + 0,01` e ritorno), che va poi seguita dal **ri-legamento**,
> perché scrivere `itemSpacing` dentro un'istanza cancella il legame a variabile.

> ⚠ **La `fnv` scritta in JS con `(h * 0x01000193) >>> 0` non è confrontabile con la stessa
> in Python**: `h * 16777619` supera 2^53 e il double perde precisione. Le somme di parte sì —
> e il confronto che tiene resta **riga per riga**, perché due errori di segno opposto dentro
> la stessa parte danno la stessa somma (`login` −4 e `assistenza-recupero-credenziali` +6
> stavano tutti e due in `p1`, che è uscita a +2 invece che a zero).

## Su un design system maturo il valore condiviso è il sintomo che il semantico funziona (03/09)

Terza voce della coda — *«assicuriamoci che non ci siano stili o variabili ridondanti»*.
Censimento sui **quattro carrier** (alias fra variabili · legami da stile · `boundVariables`
di nodo · alias su property d'istanza), 117 000 nodi: **843 variabili consumate su 931**.
Rimozioni difendibili: **quattro**. Dettaglio, classificazione delle 88 orfane e voci aperte
in [`scratchpad/censimento-token-stili.md`](scratchpad/censimento-token-stili.md).

> **63 gruppi di variabili condividono un valore e nessuno è un doppione.** Primitiva +
> semantica con lo stesso numero *è* la catena di tier; `color/feedback/{label,border,icon,
> background}/success` sono quattro **ruoli** su un colore, ed è esattamente ciò per cui un
> livello semantico esiste — il giorno in cui il bordo di successo cambia si tocca una riga
> sola. Su 120 stili di testo i gruppi con metriche identiche sono **due**, e dentro ci sono
> cinque ancore distinte del kit. *Il predicato «stesso valore» misura il valore, non il
> ruolo: proporre di fondere quei 63 gruppi porterebbe 200 token a 60 e renderebbe
> impossibile ogni correzione mirata.*

**La ridondanza vera era una famiglia modellata due volte, con i consumatori spartiti.**
`component/cerca/filter/*` e `component/search-filter/*` descrivono la **stessa** barra
filtri, sugli stessi nodi e con gli stessi valori: `cerca-mappa` legava la prima,
`cerca-mappa-risultati` la seconda. Consolidata su `search-filter` — *il posto in cui un
componente viene usato non è il suo nome*, la regola di `support` → `wizard` — creando
`component/search-filter/button-width` e cancellando le tre gemelle a censimento verde
(0 · 0 · 0 su 112 310 nodi). E lo stile `.demo/hero/concept-b/bg-07`, che il kit non ha
(`bg-color-custom-01..06`, `core.css:8036-8059`): regola dell'ancora, cancellato. ⚠ `bg-03`
e `bg-06` restano orfani **e si tengono**: le classi esistono, e una famiglia dichiarata si
tiene intera come si tiene una colonna inutilizzata di `tech/grid`.

> ⚠ **`typography/size/N` significava due cose, e la differenza era il NUMERO.** In
> `.Primitives` N è il **gradino** (`size/9` = 32, `size/16` = 60), in `.Documentation` sono
> i **pixel** (`size/9` = 9): otto nomi identici con valori diversi. È la classe di
> `button/default/height-md`. Rinominata la scala della documentazione in
> **`typography/size-px/N`** — si rinomina la collection **privata**, non le primitive
> pubblicate: il nome delle primitive è onesto *come indice*, e cambiare un vocabolario
> pubblicato è una decisione di chi possiede il sistema.

> **«Zero consumatori» non è la definizione di orfana: la definizione è «nessuno la legge»,
> e un lettore può stare fuori da Figma.** `Is Link` è la prova — non visiva, referenziata da
> nessun nodo, letta da **cinque template Code Connect**: ogni censimento sui carrier la
> propone per la cancellazione. Delle 88 orfane, **47 si tengono per costruzione** (gradini
> di scala, colonne della tabella `tech/grid`, arredo della documentazione, e tre che non
> possono avere consumatori perché Figma non lega la distanza fra due SECTION); **25 sono
> cablaggio non finito** (le rampe `utility/spacing/*`, che il kit usa 2799 volte); il resto
> si decide una per una.

> **L'incoerenza fra fratelli funziona anche sugli STILI.** 100 su 120 legavano
> `typography/font-family` e 20 no — e fra i 20 c'erano tre dei cinque stili con metriche
> identiche, cioè stessa faccia e stesso corpo, uno legato e l'altro no. Legati i 17 di
> prodotto (**117 su 120**, zero pixel); i tre `.extra/cookie-banner/*` restano fuori perché
> la loro tipografia è **dichiarata letterale** — è un widget di terze parti.

> ⚠ **`collection.modes` porta `modeId`, non `id`** — `setValueForMode(modi[i].id, …)`
> fallisce con *«Property "modeId" failed validation»*, e la chiamata transazionale annulla
> anche la variabile appena creata. Si copia per chiave da `valuesByMode`, che è già indicizzato
> per modo.

> ⚠ **Sesta volta che un `use_figma` andato in timeout aveva applicato tutto**: la
> cancellazione dello stile è passata e la risposta si è persa. *Dopo un errore si rilegge
> lo stato, non si ri-esegue.*

## Ho risposto a un'altra domanda, e la sequenza dei commenti lo diceva (03/09)

Tre commenti dell'utente, e il terzo era il piu' istruttivo. Cancello: **200 altezze, quattro
parti identiche riga per riga al baseline** (167 650,6424 · 130 525,0096 · 129 174,3335 ·
128 995,4197 = **556 345,4052**), zero stantie e zero sbordi, dopo ognuno dei tre interventi.

> **La sequenza dei timestamp e' una misura, e va letta prima di rispondere una seconda
> volta.** 07:37 «mancano sfondi "di pagina"» → 18:25 la mia risposta sui sample tray
> → 20:56 **«continuo a non vederli»** → 21:08 «sfondo pagine?» su un'altra page. Avevo letto
> «di pagina» come «del CAMPIONE» e costruito 213 sample tray: lavoro giusto, domanda sbagliata.
> *Quando un rilievo torna riformulato, il sospettato non e' il lavoro fatto: e' che risponda
> a un'altra domanda.*

**Il difetto, misurato**: delle **69 sezioni** delle 13 page di libreria, **42 non avevano
nessun fondo** su un canvas `#F5F5F5` — cioe' nessun perimetro visibile. Campionato il raster
della sezione su cui cadeva il pin: `(245,245,245)`, il canvas attraverso. Le 27 che il fondo
ce l'avevano stanno su Foundations (10), Card (13), Action (3) e Asset (1), e lo portavano
come **letterale**. Fatto: 42 aggiunti, 17 legati, 10 gia' legati = **69 su 69** su
`section/color/surface/default`, che **esisteva gia'** in `.Documentation`.

> **Qui la maggioranza numerica non decide, e sarebbe stata la risposta sbagliata.** «Senza
> fondo» era 42 contro 27: il predicato «l'eccezione e' il difetto» avrebbe ordinato di
> TOGLIERE il bianco alle 27. A decidere e' la funzione — una sezione senza fondo su canvas
> grigio non ha un perimetro — e la generazione di riferimento, che e' **Foundations**: le sue
> dieci sezioni erano le uniche col fondo gia' **legato**. *La regola «la generazione di
> riferimento non e' la piu' recente, e' la piu' curata» si verifica guardando chi lega invece
> di chi scrive un letterale.*

Allineati anche i **canvas**: la convenzione e' `#F5F5F5` (9 page su 12) e le tre anomale —
Foundations `#CCCCCC`, Action `#EFEFEF`, Layout `#FFFFFF` — ci sono andate. ⚠ Su `Layout` non
era un dettaglio di coerenza: col canvas bianco le sezioni appena diventate bianche sarebbero
**sparite**. Restano fuori e sono dichiarate: `Cover` (copertina), `Pagine di esempio`
(`#171717`, le pagine sono chiare e il fondo scuro le stacca), `.backup` (`#CCCCCC`, che la
segnala come materiale morto).

> **Un fondo non impagina, ed e' la ragione per cui la classe e' invisibile a tutte e tre le
> misure del ciclo** — le 200 altezze, le fasce (una sezione non tocca i bordi di una pagina
> del kit) e il diff a blocchi. L'ha nominata qualcuno che guardava, tre volte.

### Il riordino della tavola, e la catena che teneva l'altezza vecchia

`hero-intro` era `layoutMode: NONE` con 18 varianti posate a coordinate: una riga a `y 4389`
contro le compagne a 4405, una variante a `x 2811` invece di 2795, ritmo irregolare. Ora e'
una griglia — righe = concept (`a · a-promo · b · b-promo`), colonne = breakpoint (x 180 · 715
· 1643 · 2795, gutter 160) — e **dove `lg` porta due ricette di `columns`, quella che coincide
con la ricetta di `md` resta in linea e l'altra sta sotto la cella `lg` a 80** invece dei 160
di riga: cosi' si legge come una seconda ricetta della stessa cella e non come un quinto
breakpoint. Set da **4175x7046 a 4175x4782**.

> **Una tela che si accorcia lascia dietro gli antenati che ne dichiaravano l'altezza, e
> l'incoerenza fra fratelli dice quali.** `sample tray`, `body`, `Frame 2` e `block` erano
> `FIXED` in verticale; dei cinque blocchi fratelli della sezione, **quattro su cinque sono
> `HUG/HUG`** e l'unico `FIXED` era il nostro. Portati a `HUG`: 8841 → **4918**, e
> l'aritmetica torna alla cifra (4782 + 32 di tray + 48 di body + 56 di cartiglio).

E il gate d'igiene ha trovato, di conseguenza, che la sezione `Abstract` aveva **−87 di
margine destro** contro i `[70,40,40,40]` delle altre otto — la `row` `HUG` a 13363 dentro
13236 di contenuto, sbordo **preesistente** (la larghezza del set non e' cambiata). Allargata
dello sbordo esatto e ricollocata la fila: gutter **76 su tutti e otto**, zero sovrapposizioni,
margini `[70,40,40,40]` su nove sezioni su nove.

> ⚠ **Allargare una sezione sposta la fila, e il gate va rifatto DOPO.** I margini erano
> tornati a posto e `Abstract` toccava la vicina a −51: il rimedio e' spostare di **127**, cioe'
> l'allargamento esatto, tutto cio' che sta a destra. *Il gate d'igiene non e' una cosa di fine
> giro: e' la riga dopo ogni scrittura che cambia una dimensione* — ed e' la seconda volta in
> due settimane che lo pago sulla stessa page.

⚠ **Il campo del file di risposta ai commenti si chiama `testo`, non `text`** — con la chiave
sbagliata `commenti.py` supera le guardie (il commento esiste, e' una radice, non e' doppio) e
muore sul `KeyError`, **senza aver pubblicato niente**. Il verso giusto in cui fallire.

⚠ E la terza sezione della page `Extra` — il **cartiglio del bordo alto** su cui cadeva il pin
— non ha bisogno di un fondo diverso: il pin era a `y 33` dalla cima, cioe' sul perimetro
mancante, non su un contenuto.

## La prosa che NOMINA un oggetto usa il nome dell'oggetto (04/09)

Rilievo dell'utente il giorno dopo aver chiuso la voce «italianismi»: *«a proposito di
italianismi… "vassoi"…!»*. Ed è un difetto vero, che la regola del 03/09 non copriva.

**I 213 nodi si chiamano `sample tray`** — il nome è inglese e la regola formale era
rispettata. A essere sbagliata era la **prosa**: nei diari, nelle descrizioni delle variabili
e nella coda dei nomi di nodo chiamavo quell'oggetto «vassoio», cioè un **calco di `tray` che
non è nemmeno un termine italiano di dominio** (nessuno chiama così il piano d'appoggio di un
campione). Due vocabolari per la stessa cosa, che è precisamente il difetto che la regola
voleva evitare: *un raggruppamento inventato costa una traduzione a ogni lettura, e quella
traduzione nessuno la scrive.*

> **La regola si affina, non si contraddice: quando la prosa NOMINA un oggetto che nel sistema
> ha un nome, usa quel nome.** Il resto della prosa resta italiano. Il discriminante non è la
> lingua della frase — è se l'oggetto abbia già un nome, e si misura in una riga: *esiste un
> nodo, una variabile o uno stile che si chiama così?*

**Il censimento su quel predicato**, e dice che «vassoio» non era un caso isolato:

| prosa | nome nel sistema | portatori |
|---|---|---:|
| vassoio | **`sample tray`** | 213 nodi + 2 variabili |
| campione | **`sample`** | 250 nodi + 2 variabili |
| cartiglio | **`caption`** | 9 nodi + 11 variabili + 3 stili |
| pista | **`track`** | 7 nodi + 3 variabili |
| corsia | **`lane`** | 2 variabili |
| guscio | **`shell`** | `layout/page-shell` |
| binario | **`rail`** | 1 nodo |

E l'altra metà del censimento vale quanto la prima: **scacchiera, timbro e fascia NON hanno un
nome** (0 nodi, 0 stili) — sono prosa vera e restano italiane. *Un censimento serve tanto a
dire dove lavorare quanto a dire dove non lavorare*, e senza il predicato «ha un nome?» la
tentazione era tradurre tutto.

**Fatto, sul solo caso nominato**: 13 nodi e 6 descrizioni di variabile in Figma, 70 occorrenze
in 9 file del repo, più la rinomina di `STUDIO-vassoio.md`. Residuo **0**, i 213 `sample tray`
intatti, gate identico alla cifra (556 345,4052) — una rinomina non muove un pixel. Nella
stessa passata sono state sciolte le **entità accumulate** che stavano nelle descrizioni
toccate (`&lt;body&gt;` → `«body»`).

⚠ **Aperti e misurati, non eseguiti**: gli altri sei termini valgono ~1200 occorrenze nei
diari, che sono un archivio datato. Il valore sta nella regola in testa, non nella riscrittura
retroattiva; da qui in avanti la prosa nuova usa il nome del sistema.

> ⚠ **Una sostituzione cieca tocca anche i NOMI DI FILE dentro i link.** `STUDIO-vassoio.md`
> è diventato `STUDIO-sample tray.md` — col trattino trasformato in spazio — e il link si è
> rotto in silenzio: un `.md` non fallisce, mostra un collegamento morto. La guardia costa
> dieci righe (per ogni `](percorso)` non http, verifica che il file esista) e ora dice **270
> link controllati, 0 rotti**.

## I residui stanno in un posto solo (04/09) — `RESIDUI.md`

Richiesta dell'utente: *«facciamo una sola raccolta di TUTTI i residui»*. Fatta, e il costo di
non averla si è misurato **facendola**: **25 voci si dichiaravano aperte in questo file, e sei
erano già state chiuse dai giri successivi** — la PILA, l'illustrazione sopra il titolo, la
`list-check` col «•», il clamp di `cards-picture-stretch-02`, le property orfane di
`hero-homepage`, il `padding-y` di `boxed`. Nessuna di quelle sei aveva un segnale che dicesse
«chiusa».

> **Un residuo con un nome sbagliato è peggio di un residuo senza nome, perché nessuno lo
> riapre — e uno con un nome GIUSTO ma già chiuso costa un giro a chi lo esegue.** Le due
> patologie sono simmetriche, e la seconda è quella che una lista distribuita produce da sé:
> ogni giro chiude qualcosa e scrive la chiusura *nella propria sezione*, mai in quella dove
> la voce era stata aperta.

**La raccolta è `RESIDUI.md`: 27 vivi**, ognuno con la misura, dove sta la prova e cosa serve
per chiuderlo — 5 🔴 (resa, misura pronta), 9 🟡 (chiedono una misura kit-side o una
decisione), 13 ⚪ (coerenza e debito dichiarato) — più le **otto** voci chiuse che i diari
dichiaravano aperte, scritte apposta per non farle ri-aprire.

> **Le verifiche fatte per scriverla valgono quanto la raccolta.** Due voci si sono chiuse
> interrogando il file invece di ricordarlo: `hero-homepage` dichiara oggi 3 slot più l'asse
> `breakpoint` (le sei property orfane non ci sono più) e `advantage-detail-spec/boxed` porta
> `4/4` con `strokesIncludedInLayout: true`, non il `17/5` della voce. *Ri-censire prima di
> eseguire* smette di essere un consiglio quando il conto è sei su venticinque.

**La regola di governo che ne esce**: le voci aperte si scrivono in `RESIDUI.md`, non nella
coda del giro che le trova. I diari restano la **prova** — la misura, il metodo, le trappole —
e la lista sta in un posto solo. Gli archivi che avevano già questa forma restano dove sono, e
lo smistamento è quello di sempre: difetto del **kit** in `CENSIMENTO.md`, buco della
**library** in `SEGNALAZIONE-LIBRARY.md`.

⚠ **Una voce di `RESIDUI.md` non è azionabile finché non è ri-censita.** Su venticinque, sei
volte il numero era vecchio e due volte cambiava la causa — e il costo non è la precisione: è
che una lista sbagliata manda a lavorare su un difetto che non c'è, che è il modo più caro di
sbagliare che questo progetto conosca.

## Il predicato per «è mergiato» non è il diff dei contenuti (04/09)

Chiudendo il giro, l'utente ha chiesto che **gh sia allineato**. Main è allineata (zero PR
aperte, `main` e il ramo allo stesso SHA), ma restano **28 rami remoti**. Per sapere quali si
possono cancellare ho confrontato ogni ramo con `main` col diff dei contenuti: **27 su 28
«divergono», con centinaia di file ciascuno**.

> **Era il predicato sbagliato, e la sua risposta si legge come un allarme.** Quei rami sono
> fermi a un punto vecchio della storia, quindi il diff contro una `main` andata avanti di
> centinaia di commit è enorme **per costruzione** — non dice niente su cosa sia stato
> mergiato. Letta com'era, quella lista significava «27 rami hanno lavoro non mergiato», che è
> falso. Col predicato giusto — un PR con `merged_at` — sono **28 su 28 mergiati, zero
> divergenti**.

Ed è la terza forma della stessa trappola, già scritta qui due volte: `merge-base
--is-ancestor` **vale solo se il merge è un merge commit**, e su uno **squash merge** l'SHA
cambia, quindi risponde «non mergiato» su un ramo mergiato. Il segnale che regge è il **numero
del PR nel log di `main`** (`git log origin/main --oneline | grep '(#58)'`) oppure `merged_at`
sul PR. E per «il ramo è tutto su main» il predicato è il **diff vuoto**, che è la cosa
opposta a quella che avevo misurato: `git diff --stat origin/main HEAD` senza righe.

⚠ **La cancellazione dei rami resta fuori portata**: `git push origin --delete` risponde **403**
dal proxy anche su un ramo completamente mergiato (verificato di nuovo il 04/09, con
`__agentproxy/status` che non riporta failure), e nessun tool MCP GitHub espone il delete di un
ref — c'è `create_branch`, non il suo inverso. Si ripulisce dall'interfaccia; la lista
verificata sta in `RESIDUI.md` §27.

## Il compensatore era un letterale sull'istanza, e il nome del nodo lo dichiarava (04/09)

Chiusa la voce 1 di `RESIDUI.md` — la ripartizione invertita dei padding di
`button-default`. **96 nodi corretti, cancello identico riga per riga** (quattro parti a
167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197). Dettaglio in
[`scratchpad/famiglia-button-default-padding.md`](scratchpad/famiglia-button-default-padding.md) §6.

> **Quando il discriminante del kit è la POSIZIONE, il join non serve: la regola è locale e
> si calcola dove si applica.** `.btn + .btn-xs.btn-default` (`core.css:9974`) chiede se il
> fratello adiacente è un `.btn`, e in Figma la stessa domanda si fa sull'albero — *dentro il
> contenitore, un fratello precedente contiene un bottone?* I conteggi del kit (`home` 17/0,
> `brand` 11/2, `cerca-risultati` 3/2, `conti` 3/2, `carte` 2/1) restano allora la **guardia**
> e non l'input: la passata si rifiuta se la ripartizione che calcola non è quella misurata.
> ⚠ Il fratello va cercato **dopo aver risalito i wrapper monofiglio** — mai attraverso uno
> SLOT o un'INSTANCE, dove il contenuto cambia proprietario: in Figma «Scarica Excel» e
> «Scarica Pdf» stanno in due FRAME grezzi separati mentre nel kit sono adiacenti, e
> fermandosi al genitore diretto la regola sbaglia su otto nodi.

> **Due errori che si annullano, in forma di CARRIER: il valore era giusto e il portatore
> no.** Portati i «Scarica Pdf» a `Margin=default`, la larghezza è uscita **123 contro i
> 115,03 del kit** — il padding della variante si sommava a un **override 4/4 sulla radice
> dell'istanza**, e il nome del nodo lo dichiarava per esteso, riga di CSS compresa. Qualcuno
> aveva già trovato questo difetto e l'aveva chiuso col letterale invece che con la property
> che esisteva per portarlo: con `Margin=none` + override la larghezza totale combaciava,
> quindi **nessuna misura poteva vederlo**, e la correzione lo ha reso visibile *sembrando*
> una regressione. Gli override erano 11, tutti `4/4` contro `main=0/0`, e si tolgono
> scrivendo **il valore della main** — azzerare non toglie un override, ne crea uno.

> **Il nome del nodo portava anche il nome VECCHIO del set** (`button/text/default`, che nel
> file non esiste più): la firma di un intervento fatto quando la famiglia si chiamava così.
> *Un nome scritto a mano è la data dell'ultima volta che qualcuno ha guardato quel nodo.*

**Il terzo caso costruito**: `Margin` ha ora tre valori, e `responsive` esiste per
`Size=xs` × i quattro `State` × `Icon Position=default` × `FW=false` — **4 varianti**, che è
la forma delle sorelle `Margin=default`. Il set era **già parziale** (32 su 64 combinazioni),
quindi realizzare solo ciò che il codice usa è la sua convenzione, non un'eccezione. Il
valore lo porta **`component/button/group/responsive-margin`** (STRING per modo, xs·sm →
`responsive`, md·lg → `default`), gemello di `responsive-size` che porta già `Size` sulle
stesse istanze: legate insieme, una sola istanza esprime la rampa del kit — padX 8 con h 36
sotto 992, padX 24 con h 52 sopra — e il letterale per banda sparisce.

> **E il template dichiarava un'ancora falsa.** `Margin=none` era mappato su **`m-0`**, che è
> un'utility di **margine**, ortogonale, presente su alcune istanze e non su tutte quelle a
> padding 0. La mappatura giusta non emette niente per `default` e `none` — *il padding lo dà
> la cascata, non il markup* — ed emette `btn-responsive` per il terzo valore, che è l'unico
> dei tre a essere davvero una classe.

⚠ **`--pagine=` della sonda accetta gli slug di `pagine.tsv`, non quelli di Figma** (`carte`
non `bpol/carte`, `myposte-index` non `index`); e in un container fresco `npm install` va
fatto prima, perché senza `playwright-core` tutta la catena di misura del kit muore prima di
misurare — *uno strumento che non si rialza da un clone pulito non è rieseguibile.*

### Il gate delle altezze in un numero: l'impronta

`dump_altezze.js` calcola ora un'**impronta FNV-1a a 32 bit** delle righe ordinate, e
`tools/gate/impronta_altezze.py` la ricalcola sul baseline in repo. Le somme di parte non
bastano — due errori di segno opposto dentro la stessa parte la lasciano identica alla cifra,
com'è successo il 03/09 con `landing` +24, `premium` +24 e `bacheca-messaggio` −48 tutti in
`p1`. L'impronta rende il confronto **riga per riga** un intero solo, quindi eseguibile senza
ricucire il TSV a mano.

> ⚠ **Va calcolata con `Math.imul`**: `h * 0x01000193` sfonda i 2^53 del double e il valore
> non è confrontabile con la stessa funzione in Python. E le **quattro parti stanno in una
> sola chiamata** — il taglio interlacciato serviva al tempo, non alla memoria.

## Un problema dichiarato degrada il gate che lo conta (04/09)

Rigenerati i dump col token, i due gate Code Connect hanno smesso di tacere: **6 problemi di
accordo e 10 orfani** → **0 e 4**, e i 4 sono gli stessi quattro dichiarati. Dettaglio in
[`scratchpad/code-connect-04-09.md`](scratchpad/code-connect-04-09.md).

> **Sei «template senza componente vivo» erano template che puntavano a un GHOST.**
> Interrogati per id, sei dei dieci risolvono — `parent === null`, `remote === false`,
> `removed === false` — e ognuno ha un **gemello vivo con lo stesso nome**, con gli id in un
> blocco contiguo (`18462:*`): un rifacimento unico dopo il quale i template sono rimasti sui
> vecchi. Ripuntati tutti e sei, e le property combaciano.

> ⚠ **E ho rinominato una property SU UN GHOST prima di accorgermene.** Il gate diceva
> «`value-emphasis` letta, dichiarate `type, valore-in-evidenza`»: l'ho letto come un residuo
> del giro italianismi e ho rinominato — sul nodo che il template citava, cioè il morto. Il
> vivo aveva **già** il nome giusto, e il difetto era di **indirizzo**, non di nome. *Prima di
> correggere il componente che un gate nomina, chiedi se quel componente è ancora vivo.*

> **Un problema dichiarato che il gate non sa leggere degrada il gate.** I quattro
> `carousel-h-scroll-*` puntano a un id morto per una ragione scritta in testa al file — il
> `slick-h-scroll` non è un componente ma una **ricetta di composizione**, e nessuno dei 38
> nodi che la portano è un `COMPONENT` — ma finché il gate li contava, «PROBLEMI: 4» era
> rumore permanente in cui il prossimo drift vero sarebbe passato inosservato. Il marcatore
> **`// cc-gate: nodo-assente-dichiarato`** rende la dichiarazione leggibile dallo strumento,
> che li elenca a parte ed esce 0; mutation test eseguito. È la regola del grigio «Crescere
> sostenibili» applicata a un gate invece che a un nodo.

### E le pagine rendevano da nove componenti morti

Censite tutte e 200 le bande: **18 521 istanze, 539 main distinte, e ~190 istanze puntavano a
9 GHOST** su 14 pagine quasi tutte chiuse — main cancellate che sopravvivono perché hanno
istanze. *Un fix al componente vivo non ne raggiunge nessuna*, ed è questo, non un pixel, a
renderlo urgente. Dopo il giro: **3 ghost e 10 istanze**, gate identico riga per riga.

> **Il criterio che rende sicuro uno `swapComponent` di massa non è il nome: è la FIRMA
> STRUTTURALE.** Confrontando ghost e vivo nodo per nodo, cinque coppie su sei sono risultate
> **identiche** (25, 3, 7, 4 e 1 nodi) — quindi lo swap non poteva muovere un pixel, e infatti
> non l'ha mosso. Senza quel confronto la stessa passata sarebbe stata una scommessa su 190
> istanze.

> **La sesta non era identica, ed è il caso che insegna.** `advantage-detail-spec-boxed` vivo
> è **124,7** dove il ghost è 122, col TEXT `servizio` su una riga invece di due; il kit dà
> **124,67 × 54 a xs** e **175,28 × 78 a lg**, cioè **il vivo era quello corretto** e un giro
> precedente l'aveva costruito senza migrare le 84 istanze. Dopo lo swap i box rendono il kit
> **al centesimo** — e il gate non si è mosso, perché le istanze erano `FILL` e la larghezza
> la prendevano già dalla riga: **il difetto viveva sulla tela della variante**, che è
> esattamente il posto in cui nessuna misura di pagina lo può vedere.

⚠ **Nono `use_figma` andato in timeout che aveva applicato TUTTO**: la rilettura ha trovato
zero istanze residue sui cinque ghost. *Dopo un errore si rilegge lo stato, non si ri-esegue.*

⚠ **Restano i tre `pill-showcase`** (10 istanze): lì il vivo non ha lo stesso nome ma un
**modello diverso** — assi `breakpoint` × `picture-position` contro un ghost che la variante
la porta nel nome (`pill-showcase/xs/right`). Mappare i nomi vecchi sui valori nuovi chiede il
kit davanti: `RESIDUI.md` §14-bis.

⚠ **E il censimento che parte dal codice non vede un componente NUOVO**: tre asset aggiunti
alla page `Asset` in giri recenti (`logo-tg-poste`, `cart-promo`, `ico-consulente`) erano
senza template. Fatti scritti mentre li si mappava: `logo-tg-poste` ha `src` **e** `srcset`
tutti e due sull'@2x (è il markup del kit); **`cart-promo` è il segnaposto DEL KIT** — PNG
320×320 con un disco `#D8D8D8` e nessun artwork, reso 100 a xs·sm e 160 da md, unica
occorrenza — quindi riprodurlo è fedeltà; `ico-consulente` è **51×51** perché un `<img>` senza
`width` prende la naturale del file 1x, non dell'@2x.

## Il rapporto d'inchiostro e quello del canvas sono due numeri diversi (04/09, `outcome`)

Chiusa la voce 2 di `RESIDUI.md`. Il difetto che la voce nominava — «il testo va a capo alla
larghezza sbagliata» — **non esisteva** (sulle quattro istanze `Description` rende
`390 · 356 · 478,22 · 589,33`, il kit al centesimo); quello vero era l'illustrazione, resa
l'**11,5 % più piccola**, e la descrizione del set lo dichiarava con la diagnosi sbagliata.
Cancello **identico riga per riga** su tutte e quattro le parti (impronte 3722701944 ·
3799039282 · 3548158092 · 3036692565), le bande ferme a **802 · 824 · 989 · 1001**. Dettaglio
in [`scratchpad/schermata-form-esito-01.md`](scratchpad/schermata-form-esito-01.md).

**Fatti del kit da non ri-derivare** (`#content-outcome`, DOM alle quattro larghezze):
`img.mt-2.mb-4` è **161×141 costante**, `display: inline`, `margin: 8px 0 24px`, centrata dal
`text-align: center` del `.text-xs-center`; il PNG **non ha bordi trasparenti** — bbox alpha
`0,0..322,282` su `@2x` a ogni soglia — quindi l'inchiostro *è* la scatola. Nel flusso:
`h1` 36 + `mb` 8 + `mt` 8 → l'immagine a `y=52`, e fra il suo fondo e la `.row.my-3` ci sono
**40** (24 di `mb-4` + 16 di `mt` del `my-3`), senza discesa di line box.

> **La scatola di un asset e il suo inchiostro sono due cose diverse — e qui lo scambio stava
> nella DIAGNOSI, non nel modello.** La descrizione del set confrontava il **canvas** della
> illustrazione remota (rapporto 1,4375) con l'**inchiostro** del PNG (1,1418), ne ricavava
> «stesso soggetto, ritaglio più largo» e da lì «non si deforma un'illustrazione remota per
> farla combaciare: la lacuna sta nella descrizione». I due numeri da confrontare erano quelli
> dell'inchiostro — `142,1/125,25 = 1,1345` contro `1,1418` — e distano lo **0,64 %**: la
> correzione non deforma niente, scala uniformemente. *Una voce chiusa con un rapporto è
> chiusa su quel rapporto: chiedi di quale rettangolo è.*

> **La prova che sono lo stesso asset si compra a un ritaglio.** Isolato l'inchiostro Figma
> (bbox contro il fondo di pagina, non contro l'alpha — il render di `get_screenshot` ha il
> canvas opaco sotto) e riportato a 161×141, il diff medio col PNG del kit è **4,06** per
> pixel; due asset diversi davano 37÷172 nei giri precedenti. Senza quel numero «è lo stesso
> soggetto» resta un'impressione, e su un'impressione non si scala niente.

> **Un fattore uniforme non può far combaciare due rapporti diversi: la scelta è di ASSE, e la
> vince quello che impagina.** Sul fattore d'altezza (`141/125,25 = 1,12575`) l'inchiostro esce
> `159,97 × 141` — altezza esatta, larghezza a −1,03; su quello di larghezza uscirebbe
> `161 × 141,91`, cioè 0,91 fuori dalla scatola che il flusso usa. Residuo dichiarato nella
> descrizione, non arrotondato via.

⚠ **Il frame che porta la scatola del kit è la firma esatta dell'involucro da sciogliere.**
`img` è 161×141 senza fill, senza stroke, senza padding e con un figlio solo: il predicato
della semplificazione del 02/09 lo propone per la rimozione, e scioglierlo rimette l'inchiostro
all'11,5 % in meno. La difesa è la stessa già pagata sul grigio «Crescere sostenibili» — la
ragione **nel nome del nodo** e nella descrizione del set, perché è lì che il prossimo
censimento la legge prima di cancellare.

> **La tela di una variante è la cella d'autorazione, non un contratto — ma una cella più
> stretta del proprio contenuto mente a chi apre il set.** `breakpoint=xs` era `FIXED 336` con
> dentro un TEXT `FIXED 390` **ritagliato** (`absoluteRenderBounds` 336), mentre le istanze,
> che sono `FILL`, rendevano già 390. Il 336 non ha nessuna ancora nel kit; 390 sì — è la
> `.main-pills` a 414 meno i 12+12 della `.col`. Chiudere la voce con «tanto le istanze sono
> giuste» avrebbe lasciato il set illeggibile per la ragione opposta a quella del backlog.

> **Il censimento delle istanze prima di scrivere è ciò che rende la correzione una
> correzione**: quattro istanze vive, tutte su `form-esito-01`, **nessun override sul ramo
> `img-wrap`** — gli unici sono `itemSpacing`+`primaryAxisSizingMode`, il rumore della
> perturbazione del 02/09. Da lì si sa *prima* di scrivere che una correzione sulla main arriva
> a tutte e quattro e non tocca nient'altro.
