# Memoria operativa — UI Library Poste.it ⇄ kit

Progetto: allineare la library Figma **UI Library - Poste.it**
(fileKey `h5vaYJomRGgEPKXR1LsfYu`) al kit HTML in `kit_posteit_current/`
(fonte di verità del rendering).

**Questo file è l'unico caricato a ogni sessione, e resta piccolo.** Contiene le
regole, i fatti invarianti e le trappole: ciò che serve *prima* di sapere su cosa si
lavora. Tutto il resto si apre su richiesta.

| dove | cosa c'è | quando si apre |
|---|---|---|
| **`DIARIO.md`** | la cronaca dei 352 giri (26/07 → 10/09), con Σ, impronte e prove | quando si riapre la schermata o la famiglia che descrive |
| `RESIDUI.md` | **le voci aperte, in un posto solo** | a inizio giro, per scegliere cosa fare |
| `PIANO.md` · `PIANO-SCHERMATE.md` · `PIANO-ARCHITETTURA.md` | governo e ordine di esecuzione | quando si sceglie il prossimo lavoro |
| `CENSIMENTO.md` | copertura kit ⇄ Figma **e i difetti del KIT da segnalare** | quando si trova un difetto del kit |
| `SEGNALAZIONE-LIBRARY.md` | i buchi della **library** icone/illustrazioni | quando un asset non c'è |
| `COPERTURA.md` · `ASSET-GRAFICI.md` | matrice di copertura; specifica asset dell'agenzia | prima di toccare un'immagine |
| `scratchpad/*.md` | ~170 diari di dettaglio: la misura di quel giro | li nomina la sezione di `DIARIO.md` |
| `.claude/skills/figma-code-sync/SKILL.md` | metodo e trappole generali di Figma ⇄ codice | **caricare sempre**, più `figma-use` |

> **Chi scrive qui, scrive poco.** Un giro nuovo aggiunge la sua cronaca in coda a
> `DIARIO.md`; in questo file sale **solo** ciò che cambia una regola, un fatto del kit o
> una trappola — e allora si aggiorna la voce che esiste, non se ne aggiunge una accanto.
> Le voci aperte vanno in `RESIDUI.md`, mai nella coda del giro che le trova.

> ⚠ **Un rimando a un precedente il cui verbale non esiste si legge come la prova.** Una
> sezione intera è vissuta ventisette giorni in `scratchpad/CLAUDE.md` — un `cd` dimenticato
> in un `cat >>` — e nessuno la cercava perché il diario la citava **cinque volte** come
> forma stabilita: non un buco, un **rinvio a un buco**, che è la classe di assenze che dura
> di più. ⚠ **Ed è successo di nuovo, su `§72a-bis`** (scoperto il 18/09): il censimento
> che autorizza ogni pubblicazione era citato **cinque volte** — da questo file, da `DIARIO.md`,
> due volte dallo stress test e da `RESIDUI.md` stesso — e la sezione **non era mai stata
> scritta**. Il predicato è sopravvissuto per caso in una riga di un HANDOFF. *Due occorrenze,
> stesso numero di rimandi: un precedente citato cinque volte è esattamente quello che nessuno
> apre.* Il controllo costa un `grep` del proprio riferimento e va fatto **quando lo si cita**,
> non quando serve. Il predicato non è rileggere il diario, è chiedere di ogni precedente citato **dove
> sta scritto**. ⚠ E un `CLAUDE.md` in una sottocartella non è un file di appunti: è una
> **memoria scopata a quella directory**, che il motore carica lavorando lì dentro —
> `find . -name CLAUDE.md -not -path './.git/*'` deve rispondere **uno**.

> ⚠ **Una voce di `DIARIO.md` o di `RESIDUI.md` è una traccia di dove guardare, mai una
> descrizione di che cosa è vero adesso.** Si ri-censisce prima di eseguire: su venti voci
> ri-misurate il 04/09, **dodici** non descrivevano più il difetto che dichiaravano, e in
> quattro casi la causa era un predicato più largo o più stretto di quello che serviva. Le
> firme ricorrenti sono il **numero gonfiato** (191 istanze che erano 5, ~290 che erano 176,
> 97 che erano 36) e la **voce doppia**, metà della quale è già chiusa da un giro successivo.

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
  ⚠ **E Figma NON pubblica un componente che ha una property senza nodo** («Unused properties»
  nel dialogo di Publish, misurato il 10/09 notte): non e' un avviso, e' un'esclusione silenziosa
  dal lato dell'API — la key risponde «not found» e il resto della libreria esce normale. Le sei
  famiglie con `Is Link` (`link`, `title-link`, `button-solid`, `button-default`,
  `button-default_on-color`, `button-icon`) stavano in libreria **coi nomi di prima del 03/09**
  (`building-block/button/default`…) perche' non si pubblicavano piu' da quando quella property
  esiste, e `grid-column` (`push-1`) non e' mai uscito. Una property letta **solo da Code Connect**
  (`Is Link`, `push-1`, `sr-only`, `mode-center`) non e' orfana — CLAUDE.md lo dice gia' — ma per
  pubblicare le serve un nodo: un frame **«<prop> · carrier per Code Connect»**, 0×0, ABSOLUTE,
  senza fill, bloccato, con `visible` legato alla property, dichiarato nella descrizione del set.
  143 marcatori su 9 set, quattro impronte identiche. ⚠ **Dal 12/09 sono 135 su 8**: `push-1` e i suoi otto carrier sono stati rimossi da `grid-column` (decisione dell'utente) perche' la centratura della riga ha sostituito il modello, e nessuna delle 72 istanze la accendeva. *Il censimento delle property senza nodo
  (`tools/gate/tier.js` non lo fa: predicato, perimetro e controllo positivo stanno in RESIDUI
  §72a-bis, **scritta il 18/09** — fino ad allora quel rimando non aveva un bersaglio) va rifatto
  prima di ogni pubblicazione, perche' il dialogo lo dice solo a chi lo apre.* Ultima corsa 24/09:
  **verde su 267 owner e 479 property non-VARIANT, 17 page su 17, 135 carrier nel controllo positivo** — e il perimetro va contato
  sulle page **tutte**, separatori `---` compresi, perche' un set finito li' dentro sarebbe
  invisibile proprio al censimento che deve autorizzare la pubblicazione.
- **I tre tier si leggono dal NOME, e il criterio e' «lo usa l'utente?»** (direttiva utente,
  02/09: *«l'atom in pratica non viene usato dall'utente, ma e' un elemento
  ripetibile/variabile»*). In Figma un nome che comincia con `.` o `_` **non entra nella
  libreria pubblicata**, quindi il prefisso non e' una convenzione grafica: *e'* la
  classificazione, e ha un effetto tecnico.

  | tier | l'utente lo usa? | pubblicato | come si riconosce | n |
  |---|---|---|---|---:|
  | **componente** | si, lo compone in pagina | si | nessun marcatore nel nome | 117 |
  | **building block** | si, lo inserisce negli SLOT | si | **nessun marcatore nel nome** — sta nella pill del cartiglio | 42 |
  | **atom** | no, vive nella struttura interna | **no** | **il PUNTO come primo carattere** | 50 |

  ⚠ **La colonna «come si riconosce» diceva `building-block-` in testa, e quel prefisso NON
  ESISTE** (misurato il 10/09: zero su 254 set citati dai template). Era la stessa riga a
  contraddire la sezione del 04/09 di questo file, che lo dichiarava gia' abolito. Ne discende
  il fatto che conta: **fra componente e building block il NOME non discrimina** — il primo
  carattere dice solo se il pezzo e' pubblicato, e a distinguere i due tier pubblicati sono la
  **pill del cartiglio** e la descrizione del set. Un censimento del tier scritto sui nomi
  risponde su due classi invece che su tre.

  I conteggi sono del censimento del 02/09, meno i due retier del 10/09 (`carousel-dot` e
  `progress-bar-item`, da atom a building block) e i sei del guscio, pubblicati il 10/09 sera:
  non sono stati ri-censiti tutti; `summary-field` e' passato da atom a building block il 10/09
  notte, `button-group-chip-single` e `-multiple` il 23/09 (figli dello slot `Items`: senza, da libreria
  non si inseriscono). La guardia `tools/gate/tier.js` e' stata riscritta il 10/09 col vocabolario di oggi (sei
  tier, page lette dal file, cartiglio riconosciuto dal figlio `pill`): 225 cartigli. **STRUCTURE puo'
  essere pubblicata** (decisione dell'utente, 10/09 notte): `main-pills` e `form-fieldset` restano
  STRUCTURE nella pill e senza punto nel nome, perche' chi compone li importa; il punto e' il
  tier solo per gli atom, e su STRUCTURE la guardia non lo verifica.

  ⚠ **Il predicato legge il primo CARATTERE, non un prefisso** (02/09). L'atomo si chiamava
  `.atom/media/picture/image` e ora e `.media/picture/image`: il segmento era ridondante,
  perche' a escludere dalla pubblicazione basta il punto — e senza, l'atomo sta **sotto la
  propria famiglia**, come i building block. Il predicato `n.charAt(0) === '.'` e' la stessa
  condizione che il motore applica davvero; uno che riconosceva un prefisso col punto
  **opzionale** (`^\.?building-blocks/`) non poteva vedere quattro building block non
  pubblicati, ed e' esattamente il difetto che ha lasciato passare. ⚠ **L'eccezione
  `.layout/` non esiste piu'** (03/09): i sei pezzi del guscio di pagina si chiamano come
  la classe del kit che modellano — e **dal 10/09 SENZA il punto**: `body`, `content`,
  `content-wrap`, `content-multiwrap` sono building block
  **pubblicati** (decisione dell'utente: chi compone deve poterli importare, e «struttura» non
  basta a tenerli fuori). ⚠ **Dal 12/09 la riga e la colonna NON sono piu' della partita**:
  `.grid-row` e `.grid-column` sono tornati **atom** (decisione dell'utente) perche' la misura
  dice che nessuno li compone — sulle 204 bande l'86% delle righe e l'83% delle colonne sono
  frame a mano, delle otto rampe vive se ne usa **una** (`xs-12`, 247 su 247) e delle cinque
  ricette di riga una sola (`base`, 171 su 171); nello stress test VOL, nei 73 set di `Display`
  e negli 11 di `Content sections` **non compaiono mai**. Chi compone prende fasce, e il carrier
  della griglia e' il frame `container` della fascia. Il punto resta il tier e nient'altro. Il segmento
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

  ⚠⚠ **E «solo per raggiungere i suoi SLOT» NON vuol dire «solo i suoi figli diretti di tipo
  SLOT»: lo slot puo' stare a QUALUNQUE profondita' dentro il riflesso** (misurato il 16/09).
  Su `content-panel` la catena e' `INSTANCE > content-wrap > container > row > SLOT`, cioe' lo
  slot e' al **quarto** livello: una camminata che sull'INSTANCE guarda `x.children.filter(c =>
  c.type === 'SLOT')` trova zero e **torna indietro**, buttando via tutto il sottoalbero. Non
  fallisce e non lo dichiara: risponde un numero plausibile. Costo reale: `banner-campaign`
  censito a **ZERO istanze** su 204 bande quando ne ha **28 su otto pagine**, e su quello zero
  era gia' stato scritto un residuo e risposto su due thread. La forma che regge scende in
  **tutto** e conta solo cio' che e' stato raggiunto ATTRAVERSO uno slot:

  ```js
  async function cam(x, dentroSlot) {
    if (x.type === 'INSTANCE') { if (dentroSlot) conta(x);
      for (const c of x.children) await cam(c, false); return; }      // il riflesso: non si conta
    if (x.type === 'SLOT') { for (const c of x.children) await cam(c, true); return; }
    if (x.children) for (const c of x.children) await cam(c, dentroSlot);
  }
  ```

  ⚠ **E il numero che ne esce e' piu' grande: su `panel`, 271 istanze sulle 204 bande contro le
  214 del predicato vecchio.** I 57 in piu' non sono una categoria diversa: sono istanze che il
  filtro sui figli diretti **non poteva raggiungere**, e stanno tutte sulle bande md e lg (su xs e
  sm i due predicati danno lo stesso numero). Tutte e 271 puntano a una variante viva.
  ⚠ **Che siano autorate o default ereditati NON e' stato misurato**: l'avevo scritto come un
  fatto e era un'ipotesi, e almeno alcune — i due `lead` di `landing` e `premium` — sono
  certamente autorate. La distinzione va fatta prima di ri-puntarle, non dopo: *un default
  ereditato non si ri-punta, si cambia sulla main*, e `instance.overrides` non basta a dirlo
  perche' e' gia' dichiarato incompleto. Conseguenza immediata: «`accent` e `lead` hanno zero
  consumatori» (§75-bis) e' falso comunque — renderizzati ci sono.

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
- **Auto-layout finché è possibile — e l'eccezione si giustifica col CONSTRAINT, non
  col silenzio** (censito il 12/09). Un frame posizionato in assoluto è l'eccezione da
  giustificare, non il default: vale per i componenti *e* per i contenitori di
  composizione. Chi non lo usa lascia un layout che non regge il primo cambio di
  contenuto. Gli strati decorativi (sfondi, pattern, pulsanti flottanti) stanno in
  `layoutPositioning: 'ABSOLUTE'` **dentro** un genitore auto-layout, non in un genitore
  senza layout.

  ⚠ **Ma «senza auto-layout» non vuol dire «congelato»: in un frame `NONE` a muovere i
  figli sono i CONSTRAINTS, e sono un meccanismo, non un'assenza.** Misurato sul file: su
  **167 set** l'auto-layout ce l'hanno **129** (VERTICAL 104, HORIZONTAL 19) più 6 in
  `GRID`, e su **974 varianti** ce l'hanno **908**. Le 66 che non ce l'hanno stanno in 19
  set, e **50 hanno zero o un figlio** — lì l'auto-layout non decide niente. Delle 16 con
  ≥2 figli, **nessuna** è un frame mai convertito: sono tutte modelli-posizione, e il
  constraint dice quale.

  | constraint | che cosa esprime | esempio |
  |---|---|---|
  | `SCALE/STRETCH` | **posizione a percentuale** — l'auto-layout non sa esprimerla | le 16 rail di `.animation-objgroup-*` (`left 10%…85%`) |
  | `STRETCH/STRETCH` | due figli **coestensivi**, cioè uno stack | `progress-bar`: Track e lo SLOT Segments |
  | `CENTER/MIN` | pattern centrato e ancorato in alto | le 15 bolle di `.page-background` |
  | `CENTER/CENTER` + `STRETCH/MAX` | play al centro **e** controlli a filo del fondo | `embed-video` |
  | `MIN/MIN` su un oggetto a misura fissa | niente: non c'è nulla da impaginare | `.progress-bar-circle` 64×64 |

  **La prova che il constraint funziona non è leggerlo, è misurare i consumatori**: le 53
  istanze vive di `progress-bar` vanno da **356 a 1090** di larghezza e i figli seguono
  sempre (0,5 px di arrotondamento sulle tre larghezze frazionarie). *La firma del
  contenitore congelato non è «il genitore non ha auto-layout»: è «i figli non si muovono
  quando l'istanza cambia», e le due cose si confondono solo finché nessuno apre un
  consumatore.*

  ⚠ **Il `MIN/MIN` dentro un frame che NON hugga è invece la firma vera**, ed è il solo
  difetto uscito dal censimento: `popover` è calibrato sulla stringa che ha dentro e una
  più lunga esce dal palloncino (RESIDUI §88-a). *Il predicato che discrimina non è il
  `layoutMode` del genitore: è se il genitore hugga.*

  E siccome «senza auto-layout» è **deliberato**, va DICHIARATO nella descrizione del set,
  o il prossimo censimento lo ripristina — regola §7, la stessa del grigio «Crescere
  sostenibili». Fatto sui **10 owner**, col meccanismo scritto per famiglia.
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

  ⚠ **Vale per le superfici col bordo OPACO. Un bordo semitrasparente dichiarato con `background-clip: padding-box`
  (il `popover`: nero al 20% fuori dal fondo `#5D5E61`) resta `OUTSIDE`**: `INSIDE` lo stende sopra il fondo e il filo
  chiaro sparisce, con la geometria giusta e la resa sbagliata (misurato a ×4 il 27/09, rilievo dell'utente). Prima
  di cambiare un `strokeAlign`: shot prima e dopo.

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
  > ⚠ **Ma a xs il corollario si rovescia (decisione dell'utente, 26/09)**: con le board libere fra 360 e 767 una
  > soglia di wrap a xs **non esiste** (per impilare a 767 servirebbe > 359,5, per non sbordare a 360 ≤ 336), e nel kit
  > `col-xs-12` impila sempre. Quindi a xs le righe che impilano sono `VERTICAL` coi figli `FILL`, e le variabili di
  > wrap valgono 0 a xs. ⚠ Convertendo, lo stacco fra le righe del `WRAP` era il **`counterAxisSpacing`** e in
  > `VERTICAL` diventa l'**`itemSpacing`**: va travasato col suo legame, o ogni riga cresce di `itemSpacing −
  > counterAxisSpacing` per stacco. E una riga che a xs è **davvero** a più colonne (`col-xs-6`) non si impila: si porta
  > su una `GRID` — che però **non si applica a uno SLOT**: si mette la GRID su un frame `row` **dentro** lo slot (i `Fields` di `tile` su bpol, RESIDUI §126). Una proporzione del kit (`embed-responsive-16by9`, i controlli 4:3) si porta con `lockAspectRatio()`, non con un'altezza per banda. ⚠ E il `layoutMode` di uno SLOT dentro un'istanza **non si scrive** (rilegge
  `HORIZONTAL`, non solleva): dove la riga è un'istanza il carrier è un **asse della main** — `.grid-row` ha
  `breakpoint=xs` con lo slot `columns` verticale (27/09), e lo stesso slot fonde le due varianti, quindi il contenuto
  segue il cambio. ⚠ E il censimento delle soglie va fatto anche sui `minWidth` **letterali**: i legati erano già a 0,
  68 a mano (356, 348, 360, 390) no.

  > ⚠ **Ma il corollario vale solo dove l'impilamento È una soglia di larghezza, e su una riga
  > di FORM non lo è** (misurato il 18/09 su `form-01.shtml`, `.main-pills .row > .col-sm-6`):
  > riga **920 → affiancate**, **914 → affiancate**, **694 → affiancate**, **767 → IMPILATE**,
  > 414 → impilate. *A 767 la riga è più larga che a sm e i campi si impilano lo stesso*, quindi
  > la soglia dovrebbe impilare a 767 e non impilare a 694: **l'intervallo è vuoto**. Nel kit lo
  > decide la classe di breakpoint (`col-xs-12 col-sm-6`), che in Figma è la **banda** — e la
  > banda non si legge dalla larghezza del contenitore. Lì il carrier giusto è un asse
  > `breakpoint` con `layoutMode` diverso, ed è il caso di `form-row`. *Prima di sostituire una
  > variante con un wrap, si misurano le due larghezze che delimiterebbero la soglia: se stanno
  > nel verso opposto, non è una soglia.*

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
  2. ⚠ **La disposizione la fa `tools/gate/impagina.js`** — terza forma, 28/09 notte (decisione dell'utente:
     «colonne infinite non è la soluzione», poi «disponiamole comunque in orizzontale»). Testata
     `page-header` larga **1440** in `(0,0)`; sotto, **una riga orizzontale di colonne** allineate in alto,
     gap 160: ogni guida e ogni famiglia è una colonna, la guida subito a sinistra della sua sezione; dentro
     una SECTION le famiglie in riga, margine 80. Nella famiglia l'anatomia sta **accanto** al suo
     componente (frame `pair · <nome>`). ⚠ **La famiglia è un blocco solo** (28/09 notte, «guida all’uso ed embed sono
     separati»): in testa `_Status`, `Divider`, `Title`, sotto la riga `row · guida` con la guida a sinistra e i blocchi
     (`group · <famiglia>`) a destra. Il `Title` porta il nome della **famiglia** (non della colonna) e c’è **sempre quando
     è diverso dal titolo della page**. ⚠ Scartate: la tela da 2880 a blocchi due per riga (metà fuori
     vista) e la colonna unica (Card a 70 000 px). Le page di **categoria** (MAIUSCOLO) non hanno
     componenti: solo testata con descrizione e indice delle famiglie; le famiglie piccole stanno aggregate
     in page dal nome parlante, mai «other». Si rilancia dopo ogni cambio di misura, **dopo** `testate.js`,
     poi `indice.js`. Foundations e Pages restano fuori, con le loro regole (Foundations in ordine di
     **lettura**; «Deprecati» in coda);
  3. **zero materiale sciolto** al primo livello — sulle page di libreria il contenitore è la **colonna di famiglia** (dal 28/09 notte, decisione dell'utente: la SECTION «Card» che avvolgeva tutto è stata tolta); nelle altre tavole, tutto dentro una SECTION;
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
- **`remove()` su un COMPONENT non cancella: lo rende un GHOST** (misurato il 10/09 con due nodi
  usa-e-getta in sandbox, senza istanze). Il nodo sparisce dalla page — la page torna a zero figli
  — ma resta risolvibile per id con `removed: false` e `parent: null`. È la forma precisa del
  «no-op silenzioso» già annotato su `pill-showcase/xs/right`: non è che la chiamata non faccia
  niente, è che stacca invece di cancellare. Da cui: **una pulizia via script si verifica sui
  FIGLI della page, non ri-leggendo l'id**, e la cancellazione vera si fa dall'interfaccia.
- ⚠ **Un collasso di varianti lascia i consumatori sui GHOST, e i censimenti per main vivo non li vedono** (24/09): il
  passaggio di `panel` da 20 a 5 varianti aveva lasciato **89 istanze** su main cancellate, invisibili a ogni conto che
  confronta `mainComponent.id` con le varianti vive. Dopo un collasso si censisce «main senza DOCUMENT fra gli antenati
  e non remota» sulle bande, e si ripunta con `swapComponent` (slot e property si conservano; RESIDUI §120).
- **Non riesumare i ghost.** Se un main è stato cancellato c'è un motivo:
  ri-ancorarlo alla tela per lavorarci è sbagliato. Se serve, **ricostruirlo
  correttamente** oppure **ripuntare le istanze a un componente vivo**
  (`swapComponent`) e poi lasciarlo morire.

## Direttive dell'utente, in ordine — la cronaca sta in `DIARIO.md`

Le **non negoziabili** stanno nella sezione qui sopra. Queste sono le decisioni prese giro
per giro: valgono tutte, e ognuna rimanda alla sezione di `DIARIO.md` che la esegue.

| data | direttiva |
|---|---|
| 04/08 | **Tutto ciò che il kit RENDE, demo comprese, va in Figma nella forma corretta.** Le famiglie solo-demo sono un perimetro di lavoro, non una domanda aperta. |
| 07/08 | **Su CMS le casistiche di intro sono TEMPLATE**: si scambiano, non si compongono a mano — e switchando breakpoint non si deve perdere niente, immagini comprese. |
| 08/08 | **È facendo la verifica visiva accurata sulle pagine d'esempio che si trovano gli errori**, sia nei template sia nei pezzetti che li compongono. |
| 08/08 | Il kit è scritto in **misure relative** e Figma le esprime in pixel: **serve tolleranza** — ma un residuo si chiude quando è *nominato*, non quando è piccolo. |
| 08/08 | Sull'ombra: **conta il KIT**, anche quando la dichiarazione diverge dal pixel reso (`rgba(0,0,0,.05)`, e il livello di scarto sta nella descrizione del token). |
| 09/08 | Per **dimensioni e posizionamento delle immagini la fonte è `ASSET-GRAFICI.md`**, non il DOM. |
| 12/08 | **Ordine di lavoro a fasce**: prima le schermate con un form, poi le attività post login, poi il resto; la distanza dal kit vale **dentro** la fascia (`classifica.py --form`). |
| 13/08 | **I testi devono essere associati a uno STILE, e da lì alle variabili**; la variante `pop` scatta solo su alcune variabili e solo nel modo `lg` di `Responsive`. |
| 13/08 | Sulle bolle di Concept B: **un fotogramma dichiarato**, t = 12,5 s. |
| 14/08 | **La tavola Figma `STATO — ciclo per schermata` va aggiornata sempre**, e si rigenera (`tools/gate/tavola_stato.py`), non si scrive a mano. |
| 14/08 | **Usare ALIAS**, sia sulla scala semantica sia su una scala «tech», per gestire tutte le casistiche di spaziatura. |
| 19/08 | **Attenzione alle cose che sfuggono alle misure ma non a una comparazione visiva accurata.** |
| 19/08 | **Attenzione alle strutture che non implementano l'auto-layout come si dovrebbe**, per seguire troppo pedissequamente il kit — che però ha i suoi stratagemmi. |
| 19/08 | **La cascata degli asset** (sezione dedicata qui sotto): library → page `Asset` → aggiungi alla page `Asset`. |
| 20/08 | **Tenere ciò che nel kit c'è, eliminare ciò che nel kit non c'è, e rendere intelligente l'ordine di esecuzione**; la partizione della page la decide `index.shtml`, non i grappoli di condivisione. |
| 26/08 | **Il logo «Crescere sostenibili» è censurato di proposito** perché deprecato: il grigio non è un segnaposto da colmare. |
| 26/08 | Su una page di fondamenta: **stare il più possibile alti, categorizzare, e poi fare gli esempi.** |
| 26/08 | **Ciò che non è nel kit non va scritto in Foundations** — e vale nei due versi: si aggiunge ciò che il kit rende, si toglie ciò che il kit non rende. |
| 26/08 | **I gradienti non stanno in Foundations**: sono fondi editoriali di Concept B, non fondamenta della palette. Esclusione dichiarata. |
| 26/08 | Su una tavola di documentazione i due strati restano distinti: **UI simulata in scala di grigi, annotazione in blu.** |
| 26/08 | **Prima di chiudere una schermata si leggono i commenti Figma aperti** (passo 0 del ciclo). |
| 27/08 | ⛔ **Niente check-in periodici sui PR di questo repo**: nessuna Routine, e se ne trovi una viva cancellala. |
| 28/08 | **Se una cosa è deprecata, la tengo nel diario ma la ELIMINO da Figma** — previo censimento sui quattro carrier. |
| 02/09 | **Niente annidamenti inutili** — spesso uno slot ha un padre che non serve; e **componentizzare le strutture ripetute** in modo flessibile. |
| 03/09 | **Tutta la roba che non dipinge e contiene altra roba è STRUTTURA**, dove il criterio concorda con «lo usa l'utente?». Dal 10/09: STRUTTURA è la pill, e **il punto lo porta solo ciò che l'utente non compone** — il guscio di pagina è building block, `main-pills` e `form-fieldset` sono STRUCTURE pubblicate. |
| 03/09 | **Il vocabolario è in inglese, la prosa in italiano** (sezione dedicata qui sotto). |
| 04/09 | **Il nome del layer è il nome dell'elemento**: le note e l'aritmetica stanno nella DESCRIZIONE, non nel nome (sezione dedicata). |
| 04/09 | **L'underscore dice «stesso componente, altro contesto»** (sezione dedicata). |
| 04/09 | **Quando la prosa NOMINA un oggetto che nel sistema ha un nome, usa quel nome** (`sample tray`, non «vassoio»). |
| 04/09 | **Una sola raccolta di TUTTI i residui**: `RESIDUI.md`, e le voci aperte non stanno nella coda del giro che le trova. |
| 05/09 | Il secondo criterio del tier si applica **solo dove concorda col primo**; e `.carousel-track` resta STRUCTURE anche dove la misura direbbe COMPONENT. |
| 05/09 | I quattro `offcanvas-*-content` **istanziano `.offcanvas-item`**: un ritmo, un portatore. |
| 06/09 | **Definire quando serve DAVVERO una variabile, una variante, un nome** (sezione dedicata qui sotto). |
| 06/09 | `ui-elements-form` **entra nel ciclo per schermata** (le bande diventano 204; è una vetrina, non una delle 50 pagine). |
| 07/09 | **Le pagine di esempio vanno composte da component content**, sintetizzando in **meno ricette possibili** — e i nomi tengono **solo le particelle che differenziano dalla base**. |
| 07/09 | Il tier `band` si chiama **`content`**, per non introdurre un altro termine. |
| 10/09 | **La page delle fasce contiene SOLO fasce**: ciò che le compone torna alla page consona, e la casa gliela dà l'ospite che la istanzia. |
| 10/09 | **«Pills» è gergo dei frontend**: nelle descrizioni e nella prosa si dice **contenitori** — la classe `main-pills` è l'ancora e resta. |
| 10/09 | **`CLAUDE.md` resta piccolo**: la cronaca va in `DIARIO.md`, e qui sale solo ciò che cambia una regola, un fatto o una trappola. |
| 10/09 | **Se rende come il kit ed è più facile da fare, si fa** — la resa vince sul tier: il guscio di pagina (`body`, `content`, `content-wrap`, `content-multiwrap`, e allora anche `grid-row`/`grid-column`, **retierati ad atom il 12/09**) è **pubblicato** come building block; `outcome` ha lo SLOT `Body` (spento di default, senza ancora, dichiarato); `toggle-group` ha l'asse `layout` con l'ancora `.form-inline .form-check`; `summary-field` ha `has-link` (ancora `carte`) ed e' pubblicato. |
| 12/09 | **La fusione degli `abstract-*` si ferma a due su tre**: `bacheca` e `conti`/`carte` passano ad `abstract-default`, `abstract_my-poste` resta un set suo perché chiederebbe un **asse** e non un booleano (padding esterno 88·104·104·104 contro 40·72·80·80, deciso dalla classe `concept-app mode-reverse`). E i due set vuoti si **marcano** `⛔ DEPRECATO`: la cancellazione la fa l'utente dall'interfaccia. |
| 19/09 | **La descrizione di un componente è scritta per chi lo SCEGLIE**: appare nell'elenco quando si compone, quindi dice che cos'è il pezzo, quando si sceglie quello e non un altro, che cosa si può cambiare, e chiude con la riga `Kit: <classe>`. **Set e variante hanno due registri distinti** — il set la famiglia, la variante una riga sola sul proprio valore. La roba tecnica esce e va in `docs/descrizioni-archivio/<page>.md`, nei template Code Connect e in `DIARIO.md`; la cronologia esce del tutto, perché la descrizione fotografa lo stato di adesso. Vale identico per i **cartigli**, DOCUMENTATION compresi. |
| 19/09 | **La descrizione di una VARIABILE è scritta per chi la lega**: ruolo in una frase, il discriminante contro il token che le somiglia, la riga `Kit:` dove l'ancora esiste. **Non ripete il valore risolto, la catena di alias né l'elenco degli ambiti**, che il pannello mostra già ed erano le tre cache andate stantie. E la **destinazione d'uso è un campo**: gli ambiti si stringono al ruolo, decidendo con la misura di quali campi consumano il token — non col nome. Il tecnico esce in `docs/descrizioni-archivio/variabili-<collection>.md`. |
| 12/09 | **La riga e la colonna tornano ATOM** (`.grid-row`, `.grid-column`): il tier lo decide «lo usa l'utente?», e la misura dice di no — l'86% delle righe e l'83% delle colonne delle 204 bande sono frame a mano, si usa **una** rampa su otto e **una** ricetta su cinque, e nei set di `Display`, `Content sections` e nello stress test VOL la griglia **non compare mai**. Chi compone prende fasce. |
| 25/09 | **Righe e colonne a mano: fedeltà al kit E facilità di composizione** — si portano sulle ricette pubblicate (fasce `content-*`, `form-row`), frame solo dove nessuna ricetta le porta. **In `Responsive` restano solo le costanti con un fratello che cambia.** ⛔ **Il token Figma del 12/09 non va più nominato né chiesto** (§81-bis chiusa). |
| 26/09 | **Se una schermata nasconde un contenuto per esigenze di layout, si fanno tutte e due le versioni, CHIUSA e APERTA** (accordion, collapse, «mostra di più», testo troncato). Non vale per ciò che è nascosto per banda (`hidden-*`): quello lo decide la banda, non un'interazione. **Forma decisa**: una banda «aperta» per pagina (`— xs aperto` …) solo sulle pagine col contenuto nascosto; il footer aperto una volta sola, sulla sua tavola; i **tab** si aprono solo se mostrano composizioni che non stanno altrove (il glossario no). ⚠ **E si apre UN accordion solo, il PRIMO** (27/09, ribadito il 28/09), salvo che un altro porti contenuti davvero rilevanti: gli item di un accordion ripetono la stessa composizione, spesso con lo stesso testo, quindi la banda aperta ne apre uno e lascia gli altri chiusi — la verifica si fa con `sonda_aperto.mjs --solo=<bersagli>`. ⚠ **E la banda aperta si fa solo se porta qualcosa** (28/09): niente accordion di solo testo finto né copie di composizioni che stanno altrove — se il primo item è già aperto a pagina chiusa, la banda aperta non serve. Censimento: `tools/gate/sonda_nascosti.mjs`, RESIDUI §123. |
| 26/09 | **Le LETTURE passano dalla REST, il connettore Figma resta per le SCRITTURE, accorpate** (il connettore ha un limite a finestra: 600 chiamate al giorno e 20 al minuto sul piano Enterprise). `tools/gate/figma_rest.py`: `altezze` è il cancello delle 204 bande in **una** chiamata REST con le stesse impronte del cancello JS (verificato alla cifra, compreso l'arrotondamento del mezzo alla `Math.round`), `percorsi <slug>` la convergenza per «Select matching layers», `nodo <id>` il dump. Token in `FIGMA_TOKEN`, mai su file tracciato. ⚠ La REST legge lo stato salvato: subito dopo una scrittura, se il numero non torna, si rilegge prima di concludere. |
| 26/09 | ⛔ **Una variabile (o una larghezza `FIXED`) tarata sulla misura di un DISPOSITIVO è sbagliata.** Dentro un breakpoint la board può stare a qualunque larghezza fra `min` e `max`, e la schermata si deve adattare da sola (`FILL`, `HUG`, wrap). Sono legittimi solo i **limiti** del breakpoint e i **tetti** che a quella banda non mordono; non lo sono i valori ricavati dalla larghezza della board (414 − padding = 390, 356, 354…) né le soglie di wrap calibrate sul tetto di xs (360). Lo verifica lo **stress test** ai bordi della banda (RESIDUI §126). Ogni board ha `minWidth`/`maxWidth` legati a `tech/viewport/min-width`/`max-width`; il `minHeight` a `tech/viewport/default-height` **solo sulle bande xs** (v. sotto). |
| 26/09 | **Altezza minima della board = il viewport, ma il footer non si ancora**: fedeltà al kit (il sito lascia il fondo sotto il footer di una pagina corta), la board resta alta almeno uno schermo per comporre. ⚠ **Dal 28/09 solo sui tagli mobile (xs)**: da sm in su la board hugga il contenuto (rilievo dell'utente: «lunga», «troppo lunga» sulle md). ⚠ E il `minHeight` **nascondeva body stantii**: `brand` e `scheda-default` lg rendevano 1024 con un `body` fermo a 759 e 665 — il cancello verde per giorni. |
| 28/09 | **Più page, ordinate** (decisione dell'utente): i DIVISORI separano le categorie; la prima page di un gruppo, in **MAIUSCOLO**, è la **categoria** (`CONTENT SECTION`, `ACTION`, `DISPLAY`, `FEEDBACK`, `INPUT`, `NAVIGATION`, `OVERLAY`): ospita le famiglie piccole e ha nella testata l'indice a schede delle altre; seguono le **page di famiglia** per le famiglie grandi (Abstract, Hero, Button, Button group, Card, Accordion, Box, Carousel, Table (ex «Tables & figures»: nel kit HTML `<figure>` è solo `.figure-table`), List, Advantage, Progress, Message, Text input, Toggle, Header, Footer, Tab, Drilldown menu, Offcanvas). ⚠ **Dal 28/09 notte i nomi delle page sono al SINGOLARE** (decisione dell'utente; restano al plurale Foundations, Pages e Image assets, che non sono famiglie), e la categoria è `CONTENT SECTION`. Una page nuova chiede una riga in `DESC` di `testate.js` e `indice.js`, che altrimenti sollevano. |
| 28/09 | **Una guida per FAMIGLIA, mai per page** (`guide · <famiglia>`; rilievo dell'utente: configurazioni e anatomia di componenti diversi nella stessa tavola sono fuorvianti): una page con più famiglie ha più guide, ognuna subito prima della sua sezione (`posteit/sezione`, la posa la fa `impagina.js`). Si **genera** con `tools/gate/guida.js` dalla specifica `scratchpad/guide/<Page>.json`, controllata prima da `tools/gate/guida_prep.py`; la forma si cambia sulla guida `header`, che è il modello da cui si clonano i pezzi. Dopo: `testate.js`, `impagina.js`, `indice.js`. |
| 28/09 | **La page `Indice` (fra Cover e il primo divisore) si RIGENERA** con `tools/gate/indice.js` dopo ogni rinomina, famiglia nuova o spostamento: è una cache dei nomi, e i gruppi li danno i divisori di page (`isPageDivider`), non il nome `---`. Lo stesso per le **testate di page** (`page-header · <page>`, `tools/gate/testate.js`): si rilanciano dopo aver aggiunto o rinominato una sezione. |
| 28/09 | **Il cartiglio EXAMPLE si chiama DOCUMENTATION** (pill, nome del blocco `block — DOCUMENTATION · …`, variabili `tier/documentation/*`): ci stanno gli esempi d'uso e l'**anatomia dei componenti**, sul modello del Corporate. L'anatomia sta **solo nei cartigli**, non in Foundations; il richiamo numerato è l'atom `.doc-callout` (sezione `Documentation` di `Extra`). ⚠ **Dal 28/09 notte la pill delle anatomie dice ANATOMY** (stesso colore; il nome del blocco resta `block — DOCUMENTATION · … anatomy`, che è la chiave degli script). |
| 28/09 | **Decisioni sulla tassonomia delle tavole**: i contenuti pronti del drawer (`offcanvas-assistenza-content`, `-sites-panel-0`, `-bacheca-content`, `-profilo-content`) sono tier **COMPOSITION** (ridefinito dall'utente lo stesso giorno: CONTENT resta **solo** per le fasce di pagina `content-*`; COMPOSITION è la ricetta pronta da mettere in uno slot, pubblicata, pill blu `tier/composition/*`; ciò che si guarda e non si usa — il bottone su fondo scuro — è DOCUMENTATION), non building block; `Summaries & showcases` si divide in **`Summaries`** (riepiloghi di dati) e **`Showcases`** (vetrine); lo **scrim** si divide in due atom accanto a chi li usa, `.scrim_offcanvas` (Offcanvas) e `.scrim_modal` (Modals), e la page Scrim sparisce; il **comportamento sta DENTRO l'anatomia** (sezione «Comportamento» sotto le parti, mai un blocco suo: `comportamento.js` non chiama più `stacca()`). Il footer di partnership è **`footer_co-branding`**: nessun nome di partner né del marchio «Crescere sostenibili» nei testi — si dice «eventuale marchio». |
| 11/09 | **«Pills» esce dai NOMI** (`main-pills` → `panel`, `content-pills` → `content-panel`, `pill-showcase` → `panel-showcase`, slot `Panel Full/Narrow`, variabili `component/panel/*`); l'ancora e Code Connect restano `.main-pills`. **Il criterio dello stress test è il plug&play senza perdere la resa**: chi compone non deve fare frame grezzi né override — da qui `form-row` (riga di campi nel pannello, FILL senza morsetti), l'intestazione del pannello come property (`has-title`/`Title`/`has-description`/`Description` + slot `Media`), `button-group` pubblicato (ex `.button-group`, allineamento sulla radice), il footer dei funnel come `footer area=funnel` (spostato da `footer_milano-cortina`, dal 28/09 `footer_co-branding`). Il footer delle tavole è diverso da quelli in libreria: autorizzato a non usare il componente — poi risolto col valore `funnel`. |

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

⚠ **E nemmeno a che LIVELLO della cascata lo facciano** (18/09). `accordion-header-pills` e
`accordion-item` dichiarano la stessa ancora alla riga di CSS (`core.css:9682-9765`) e modellano
due scatole diverse: il `.panel-heading` (84, padding 24/32, titolo 24/36, con bordo, raggio e
ombra a carico dell'**ospite**) contro l'item intero (bordo proprio nel padding 2/1/2/1, toggle
16/20). Un censimento che propone la fusione perché «stessa ancora, stesso markup» qui portava la
pagina 39px per istanza **lontano** dal kit. *Prima di fondere due set si confrontano le SCATOLE,
non le ancore.*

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

## Censimenti e predicati: le sette classi di errore

Deduplicato dai 334 giri. Ognuna è costata almeno un giro, e la maggior parte è costata di
più di una volta: **il predicato è la parte del lavoro che nessuno verifica.**

### 1. Un censimento che accusa un terzo della popolazione descrive il proprio predicato

Otto occorrenze, e ogni volta la firma è la stessa: il numero è **plausibile**, e la lista
che ne esce è di lavori che non esistono. *Il valore del censimento non è trovare i 62: è
ridurli a 1.*

| accusati | veri | il predicato contava anche |
|---:|---:|---|
| 62 | 1 | metà delle pagine la fedbar non ce l'ha |
| 523 | 137 | i `FILL`, che sono la forma **giusta** per una colonna piena |
| 555 | 36 | la firma strutturale **esclusa la larghezza**, che *era* il modello |
| 352 | 4 | il colore **grezzo** di fill legati a un alias |
| 255 | 3 | i nodi `isMask`, che per contratto non dipingono |
| 132 | 31 | gli artefatti `__*.html` lasciati dalle sonde nel kit |
| 74 | 2 | i gradini di scala documentati e i token che **aliasano** un semantico |
| 49 | 7 | un tier derivato dal **nome** dopo che la convenzione era cambiata |
| 341 | 13 | l'altezza «huggata» stimata con la formula dell'**asse sbagliato**, e i frame `NONE` |

**Il correttivo generale**: contare anche la **popolazione sana** (senza, non sai se il tuo
numero è grande), e cercare **il vincolo che produrrebbe la regolarità di proposito** prima
di chiamarla deriva.

> ⚠⚠ **Una famiglia che sembra un DOPPIONE va falsificata membro per membro, e il gemello si cerca
> per VALORE.** I dieci `color/info/*` avevano tutti la forma del secondo vocabolario — un consumatore
> a testa, i ruoli già coperti da `color/feedback/*` — e nove lo erano davvero; il decimo
> (`background/inverted`, `#5D5E61`) era l'**unico posto in cui viveva il fondo del popover**, che in
> Figma stava su 24 fill letterali. Cancellare la famiglia «perché ha un consumatore solo» avrebbe
> buttato via la cosa giusta insieme a nove doppioni veri. ⚠ E il gemello **non si trova confrontando
> i segmenti del nome**: in `feedback` il `background` è la tinta satura e il `surface` quella tenue,
> in `info` il `background` era la tenue — un join sui nomi avrebbe appaiato `info/background/error`
> con `feedback/background/error`, che è un altro colore. *Il predicato «un consumatore solo» dice
> dove guardare; a dire se si tocca è la domanda opposta — il nodo che questo token descrive, a che
> cosa è legato adesso?*

> **Un conteggio di CELLE non è un conteggio di POSTI.** «32 celle su 32 file» ha la forma
> della coda lunga da colmare ed è **una riga di markup** che 33 pagine includono. Su pagine
> **assemblate** ogni include si ripete: il discriminante non è quante celle, è **quante
> combinazioni di classe distinte** le producono. *E il perimetro va dichiarato: 3299 celle
> sulle assemblate contro 2120 sul sorgente sono due domande diverse.*

> **Il predicato che manca più spesso è «questo nodo DIPINGE?».** Una voce di backlog
> confrontava un FRAME senza fill, senza stroke, senza effect e senza ritaglio con la traccia
> **colorata** del kit: il Δ che riportava era la differenza fra il contenitore e l'inchiostro
> che contiene. Costa una riga, ed è la stessa domanda che decide se un componente è
> struttura.

### 2. Un predicato che risponde «niente» senza fallire

Quindici occorrenze. Non è un errore: è un **no-op che si legge come un'assoluzione**.

- **Il tetto di profondità** — quindici volte, e la quindicesima (17/09) non era un numero
  scritto da nessuna parte: era la **forma dell'iterazione**, `for (const b of g.children)` —
  un censimento dei filetti di Foundations ha chiuso **35 nodi su 145** e ha dichiarato la
  famiglia unificata, perché gli altri 110 stavano al terzo livello. *Un perimetro che
  coincide con la riga che lo scorre non si legge come una scelta, quindi nessuno lo
  verifica.* `depth=6` perdeva nove componenti;
  `d>3` rispondeva «quella famiglia non esiste» su nodi a profondità 5; `d>14` mancava le
  istanze a 16 e ha lasciato passare una regressione da 34 px su quattro bande. *Il confine
  giusto non è la profondità, è il **tipo**: ci si ferma su `INSTANCE` / `COMPONENT_SET`.*
- **Il selettore per NOME** — dodici volte, e trova oggetti diversi **anche dentro un solo
  set**. ⚠ E la variante più economica da sbagliare è il predicato su una PAROLA DENTRO UNA
  PROSA: `/DEPRECATA/.test(descrizione)` ha marcato `⛔` un token **non** deprecato, la cui
  descrizione conteneva «MARCATA DEPRECATA PER ERRORE» — cioè la parola nella frase che spiega
  di non esserlo. Il predicato che regge è **ancorato** (`/^⛔ DEPRECATA/`), perché la
  convenzione di questo file è il marcatore in TESTA alla descrizione. *Un predicato che cerca
  una parola dentro una prosa trova anche chi la nomina per negarla.* Le card si chiamano ora come l'include, ora come il componente; `label-container`
  si chiama `label-text` su una famiglia e porta un suffisso di ragione su un'altra; un
  `panel-body` si chiama con l'id della main. **I nomi STORICI** sono il caso peggiore: 59
  frame grezzi portavano il nome che il set aveva prima di una rinomina, quindi un predicato
  scritto sui nomi di oggi non poteva vederli. ⚠ E un predicato sul nome prende anche **chi
  quel nome lo NOMINA**: `^fieldset` aggancia `fieldset › .form-group · …`, che non è un
  fieldset ma la `.form-group` **dentro** — in questo file il `›` dice «da qui in poi è un
  discendente», e il predicato che regge è la forma dell'**elemento**, non il prefisso.
- ⚠ **Il lato SINISTRO di un join è l'insieme DICHIARATO, non una famiglia di primitive** (17/09).
  Il join fra la scala delle spaziature e il DOM accusava come «fuori scala» il **3** (3 209 lati su
  49 pagine) e il **10** (1 269 su 50): sono dichiarati da due semantici che aliasano un'**altra**
  famiglia primitiva — `spacing/padding/compact-block → measure/3`, `compact-inline → measure/10`.
  *È il semantico a dire che una quantità è una decisione del sistema, quindi il lato sinistro si
  legge sui semantici e non sui primitivi* — e un join col lato sinistro incompleto non risponde
  «non so»: accusa, con un numero plausibile.
- ⚠ **Un predicato per nome che EREDITA verso il basso sbaglia sul CONFINE, cioè sul nodo che
  porta il nome da cui eredita** (17/09). Una classificazione «questo nodo è una scena, e tutto
  ciò che sta dentro è scena» era giusta su 290 nodi su 291: l'unico classificato male era la
  **radice**, perché le 15 card che *ospitano* le scene di Motion si chiamano `Motion / Modal`,
  `Motion / Popover`, `Motion / Side drawer`. Su quindici fratelli identici il censimento ne
  vedeva **uno** — quello il cui nome non conteneva una parola di scena — e l'ho legato prima di
  aprire i fratelli. *Una regola per antenato va verificata sul nodo che fa da antenato, perché è
  l'unico a cui non si applica.* ⚠ E il predicato che costava meno stava nel **colore**: dentro
  le scene i letterali sono la palette del kit (`#0047BB`), fuori i grigi della documentazione.
- ⚠ **Le page si rinominano, e un censimento scritto sui nomi vecchi risponde «zero».**
  `Card`, `Containment`, `Section` e `Data display` sono confluite in `Display`, e «Pagine di
  esempio» si chiama `Templates`. Il cancello **non si è rotto** perché indirizza la page per
  **id** — ed è proprio questo a rendere una rinomina invisibile a uno strumento, mentre il
  commento che la nomina è la cache che diverge. *Un id scritto in un diario è una fotografia
  con una data: prima di citarlo come prova, risolvilo.*
- ⚠ **E anche i SET si rinominano: il nome di un set vive in TRE cache fuori dal set**, e
  tutt'e tre indirizzano per id, quindi nessuna si rompe. Misurate il 12/09: il **nome del
  blocco** di documentazione (`block — <TIER> · <nome>`), la **pill** del cartiglio, e il
  `// component=` dei template Code Connect. Il join fra i 351 `// component=` e i 223 set del
  file dà **11 nomi stantii su 11 node-id vivi** — `Ripple` per `.ripple`, `.input-OTP` per
  `.input-otp`, sei atom a cui il punto è stato aggiunto dopo, e due che non sono varianti di
  scrittura ma **un altro componente**: `.message-state` punta a `.box-message-default-small-icon`
  e `button-default_on-intro` a `button-default_on-color` (quest'ultimo era nella lista dei
  quindici underscore di questo file, cioè la cache era anche qui). ⚠ **Sanati tutti e undici**: dal
  18/09 `check_template_names.mjs` risponde «nessun nome stantio». *Un nome scritto accanto a un
  id non è una prova: è una didascalia, e la didascalia è l'unica cosa che una rinomina non
  aggiorna.* Il censimento che le trova è il join nome-per-nome, e dal 12/09 è un gate:
  **`tools/check_template_names.mjs`** contro la fotografia `scratchpad/cc/nomi-set.txt` (267 set,
  perimetro dichiarato page per page, e la fotografia si autoverifica sul conto). I primi due
  carrier li verifica `tools/gate/tier.js` dentro Figma.
- **Lo slug non è il nome del frame**: `bacheca` sta in `bacheca · Bacheca — sm`, `a02` in
  `pages/posteit/scheda-concept-a02-elenco-np.shtml`, e l'em dash `—` non sopravvive al
  trasporto verso `use_figma` (si costruisce con `String.fromCharCode(8212)`).
- ⚠ **Un selettore che trova un nodo PLAUSIBILE è peggio di uno che non trova niente** (17/09,
  RESIDUI §86-b-2): `.icon` dentro un box ne trova due — quella del box e quella del **link** nel
  footer — e la seconda sta dove il testo la spinge, cioè produce un numero che **varia con la
  banda** e ha tutta l'aria di un difetto di allineamento. Su quel numero era stata scritta una
  voce con «56px fra due istanze della stessa variante», e le due erano la stessa freccia in due
  contesti. *Il correttivo non è un selettore migliore: è stampare accanto al numero CHE COSA si è
  misurato — nome, classe e scatola del nodo.*
- ⚠⚠ **Una regex che legge una TUPLA per posizione non sa quante posizioni ci sono** (17/09, e
  stava in **tre sonde su sedici**). `!/rgba?\([^)]*,\s*0\s*\)/.test(c)` vuol dire «alfa zero non
  dipinge» e fa un'altra cosa: `[^)]*` si mangia i primi due canali e `,\s*0\s*\)` combacia col
  **terzo**, quindi ogni colore il cui ultimo canale elencato è 0 viene letto come trasparente —
  `rgb(238, 220, 0)`, che è **il giallo Poste**, e `rgb(255, 0, 0)`, che è il rosso del badge. Non
  fallisce: risponde «questo nodo non ha fondo», che è un'assoluzione. Costo reale: il disco
  `#EEDC00` di `.list-check li::before` censito **senza fondo** su 1 164 occorrenze in 22 pagine, e
  il badge della campanella classificato «non dipinge». L'alfa si legge **contando i campi**
  (`p.length > 3 ? p[3] : 1`), che è quello che faceva già `sonda_colore.mjs` — ed è la ragione per
  cui i fatti dei colori sono rimasti validi mentre quelli degli spessori e dei raggi no. *Un
  predicato scritto sull'ULTIMO campo di una struttura a lunghezza variabile risponde su tutte le
  lunghezze e sbaglia su una.*
- ⚠⚠ **Un SELETTORE CSS è una struttura, e trattarlo come una stringa cede sempre nello stesso
  modo** (18/09, tre volte in un'ora sulla stessa sonda). (a) `if (r.cssRules) { scendi; continue }`
  non distingue più un `@media` da una regola normale: da quando Chrome supporta il CSS annidato,
  `CSSStyleRule` implementa `CSSGroupingRule` e porta un `cssRules` **vuoto**, quindi quel ramo
  prende **ogni** regola e `selectorText` non viene mai letto — 1575 regole di `core.min.css` e
  **zero** selettori con `:hover`, mentre il controllo positivo si muoveva. (b) una lista di
  selettori non si spezza su `,`: `:not(a, .b)`, `:is()`, `:where()`, `:has()` ne contengono, e lo
  split produce `a:not(`. (c) togliere una pseudo-classe da dentro una funzionale lascia la virgola
  (`a:not(, .x)`), e **la pseudo-classe dentro un `:not()` non è lo stato da accendere**:
  `a:not(:hover)` è una regola di RIPOSO. *Il correttivo non è una regex migliore: è contare le
  parentesi* — ed è la gemella esatta della regex sull'alfa, a un giorno di distanza.
- ⚠ **Un censimento sul TESTO del CSS non vede i colori scritti col NOME.** `background-color: red`
  non contiene `#FF0000`, quindi un join fra una tavola di token e un grep di esadecimali legge
  come «mai reso» un badge che sta su 7 pagine (`core.css:7930`). Il DOM risolve la parola chiave,
  il grep no: è la distinzione fra «cosa è scritto» e «cosa il kit rende», applicata al **lessico**
  invece che alla cascata.
- ⚠ **Il correttivo che vale per tutti**: **stampare l'elenco di ciò che si è visitato**
  accanto al risultato — le page viste, i frame trovati, i nodi saltati. Un perimetro
  dimezzato si vede, invece di leggersi come uno zero.

### 3. Una verifica che confronta una quantità che il metodo conserva non è una verifica

- Contavo `n[prop] === atteso` per verificare **2.072 legami**: i bersagli erano scelti *per
  valore* e legati a un token che vale lo stesso numero, quindi il confronto tornava identico
  col legame e col no-op. Quella giusta contava `boundVariables[campo]`, e in chiamata pulita
  ha detto **zero**.
- Il conteggio dei `\n` di una colonna di tavola: la scrittura lo conserva per costruzione.
  La verifica vera è che **le quattro colonne siano alte uguale**.
- ⚠ E **una verifica letta nella STESSA chiamata della scrittura è stantia — in entrambi i
  versi**: conferma un difetto che non c'è (un `+44` sparito alla rilettura) e assolve una
  correzione che non è arrivata.
- ⚠ **Un diff STRUTTURALE è forte quanto i campi che ci metti dentro, e il campo dimenticato non
  lascia un buco: lascia un'UGUAGLIANZA.** Il 12/09 una firma su tipo, nome, scatola, layout, fill,
  stroke, testo, `boundVariables` e `componentPropertyReferences` ha dichiarato identiche le quattro
  varianti di `.content-multiwrap-pattern` — e il loro modello **è** una posizione: un rettangolo
  3300×100 dentro un frame 1334×28 che ritaglia, dove `y = 0` mostra le prime 28 righe e `y = −72`
  le ultime. La firma prendeva `absoluteBoundingBox` ma solo larghezza e altezza. *Prima di
  concludere che due varianti sono uguali, chiedi quale campo porterebbe la differenza se ci fosse,
  e verifica che la firma lo contenga* — altrimenti l'uguaglianza che leggi è la tua.
- ⚠ **Una passata di scrittura e il censimento che la verifica devono avere lo STESSO
  perimetro.** Una passata a `skipInvisibleInstanceChildren` acceso ha ricablato **esattamente
  metà** dei nodi (56 su 112) riportando `falliti: []` e un conto che tornava; i 56 residui li
  ha mostrati solo il censimento fatto a skip **spento**. Con perimetri diversi la seconda
  assolve la prima per costruzione.

### 4. Due misure concordi non si validano a vicenda se condividono la sonda

- Il footer misurato 25 px corto per giorni: due diagnosi «indipendenti» costruite sullo
  stesso `<img loading=lazy>` mai portato in viewport.
- Tre misure ripetute con lo **stesso protocollo** danno lo stesso numero tre volte e sembrano
  stabilità: lo scroll collassava la CTA. *Il controllo non è ripetere, è **cambiare una
  variabile alla volta**.*
- **`height`, `absoluteBoundingBox` e `absoluteRenderBounds` sono tutti e tre derivati dalla
  stessa scatola**: su un nodo non ricalcolato concordano sul valore vecchio.
- Quando due numeri litigano si fa una **terza misura indipendente** (una funzione WCAG
  riscritta ha riprodotto alla cifra il valore della sonda, e da lì il terzo era insalvabile).

### 5. Il valore giusto sul carrier sbagliato

La classe che **nessun censimento sui valori trova**, perché il numero torna:

- **token giusto sulla pagina sbagliata** (i quattro `multiwrap/*` con l'ancora corretta,
  applicati a chi non ha quella classe);
- **ruolo sbagliato**: `surface/default` sul corpo del documento, `color/text/hint` (scope
  TEXT_FILL) su una forma, la rampa **body** su un ruolo di **heading**;
- **tier sbagliato**: un semantico che aliasa direttamente un `variant/…` scavalcando il
  gemello responsive — rende il `pop` **costante a tutte le bande**;
- **un margine ripiegato nell'interlinea**, o due padding scambiati la cui somma torna:
  il totale è esatto e la distribuzione no. *La firma è che il cancello approvi.*
- **un valore azzerato «perché non si vedeva»**: rende giusto dove è stato misurato e
  sbagliato altrove — ed è coerente con sé stesso, quindi nessun censimento lo trova.
- ⚠ **il numero giusto misurato dall'ORIGINE sbagliata.** ⚠ **E in Figma l'origine la sceglie il
  CARRIER**: un `ABSOLUTE` si aggancia al **contenitore**, mentre il blocco contenitore del CSS può
  essere un altro nodo. Su `content-multiwrap` i due pseudo-elementi del pattern hanno per blocco
  contenitore il `.content-wrap`, non il multiwrap: l'`::after` è quindi un frame-ancora **in
  flusso** con un `itemSpacing` negativo che lo annulla — brutto, e l'unico fedele, perché segue
  l'ultimo wrap per costruzione. Renderlo `ABSOLUTE` «per semplificare» lo avrebbe agganciato al
  contenitore, giusto solo finché il `paddingBottom` non cambia. *Prima di chiamare goffo un
  modello, chiedi a che cosa è agganciato il numero.*
  Un `top`/`left` CSS si conta dal
  **blocco contenitore** (il primo antenato posizionato), non dalla scatola che si ha sotto
  gli occhi: `.credenziali-attive` porta `top: 38.4px` rispetto al `.col-sm-12`, che sta 16
  più in basso del `.panel-heading` — scritti dal pannello, i 38,4 rendono **16px più in
  alto**, e il valore letto nel CSS «torna» a chiunque lo riverifichi. La firma è che un
  nodo `ABSOLUTE` sbagli e **nessuna altezza si muova**.
- ⚠ **N margini di coda ripiegati in UNO stacco solo.** Due righe che nel kit portano
  ciascuna il proprio `margin-bottom` (16 e 20) diventano un `itemSpacing` di 36: il totale
  è esatto, ma tutto lo spazio finisce **sopra** la seconda, che rende 20px più in basso con
  altrettanti di vuoto in fondo. In auto-layout il margine di coda dell'ULTIMO figlio è il
  `paddingBottom` del contenitore, mai il gap.

### 6. Gli alibi: perché un difetto sopravvive a tutti e tre i cancelli

- **Un contenitore congelato al valore giusto.** Nove occorrenze. Un frame `FIXED` al numero
  del kit con dentro contenuto più alto: le altezze tornano, e il di più **esce dal fondo** o
  **viene ritagliato**. ⚠ La firma si legge **senza il kit**: un genitore `HUG` più corto del
  figlio che contiene, oppure `absoluteRenderBounds ≠ absoluteBoundingBox`.
  ⚠ **E il predicato che lo cerca ha tre falsi amici, che insieme valgono il 96% degli accusati**
  (17/09, 341 su Foundations per 13 veri): un `layoutMode: 'NONE'` **legge `FIXED` sempre** e non
  può huggare — è uno **stage**, non un congelamento; un `FIXED` il cui figlio è **`FILL` sullo
  stesso asse** non è congelato, è il **carrier della misura** (il figlio la prende da lui, e
  convertirlo sarebbe circolare); e `h > hug` è un **pavimento con aria sopra**, che non morde —
  *la trappola è `h == hug` col ritaglio, non `h > hug`*. Da cui il carrier: `minHeight` per un
  pavimento, `FIXED` per chi dipinge senza figli o detta la misura a un figlio `FILL`.
- **Un clamp che assorbe.** `min-height`, `doEqualize`, `line-clamp`, `max-height`: il difetto
  c'è a tutte le bande e produce un numero **solo dove il clamp non morde** — quasi sempre
  a xs, dove l'equalizzazione del kit è **spenta**.
- **Due errori che si annullano.** Sei occorrenze, e la variante più insidiosa è dentro
  **lo stesso nodo** (`paddingTop 16 + paddingBottom 8` contro `8 + 16`). ⚠ **E correggerne uno
  SCOPRE l'altro, addosso a chi ha fatto la correzione giusta**: su `card-picture_mosaic_stretch`
  un pavimento portato al valore del kit (190) ha fatto emergere un bordo da 1px contato **due
  volte** (stroke `INSIDE` con `strokesIncludedInLayout` sulla radice *e* sul `wrap`), e la pagina
  è passata da un totale esatto a +4. *Quando una correzione misurata peggiora un totale che
  tornava, il sospettato non è la correzione: è ciò che quel totale stava compensando.*
- **Un difetto di sola LARGHEZZA non muove nessuna altezza**, e si vede solo dove il testo
  cambia riga: 124 px su 19 pagine, 200 px su tre schermate chiuse, 341 px di sbordo su 19
  frame — tutti su pagine a Σ 0.
- **Un colore, un peso, una decorazione, un ordine di disegno non impaginano.** Quattordici
  occorrenze: è la classe che il cancello numerico non può vedere **per costruzione**, e
  l'unica che la trova è la comparazione visiva a scala 1.

### 7. Ciò che è deliberato va DICHIARATO, o il primo censimento lo ripristina

Il grigio del marchio «Crescere sostenibili» era una **censura voluta**; la cascata degli
asset l'ha percorsa fino al terzo gradino e l'ha «corretta», tutto per procedura. Le 87
colonne a `opacity: 0` di Foundations erano una scelta editoriale, e le ho accese.

> **La parola nel nome del nodo decide l'esito.** Diceva «SEGNAPOSTO», che è il vocabolario
> di una classe di difetti **aperti**; mancava «deprecato». *Quando si dichiara un valore
> deliberato, la dichiarazione deve nominare la DECISIONE, non lo stato* — e sta **nel nome
> del nodo e nella descrizione del set**, perché è lì che il prossimo censimento guarda prima
> di cancellare. Vale identico per i gate: un problema dichiarato che il gate non sa leggere
> **degrada il gate** (`// cc-gate: nodo-assente-dichiarato`, `valore-non-mappato-dichiarato`
> — per **coppia** asse/valore, così un valore nuovo torna a essere un problema).

> ⚠⚠ **E la regola ha un rovescio: una descrizione che DICHIARA il comportamento giusto non
> prova che il modello lo esegua — anzi, lo protegge dall'essere verificato.** La descrizione di
> `.modal-header` scriveva dal 05/08, testualmente, *«con un titolo lungo l'header cresce (misurato
> 70,14 → 181,56)»*, e il TEXT era `textAutoResize: NONE`: l'header non cresceva di un pixel, e
> l'inchiostro dipingeva 15,18 fuori dalla scatola. Un censimento che legge le descrizioni in cerca
> di ciò che è dichiarato **assolve** quel nodo, perché la ragione c'è; e siccome la ragione c'è,
> nessuno va a guardare il carrier. *Il predicato che lo trova non è «questa scelta è dichiarata?»
> ma «il nodo fa ciò che la sua descrizione dice?», e si risponde solo PROVOCANDO il comportamento
> descritto* — qui, una stringa lunga su un'istanza usa-e-getta.

> ⚠ **E un gate che confronta col proprio SNAPSHOT sbaglia in tutti e due i versi.** Verde
> per un dump stale (la fotografia conferma sé stessa), **rosso per una fotografia vecchia** —
> e un rosso che nessuno può leggere nasconde il prossimo drift vero quanto un verde. Lo
> snapshot si rigenera con gli strumenti che si hanno, e la lista di **nomi di page** che lo
> produce è una **cache dichiarata**: dopo un riordino metà libreria non c'era, e `find` su un
> nome inesistente risponde `undefined` senza fallire. ⚠ Un template allineato a un set più
> povero **resta verde mentre il set cresce**: il gate lo vede in una direzione sola.
> ⚠ E **il commit che aggiunge un asse lascia ROSSO il gate che lo verifica**: il 12/09
> `check_template_variants` dava PROBLEMI: 4 — l'asse `align` di `button-group`, nato due giri dopo
> l'ultima rigenerazione, e tre voci di `footer`/`footer-mico` — e **tutte e quattro** erano la
> fotografia, zero drift veri. *Un gate citato non è un gate eseguito, e un gate eseguito su una
> fotografia vecchia accusa esattamente il lavoro appena fatto.* Il perimetro va **dichiarato dentro
> la fotografia**, page per page e col conto dei set: è l'unica cosa che rende leggibile un buco,
> perché `find` su un nome di page che non esiste risponde `undefined` senza fallire (RESIDUI §81).

### E i rilevatori che funzionano

- **L'incoerenza fra FRATELLI** — trentanove occorrenze, ed è il migliore: due varianti
  sorelle, due bande della stessa pagina, due gemelli della stessa famiglia che divergono su
  un campo. **Non chiede il kit per aprire il caso**; il kit serve solo a dire chi ha ragione
  — e **non è sempre la maggioranza** (il ripple bianco era di minoranza 6 contro 6).
  ⚠ E dove il kit non arbitra — una tavola di documentazione — **una tinta di minoranza va
  misurata sul RUOLO prima di chiamarla errore, e il ruolo si legge dai VICINI, non dal
  valore** (17/09): su Foundations 25 filetti `#CCCCCC` contro 76 `#EBEBEB` avevano la forma
  della minoranza da uniformare, e uniformarli avrebbe cancellato l'unica gerarchia delle due
  tabelle — il `#CCCCCC` è sempre flancheggiato da uno `Spacer` per parte (separa due
  **gruppi**), l'`#EBEBEB` sempre fra due voci di contenuto (separa due **righe**). Il
  rilevatore costa una riga — il nome del fratello precedente e del successivo — e non guarda
  mai il colore.
- ⚠ **Un nome disponibile non è un ruolo disponibile** (17/09). `sample/border` era il nome
  esatto per i 28 filetti dei campioni di contrasto, e legarli lì li avrebbe scuriti di 26
  livelli: quel token ha **3** consumatori, su un'altra sezione, attorno a un campione di **UI**
  e non di tinta. *Prima di legare a un token perché si chiama come il tuo nodo, conta chi lo
  consuma già e guarda che colore rende* — e i vicini veri li dà il ruolo, non il nome: sui
  campioni di colore la risposta stava su `Color`, dove 136 campioni non hanno **nessun** tratto
  perché la tavola li stacca col fondale (`swatch/backdrop`, 119 consumatori). ⚠ Da cui il
  gemello: **una tavola può essere coerente in ogni sezione e incoerente nell'insieme** — due
  popolazioni unanimi che rispondono in due modi alla stessa domanda, e nessun censimento per
  sezione lo vede (RESIDUI §99).
- **Quando ogni consumatore SOVRASCRIVE la stessa cosa, il difetto è della main** (88 istanze
  su 88); e il suo gemello: **quando ogni consumatore SUBISCE la stessa cosa** (72 su 72,
  contenuto di default dello slot mai autorato). Cinque occorrenze per famiglia.
- **Una property dichiarata che nessun NODO referenzia** — nove occorrenze, e vale fino a 320
  px. Il pannello mostra il valore giusto, chi lo imposta non vede cambiare nulla, e ogni
  censimento sui valori conferma. Si trova **solo** confrontando le property dichiarate coi
  `componentPropertyReferences`, **variante per variante**. ⚠ L'inverso — una property non
  visiva letta **solo da Code Connect**, come `Is Link` — un censimento delle orfane la
  propone per la cancellazione: *«nessun nodo la referenzia» non è la definizione di orfana;
  la definizione è «nessuno la legge», e un lettore può stare fuori da Figma.*
  ⚠ **E la regola ha un secondo tempo: quel lettore puo' SMETTERE di leggere** (12/09). `push-1` era l'esempio gemello di `Is Link` in questa stessa riga; quando la centratura della riga ha sostituito il modello, la property e' rimasta non-orfana solo perche' un template la leggeva — e nessuna delle 72 istanze la accendeva, quindi quel lettore emetteva sempre lo stesso markup. *Una property viva grazie a un solo lettore va ri-verificata sul lettore, non sui nodi: si chiede che cosa cambia nel suo output al variare del valore, e se la risposta e' «niente su ogni istanza viva» la property e' morta comunque.* Rimossa con property, otto carrier e ramo del template; cancello identico 4/4.
- **Il predicato «morde»** ordina il lavoro (un morsetto inerte, un gap con un figlio solo,
  un clamp che non tocca) — ma **non lo autorizza**: un morsetto si toglie solo se è inerte
  sulla main, inerte su **ogni istanza viva**, e **senza ancora nel kit**.
- **La guardia PER NODO, dentro la passata che scrive, è quella che protegge**; il cancello
  di fine giro arriva quando il danno è già scritto. Si rilegge l'altezza del frame prima e
  dopo **ogni singola** sostituzione e si **solleva** su qualunque variazione: siccome
  `use_figma` è transazionale, il lotto intero viene annullato e il file non vede mai il
  difetto. ⚠ E su una migrazione strutturale il cancello delle altezze è **necessario e non
  sufficiente** — sostituire un guscio conserva il totale per costruzione e può spostare
  tutto ciò che sta dentro: la verifica è la **posa** `(x, y, w, h)` catturata prima e
  riletta in chiamata pulita dopo.
- ⚠ **Un thread Figma aperto su un nodo CANCELLATO resta aperto per sempre, e gonfia ogni conto
  di «commenti da leggere»**: risolvendo il `client_meta.node_id` dei 50 thread aperti (18/09), **45
  non hanno più un bersaglio** — 42 su id irrisolvibili e 3 su ghost. Il triage non legge i
  messaggi, **risolve gli id**, e costa una chiamata.
  ⚠ **La REST non sa RISOLVERE ma sa CANCELLARE, e solo i commenti PROPRI** (misurato il 18/09, e
  **ri-provato lo stesso giorno a distanza: identico**):
  `POST /comments/:id/resolve` → **404**, `DELETE /v1/files/:key/comments/:id` → **200 sui 23 thread
  dell'utente e 403 su tutti e 22 quelli di un'altra persona**, col messaggio in chiaro *«You are not
  allowed to delete that comment»*. Il 403 è una regola sull'**autore**, non una quota: su 22 su 22 e
  zero sui propri, e `GET /v1/me` dice che il token è di chi **possiede** il file. *Possedere il file
  dà il diritto di SPUNTARE un commento altrui, non di cancellarlo — cioè esattamente la cosa che la
  REST non sa fare, quindi da script un thread di terzi non si chiude in nessun modo.* La sonda che lo dice senza cancellare niente è una
  `DELETE` su un id finto — **400** («must be a valid number») vuol dire endpoint vivo e token con
  lo scope, 403 scope mancante, 405 endpoint assente. *E siccome cancellare è irreversibile mentre
  la spunta no, il backup del testo si fa PRIMA e non entra nel repo: sono commenti di terzi.*
- ⚠ **`detachedInfo` dice DOVE qualcuno ha dovuto staccare un componente, non PERCHÉ** (23/09). Ogni
  frame nato da uno stacco lo porta (`{type, componentKey}`), quindi «zero stacchi» su una composizione
  si misura in una chiamata — entrando negli SLOT, o si contano metà dei nodi. Ma il confronto fra il
  frame staccato e la main **di oggi** misura l'evoluzione della libreria dopo lo stacco, non il bisogno
  di chi l'ha fatto; e staccando una main si staccano anche le istanze annidate (58 frame marcati, 6
  stacchi veri). *Il bisogno si legge dal KIT*: le forme che un elemento assume sul DOM
  (`tools/gate/sonda_varianza_form.mjs`), una per una contro le property del componente.
- **Il conto per banda** trasforma un totale in quattro controlli indipendenti; **la banda
  che non torna con le sorelle è il difetto**. E un residuo che coincide con ciò che non hai
  ancora costruito è il modo più economico di verificare ciò che hai costruito.
- **La FIRMA batte l'estensione**: nove miniature con quattro geometrie distinte dicono in una
  riga «spostane quattro» invece di «ridisegnane nove»; la **fase** di un motivo periodico
  trova uno sfasamento che l'estensione non vede; un delta **costante** su larghezze diverse
  falsifica una formula prima di qualunque esperimento.
- **L'INCHIOSTRO PER RIGHE, dentro la finestra sospetta.** Un diff a blocchi
  (`tools/gate/differenza.py`) accusa il 3-8% su due pagine che combaciano, perché Chromium e
  il rasterizzatore di Figma non antialiasano i glifi allo stesso modo: su `posteid` le tre
  regioni più estese erano tutte e tre **testo identico**. Il rilevatore che discrimina
  scandisce le righe *con inchiostro* dei due PNG e produce due liste di intervalli: la
  differenza fra i due `y0` **è** lo spostamento in pixel. Quattro righe di Python, e separa
  «è più in basso di 20» da «è disegnato con un altro antialiasing». ⚠ E la firma delle fasce
  (`fasce_png.py`) non discrimina dove c'è un **gradiente**: su `home` si frantuma in centinaia
  di bande da 1px, e lì il predicato giusto è l'altro.

## Trappole dell'API Figma — una voce per trappola

Deduplicato dai 334 giri: ogni riga è costata almeno una diagnosi sbagliata. **La firma
peggiore è sempre la stessa** — la scrittura non fallisce, la rilettura conferma il valore
che volevi, e a divergere è solo il render.

### Scritture che non attecchiscono e non sollevano

| scrittura | dove è un no-op | la leva che funziona |
|---|---|---|
| `resize()` / `resizeWithoutConstraints()` | su un nodo della **struttura interna** di un'istanza (anche se è un'INSTANCE) | `layoutSizingHorizontal`, oppure si scrive sulla **main** |
| `layoutMode` | su un figlio d'istanza | la main |
| `layoutAlign = MIN\|CENTER\|MAX` | **sempre**: rilegge `INHERIT`, l'allineamento per figlio sul counter axis non esiste | figlio `FILL` + `textAlignVertical`, o `itemSpacing` negativo |
| `layoutSizingHorizontal` | su un nodo **invisibile** (Figma non impagina ciò che non renderizza) | accendere → scrivere → rispegnere ⚠ e la scatola resta a quella accesa |
| `slot.visible = false` | su un'istanza | la variante che non ha quel contenuto |
| `minWidth`/`maxWidth`/`min-size` | **solleva** dentro un'istanza; si scrive sul contenuto **autorato di pagina** | cambiare portatore, o la main |
| `x`/`y` (`relative-transform`) | **solleva** dentro un'istanza — ⚠ e scritta sulla MAIN di un figlio `ABSOLUTE` **non raggiunge le istanze gia' esistenti** (v. sotto) | un contenitore che allinea (`primaryAxisAlignItems`), o un padding per modo |
| `layoutPositioning` | **solleva** su un'istanza: un figlio che resta `AUTO` non è un override, **è un altro main** | — |
| `paragraphSpacing` su un TEXT d'istanza | scrive, rilegge il valore scritto e **rende come prima** | round-trip dei `characters`; o uno **stile** gemello |

⚠ **`componentPropertyReferences` SI SCRIVE INTERO, e su uno SLOT contiene `slotContentId`.**
Scrivere `slot.componentPropertyReferences = { visible: 'has-x#…' }` **sostituisce** l'oggetto e toglie
`slotContentId`: lo SLOT **degrada a FRAME in silenzio** — nessun errore, la property `Side#…` resta viva
e orfana nel set, e il difetto si vede solo perché gli slot smettono di essere slot. E **non si annulla**
rimettendo `slotContentId`: il campo torna giusto, il nodo resta FRAME, e l'unica uscita è cancellare il
nodo e la property e rifare lo slot. La forma che regge è sempre il **merge**:
`n.componentPropertyReferences = Object.assign({}, n.componentPropertyReferences, { visible: CHIAVE })`.
*Un campo che si legge come un dizionario si scrive come un valore: prima di assegnarlo, chiedi che cosa
c'era dentro.*

⚠ **Un frame `HUG` i cui figli sono TUTTI invisibili NON collassa a zero: tiene la scatola del
contenuto nascosto** (misurato il 12/09 su `abstract-default`). Avvolgendo il blocco titolo in una `row`
per farci stare accanto uno slot, l'unica pagina che il titolo lo spegne — `bacheca-messaggio`, che nel kit
ha il solo breadcrumb — è cresciuta di 202 · 146 · 172 · 144, cioè esattamente l'altezza che il blocco
*nascosto* avrebbe avuto (più il gap del Container a md e lg, che un figlio invisibile non produce). Da cui
la regola: **un wrapper opzionale va legato a una property `has-*` che spenga IL WRAPPER**, non solo il suo
contenuto — e la prova che discrimina è che accendendo l'altro figlio (lo slot vuoto, 100) l'istanza
*si accorcia*.

✓ **Come si aggiunge uno SLOT a un set multi-variante senza ricostruirlo** (provato il 12/09 in sandbox e
poi su `abstract-default`, 4 varianti e 32 consumatori). `createSlot()` su ogni variante crea **N property
omonime**, e cancellarne una degrada il suo nodo a FRAME. La fusione, che CLAUDE.md dava per esclusiva del
`combineAsVariants`, si ottiene anche così: **si estrae la variante dal set** (`page.appendChild(v)`, dove
`page` è l'antenato PAGE — `set.parent` è di solito il blocco di documentazione, non la page), **le si crea
lo slot con lo STESSO nome**, e **la si riappende** con `set.insertChild(i, v)`. Il set resta con **una**
property, la variante conserva **il proprio id** (quindi le istanze la seguono), e né le altre property né
la key pubblicata del set vengono ri-chiavate. Vanno ripristinati a mano **ordine e `x`/`y`** della variante,
e il legame `visible` si scrive **dopo** il rientro (prima punta alla property vecchia), col merge di cui sopra.

⚠ **La `y` di un figlio `ABSOLUTE` scritta sulla MAIN PUO' non arrivare alle istanze VIVE, e non lo
dichiara — ma NON e' una legge, e va provata caso per caso** (16/09). Questa voce diceva «non arriva»
senza qualificazioni, e il 16/09 lo stesso identico gesto — `x` e `y` su un `icon-alert` `ABSOLUTE`
dentro due varianti del set `header` — ha **propagato su 8 istanze vive su 8**. Il discriminante fra i
due casi non e' noto e non si deduce: *si misura, e la misura e' una rilettura in CHIAMATA PULITA sui
consumatori*, che costa una chiamata e chiude la domanda. **Scrivere e poi non verificare e' l'unico
errore vero**, perche' lascia main e istanze divergenti senza che niente lo dica. Il caso in cui non
propago' (misurato il 12/09 su `box-message-default-medium`, 12 varianti e 16 consumatori): la
scrittura attecchisce, la main la rilegge, e **un'istanza creata dopo la eredita** — quindi ogni
controllo fatto sul componente o su una sonda nuova assolve. Le istanze che esistevano restano al
valore vecchio, `instance.overrides` non le riporta (è già dichiarato incompleto), e scrivere la `y`
lì dentro **solleva** «This property cannot be overridden in an instance: relative-transform».
Il `paddingTop` dello stesso frame, invece, **propaga**. Da cui la leva: se il frame **non dipinge**
— e la prima domanda è sempre *questo nodo DIPINGE?* — la sua scatola non si vede, quindi l'offset
si porta sul **padding** e non sulla posizione, e arriva su ogni consumatore vivo.
*Il discriminante fra «non propaga mai» e «queste istanze portano un override» costa un'istanza
usa-e-getta: si crea, si legge, si rimuove.*

⚠ **`textAutoResize = 'HEIGHT'` NON attecchisce finché `layoutSizingVertical` è `FILL`: torna a
`NONE` e non solleva** (18/09, gli otto `label` di `card-default_call`). O l'altezza la **impone il
layout** o la **deriva il testo**: i due campi sono mutuamente esclusivi, e l'ordine è
`layoutSizingVertical = 'HUG'` **prima**, `textAutoResize` dopo. ⚠ E la ragione per cui ci ho messo
una chiamata in più ad accorgermene è la guardia: **rileggeva `layoutSizingHorizontal`, non il campo
che avevo scritto**. *Una guardia che rilegge un campo accanto a quello scritto conferma la
scrittura che non c'è stata* — è la firma «la scrittura non fallisce, la rilettura conferma» vista
dal lato di chi scrive la verifica.
⚠⚠ E il `FILL` verticale su un TEXT **maschera la tipografia**: quegli otto rendevano 24, cioè il
numero del kit, ma il 24 non veniva dall'interlinea — veniva dallo **stiramento** imposto dalla riga,
che un'icona teneva a 24. Sciolto il FILL, l'altezza derivata esce **15** con un inchiostro di
**17,74** e un'interlinea risolta di **28**: tre numeri che non possono stare insieme finché non
si nomina il `leadingTrim: CAP_HEIGHT` dello stile, che era la causa (RESIDUI §72z-septies, chiusa il 18/09). *È «due errori che si annullano» nella
forma più difficile da vedere, perché il valore giusto lo produceva il difetto.*

⚠ **`variable.scopes` NON è scrivibile su ogni tipo, e i due rifiuti sono diversi** (misurato il
19/09 su tre variabili usa-e-getta): su **TIMING** e **EASING** qualunque scrittura solleva
«Cannot set scopes on this variable type»; su **BOOLEAN** l'array vuoto solleva «Invalid scope for
this variable type», cioè `ALL_SCOPES` è il suo unico valore; **STRING** e **FLOAT** accettano `[]`
e lo rileggono. Ne discende il predicato: **un censimento degli «ambiti aperti» deve escludere
TIMING, EASING e BOOLEAN**, o accusa 80 variabili su 1087 per una proprietà del tipo — e su questo
file sono esattamente 48 + 13 + 19.

⚠ **`setBoundVariableForPaint` RESTITUISCE il paint legato, non muta l'argomento.**
`const p = figma.variables.setBoundVariableForPaint(base,'color',TOK); n.fills=[p];` —
altrimenti due letture su tre dicono che è a posto e il render mostra il colore di prima.

⚠⚠ **E l'`opacity` di un paint NON È per modo: legando una variabile COLOR che al modo di
DEFAULT risolve ad alfa 0, Figma la riporta a 0 e la spegne a TUTTE le bande.** Misurato il 19/09
sul filetto del bottone di sola icona: il paint di partenza aveva `opacity: 1`, la variabile
risolve trasparente a `xs` e opaca da `md`, e dopo `setBoundVariableForPaint` il campo leggeva
**0** — cioè la correzione avrebbe spento proprio la banda che stava sistemando, e ogni rilettura
avrebbe detto «legato, valore giusto». Si riscrive `opacity: 1` **dopo** il legame e si lascia
decidere l'alfa del token. *La prova non è il campo: è l'anteprima al modo in cui la variabile è
opaca*, perché al modo di default il paint giusto e quello spento rendono identici.

⚠ **E sulle ISTANZE l'`opacity` di un paint legato a una variabile torna a 1** (28/09, le pillole `.doc-prop`): la main rilegge 0,1, ogni istanza — anche creata dopo — rende piena. Una tinta chiara si porta nella VARIABILE (`prop/surface` opaca), non nell'opacità del paint.

⚠ **Il render legge il GREZZO di un paint legato.** Si scrive il valore risolto
(`tok.resolveForConsumer(nodo).value`) **prima** di legare. Vale al contrario per
`minWidth`/`maxWidth`, dove il layout risolve e il grezzo resta a mentire a chi legge il
campo — un `maxWidth: 1` letto come morsetto arbitrario era il grezzo di un token per modo.

⚠ **`appendChild` SOLLEVA se il nodo finirebbe dentro un'istanza del PROPRIO stesso
componente** — colonna-in-colonna, riga-in-riga: è un ciclo di parentela, e siccome
`use_figma` è transazionale **annulla tutto il lotto**. Si riconosce prima di scrivere,
risalendo gli antenati in cerca dello SLOT che identifica la famiglia, e si **salta** invece
di fallire. Colonna-in-riga e riga-in-colonna sono invece legittime.

⚠ **`setBoundVariable('fontWeight', v)` su un TEXT AGGIUNGE senza togliere.**
`boundVariables.fontWeight` è un **array, uno per range**: il nodo esce con due legami, la
scrittura non fallisce, e il censimento successivo lo ritrova identico — si legge come «la
scrittura non attecchisce» e manda a cercare un no-op che non c'è. Si scrive
`setRangeBoundVariable(start, end, …)` **per segmento**. *Quando una passata idempotente
riporta lo stesso numero due volte di fila, il sospettato non è il numero di giri: è che la
scrittura non sia quella.*

⚠⚠ **Una passata «di presentazione» sui vassoi dei blocchi che scrive layout su un COMPONENT singolo sta scrivendo
sulla MAIN** (28/09 notte): margine e passo 40 pensati per i set sono finiti su 37 componenti singoli, e 111 schermate
su 196 sono cresciute. Il ripristino ha chiesto quattro cose, nessuna ovvia: (1) i valori originali si leggono dalla
**REST con `version=`** — e la versione più recente coincide con lo stato attuale, serve quella PRIMA della scrittura;
(2) riscrivere un numero **stacca il legame di variabile**, quindi si ricollegano i `boundVariables` letti dalla stessa
versione; (3) le istanze e i TEXT restano alla misura sbagliata anche a proprietà identiche, e si sbloccano spostando di
1 il margine della main in una chiamata e rimettendolo nella successiva, più il round-trip dei `characters`; (4) un'istanza
passata a `FIXED` durante lo stato sbagliato **tiene l'altezza sbagliata** (social-bar su hub-scheda, 80 invece di 53).
Il cancello delle altezze, confrontato frame per frame con la versione di prima, è l'unica prova che la riparazione è finita.

### Letture che mentono

- ⚠ **`boundVariables` letto scorrendo i proxy INTERNI DELLE ISTANZE può inventare legami, e non lo
  dichiara** (12/09). Una camminata `findAllWithCriteria` su **64 968** nodi di `Pages` ha riportato **64**
  nodi col `paddingLeft` legato a un token di push; ri-risolvendo gli stessi id con `getNodeByIdAsync` —
  percorso d'accesso diverso, stessa chiamata — sei firme su otto sono **cadute**: quei nodi il
  `paddingLeft` non ce l'hanno legato affatto, hanno un `paddingTop` legato ad altro. La stessa camminata
  rifatta un'ora dopo ha detto **8**, e 8 su 8 hanno retto la ri-risoluzione. Non è riproducibile a
  comando, quindi non si difende con un secondo giro: si difende **cambiando perimetro** — gli interni
  d'istanza sono il *riflesso* delle main e non vanno censiti (si entra in un'INSTANCE solo attraverso i
  suoi SLOT), e ogni hit che resta si **ri-risolve per id** prima di finire in un conto. Su questo file il
  perimetro onesto è 18 657 nodi invece di 64 968, e la popolazione passa da 64 a 8.
  *Una camminata che visita un quinto del file in proxy d'istanza non è più precisa: è più esposta.*
- ⚠⚠ **`boundVariables.fills` (e `strokes`) è un ARRAY — uno per paint — quindi una passata che
  «salta gli array» salta TUTTI i colori, in silenzio.** La guardia `if (Array.isArray(val)) continue`
  nasce giusta per `fontWeight`, che è un array per range; copiata in un ciclo che ripunta i
  consumatori di un token ha ricablato **14 nodi su 33** riportando `saltati: []` e un conto che
  tornava — i 19 mancanti (i `bubble` di `.page-background`) si sono visti solo alla rilettura.
  *Un predicato difensivo copiato da un altro campo diventa un filtro silenzioso*: i fill si
  ripuntano leggendo i **paint** (`n.fills.map(... setBoundVariableForPaint ...)`), non il
  dizionario del nodo.
- ⚠⚠ **`boundVariables` di un TEXT con uno STILE applicato riporta i legami DELLO STILE, e non
  dichiara che vengono da lì.** Un censimento «quali NODI legano questo token» conta quindi i
  consumatori dello stile come consumatori del nodo — e manda a cercare un difetto di nodo dove il
  difetto, se c'è, sta sullo stile. Costo reale (19/09): i quattro `obj-label` della fedbar
  risultavano con l'interlinea «legata a mano», ed è finita in `RESIDUI` come voce aperta; lo stile
  c'era, ed era **lui** a legare un primitivo. *Il discriminante costa un campo: `textStyleId`* — e
  il censimento onesto sui token di tipografia si fa sugli STILI, dove `getLocalTextStylesAsync()`
  dà i legami veri, e sui nodi solo per quelli senza stile.
- ⚠⚠ **Un COMPONENT_SET in stato d’errore («Component set has existing errors») risponde con
  `componentPropertyDefinitions` INCOMPLETO, e i nodi con `componentPropertyReferences` vuoti** (01/10): dopo un
  `combineAsVariants` fallito, il set di `text-field-otp_boxed` leggeva la sola `feedback`, e la «riparazione» ha
  creato tre property doppione e spento la nota su cinque consumatori. Le property vere erano intatte. *Su un set
  che ha appena dato errore non si ripara niente: prima si rilegge in una chiamata pulita, e se la lettura
  cambia, la prima era la cache dell’errore.*
- ⚠ **`layoutSizingHorizontal` di un nodo INVISIBILE si LEGGE `FIXED` anche quando è `FILL`** (11/09, `link` di
  `summary-field`): acceso legge `FILL`, spento `FIXED`. Un censimento dei sizing che non salta gli invisibili
  accusa ogni nodo spento.
- **`overriddenFields` / `instance.overrides` è INCOMPLETO e non lo dichiara**: non elenca
  `minWidth`/`maxWidth`/`minHeight`/`maxHeight`, né i **legami di variabile sovrascritti**,
  né le `componentProperties`. Un'istanza può divergere dalla main con `overrides` **vuoto**
  (icona scambiata: si vede solo confrontando la **key** del figlio).
- **`style.effects` e `n.fills` di un nodo legato leggono i valori GREZZI**, non i risolti:
  uno stile di elevazione con tutti i campi legati legge `r0 s0 0,0 trasparente`.
- **`boundVariables` non ha i nomi aggregati**: i raggi stanno sotto
  `topLeftRadius…bottomRightRadius` e i tratti sotto `strokeTopWeight…`, mai sotto
  `cornerRadius`/`strokeWeight` — che però si **scrivono**. Un censimento che legge il nome
  aggregato conta «letterale» ogni nodo già legato (21.390 invece di ~420).
- **Un alias su una PROPERTY non sta nei `boundVariables` del nodo**: si legge in
  `instance.componentProperties[k].boundVariables.value`. È il **quarto carrier**, e un
  censimento che ne guarda tre accusa chi usa il migliore.
- **`Object.values(v.valuesByMode)[0]` risolve al PRIMO modo, non a quello in vigore**:
  l'API che risolve nel contesto è **`variable.resolveForConsumer(nodo)`**. La firma
  dell'errore è che il valore «risolto» coincida con quello di `xs`.
  ⚠ **E un risolutore scritto a mano che segue gli alias FUORI dalla collection inventa una
  coincidenza** (12/09): risolvendo al `defaultModeId` della collection d'arrivo, le 12
  variabili il cui `lg` punta a `semantic/typography-variant/…` — cioè il `pop` — risultano
  identiche alla base, perché `Typography Variant` ha modi `default | pop` e il default *è* la
  base. Si leggono come «il pop non scatta» e sono cablate bene. *Un risolutore o conosce il
  modo in vigore, o dichiara di non conoscerlo e non conclude.*
- ⚠ **Costante sul GREZZO e costante sul RISOLTO sono due domande, e sbagliano in direzioni
  opposte** (12/09, `Responsive`: 71 contro 82). Lo **stesso alias** ai quattro modi può
  risolvere `360 · 348 · 458 · 558` (forma giusta, sembra costante); **quattro alias diversi**
  possono risolvere allo stesso numero (sembra responsive, è costante). Un censimento sui modi
  li fa tutt'e due e stampa la differenza, che è essa stessa il dato.
- **`getStyledTextSegments` è instabile alla PRIMA lettura** su un TEXT annidato: restituisce
  il testo intero col font del primo carattere. Si scarta la prima lettura, o si guarda il raster.
- **`absoluteRenderBounds` di un vettore dentro un'istanza scalata è inaffidabile** e non si
  sblocca (né `visible` off/on, né `resetOverrides`, né `swapComponent`): il giudice è il raster.
  ⚠ `absoluteBoundingBox` **ignora il ritaglio**, `absoluteRenderBounds` no: è la seconda a
  dire se un nodo esce davvero — e `null` vuol dire «non renderizza», non «non esiste».
- **`n.height` può essere stantio**; `absoluteBoundingBox` forza il ricalcolo **del nodo che
  interroghi**, non dei discendenti — quindi il padre somma numeri vecchi senza fallire.
- ⚠ **`figma.skipInvisibleInstanceChildren` vale `true` per DEFAULT in questo runtime**
  (la documentazione dice il contrario) e fa sparire **il nodo**, non solo il suo contenuto.
  Metterlo a `false` fa andare in **timeout** la camminata sui 204 frame.
- **`findAll` non attraversa gli SLOT**: su un frame di pagina risponde `0` dove la
  ricorsione esplicita su `.children` trova 155 nodi. Su alberi con SLOT si cammina a mano.
  ⚠ **E il divario, misurato sull'intero file il 10/09, e' del 21%**: un censimento delle istanze
  sui 204 frame con `findAllWithCriteria({types:['INSTANCE']})` e lo skip al suo default trova
  **24 032** istanze; lo stesso censimento a ricorsione esplicita e `skipInvisibleInstanceChildren
  = false` ne trova **29 106** (su una parte sola, +29%). *Non e' un caso limite su un frame: e'
  un quinto del file, e i due censimenti possono dare lo stesso verdetto avendo guardato
  popolazioni diverse — quando uno assolve, il numero da leggere non e' il risultato ma la
  popolazione.*
- **`getInstancesAsync` sbaglia in ENTRAMBE le direzioni**: non vede le istanze dentro uno
  SLOT (11 invece di 24; **0 invece di 60**), conta **due volte** lo stesso nodo (col suo id
  e col percorso `I…;…`), e **dipende da quali page sono caricate** (98 → 170 dopo una
  rinomina; 1 invece di 20). Il conto dei consumatori si fa **camminando i frame** e
  confrontando `mainComponent.id`. *La differenza fra i due conteggi è essa stessa un dato.*
- **`node.layoutGrids` SOLLEVA su una SECTION** invece di rispondere `undefined`: ogni lettura
  di censimento passa da un `get(n,p)` con try/catch.
- ⚠ **Il risultato di `use_figma` si tronca a 20 kb senza fallire**: si aggrega per **firma**,
  non si stampano gli id-percorso.
- **Un'istanza di un component SET espone TUTTE le property del set, FUSE.** Il predicato «ha
  la chiave `pills piena`» classifica come `piena` anche le `stretta`: la variante risolta si
  legge in **`componentProperties['<asse>'].value`**. *Un censimento che legge la presenza di
  una chiave sta misurando il set, non l'istanza.*
- ⚠ **Dopo un `appendChild` in uno SLOT, `slot.children` restituisce proxy STANTII nella
  stessa chiamata**: leggerne `.name` solleva «node does not exist» — e se la lettura sta nel
  `return`, la chiamata transazionale **annulla anche le scritture riuscite**. Si verifica in
  una chiamata pulita; in quella che scrive si leggono solo i campi del nodo appena creato.

### Identità dei nodi

- **Scrivere dentro un'istanza annidata RIGENERA gli id dei fratelli.** Una lista raccolta
  prima fallisce a metà; e non basta ri-camminare — `getNodeByIdAsync` su una radice
  restituisce un albero **in cache**. La forma che regge è la **passata idempotente**:
  raccogli, scrivi quel che riesci, ripeti finché un giro non ne fa più. ⚠ Una passata che
  **inserisce** nodi si scrive raggruppando per **GENITORE**, non per bersaglio: si risolve il
  genitore per id a ogni giro e si cerca il primo candidato fra i suoi figli, così ogni
  iterazione parte da uno stato fresco e il ciclo termina da sé.
  ⚠ `setRange*` **non** invalida i fratelli; `setProperties` e `characters` sì. E la cache
  dei nodi è **per chiamata**, non per riferimento: su una migrazione la forma che regge è
  **un frame per chiamata**, ripetuta finché un giro non ne fa più — lenta e idempotente,
  cioè anche il censimento dei residui.
- ⚠ **La radice dell'albero STACCATO di uno SLOT ha `parent === null` e porta il NOME dello
  slot.** Risalendo il `parent` da un id nudo, il contenuto autorato dentro uno slot si legge
  come un **frame di lavoro dimenticato** — cioè un falso ghost, e nella direzione peggiore:
  dice «morto» di ciò che è vivo (48 istanze a un passo dalla cancellazione). Il conto dei
  consumatori si fa **camminando i frame di pagina**, entrando in un'INSTANCE solo attraverso
  uno SLOT.
- **Il contenuto autorato di uno SLOT si indirizza con l'id NUDO, non col percorso `I…;…`**:
  lo stesso nodo rifiuta `x` come sottolivello d'istanza e lo accetta come contenuto di pagina.
  ⚠ Ma le sue coordinate **assolute** sono quelle dell'albero staccato, non della pagina.
  ⚠ **Vale per scrivere SUL nodo, non per scrivere DENTRO uno slot di un'istanza che sta in
  quel contenuto**: dopo il primo `appendChild` (la materializzazione) un secondo `appendChild`
  sullo slot risolto per id nudo manda il nodo in un **ghost** (`removed: true`) e la chiamata
  risponde contando il ghost — 30 item su 32 persi il 10/09. Da lì in poi si scrive **solo via
  percorso dal frame di pagina**; la vista via id nudo e quella via percorso della stessa istanza
  non concordano, e a rendere è quella via percorso. `clone()` di un nodo in quel contenuto
  finisce sulla page **Cover**; i default dello slot si rimuovono in una chiamata **successiva**,
  per posizione, via percorso; `get_screenshot` rifiuta quegli id (si fotografa il frame).
  ⚠ E con `skipInvisibleInstanceChildren` al default `children` di quell'istanza è **vuoto**:
  «no slot» dove lo slot c'è.
- **`clone()`**: perde i `componentPropertyReferences` dei discendenti (si rimettono **per
  nome di nodo**, mai per posizione, con la guardia `rimessi === attesi`); ⚠ **e il clone di una VARIANTE
  nasce sulla page, dove scriverli solleva** («Could not find a component property»): si inserisce prima
  nel set (`set.insertChild`), poi si rimettono (01/10); ⚠ e **porta i LEGAMI
  del modello, che vanno ri-puntati TUTTI, non quello a cui stavi pensando** (17/09): ogni riga
  della Token List di Color porta il colore due volte — nel `fill` del quadratino e
  nell'`effects` dell'ombra che getta — e ri-puntando solo il secondo le cinque righe nuove
  mostravano il disco del modello con l'ombra giusta, un campione **metà migrato**. Lo ha
  trovato lo screenshot, non l'API. *La guardia che serve è «per ogni legame del clone», non
  «per ogni nodo».* degrada uno **SLOT
  a FRAME**; in un set `GRID` copia `gridRow/ColumnAnchorIndex` e il clone finisce **nella
  stessa cella**, sovrapposto e invisibile; in un set `NONE` finisce a `(0,0)`; porta con sé
  il **modo pinnato** della sorgente e i suoi morsetti.
- **`createSlot()`** è un metodo del **COMPONENT**, nasce `layoutMode: NONE` (quindi non
  hugga) con un **fill bianco**, e **genera una property nuova a ogni chiamata** — da cui i
  duplicati `Content#…`. ⚠ Ripuntare `componentPropertyReferences` non rimuove l'orfana:
  serve `deleteComponentProperty`. **`editComponentProperty` conserva l'id**, quindi
  rinominare una property non svuota le istanze.
- ⚠ **`resetOverrides()` NON riporta il contenuto di uno SLOT svuotato** (11/09): lo slot resta vuoto. Si
  ricrea l'istanza del default (`importComponentByKeyAsync` + `createInstance`) e i default in più si
  **spengono**; e i figli ereditati dello slot nascono alla larghezza della variante (`FIXED 360`): anche
  loro a `FILL`. ⚠ **Uno SLOT con `clipsContent` taglia l'OMBRA di ciò che contiene** (l'elevazione del
  pannello su 01.02: render bounds = bounding box) — `createSlot`/`createAutoLayout` nascono col clip, e nel
  kit ritagliano solo `<main>` e `.slick-list`. ⚠ **Uno slot VUOTO rende 100×100 SU OGNI ISTANZA, e `slotSettings.displayEmptyByDefault = false` NON lo
  impedisce** (misurato il 12/09 aggiungendo lo slot `container` a `content`: **+7400 su una parte sola** del
  cancello, cioè 74 blocchi × 100). Uno slot opzionale va legato a una property `has-*` **con default `false`**
  (`panel › Media`, `content › has-container`), o alza il genitore di 100. *Il campo che sembra fatto apposta
  non fa quel lavoro: il carrier della presenza è il booleano.*
- **Il primo `appendChild` che materializza uno slot deve stare DA SOLO nella sua chiamata**;
  poi i default si rimuovono **per posizione**, mai per id (la materializzazione li rigenera).
  ⚠ Un figlio **ereditato** non si rimuove (si spegne); uno **autorato** sì — e provarlo è
  distruttivo: si legge `instance.overrides` invece di provare.
- ⚠ **Spostare nodi da un frame grezzo dentro uno SLOT, in un ciclo, invalida i proxy del frame SORGENTE** (11/09): dopo il primo `appendChild` la rilettura dei figli del frame grezzo — anche risolto di nuovo dal frame di pagina — solleva «node does not exist», e la transazione annulla tutto. Regge la forma **leggi tutto prima, costruisci nodi NUOVI (`createText`, `createInstance` + `setProperties`), rimuovi il grezzo alla fine**; i soli spostamenti sicuri sono quelli di ISTANZE, una per risoluzione dal frame di pagina. ⚠ E **`createInstance()` congela l'ALTEZZA** (una `grid-column` nasce `FIXED 100`): si scrive `layoutSizingVertical = 'HUG'` subito, o le colonne stanno a 100 col contenuto che sborda. ⚠ **`clone()` di una VARIANTE con uno SLOT degrada lo slot a FRAME**: un asse nuovo su un set con slot non si fa clonando le varianti (fallito su `button-group`: l'allineamento sta sulla radice, con lo slot a `HUG`).
- ⚠⚠ **Spostare nodi dentro il contenuto autorato di slot ANNIDATI guasta la vista per percorso** (25/09, RESIDUI
  §82-a): dopo `insertChild` i figli dei nodi spostati si leggono con id e `parent` del `body` radice, e una camminata
  ricorsiva **non termina** (errore «API error trying to convert error message»). Il documento e la resa sono integri, la
  vista per id nudo è giusta. Ogni camminata dopo uno spostamento va scritta con l'insieme dei visitati, e il rilevatore è
  `x.parent.id !== genitoreDiCamminata.id`.
- ⚠⚠ **Togliere uno SLOT da una main DISTRUGGE il contenuto autorato che le istanze ci avevano messo** (26/09, provato in
  sandbox): nessun parcheggio, l'id nudo non risolve più. Per unificare slot per variante (`hero-intro`, 5 slot → 1,
  26 istanze): **prima** si porta il contenuto autorato fuori, in un frame di parcheggio sulla page (senza rileggere il
  nodo nella stessa chiamata); poi si estrae la variante, le si crea uno slot con lo **stesso nome** di quello condiviso,
  ci si spostano i figli di default del vecchio, si toglie il vecchio e si riappende (la property si fonde); si
  cancellano le property orfane sul SET; si rimette il contenuto e, in una chiamata dopo, si toglie **per posizione** il
  default materializzato (il primo figlio). ⚠ Si perdono anche gli **override sullo slot** delle istanze (un
  `paddingBottom: 8` su due bande): li trova solo il cancello delle altezze. ⚠ E **il nome del layer SLOT È il nome della
  property**: rinominare i layer non unifica niente, crea property omonime (il «Conflicting property names»).
  ⚠ E il contenuto parcheggiato che ha l'altezza **`FIXED`** torna **collassato** (le quattro slide di `hero-homepage` a
  md: 470 → 25, −370/−445 per pagina): prima di spostarlo si legge `height`, dopo si riscrive.
- ✓ **Una riga Bootstrap con colonne che cambiano span per banda si porta con `layoutMode: 'GRID'`**, 12 colonne `FLEX` e
  gap 24 (26/09, `abstract-advantage` template `elenco`): uno span di N colonne misura **esattamente** `col-N` (lo span 8 su
  538,33 dà 350,89, come il kit), senza soglie di wrap, quindi anche a xs fluido. La struttura resta identica fra le bande
  (conta per «Select matching layers») e cambiano solo posizione e span. Le posizioni si scrivono **prima** degli span, o lo
  span solleva sui vicini; e i figli spostati in griglia vanno riportati a `HUG` verticale (il `layoutGrow` diventa `FILL`).
- ⚠ **Appiattire una riga `HORIZONTAL` trasforma il `FILL` in larghezza del figlio in `FILL` in ALTEZZA** (26/09): è
  `layoutGrow = 1`, che nel nuovo genitore `VERTICAL` vale sull'altro asse; in un genitore che hugga il figlio collassa a
  100 e il contenuto sborda. Dopo ogni spostamento fra assi diversi si riscrivono i due sizing.
- **«Select matching layers» richiede che TUTTI gli antenati abbiano lo stesso nome, esclusi i frame di primo livello, e
  lavora solo dentro una sezione** (help center Figma). Per questo le 204 bande stanno a primo livello nella loro sezione
  (26/09): il loro nome porta la banda e non deve essere un antenato.
- ⚠ **I morsetti di `grid-column` sono del PRIMO livello**: `minWidth`/`maxWidth` legati a `tech/grid/width/content/col-N` valgono nel `.container`; dentro un pannello (`col-10`, 896) due `xs-12-sm-6` a 558 non ci stanno e la riga va a capo. Nel kit le colonne annidate sono percentuali della riga: il carrier è **`form-row`** (colonne FILL, niente morsetti), non una `grid-column` con i legami sciolti a mano.
- ⚠ **`cornerRadius` su un VECTOR è un NO-OP silenzioso, e il legame si posa lo stesso** (18/09,
  la traccia dello slider): scritto 999, rilegge **0**, e `setBoundVariable('topLeftRadius', …)`
  mette il legame nei `boundVariables` — cioè il modello **dichiara un raggio che non dipinge**, e
  un censimento dei raggi legati lo conta come fatto. Il raggio di un vettore sta **per vertice**:
  si legge `vectorNetwork.vertices[i].cornerRadius` e si scrive con `setVectorNetworkAsync` su una
  copia profonda della rete. *Una scrittura che non attecchisce è meno pericolosa di una che
  attecchisce SUL CAMPO SBAGLIATO: la prima non si vede, la seconda si legge come una prova.*
- ⚠ **`resizeWithoutConstraints()` fa esattamente quello che dice: i figli NON seguono**, e su un
  clone si legge come un no-op parziale (17/09: un `misure` portato da 1200×232 a 1164×1084 col box
  rimasto alla misura vecchia e il badge a metà altezza). Su un frame i cui figli hanno
  `constraints`, la resize che li muove è **`resize()`**; l'altra serve quando NON li vuoi muovere.
  *La firma è un figlio `STRETCH/STRETCH` che dopo la resize ha ancora la scatola di prima.*
  ⚠ **E una SECTION non hugga: quando il frame che contiene si accorcia, la sezione resta alta**
  (18/09, `Color` 10 077 → 9 825 dopo la rimozione di una banda), quindi va rifilata a mano — con
  `resizeWithoutConstraints`, che qui è la leva giusta perché il frame dentro non si deve muovere.
  ⚠ E **le `x`/`y` dei figli di una SECTION sono RELATIVE alla sezione**, non assolute: calcolare
  una posa sommando la `x` della sezione mette il figlio a migliaia di pixel di distanza, e la
  scrittura non fallisce.
- **`figma.createFrame()` nasce `FIXED 100×100` e RITAGLIA**; `createAutoLayout()` pure.
  ⚠ E **`createAutoLayout()` dipinge un fill BIANCO** (10/09: 85 frame di struttura nati bianchi
  in un giro). **`resize()` su un figlio `FILL` o `HUG` lo congela `FIXED`** alla misura del
  momento: si scrive prima la misura, poi il sizing. E **un clone di un'istanza di pagina porta
  con sé i MODI ESPLICITI del frame** (quattro collection): un main nato da quel clone pinna ogni
  istanza finché non si fa `clearExplicitVariableModeForCollection` su tutte.
  Nel kit `.row` e `.col-*` non ritagliano mai: ogni frame creato qui va dichiarato
  `clipsContent = false`. E **`createText()` riempie `#000000`** — uno stile di testo non
  porta il fill. ⚠ Il costo lo si paga a giri di distanza: su `Tassonomia` (Foundations)
  **63 testi su 63** erano rimasti a `#000000`, cioè un colore che la palette di
  documentazione non ha (`ink/strong` è `#1a1c1e`), e una sezione intera rendeva fuori
  sistema senza che nessun cancello potesse vederlo.
- ⚠ **Se il portatore dello spazio è anche il portatore dell'INCHIOSTRO, il padding non
  separa: dipinge** (16/09). Un filetto da 1px modellato come FRAME **senza figli** che
  dipinge col proprio `fills` diventa, dandogli un `paddingTop` di 16, una banda alta 16
  **tutta colorata** — e il totale della sezione non si muove, perché quell'altezza la
  perde il blocco successivo. La firma che lo distingue da un contenitore sano è che il
  frame **non ha figli**: lì `HUG` non hugga niente e il padding è l'unica cosa che decide
  la scatola. Lo spazio va sul fratello (il `paddingBottom` di chi precede), mai sul nodo
  che dipinge.
- **`combineAsVariants` vuole i nodi sulla stessa page del genitore** (`setCurrentPageAsync`
  prima, o solleva) **e RI-CHIAVA le property**: `label#11951:1` → `label#22183:1`. Le istanze
  conservano valori, booleani e contenuto degli slot (misurato su 24), ma un template o un
  censimento scritto sull'id vecchio non trova più niente.
  ⚠ **E DUE SLOT OMONIMI SU DUE VARIANTI DIVENTANO UNA PROPERTY SOLA** (misurato il 12/09 in
  sandbox, prima di toccare `content` e le sue 303 istanze): due componenti con uno slot
  `corpo` ciascuno escono dal combine con **un** `corpo#…`, e il contenuto autorato **segue il
  cambio di variante**. È la leva che rende sicura una migrazione ad asse: si costruisce la
  variante nuova con lo slot che porta **lo stesso nome** di quello vecchio, e nessuna istanza
  perde niente. ⚠ Con nomi **diversi** restano due property, una per variante — e lì il
  contenuto non si trasferisce: viene **parcheggiato** e torna identico rientrando nella
  variante d'origine (`flat → nested → flat` restituisce il nodo, non lo distrugge). *La
  prova costa quattro chiamate su nodi usa-e-getta e dice quale delle due cose sta per
  succedere: senza, è una scommessa su centinaia di consumatori.*
  ⚠ **Ma vale per slot NATI omonimi, non per slot già esistenti con property diverse** (01/10, OTP boxed):
  tre varianti con `Digits`, `Digits2`, `Digits3` rinominate a `Digits` e ricombinate mandano il set **in errore**
  e la chiamata si annulla. La leva che regge è la voce «✓ Come si aggiunge uno SLOT»: una variante per chiamata,
  slot NUOVO con lo stesso nome, figli spostati, slot vecchio tolto, riappensione.
  ⚠ **`deleteComponentProperty` si chiama sul SET, non sulla variante**: su un `COMPONENT`
  dentro un `COMPONENT_SET` solleva «Can only delete component property definitions on a
  product component». Stessa famiglia della regola 18 di `figma-use` — `componentPropertyDefinitions`
  su una variante solleva — e la firma è identica: la transazione **annulla tutto il lotto**,
  comprese le scritture buone che la precedono. ⚠ `editComponentProperty` su un asse
  VARIANT manda il set in «existing errors» e la transazione annulla anche le scritture buone.
  **`createComponentFromNode` non conserva il sizing**; **`createInstance()` nasce alla
  larghezza della variante** con l'altezza congelata.
- ⚠ **Un COMPONENT_SET esige `chiave=valore` sul nome di OGNI variante**, anche quando ne
  resta una sola: altrimenti `componentPropertyDefinitions` **solleva** e ogni censimento che
  lo attraversa muore. Due varianti con lo **stesso nome** rendono comunque: le trova solo
  chi interroga le property.
- **Rinominare una variante NON cambia il suo id**: le istanze seguono. È ciò che rende
  sicuro aggiungere un asse a una famiglia con centinaia di consumatori.
- ⚠ **Un TEXT che sta nel contenuto AUTORATO di uno SLOT non si può legare a una property del
  componente esterno** (12/09, `offcanvas-profilo-content`): via percorso Figma risponde
  «Cannot set component property references on instance sublayer», via id nudo «Can only set
  component property references on symbol sublayer». Non è un problema di indirizzamento — le
  due viste sono le uniche due che esistono, e le rifiuta tutt'e due. Da cui: *il contenuto di
  uno slot non è parametrizzabile dall'ospite*; a esporre quel testo dev'essere il componente
  **dentro** lo slot, o il testo deve uscire dallo slot. Un template che ci prova legge
  `undefined` su ogni valore e il pannello esce vuoto, senza che niente fallisca.
- ⚠ **Rinominare una property slot col nome di un'altra NON le fonde: lascia DUE property
  omonime** (provato il 12/09 su nodi usa-e-getta). La fusione avviene al
  `combineAsVariants` **oppure riappendendo al set una variante estratta** (v. la voce «✓ Come si aggiunge uno
  SLOT a un set multi-variante»): quello che non la produce è la **rinomina** — ⚠ **nemmeno seguita dalla
  riappensione** (25/09): la riappensione fonde solo uno slot **creato** sulla variante estratta, non due esistenti.
  Per portare il contenuto da uno slot all'altro si fa lo swap e si spostano i figli **parcheggiati**, che restano
  vivi per id nudo (`appendChild` nello slot nuovo via percorso, poi il default si toglie per posizione). Quindi un set con slot per variante
  (`Caption Top`/`Caption Bottom`) non si «unifica» a posteriori: o si ricostruisce col
  combine, o il ramo sta nel template, che legge la variante e sceglie lo slot.
- ⚠ **Figma ACCETTA due property con lo stesso nome se sono di tipo diverso, e Code Connect
  le indirizza per NOME** (12/09). Su `content` convivevano lo SLOT `wrap#22336:10` e l'asse
  VARIANT `wrap`: `getSlot('wrap')` risolveva sull'**asse**, e il ramo che lo usava emetteva
  spazzatura. In Figma non si vede — i due campi stanno in due sezioni diverse del pannello —
  e nessuna misura di resa lo tocca: lo trova `check_template_enums.mjs` («METODO SBAGLIATO:
  getSlot su una property VARIANT»). *Prima di battezzare un asse, si guarda l'elenco COMPLETO
  delle property del set, slot compresi*; e a cedere è il nome dello slot, che si chiama come
  la classe del kit che contiene (`container`, `content-wrap`), non l'asse, che è una
  decisione. `editComponentProperty` conserva l'id, quindi la rinomina non svuota le istanze —
  verificato su 6 blocchi `nested` su 6.

### `setProperties`, `swapComponent`, `resetOverrides`

- **`setProperties` va scritto una property per chiamata.** Cambiare una **variante** nella
  stessa chiamata **azzera le property di testo**, resetta la **larghezza** dell'istanza a
  quella della variante d'arrivo, e **svuota lo SLOT** se la variante d'arrivo ha una property
  slot diversa (il contenuto non è perso: è un frame orfano recuperabile per l'id **locale**
  letto *prima*). ⚠ **E riporta ai valori della main gli override della RADICE — il padding
  compreso** (16/09: `login` 374 → 258, cioè un `paddingTop: 140` autorato tornato a 24). Non
  fallisce e non lo dichiara. La forma che regge è **cattura → scrivi → ri-scrivi ciò che è
  cambiato**, con la guardia per nodo sull'altezza che solleva: `use_figma` è transazionale,
  quindi il lotto si annulla e il file non vede mai il difetto. ⚠ **E anche fra varianti con lo STESSO slot perde gli
  override dei figli dello slot** (25/09, `button-group align=left → center`: il secondo bottone acceso a mano è tornato
  spento, −52): sono chiavati sugli id dei figli della variante di partenza. Se la differenza è un allineamento, si
  sovrascrive lo slot dell'istanza (`counterAxisAlignItems`) invece di cambiare variante. ⚠ `Icon Type` vuole l'**id del nodo**, non la key; e i `preferredValues`
  della property **non sono l'icona giusta**.
- ⚠ **Un'icona scambiata PERDE il colore della main e ricade su quello della library** (24/09): il vettore torna
  legato a `Illu_Cross/Nero` (`#1a1a1a`), che è il default dell'icona remota. Il censimento che lo trova in una
  chiamata è «vettore d'icona visibile legato a una variabile NON locale»: 92 casi sulle 204 bande e 32 nei drawer,
  riparati ricopiando i fill del vettore corrispondente nella main dell'ospite (id dell'icona meno il prefisso
  dell'ospite). Dove l'icona è autorata in uno slot non c'è main a cui rifarsi, e decide il kit.
- ⚠ **Legare a una STRING per modo la VARIANT di un'istanza ANNIDATA dentro una main non regge** (24/09,
  `content-showcase`): la variante cambia banda per banda, ma la sostituzione **scarta gli override della main** (testi
  e slot) su ogni istanza, e le istanze create **prima** del legame non lo ricevono. Regge solo su istanze autorate in
  pagina (`form-row`); dentro una main il carrier è un asse della main stessa.
- **Quale dei due portatori dell'icona vince dipende dal caso**: a volte la property, a volte
  lo `swapComponent` sul nodo. Si scrivono **tutti e due** e si rilegge in chiamata pulita.
- **`swapComponent` si porta dietro gli override del nodo che sostituisce** — tipicamente un
  `fills` SOLID invisibile che **copre** il fill IMAGE del main (76 icone vuote su 3 pagine).
  Si ripara scrivendo i `fills` **della main**; ⚠ **`resetOverrides()` ANNULLA lo swap**.
- **Azzerare il padding di un'istanza non toglie l'override: lo crea.** Per tornare alla main
  si scrive **il valore della main**, letto da `mainComponent`.

### Il canale e il render

- ⚠ **E la regola vale anche per una SESSIONE tagliata a metà, non solo per una chiamata** (12/09).
  Una sessione finita sul limite subito dopo «eseguo» aveva applicato **tutto**: 120 nodi migrati, che il
  giro successivo stava per rifare. Il rilevatore non è la memoria né il diario — è il **confine del
  piano**: il lotto escludeva 4 nodi su un token diverso, e quei 4 erano gli unici rimasti col vecchio
  modello. *Un censimento difettoso non riproduce il confine di un piano; un'esecuzione sì.*
- ⚠⚠ **Anche un `use_figma` RIFIUTATO dall'utente può essere già stato applicato** (27/09): la rimozione delle barre
  di Safari da 66 frame, fermata con «non voglio procedere», era scritta — l'ha rivelata uno screenshot alto 148 in meno.
  Dopo un rifiuto si rilegge lo stato (REST) prima di andare avanti, come dopo un timeout.
- ⚠ **Un `use_figma` andato in timeout, o che risponde «internal error», PUÒ aver applicato
  TUTTO** — successo **dieci volte** (la decima il 12/09: la rimozione di `push-1`, otto carrier e property, data per fallita e trovata gia' applicata alla rilettura). *Dopo un errore si rilegge lo stato, non si ri-esegue*:
  è la ragione per cui ogni passata va scritta **idempotente**.
- **`use_figma` è transazionale**: un errore in fondo annulla anche le scritture riuscite
  (una riga sbagliata ha annullato sezione, frame, nota e quattro spostamenti). Il verso
  giusto in cui fallire — ma va riletto lo stato.
- **Camminare i 204 frame in una chiamata sola va in timeout**: si raccolgono gli **id** in
  una chiamata e si scende solo in quelli nella seconda, oppure si spezza col **taglio
  interlacciato**. ⚠ **E una camminata che si ferma SOLO sui frame che le interessano scende dentro
  tutti gli altri per intero** — due `use_figma` in timeout di fila il 12/09 cercando due frame su
  204. Ci si ferma su **ogni** frame di pagina (il predicato è il suffisso ` — banda`) e si filtra
  dopo: *un perimetro sbagliato non risponde «zero», non risponde affatto*, e un timeout si legge
  come un problema di dimensione invece che di predicato. ⚠ Il costo è il **prodotto**, non la somma: una traversata per famiglia
  × 13 page va in timeout, una sola con join in memoria risponde subito.
- **`get_screenshot` restituisce un URL, e i 1024 px sul lato lungo sono il DEFAULT, non un
  tetto** (misurato il 12/09): con `maxDimension` pari all'altezza naturale il render esce a
  **scala 1** anche su un frame alto 6703, che è la condizione per affiancarlo al kit senza
  riscalare. Il renderer **cappa a 32768** (una pagina più alta esce riscalata, e il suo diff
  non è confrontabile con le altre bande), e un `maxDimension` più piccolo del naturale
  **scala**, non ritaglia. La **cache è chiavata sul contenuto del nodo**: due md5 identici
  provano la cache solo se in mezzo hai scritto.
- ⚠ **Il cancello delle altezze lanciato nella chiamata DOPO una scrittura su uno STILE, una VARIABILE o la
  STRUTTURA DI UNA MAIN è stantio, anche con la camminata fino alle foglie** — e può essere stantio **due corse
  di fila**: il 12/09, dopo aver aggiunto uno slot a `content`, la prima corsa ha detto «identica» e la seconda
  «+100», mentre il vero effetto era **+7400**; a scoprirlo è stata una scrittura su un'istanza, che ha forzato
  il ricalcolo di tutte. *Un cancello che assolve subito dopo una scrittura strutturale non è una prova: la
  prova è una corsa dopo aver toccato un consumatore.*
  ⚠⚠ **E il verde stantio può durare UN GIRO INTERO** (18/09): il pavimento del mosaico di `home`
  è stato scritto nel giro 391 e il cancello ha detto «identico 4/4» a fine giro *e* all'inizio del
  giro dopo; il +4 vero è comparso solo quando una scrittura **estranea** ha forzato il relayout, e
  a quel punto si presentava come colpa dell'ultima scrittura fatta. *Chiudere un giro strutturale
  su un verde di fine giro non chiude niente: o provochi tu il relayout toccando un consumatore, o
  lo provocherà il giro dopo, addosso a un altro sospettato.* ⚠ **E sbaglia anche nell'altro verso**: il 12/09,
  dopo aver inserito una `row` nelle quattro varianti di `abstract-default`, il cancello ha accusato **+88 su
  quattro pagine** (`appuntamenti-home`, `hub-indice`, `posteid`, `approfondimento`) che erano a posto — la
  rilettura dopo aver toccato un'istanza le ha date tutte al valore vecchio. *Un rosso stantio manda a cercare
  un difetto che non c'è, ed è più caro di un verde stantio perché sembra un lavoro.*
  (11/09: tre volte in un pomeriggio, una p3 diversa dal
  baseline con `a03`, `home`, `luoghi` ai numeri vecchi). La stessa camminata rifatta due chiamate dopo dà i
  numeri del kit. Un TEXT `HEIGHT` può restare fermo anche oltre: lo sblocca una scrittura sui `characters` **a due
  passi** (`ch + ' '`, poi `ch`) — il round-trip a stringa identica a volte non ricalcola (32 TEXT a lg l'11/09 sera).
  ⚠ E il predicato che sceglie i bersagli («altezza / interlinea non intera») ha **tre** termini, non uno
  (misurato il 12/09, `tools/gate/nudge_text.js`): accusa i TEXT con `paragraphSpacing` — tre per parte, il caso
  già noto — ma soprattutto **tutti quelli la cui altezza non è DERIVATA**, cioè `textAutoResize !== 'HEIGHT'`:
  **35 `NONE` + 62 `WIDTH_AND_HEIGHT` per parte**, identici a xs e a md. *La relazione `height = k × interlinea`
  vale solo dove l'altezza la calcola Figma*: una `label` alta 24 con interlinea 28 è la line box del kit, scritta
  a mano, e non ha niente di stantio. Coi tre termini i sospetti sono **zero** su un file a cancello identico.
  *Dopo una scrittura tipografica, il verdetto è la SECONDA corsa.*
- ⚠ **Un raster preso subito dopo una raffica di scritture è un FOTOGRAMMA** — può mostrare
  un layout a metà assestamento, con la geometria che l'API dichiara già pulita.
- **Un clone in sandbox rende al modo di DEFAULT della collection**: vanno copiati gli
  `explicitVariableModes` del nodo originale, o un'ombra responsive a `xs` non disegna nulla.
  ⚠ **E fra il frame e il nodo vince il PIN PIÙ VICINO — un'istanza pinnata è un pin come un
  altro** (18/09). Una property VARIANT legata a una STRING per modo non seguiva il modo del
  frame: in mezzo c'era un'istanza di `panel` col proprio `explicitVariableModes`, rimasto a `lg`
  perché quel frame era stato clonato da una banda lg. Il file diceva già «un modo esplicito sulla
  MAIN pinna ogni sua istanza»: la regola è più larga, e vale per **qualunque** antenato pinnato.
  La firma è che il legame si posi, si rilegga `legato: true` e risolva al valore di un'altra banda;
  il censimento che la trova elenca i nodi **non di primo livello** con un `explicitVariableModes`
  (51 nel file di stress, uno per `panel`).
- ⚠ **`upload_assets` posa l'immagine su un frame della page «Cover»**, non sul nodo chiesto,
  e risponde `success` in entrambi i casi: si legge l'`imageHash` dalla risposta, si scrive a
  mano nei `fills` e **si rimuove il nodo posato**.
- **`node.description` RI-SCAPPA `& < > ' "` a ogni scrittura**, e le restituisce scappate in
  lettura: ogni giro leggi → modifica → riscrivi aggiunge un livello (visti **sette**). La
  forma stabile non contiene nessuno dei cinque: `«picture»`, `’`, `”`, `€`. Il censimento è
  `/&(amp|lt|gt|quot|#\d+|apos);/`, e **il numero di livelli dice quante volte è stata
  riscritta da chi l'aveva letta**.
- **`figma.setPluginData` non esiste** in questo runtime: serve `setSharedPluginData`.
  **`figma.createSlot`** non esiste sul global. **`node.__campo = true`** solleva: per marcare
  i nodi visitati si usa un `Set` di id.
- **`applyManualKeyframeTrack(campo, {keyframes:[…]})`** — il primo argomento *è* il campo
  (`{type:'PROPERTY', name:…}` o `{type:'INDEXED_ITEM', collection:'fills'|'strokes'|'effects',
  index}`), il secondo un **oggetto**. Array vuoto = cancella la traccia. **Non si scrive sui
  sottolivelli di un'istanza.** La timeline è del **GRUPPO**, non della scheda.
- ⚠ **`collection.modes` porta `modeId`, non `id`.** E il valore di una variabile può essere
  `VARIABLE_ALIAS`, un RGBA **oppure** `VARIABLE_EXPRESSION`
  (`COMPOSE_COLOR`, con l'alfa in **percentuale 0-100** e la base obbligatoriamente un alias).
- ⚠ **`setTextStyleIdAsync` va atteso**, e **sovrascrivere una proprietà dopo averlo applicato
  butta via l'INTERO stile** (`textStyleId` torna vuoto, i valori restano giusti: nessuna
  misura se ne accorge). Scrivere `characters` propaga il font del **primo carattere**: i
  range vanno riscritti **tutti**, Regular compreso — e un `\n` fa scattare il
  `paragraphSpacing`, quindi un `<br>` si porta con **`U+2028`**.
- ⚠ **La propagazione di uno stile fra varianti sorelle NON è universale: va provata per
  famiglia.** Su `link` una scrittura ne cambiava sei, su `list` (17 varianti, stesso nome di
  layer) nessuna. Il test è controllato: una scrittura, una rilettura in **call pulita**,
  si conta quante varianti si sono mosse.
  ⚠⚠ **E su `link` non c'è modo di differenziarle dall'API** (01/10, branch): sottolineatura, stile di testo e perfino un
  nodo `label` **nuovo** al posto del vecchio sono tornati uguali su tutte e sei le varianti, e la prima scrittura ha
  portato con sé le cinque che avevano lo stesso valore. Lo stato misto del file principale (hover sottolineato) l'API non
  lo ricrea: *prima di scrivere uno stile su un set che propaga, si legge lo stato di tutte le sorelle e si verifica su una
  sola variante in chiamata pulita; se propaga, ci si ferma e si fa a mano* (RESIDUI §136 q).

## Fatti del kit trasversali — non ri-derivare

Valgono su tutte le famiglie. Quelli **per famiglia** (card, hero, tabelle, toggle, drawer,
paginazione, breadcrumb…) stanno nella sezione di `DIARIO.md` che li ha misurati: si trovano
con `grep -n 'non ri-derivare' DIARIO.md`, che dà l'indice delle **145** misure.

### Griglia e flusso Bootstrap

- Breakpoint **xs<768 · sm 768 · md 992 · lg 1200/1334**; `border-box` globale; `.container`
  **744 · 964 · 1164** (fluido a xs) → contenuto **720 · 940 · 1140**; `.row` `margin: 0 -12`,
  `.col` `padding: 0 12`, larghezze in **percentuale della riga**.
- `riga = box del .container` · `box col-N = (N/12)×riga` **con** gutter · `contenuto = box−24`.
  Il **box è la misura componibile** (si moltiplica nelle righe annidate), il contenuto è
  terminale: oltre il primo livello il numero **si calcola, non si cerca**.
- ⚠ **`gx-3` è un gutter di 16 (8+8), non 24** — `padding: 8px` sulla cella e `margin: 0 -8`
  sulla riga — **e vale anche sui discendenti** (`.gx-3, .gx-3 *`), righe annidate comprese.
- **`col-xs-*` galleggia SEMPRE, `col-sm-*` solo da 768.** Da qui dipende dove finisce un
  margine: una cella che galleggia è un BFC e lo trattiene; a xs esce e **collassa** con
  quello adiacente. Lo stesso `margin-bottom: 8` vale 56 in un caso e 36 nell'altro.
- **In CSS due margini adiacenti collassano al massimo; in auto-layout si sommano.** E un
  margine attraversa ogni wrapper senza padding né bordo, finché non incontra un BFC.
  ⚠ Due margini di segno opposto possono dare una somma **negativa**: `.content-multiwrap`
  ha `margin-top: -32` e i blocchi si **sovrappongono**. ⚠ **E lo stacco RISOLTO dipende dalla
  banda, perche' il `margin-bottom` di chi precede non e' costante** — misurato il 10/09 su
  `landing` e `premium`, dove una fascia card e' seguita da una `.content-multiwrap`:

  | banda | `mB` di chi precede | `mT` del multiwrap | stacco reso |
  |---|---:|---:|---:|
  | xs | 16 | −32 | **−16** |
  | sm | 24 | −32 | **−8** |
  | md · lg | 32 | −32 | **0** |

  ⚠⚠ **E il «limite dichiarato» del 10/09 — «Figma non sa fare un gap negativo» — È FALSO, e il
  file lo smentisce da sé** (ri-misurato il 18/09 su otto nodi: `landing` e `premium` × 4 bande).
  Le due fasce che si sovrappongono stanno in un contenitore loro — un FRAME che si chiama
  `content-multiwrap + content-multiwrap` — con **`itemSpacing: -32`**, e la pagina esce a Σ **0**
  (`main` 11211,98 contro 11211,94 del kit a xs; 7279 contro 7279 a sm). La metà vera
  dell'affermazione è un'altra, ed è il motivo per cui suonava giusta: **il gap negativo è del
  CONTENITORE, non della coppia**, quindi in una fascia con molti figli non si può negativizzare
  *uno* stacco — la leva è avvolgere le due fasce in un frame loro. *Un limite dichiarato non
  invecchia come una misura: invecchia peggio, perché nessuno lo ri-misura e chi lo legge smette
  di provare.* Con questa correzione cade anche il «+16 a xs e +8 a sm» che questo file dava per
  inevitabile, e con lui la voce §71.
- **Una classe con l'INFISSO di breakpoint è un alias per modo, non una serie di numeri**:
  `col-md-10` non si applica sotto 992. Il difetto tipico non è il valore, è **dove** si
  applica — 124 px a sm su 19 pagine, invisibili a ogni cancello di altezza.
- ⚠ **Una colonna sola più stretta della riga NON è per forza centrata, e in questo kit lo è meno di
  due volte su tre** (misurato il 12/09 sul DOM, 23 pagine × 4 bande, `tools/gate/sonda_col_sola.mjs`,
  dati in `scratchpad/push-centratura/`): **90** con push rendono CENTRATO, **62** senza push rendono
  **a sinistra**, 6 a destra (`col-xs-12 col-sm-8`) e 2 sono coppie di riordino `push-7`/`pull-5`. Il
  predicato che discrimina non è «un figlio solo» ma **«spinta di esattamente metà dell'avanzo»**.
  In Figma la centratura si porta con **`counterAxisAlignItems: 'CENTER'`** su una riga `VERTICAL` col
  figlio `FILL` + `maxWidth` (e `primaryAxisAlignItems` dove i figli sono più d'uno, perché lì lo
  scostamento è del **gruppo**): niente padding, niente token per modo, e rende `0 · 62 · 80,5 · 97`
  dove il kit dà `0 · 62 · 80,33 · 97`. ⚠ E **il riferimento della misura è la RIGA, non il
  `.container`**: una riga annidata sta dentro una colonna già spostata, e misurare contro il container
  esterno somma lo scostamento del padre a quello del figlio — è la *rampa come prodotto della catena*
  vista sulle posizioni invece che sulle larghezze. ⚠ Una sonda scritta sul selettore `[class*="-push-"]`
  non può falsificare niente di tutto questo: **vede solo ciò che è già spinto**, e la popolazione che
  decide è quella che non lo è.
- ⚠ **Il `col-*-push-N` è un `left`, quindi NON toglie larghezza alla colonna**, mentre il
  `maxWidth` di Figma **comprende** il padding: sono due nodi, e fonderli è esatto solo
  quando la colonna è piena e il push è 0.
  ⚠ **E in Figma il push non ha piu' un carrier parametrico** (12/09): la BOOLEAN `push-1` di `grid-column` e' stata rimossa. Dove il push e' STRUTTURALE resta emesso come stringa letterale dai template che lo possiedono — `hero-intro` (le coppie `push-7`/`pull-5`), `outcome`, `card-detailed-bg` — e dove e' una centratura lo porta l'allineamento della riga. *Il perimetro che si perde e' solo la `grid-column` sciolta composta a mano, che nel kit non esiste.*
- **A md i token `tech/grid/width/*` portano il valore USATO da Chrome, non la percentuale** (25/09, RESIDUI §117):
  `col-md-N` rende sulla griglia di 1/64 (`80.328125`, `803.328125`…), che in float32 è esatta — così le somme di
  riga non sforano per arrotondamento. sm e lg sono interi esatti; xs resta la scelta dichiarata (fluido).
- **Una riga Bootstrap non deve chiudersi**: `5+6` su 12 lascia 97 px vuoti, e va bene.
- ⚠ **A xs la riga è FLUIDA e la soglia di wrap è una COSTANTE: l'intervallo richiesto è
  VUOTO.** Per impilare al tetto della banda servirebbe `minWidth > 371,5`, per non sbordare
  al pavimento `≤ 336`. La convenzione del file (`content/col-6` = 360) è calibrata sul
  **tetto**, e correggerla verso il pavimento romperebbe l'impilamento dove oggi funziona: è
  un limite strutturale da **dichiarare**, non un valore da correggere. ⚠ Ed è **latente** —
  morde solo sotto 384 px di contenuto, che nessuna schermata del ciclo rende: una vetrina di
  verifica che prova solo le larghezze del ciclo non può esporlo.
- **La rampa di una colonna è il PRODOTTO di tutta la catena, non uno dei due estremi**:
  registrare la colonna più esterna o la più interna dà lo stesso numero sbagliato, e le due
  letture coincidono proprio dove il difetto è più grosso. ⚠ E rampe uguali prodotte da classi
  diverse sono **sinonimi** (`col-sm-12` e `col-xs-12` danno tutte e due `12/12/12/12`): il
  token si nomina sulla **rampa risolta**, non sulla stringa battuta.
- **La fascia `.content` a pillola**, che è la stessa aritmetica vista dal lato del guscio:
  `box = W` a xs (fluido) e 744/964/1164 altrove; **piena** `w = box − 24`,
  `x = (W − box)/2 + 12`; **stretta** `w = box·10/12 − 24`, `x = … + box/12`.
  ⚠ A **sm `stretta` rende come `piena`**, perché l'infisso `md` non si applica sotto 992:
  chi le guarda affiancate a sm conclude che una delle due sia di troppo.
- ⚠ **`layoutGrow` È onorato**: a restare fuori dalla ripartizione proporzionale è il
  **padding orizzontale proprio** di ogni figlio `FILL`, che dev'essere **zero su tutti** —
  altrimenti l'algebra non torna a nessuna scelta di pesi. (La nota vecchia «Figma divide in
  parti uguali» vale solo dove i pesi non ci sono.)

### I colori (censiti sul DOM il 17/09, `tools/gate/sonda_colore.mjs` — non ri-derivare)

51 pagine × 4 larghezze, zero saltate: **82 firme, 57 938 occorrenze**, e la palette regge —
**fuori palette 227, lo 0,39%**. Il **ruolo fa parte della firma** (`testo · fondo · bordo ·
svg-fill · svg-stroke · ombra`), perché lo stesso `#0047BB` come testo e come fondo sono due
decisioni e il file le tiene su due rami. Le 25 firme fuori si classificano tutte: marchi di terzi
(i tre di **Mastercard**), **default di Bootstrap mai ristilati** (`#555555` dell'`input-group-addon`,
`#3C763D`/`#A94442` degli stati, `#EEEEEE` dell'`hr`, `#DDDDDD` del bordo tabella), la tavolozza di
`progress-bar-extra` (`#458CFB` · `#F0873C` · `#FBCD45`) e `#DBE8F8`, che il file conosce solo come
campione di documentazione. Il difetto vero è uno: `color/navy/premium` (`#002E5D`) ha la regola
CSS (`core.css:8519`) e **la classe `content-navbar-premium` non compare in nessun markup** —
RESIDUI §103.

⚠⚠ **E il verso opposto è governato dal PERIMETRO, non dal file: una sonda sugli ELEMENTI non vede
tre cose intere.** Il join accusava 35 tinte di prodotto «non rese» su 63, e quindici sono fuori
dalla portata dello strumento: gli stop di **gradiente** (si legge `background-color`, non
`background-image` — i 14 `color/gradient/*` e il conic dell'anello utente), i **pseudo-elementi**
(`getComputedStyle(e)` non descrive il suo `::before`: le tracce degli slider, e in questo kit
anche il filetto della tab, i pallini delle liste e la freccia del popover), e gli **stati da
interazione**. *Il perimetro di un censimento non è solo quante pagine e quante larghezze: è la
CLASSE DI NODO che lo strumento sa descrivere — e senza dichiararla, tre limiti dello strumento si
leggono come trentacinque difetti del file.*

### La tipografia (censita sul DOM il 17/09, `tools/gate/sonda_typo.mjs` — non ri-derivare)

51 pagine × 4 larghezze, zero saltate. **L'unità non è un numero, è la COMBINAZIONE** — famiglia,
corpo, interlinea, peso, spaziatura: uno stile lega tutti e cinque i campi, quindi un censimento
dei soli `font-size` risponde a una domanda che il sistema non pone.

⚠⚠ **`getComputedStyle` dà un `font-size` a OGNI elemento, anche a un `div` vuoto**: contare tutti
gli elementi censisce il DOM, non la tipografia. Il predicato è **«ha un nodo di testo figlio
DIRETTO non bianco»**, cioè *dipinge glifi*. Con quello: **19 976 elementi in 81 firme**, di cui
**16 958 visibili in 65 firme** e **3 018 `sr-only` in 16** (resi ma 1×1 ritagliati: la loro
tipografia non è una decisione di disegno).

⚠ **E il join va fatto PER BANDA, perché i campi di uno stile sono legati a variabili per modo.**
L'API restituisce un valore solo, il carrier ne ha quattro: **dieci stili su 82 sono responsive**,
e confrontare il valore risolto contro tutte e quattro le bande accusa proprio loro — 21 firme
«senza stile» diventano **15**, e la copertura passa a **50 firme su 65, l'88% degli elementi**.
La rampa dell'`h1` è `28/42` (xs, sm) → `36/44` (md) → `48/56` (lg).

Fatti del kit da qui, tutti e tre veri — ma **uno solo era una divergenza del file**, e le altre
due sono la stessa lezione vista due volte (ri-misurate il 18/09, giro 379):

- il **toggle dell'accordion è Semi Bold**, non Bold, ed **era** un difetto: lo stile dichiarava
  700 con `ls 0`, e nel kit quella combinazione **non esiste** — i 600/`ls 0` sono 180 elementi su
  8 pagine, e gli unici 700 su `a.accordion-toggle` sono 8 nodi su una pagina **con `ls 0,16`**,
  cioè un titolo. Il 600 il toggle non lo dichiara: lo **eredita** dall'`hN` che lo contiene
  (`core.css:260-292`). Corretto, cancello identico 4/4;
- il **link di colonna del footer dichiara 14/22** (`core.css:12585-12588`) e il file porta 24 —
  ⚠ **e il file ha ragione**: quel 22 sta sull'`a`, che è **inline**, e l'altezza della riga la
  decide la **line box**, cioè il massimo fra lo strut del blocco (`li`, 16/24) e gli inline
  dentro. Il `li` misura **36 a una riga e 60 a due**: 12 di padding più **24 per riga**. *Una
  `line-height` su un elemento inline non è l'altezza della riga in cui rende*, e un TEXT di Figma
  deve portare la line box, non la dichiarazione;
- il **sottotitolo di abstract a lg è 24/36**, e il file **lo fa già**: `fontSize` e `lineHeight`
  sono legati a `component/abstract/subtitle/*` nella collection `Responsive`, con `lg` che punta a
  `semantic/typography-variant/body/*` — cioè al `pop`. ⚠ A dire il contrario è stato il join,
  perché **dal lato dello STILE l'API restituisce un valore solo**, quello del modo di default: la
  trappola che questa stessa sezione dichiara due paragrafi sopra, applicata a sé stessa.

> ⚠⚠ **Un join «per banda» lo è solo se lo sono TUTTI E DUE i lati.** Il giro 374 ha risolto il
> lato KIT alle quattro larghezze e ha letto il lato FIGMA al modo di default: su dieci stili
> responsive su 82 il confronto è quindi fra il kit a lg e il file a xs, e accusa proprio i dieci
> che sono cablati bene. Il correttivo è leggere il carrier (`boundVariables` + `valuesByMode`), non
> il valore risolto dello stile — e il predicato che lo dice in una riga è *«questo stile ha campi
> legati?»*: se sì, il suo numero non è un numero, è quattro.

⚠ E il `14/24` dell'altro link di footer **non è dichiarato nel CSS: è la line box EREDITATA** dal
`16/24` del contenitore — che è lo stesso meccanismo del punto due, e quando l'ho scritto la prima
volta l'ho applicato al fratello invece che al bersaglio.

⚠ **E la stessa lettura sbagliata è tornata il 18/09 su `a.callnumber-elem`**, che dichiara 20/28 e di
cui `getBoundingClientRect()` dà **24**: quei 24 sono la scatola **inline del contenuto**, non
l'altezza della riga. La line box si legge sul **genitore** — `.cards-content py-2` misura
**44 = 8 + 28 + 8** a tutte e cinque le larghezze — e in Figma il TEXT deve portare **28**. *Su un
elemento inline il numero che serve non sta mai sull'elemento: sta sul blocco che lo contiene.*

### Le spaziature (censite sul DOM il 17/09, `tools/gate/sonda_spacing.mjs` — non ri-derivare)

51 pagine × 4 larghezze, **133 881 lati**, zero saltate. È troppo grande per un inventario, quindi
la domanda è un **JOIN**: *i valori che la tavola dichiara, il kit li rende?* Le quattro classi che
vanno separate prima di contare, o il censimento misura Bootstrap invece del sistema:

| classe | lati | |
|---|---:|---|
| `griglia` | **29 948** | il `padding: 0 12` di ogni `.col-*` e il `margin: 0 -12` di ogni `.row`: lo porta `tech/grid/*` |
| `negativo` | 12 769 | meccanismi, non gradini — il `-1` degli `sr-only` da solo vale 10 489 lati su 51 pagine |
| `centratura` | 3 262 | ⚠ **non sono spaziature**: v. sotto |
| `scala` | 87 110 | la popolazione del join |

**La scala regge**, e l'ordine d'uso è `8 (18 909 lati) · 4 · 24 · 2 · 16 · 12 · 3 · 20 · 10 · 32 ·
40`; poi il salto — `48` sta su **2 pagine**, `96` su 23, `64` su 9, `112` su **4 lati**, `80` su
**uno**. I valori «strani» del kit **non sono gradini mancanti: vivono al tier di COMPONENTE**, che
è il modello di questo file — il `6` di 8 082 lati su 50 pagine è `component/header/wrap/padding`,
l'`1` è `multiwrap/padding-y`, lo `0,125` è `link/lever/padding-y`. Solo tre non hanno nessun
carrier fra le 676 FLOAT: **7** (lo skip-link, 51 pagine su 51), **13** (`.btn-cta`), **92**
(`keybtn-wrap`) — RESIDUI §101.

⚠ **Un `margin: auto` esce da `getComputedStyle` in PIXEL, e sono numeri plausibili.** Su
`.container` centrato rende `(viewport − container)/2` — **30 a 1024 e 85 a 1334, su 51 pagine su
51** — cioè la forma perfetta di un gradino non dichiarato; e un `margin 12` da 1 032 lati
(`navbar-brand`) gonfiava `spacing/3-2` di un sesto. In Figma quella quantità non è un valore ma una
**relazione** (`primaryAxisAlignItems: CENTER`). Si riconosce per firma — orizzontali simmetrici
pari a metà dell'avanzo — e ⚠ **la firma non può essere esatta** (un `margin: 0 24px` con avanzo 48
è indistinguibile da un `auto`): va dichiarata, non raffinata finché sembra esatta.

### I raggi (censiti sul DOM il 17/09, `tools/gate/sonda_radius.mjs` — non ri-derivare)

51 pagine × 4 larghezze, zero saltate. **La scala è moltiplicativa su 8** — 0 · 4 · 8 · 16 · 24 ·
32 — e il DOM la conferma gradino per gradino: 8 è *il* raggio (10 492 nodi su 49 pagine), 4 sta
sulle frecce slick, 16 sul `box-summary` e sui `tag`, 24 sulla `progress-rounded`, 32 sullo
`span.lever` dello switch (48 nodi su **una** pagina: ancora vera e sottile). Tre distinzioni
senza le quali il conteggio è un altro numero:

- ⚠ **un raggio su un nodo che non DIPINGE non si vede**: degli 8px, 5 892 su 16 384 sono inerti —
  `.main-pills-basic` azzera fondo, bordo e ombra e **tiene** il raggio (`core.css:9529`);
- **`50%` e `20%` sono categorie, non gradini** (cerchio; e «proporzionale ma non cerchio», che il
  file non sa esprimere — RESIDUI §100);
- **un raggio oltre metà scatola è la categoria «pillola»**: il kit dichiara `30px` sui bottoni e
  ne rende **18** (lato corto 36), e `radius/full` = 999 è l'idioma con cui Figma esprime lo stadio
  che il kit ottiene per saturazione. Scrivere 30 in una scala sarebbe scrivere un valore che
  nessun pixel porta.

⚠ **Il pannello tiene il raggio 8 a TUTTE le bande**: a xs cade l'ombra e il bordo passa a
`#e2e2e6` (`core.css:13349-13356`), il raggio no. La tavola dichiarava `xs: 0 · sm–lg: 8` su un
token (`component/main/radius`) che non esiste.
⚠⚠ **E quella riga vale per `.main-pills` SENZA modificatori: a xs il pannello ha DUE rese, e a
sceglierle è la CLASSE** (misurato sul DOM il 18/09 a 414 e 1334, `form-01.shtml`). La regola
`core.css:13349` è scritta `:not(.main-pills-basic, .main-pills-xs-basic)`, e il ramo escluso fa
l'opposto — `core.css:13360-13373` dà a `.main-pills-xs-basic` **fondo trasparente, bordo 0, ombra
none** e al suo `.main-pills-wrap` **padding `16/0/16/0`**, cioè a xs la card sparisce e il
contenuto va a filo del container; da sm torna identica a `default` (bianco, `#f3f3f3`, ombra,
padding 24). Le popolazioni: **36 `main-pills-basic`** (trasparente a *ogni* banda), **6
`main-pills-xs-basic`** — e quei sei sono *tutti* i form del funnel generico. In Figma i due rami
sono `panel tone=basic` e `tone=xs-basic`, e il secondo ha i propri token per modo
(`component/panel/xs-basic/{padding-x,border-width,surface}` → `0 · 0 · trasparente` a xs). *Una
regola con un `:not()` in testa descrive due popolazioni, non una: leggerne metà dà un fatto che è
vero sulla maggioranza e falso proprio dove si sta lavorando.*

### I pseudo-elementi (censiti sul DOM il 17/09, `tools/gate/sonda_pseudo.mjs` — non ri-derivare)

51 pagine × 4 larghezze, zero saltate, **a riposo**. **34 848** pseudo-elementi esistono e
**5 319 dipingono** (113 firme): l'85% sono ganci, e il grosso di quelli è il **clearfix di
Bootstrap** — `content: " "` su `.container`, `.row`, `.navbar-header`, `.slick-track`. Tre
predicati, e i primi due decidono il numero:

- **esiste** solo se `content` non è `none` né `normal` — `getComputedStyle(e, '::before')`
  risponde su ogni elemento, come il `font-size` della tipografia: senza, si censisce il DOM × 2;
- **esistere non è dipingere**, e ⚠ **`content: " "` non è inchiostro**: un predicato «content non
  vuoto» accusa **34 276 su 34 848**. Inchiostro è un **glifo non bianco**; fondo, bordo e ombra
  dipingono solo su una scatola di area non nulla;
- il **tipo** di `content` è un dato: stringa 33 848 · vuoto 1 000 · **`url`, `counter`, `attr`:
  zero** — cioè in questo kit nessun pseudo genera contenuto che Figma non sappia riprodurre.

**Le famiglie sono 24** e valgono il 98,3% di ciò che dipinge: `list-check` (2 340 su 23 pagine,
disco `#EEDC00` 16×16 + spunta `010a-check-m.svg`), `accordion` (876 su 33, il `+`/`−` 30/12),
`list-arrow` (404 su 7, scatola 24 con freccia 16), `toggle` (296, radio/checkbox 18×18 e il baffo
`6,39×11,19` con bordo 2 su due lati), `breadcrumb` (220 su 32, `→` e ` / `), `abstract` (183 su
13, `bg-circle-source.png` e i pattern), `slick` (197 su 13, frecce tonde 25,19 r=16),
`citazione` (152, `open-quote`), `tab` (164 su 37: filetto attivo 3,008 `#0047BB` r=8/8/0/0 **e**
filo di base 1px `#C6C6C9`), `line-clamp` (120 su 3), `steps` (108, binario 4×100%), più il
`lever`, il badge, l'anello utente, la fascia del box e cinque code da una pagina (`RESIDUI.md`
§104).

Fatti da qui, tutti verificati contro il file: la fascia colorata di `.box-frame::before` è
**50 a xs e 66 da sm** (`3.125rem`/`4.125rem`, `core.css:13089` e `:11215`) con raggio `8 0 0 8`, e
`height: 100%` su un assoluto risolve sul **padding box**, cioè la scatola meno i due pixel di
bordo — che è la ricetta della superficie. Il badge della campanella è
`.icon.icon-alert::before`, `0.6rem` (rende **9,59375**) r=50%, fondo **`red` scritto come parola
chiave** (`core.css:7930`) e bordo 1px colorato dal contesto: `#eedc00` su `#content-navbar`,
`#F2F8FF` su `#content-fedbar`.

⚠ **Il perimetro che resta è lo STATO**: la freccia del popover non compare fra le 113 firme,
perché il popover esiste solo da interazione. Un censimento a riposo non lo dichiara da sé — lo
dichiara questa riga.

### Equalizzazione, clamp e riflusso

- **`doEqualize` (`utilita.js:315`) è JavaScript e a xs è SPENTA.** Scrive **`min-height`**
  pari al `Math.ceil` del massimo naturale del gruppo — quindi il kit rende fino a **1 px più
  del contenuto** — e pareggia **tutti gli elementi del selettore insieme**, non per riga
  visiva. In Figma si riproduce con `minHeight` sull'elemento, oppure `layoutSizingVertical:
  'FILL'` **sui figli** (`counterAxisAlignItems` non accetta `STRETCH`).
  ⚠⚠ **«Se ogni figlio è `FILL` la riga collassa» è FALSO, e il `FILL` su TUTTI è la forma
  giusta** (ri-misurato il 18/09 in sandbox, tre righe gemelle lette in chiamata pulita e poi
  allungando il contenuto del figlio **corto**): `tutti HUG` e `uno FILL uno HUG` fanno crescere
  la riga ma lasciano l'altro fermo — cioè **non** equalizzano; `tutti FILL` dà `120/120/120`, cioè
  `doEqualize` in **tutti e due i versi**. E nemmeno `WRAP` lo rompe: su una linea `120/120/120`, su
  due linee ogni linea prende il proprio massimo. Il limite vero è l'altro, che questo file dice già:
  *in una riga `WRAP` Figma pareggia per LINEA e il kit per GRUPPO.*
  ⚠⚠ **E il carrier FEDELE dell'equalizzazione non è `FILL`: è `HUG` più `minHeight`** (misurato il
  18/09 sul kit, `home`, quattro larghezze). `doEqualize` scrive **`min-height`**, cioè un
  **pavimento**: il contenuto che lo supera **cresce**. Il `FILL` di Figma è invece un **morsetto**:
  il contenuto che lo supera viene tagliato. *Sono due meccanismi opposti che a riposo danno lo stesso
  numero*, ed è per questo che nessun cancello li distingue. ⚠ E i bersagli del kit sono **due**, non
  uno: su `home` a xs/sm l'equalizzazione sta sulla **card** (`min-height` 389 · 397), a md/lg sul
  **`panel-wrap`** (210 · 190) — due scope con due selettori, perché a xs le card sono affiancate e
  uguali e a md il mosaico è 1 grande + 2 piccole. ⚠ E il numero del pavimento si legge
  sull'**ISTANZA**, non sulla variante: un `minHeight` su una main è una costante, mentre il kit lo
  calcola nel contesto — la variante `lg` larga 690 dà 208 dove l'istanza larga 558 dà 190.
  ⚠ **E il `FILL` su tutti non basta comunque: un figlio `FILL` contribuisce al `HUG` del genitore col
  proprio CONTENUTO, quindi una catena FILL fino alla foglia contribuisce ZERO.** Sul mosaico di
  `home` la colonna destra è `FILL` a cinque livelli (`col > card > wrap > panel-wrap`) e l'unica
  foglia `HUG` è il TEXT: allungando quel titolo da 30 a 60 **non si muove niente** — né la card, né
  la colonna, né la riga, né la banda — e il ritaglio non c'entra (spento, resta identico). *Il
  predicato che dice se una riga equalizza davvero non è il sizing dei figli: è se in ogni ramo
  esiste un nodo che HUGGA*, e va provato muovendo il contenuto, perché a riposo non sborda niente
  (RESIDUI §97).
  ⚠ **E sul figlio `FILL` il contenuto non può crescere: il di più viene TAGLIATO** (misurato il
  17/09 sul mosaico di `home`, allungando i titoli in una chiamata transazionale). Dal lato `HUG`
  il modello è giusto — titolo 30 → 90 fa card 448 → 508 e **entrambe** le colonne 472 → 532 — ma
  dal lato `FILL` lo stesso gesto lascia la riga ferma a 504 e taglia. Il kit, che pareggia con
  `min-height`, è invece **simmetrico**: là cresce anche il corto e trascina il gruppo. *Il `FILL`
  riproduce l'equalizzazione solo finché il contenuto variabile sta dalla parte che detta*, e
  siccome in Figma non esiste un carrier per «il massimo dei fratelli», la scelta di quale figlio
  è `HUG` è un'ipotesi sul contenuto (RESIDUI §97).
- **Il `min-height` di un blocco CSS lascia lo slack SOTTO; in auto-layout centrato Figma lo
  spartisce.** Il portatore fedele è il `paddingBottom`, non l'allineamento.
- ⚠ **Uno SLOT (o frame) `HUG` in larghezza non va MAI a capo**, qualunque `layoutWrap` porti: il wrap
  chiede una larghezza data dal genitore (`FILL`). `button-group` con lo slot HUG rendeva i tre bottoni in
  riga a xs dove il kit li impila (11/09, −1336 per vetrina), e l'allineamento sulla radice, che quello slot
  HUG rendeva vivo, con lo slot FILL è inerte: l'allineamento chiede un carrier suo (RESIDUI §72t).
- ⚠⚠ **E l'impilamento dei bottoni a xs NON è il wrap: è `.block-xs`, un WRAPPER PER BOTTONE**
  (misurato il 18/09). `<span class="block-xs">` porta `display: block !important` sotto 768
  (`core.css:2436-2451`, 17 file), e i `.btn` dentro sono `inline-flex`, non float. La prova che
  discrimina: su `gamma` a xs i due bottoni sommano **274,66** in un contenitore di **390** — *ci
  starebbero in riga* — e il kit **li impila lo stesso**. Da cui l'asse `layout` di `button-group`
  ha un'ancora e **non va tolto** (RESIDUI §72z-γ-bis, che chiude una proposta fondata sul
  contrario). *Un «modo colonna» può stare su un elemento che il CSS del contenitore non nomina:
  prima di dichiarare che un meccanismo non esiste, si guarda il markup RESO.*
  I tre gap, misurati: **4,5** fra due `.btn` del container nudo (è lo spazio del white-space fra
  inline-flex) · **8** su `-left`/`-right` (float con `margin: 8`) e su `-center` (`4+4`) ·
  **16** fra due linee del wrap. ⚠ In Figma `itemSpacing` vuol dire due cose secondo il
  `layoutMode` dello slot: su `VERTICAL` **è** il gap verticale, e vale 16.
- ⚠ **Una lista di `li.col-sm-6` FLOTTANTI non è un wrap quando una voce è più alta delle altre** (misurato il 26/09 su
  `cerca`, `.list-tailback`): le `li` successive si agganciano sotto la voce alta e l'ordine non va più per righe — a 768
  la terza voce finisce a destra sotto la seconda. Il carrier fedele sono **due colonne** con l'ordine del DOM, non un
  `WRAP` (che pareggia per linea). Con voci della stessa riga alte uguali il float non si aggancia e il `WRAP` è giusto
  (`documentale`). *Si decide misurando le `top` delle `li`, non leggendo la classe.*
- **Il wrap**: `minWidth` è lo strumento, ma impila **solo** se il contenitore ha
  `layoutWrap: 'WRAP'`. ⚠ Impilare cambiando `layoutMode` a `VERTICAL` dà la stessa geometria
  e **si rompe al primo cambio di larghezza**. E a xs la soglia non dipende dalla ricetta:
  due mezze colonne chiedono 744 contro un tetto di 743, quindi **118 righe su 119 impilano**.
- ⚠ **La ricetta di larghezza (`maxWidth`) e la soglia di wrap (`minWidth`) sono due famiglie
  di token diverse**: coincidono da sm e divergono a xs, dove la ricetta vale il tetto della
  banda e come `minWidth` sfonderebbe il container fluido. Si portano però **insieme sullo
  stesso nodo** — 131 coppie, cioè il meccanismo e non una convenzione — e i binding
  **spaiati** non sono un difetto: a dirlo è il layout del GENITORE (senza `WRAP` non c'è
  niente da mandare a capo; in una riga `WRAP` dove il `minWidth` fissa già le celle per linea
  il cap è ridondante). ⚠ E il vocabolario di tutte e due è quello delle **colonne**
  (`col-md-3`), non quello delle card per linea: due schemi per la stessa quantità avevano
  prodotto due token identici alla cifra.
- **`line-clamp` si modella con `maxLines`, non con un'altezza fissa**: un'altezza congelata
  dà lo stesso numero e si rompe al primo testo diverso.
- ⚠ **Un triangolo di BORDI CSS e una `POLYGON` di Figma non rasterizzano uguale, e la
  differenza è la riga di BASE** (17/09, la freccia del popover): il border-triangle ha l'outer
  edge rettilineo, quindi la sua prima riga è **piena** alla larghezza intera; la `POLYGON` la
  sfuma, e la silhouette esce **una riga più corta e una riga più in basso**. Da cui: la scatola
  fedele è **1px più alta** dell'inner del kit (20×11 per un inner 20×10), e il criterio che
  decide è *quello che il kit RENDE*, non il numero scritto nel CSS — si trova col conto
  dell'inchiostro per righe, mai a occhio.

### Vendor e stati

- **slick**: `.slick-list` ha `margin: -8px -6px` + `padding: 8px 6px 15px 6px`, quindi il suo
  **border box è contenuto+12 in orizzontale e +23 in verticale**, mentre lo spazio che occupa
  **nel flusso** è +7 — e un nodo Figma non può essere tutti e due. `.slick-slider` ha
  `margin-bottom: 8` (**32 se `slick-dotted`**) e `.slick-list` altri `4`. La `.slick-list`
  **non compare mai nel markup**: la inietta il JS.
  ⚠ `.slick-dots` è `position: absolute` **sempre**, a `slickList.bottom + 8`.
- **Nel kit ritagliano SOLO `<main>` e `.slick-list`** (più l'`<img>`): `.row` è `visible`
  282/282 e `col-*` 403/403. Ogni altro `clipsContent` in Figma è un default del costruttore.
- **Il ring di focus è UNO** per tutto il kit — `outline: 3px solid #E47701` (`core.css:1367`)
  — e si accende **solo da tastiera**: `e.focus()` da script misura il caso **mouse**, dove il
  kit lo spegne. ⚠ Il portatore non è l'elemento che ha il fuoco (può essere il suo `::after`,
  il `<label>` fratello, lo `<span>.lever`): lo decide **chi si vede**.
- **`forcePseudoState` accende `:hover` benissimo** (la nota contraria del 20/08 era falsa: a
  non reagire era il controllo, coperto da uno `.stretched-link::after`). ⚠ Ma **il nodo che
  porta la pseudo-classe e il nodo che cambia non sono lo stesso** — in questo kit è la
  regola: si forza sull'**antenato** e si misura il discendente.
- **`.form-control:focus` è l'unico stato che potrebbe muovere il layout, e non lo muove**:
  il campo resta 40 col bordo a 2 px, perché è border-box.

### Gli stati d'interazione (censiti sul DOM il 18/09, `tools/gate/sonda_stati_censimento.mjs` — non ri-derivare)

51 pagine × 2 larghezze, zero saltate, controllo positivo verde. Il lato sinistro è il CSS che le
pagine **includono**: **621 regole** con una pseudo-classe di stato, **224 esercitate** da almeno
una pagina, **397 mai agganciate** (289 di `bootstrap.min.css`, 66 di `core.min.css`, 41 fuori
portata perché il base contiene un pseudo-elemento), **139 con un effetto misurato**.

⚠ **I campi che cambiano sono 601, non 1 981: il 70% è `currentColor`.** `outline-color`,
`text-decoration-color` e i quattro `border-*-color` valgono `currentColor` per default, quindi un
solo cambio di `color` ne muove sette sul nodo e altri quattordici su `::before` e `::after` — e un
censimento per campo mette `outlineColor` davanti a `color`, cioè la propagazione davanti alla
decisione. Collassato, **il repertorio è chiuso: un anello e tre colori.**

| stato | la decisione | regole |
|---|---|---:|
| focus | `outline: 3px solid #E47701` (`stroke/focus-ring` + `color/accessibility/border/focus`) | 52 |
| hover su link | `text-decoration: underline`; colore a `#4270E4` | 21 |
| hover su bottone | fondo a `#4270E4` (`color/interaction/default/border/hover`), testo bianco | 10 |
| active su bottone | fondo e bordo a `#00297A` (`.../pressed`) | 10 |
| focus su campo | `border-bottom` 1 → 2px e `#909194 → #0047BB` | 7 |
| hover su `.list-file` | **scambio dell'ASSET**: `076a-description-m` → `-primary33` (12 pagine) | 5 |
| hover su drilldown | **scambio di FORMA**: `008a-navigate-next` → `001b-arrow-forward` | 1 |

⚠ **`.btn:active:focus` torna a BOOTSTRAP e il ring scompare** — fondo `#204D74`, bordo `#122B40`,
`outline-color: transparent`: 980 bottoni su 51 pagine, difetto del kit (`CENSIMENTO.md` §44). *Un
difetto che vive nell'INCROCIO di due stati non lo trova un censimento a riposo né uno che provi
gli stati uno per uno: la specificità della coppia batte le due regole singole.* E `#5E5E5E` su
`.navbar-brand:hover` è **inerte**: il brand contiene un `<img>`, quel `color` non dipinge glifi.

⚠ **Il portatore non è il bersaglio, e in un CENSIMENTO costa il 65% del risultato.** Il selettore
si spezza: `forza` è il prefisso fino alla fine del compound che porta la pseudo-classe, `misura` è
il selettore intero, e il portatore si trova con `closest(forza)` dal bersaglio. Forzando e
misurando lo stesso nodo, su una pagina sola le regole «esercitate senza effetto» erano **77**;
col portatore giusto **12**.

### Trappole del kit come sorgente

- **La regola dell'ancora vale sui COMMENTI HTML come sul CSS morto** — cinque occorrenze: un
  `<h2>` o un `<img>` dentro `<!-- -->` si legge come markup vivo con un `grep`, e il DOM dice
  di no. *Il markup dice cosa è scritto, il DOM cosa esiste.*
- **Leggere il CSS dice cosa è POSSIBILE, non cosa il kit RENDE.** Vale sulle combinazioni di
  classe, sui selettori discendenti, e sulle regole **commentate**. Il controllo è contare i
  nodi che il selettore trova nel DOM: spesso sono zero.
  ⚠ **E fra il grep e il DOM c'è un gradino in mezzo: QUALE FOGLIO.** Le pagine caricano
  `core.min.css` e `bootstrap.min.css` (più i due di slick); un inventario fatto su `core.css`
  e `bootstrap.css` legge un file **diverso da quello che renderizza**, e il 17/09 ha tenuto
  aperta una voce per un'ombra che sta **solo** in `bootstrap-theme.css` — un foglio che
  **nessuna pagina include** (zero `<link>` in tutto il kit). *Un foglio non incluso è codice
  morto quanto una regola commentata, e il grep non li distingue.* Prima di inventariare un
  CSS si guarda l'elenco dei `<link>`.
  ⚠ **E l'ancora si cerca anche nelle 204 bande di Figma**: `form-privacy` rendeva già i radio
  in linea a mano, e un giro li ha dichiarati «senza ancora» perché la classe di Bootstrap
  (`.radio-inline`) non c'era nel markup — la resa la fa `.form-inline .form-check`. *Si cerca la
  resa (due check sulla stessa riga), non il nome della classe.*
- ⚠⚠ **LO STESSO SELETTORE PUÒ AVERE DUE RESE, e a separarle è una regola con `:has()` che
  nessun grep sul nome della classe fa emergere** (18/09). `.list-file li a` rende in due modi:
  da solo porta `padding-left: 35` e un `background-image` — l'icona **non è un elemento** e il
  link tiene la larghezza e va a capo; dentro un `.box-rack` il cui `.box-wrap` contiene un
  `.icon`, `core.css:11274` **azzera** rientro e sfondo — l'icona **è** un elemento e il link si
  **allarga** fino al contenitore prima di andare a capo. Sono due componenti Figma diversi
  (`list-file` e `list-file-item`), e un verbale che misura Figma su una forma e il kit sull'altra
  conclude **a rovescio**: «il kit va a capo dove Figma si allarga» era falso, e la correzione che
  ne sarebbe seguita avrebbe reso il componente *meno* fedele. Da cui il predicato: **prima di
  applicare a un secondo caso il rimedio del primo, si confrontano le ANCORE**, che è il gemello
  della regola «prima di fondere due set si confrontano le SCATOLE». *Due elementi che si chiamano
  allo stesso modo possono avere due cascate diverse.*
- **`element.textContent` non è il testo reso**: include il `<title>` degli SVG e gli span
  `data-obj` nascosti. ⚠ E in SVG `tagName` è **minuscolo**.
- **Il nome di un file non identifica un asset: la CARTELLA fa parte dell'identità.** Lo stesso
  nome esiste in `generic/`, `postepay/`, `bancoposta/`, `core/img/bg/` e `publisher/` con
  **fotografie diverse**. Un asset si identifica per **ordine del diff fra i candidati** e per
  l'**offset a cui minimizza**, mai per un diff assoluto.
- ⚠ **Un `<img>` `loading=lazy` mai portato in viewport restituisce comunque un numero dal
  DOM.** Si forza con `preparaPagina(pg)` (`tools/gate/eager.mjs`), che installa l'eager **e**
  il generatore dei segnaposto esterni (`fakeimg.pl`, una pagina sola, `#DDDDDD` **nostro**).
- ⚠ **Gli artefatti `__*.html` delle sonde restano nel kit e gonfiano ogni conteggio sul
  markup** (132 contro 31): si escludono nei censimenti, e ogni sonda li ripulisce in un
  `finally`.
- ⚠ **`tools/ssi_inline.py` prende due argomenti** e le direttive SSI vanno risolte **in ordine
  di documento** (`#set`/`#echo` decidono se un titolo è `<h2>` o `<h3>`): la classe negata
  `[^>]*` non basta, perché il valore contiene `>` e `\"`.

## Le larghezze delle bande (decisione del 26/09, dati StatCounter Italia agosto 2026)

| banda | board | preset Figma per il prototipo | perché |
|---|---:|---|---|
| **xs** | **414** × 896 | iPhone 11 Pro Max (archivio) | seconda larghezza mobile in Italia (12,4%), a 2 px dall'Android Compact (412): copre anche il 65% Android |
| **sm** | **768** × 1024 | iPad mini 5 (archivio) | la larghezza iPad più usata (8,9% dei tablet) ed è il bordo del breakpoint |
| **md** | **1024** × 1366 | iPad Pro 12.9" | iPad orizzontale e finestre strette: l'unica popolazione della banda |
| **lg** | **1440** × 1024 | Desktop | fra 1366 e 1536, le misure desktop più usate; era 1334, che non ha né preset né uso |

Le portano `tech/viewport/default-width` e `default-height`. **Le board xs hanno `minHeight` legato a
`tech/viewport/default-height`** (decisione dell'utente, 26/09; dal 28/09 solo xs, da sm in su la board hugga): una pagina corta resta alta uno schermo, e sotto il
footer c'è il fondo — **il footer NON si ancora in basso e il body non riempie**, perché è la resa del sito (fedeltà al
kit). Le board a misura fissa (`menu`, drawer) portano l'altezza legata o portata al viewport, perché su un frame
`NONE` il `minHeight` non agisce. ⚠ **Le 51 bande xs portano le barre di Safari** (27/09, RESIDUI §124): `safari-status-bar` (62) in testa e
`safari-toolbar` (86) in coda — cioè sono **148 più alte del documento del kit** (i menu no: toolbar
ancorata al fondo). ⚠ **In vista prototipo le barre sono FISSE** (direttiva dell'utente, 27/09): nel flusso restano due aree vuote,
`status-bar-safe-area` (62) e `toolbar-safe-area` (86), e le due istanze sono gli **ultimi due figli**, `ABSOLUTE`,
`STRETCH/MIN` e `STRETCH/MAX`, con `numberOfFixedChildren = 2` sul frame. ⚠ **Restano nelle tavole** (decisione dell'utente, 27/09): valutato di toglierle per tenere la tavola uguale al documento del kit, e scartato — il costo (148 da togliere nei confronti xs, due percorsi divergenti in «Select matching layers») è accettato. La toolbar resta visibile di default. Dietro la barra di stato c'è lo `Scroll Edge Effect - Soft` `Edge=Top` remoto (il vetro), gemello di quello `Edge=Bottom` della toolbar: a pagina ferma non si vede, si vede quando il contenuto ci scorre sotto. La toolbar ha `state=default` (86, pagina ferma) e `state=minimized` (50, la ridotta di Safari mentre si scorre): il prototipo non ha un trigger di scroll (`ON_SCROLL` rifiutato), quindi la ridotta si mostra, non si anima. In questo runtime `scrollBehavior` **non
esiste** (solleva): il carrier è `numberOfFixedChildren`, che fissa i figli in cima alla pila dei layer. Una banda xs
nuova si fa così, o la toolbar scorre via con la pagina. Un confronto d'altezza xs col kit toglie quei 148, o accusa ogni pagina; lo stress test non se ne
accorge perché lavora sulla differenza fra due larghezze. **Larghezze di verifica**, non bande: **375** (prima in
Italia, 15,1%) e **360** (pavimento Android) sotto xs, **1920** (primo desktop, 22,1%) sopra lg. ⚠ Da sm in su il
container è fisso: allargare la board **non cambia nessuna altezza** (misurato su 51 pagine su 51 fra 1334 e 1440,
`tools/gate/sonda_altezze_larghezze.mjs`) e sposta solo sfondi e pattern a tutta pagina — la verifica di una
migrazione di larghezza è «nessun nodo resta alla larghezza vecchia», non il cancello delle altezze. ⚠ E un nodo
**spento** legge `FIXED` alla larghezza vecchia anche quando la main è `FILL` (`heading` di `content-cards`): prima di
correggerlo si guarda la main.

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
un grep.** `tools/gate/sonda_stroke.mjs`, **51 pagine × 4 larghezze** (ri-corsa il 17/09, giro
376), più un passaggio che mette davvero a fuoco gli elementi perché il ring esiste solo da
focus: **1** (23.321 lati, 51 pagine) · **2** (313, 8) · **4** (672, 9 — l'anello delle forme
animate di Concept B) · **8** (98, 4 — `border-bottom: 8px solid #f0f0f3` di `hr.separator` e
di `.main-pills-xs-basic.separator` a xs, `core.css:4799` e `:6680`) · **3** di
`outline-width` (2.703, 51 — il ring di focus). Rifiutati per **categoria**, non per valore:
**50 e 100**, che sono la proprietà `border` usata per *disegnare un triangolo*; il **16** di
`.input-group-addon-decimals`, che è `border-left: 1rem solid #fff`, cioè un bordo usato come
**spaziatore** (`core.css:5222`); l'**outline 5** dello user agent; il **3,846** di un `<path>`
inline di una pagina sola. **0,5 non compare mai** e **1,5 nemmeno** — i sette
`stroke-width="1.5"` stanno **dentro lo sprite delle icone**, che il DOM non raggiunge.

> ⚠ **I numeri di prima erano di un altro perimetro, e il perimetro non era scritto nel
> numero**: 50 pagine invece di 51, e un `eager.mjs` che non generava ancora i segnaposto
> esterni — quindi ogni bordo su un'immagine che non caricava non c'era. La **scala** non si è
> mossa (`0 · 1 · 2 · 3 · 4 · 8`), si sono mosse tutte le popolazioni, di un fattore fra 1,4 e
> 16. *Un conteggio senza il suo perimetro accanto non è un fatto: è una fotografia con una
> data che nessuno ha scritto.*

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

## Deprecata vuol dire cancellata (direttiva utente, 28/08)

> **Se una cosa è deprecata, la tengo nel diario ma la elimino da Figma.**

Sostituisce la prassi precedente, scritta il 26/08 su `hero/scheda-prodotto/*` e ripetuta sui
token di `main` — «nessuna cancellata: la library è pubblicata, quindi *zero consumatori in
questo file* non è zero consumatori». ⚠ **E il 19/09 l'utente ha dichiarato che il file NON è
pubblicato** («non fa niente se non è pubblicata»), cioè l'ipotesi da cui nasce tutta questa
sezione. Non cambia la procedura — il censimento sui quattro carrier costa una chiamata e resta il
prerequisito — ma cambia il **rischio**: finché il file non esce, «zero consumatori qui» *è* zero
consumatori. È una dichiarazione, non una misura, e va richiesta prima della prossima cancellazione
invece che dedotta da questa riga. Il rischio che quella prassi proteggeva resta reale, e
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

⚠ **E la prosa che finisce IN FIGMA non è la prosa dei file di lavoro.** Questo repo scrive i
propri `.md` con le vocali accentate come vocale + apostrofo (`e'`, `puo'`, `perche'`): in un file
di lavoro è una comodità, su una tavola che insegna è **prosa sbagliata**, e la legge chi compone.
Il 18/09 dodici testi della sezione `States` sono usciti così, con geometria esatta, stili intatti
e cancello verde: *a vedere la differenza è solo lo screenshot* — è la classe «un colore, un peso,
una decorazione non impaginano» applicata al lessico. ⚠ E il censimento che le trova va scritto
sull'apostrofo **ricciolo** (`U+2019`): quello sull'ASCII `'` risponde **una** occorrenza su dodici,
cioè si legge come un'assoluzione.

⚠ **Restano in italiano, dichiarati**: i nomi di file del `scratchpad/` (sonde e misure di giri
passati — `sonda-piede3.mjs`, `sonda-campagna*.mjs`), che sono materiale di lavoro citato nei
diari, non vocabolario del sistema.

## Il nome del layer è il nome dell'elemento (direttiva utente, 04/09)

> **«Vedo che ci sono delle note applicate al nome del layer… cerchiamo di evitare. Anzi,
> terrei fin dove possibile il nome ORIGINALE del layer, e aggiungerei solo quando ci sono
> degli override LEGITTIMI (quelli non legittimi, o quelli costanti, sono da verificare).»**
> E, poco dopo: **«ok la fedeltà al kit, ma non dobbiamo ripetere tutte le classi CSS.»**

La regola che ne esce, e che è verificabile: **il nome porta l'elemento — il suo ruolo, o
l'unica classe del kit che lo identifica. Tutto il resto (l'aritmetica, la riga di `core.css`,
la ragione, la cascata delle classi) sta nella DESCRIZIONE del set.** Un nome è un
identificatore, non una specifica: la specifica ha già un posto, ed è lo stesso in cui ogni
censimento di questo file va a leggere le ragioni.

Eseguito: **1972 nomi**, 852 sulle page di libreria e 1120 sulle Pagine di esempio, con le
**quattro impronte del cancello identiche al baseline** (3722701944 · 3799039282 · 3548158092 ·
3036692565) — una rinomina non muove un pixel, ed è la sola verifica che serve. Restano 133
nodi annotati e sono tutti legittimi: `SEGNAPOSTO — <asset>` e `SPECIFICA FOCUS — <misura>`
(annotazioni di documentazione), i quattro `ico-… → X (equivalente di libreria)` che una
direttiva del 16/08 vuole scritti nel nome, `offcanvas-panel [data-menu-lv=N]` e i due
`::before`/`::after`.

> **Prima di togliere una ragione da un nome, guarda se quella ragione è una PROIBIZIONE.** Il
> censimento che decide non è «quali nomi sono lunghi» ma «quali contengono `non rimuovere`,
> `di proposito`, `deprecato`, `override dichiarato`»: erano **57 nodi in 12 set**, e per
> cinque la descrizione lo diceva già. Gli altri sette l'hanno ricevuta prima della rinomina —
> il titolo-link di `card-default-icon` e `card-reactive`, il pallino `::before` che non occupa
> spazio, l'asset trendy che non va mai scalato, il padding 6/6 del bottone «chiudi». *Una
> ragione che vive solo in un nome è a un censimento di distanza dall'essere cancellata* — ed è
> esattamente la classe del grigio «Crescere sostenibili».

> **La riduzione di un dump di classi si automatizza scartando le UTILITY e tenendo la più
> lunga di quelle che restano.** `main-pills.main-pills-collection-link.obj-wrap` →
> `main-pills-collection-link`; `row.mt-4.mt-sm-6.mb-1.mb-sm-3` → `row` (tutte utility, resta
> il tag); `a.btn.btn-xs.btn-default.btn-link.stretched-link` → `stretched-link`. La regola
> «tieni la più lunga» non è estetica: in questo kit il modificatore è per costruzione più
> lungo della classe base, quindi la lunghezza *è* la specificità. Su 289 nomi distinti la
> mano è servita per dieci.

### ⚠ E il predicato ha cancellato la chiave del ciclo, in silenzio

Un frame di pagina si chiama `slug · Titolo — banda`: contiene un `·`, contiene un `—`, ed è
lungo più di 30 caratteri. Cioè **soddisfa il predicato «nome con una nota»**, e la passata
l'ha troncato allo slug su **29 dei 200 frame** — distruggendo il nome che *è* la chiave del
ciclo per schermata, quella su cui il cancello, `classifica.py` e la tavola STATO si
indirizzano.

> **Il rilevatore non è stata l'impronta: è il CONTEGGIO.** Il gate ha risposto
> `frameTotali: 171` e `n: 43` invece di 200 e 50 — le impronte erano diverse, e da sole si
> sarebbero lette come «qualcosa si è mosso», che manda a cercare una geometria. È il totale
> atteso, la guardia che questo file si è dato dopo aver perso `menu` il 14/08, ad aver detto
> *che cosa* era successo.

> **Il ripristino è stato possibile solo perché la base è in repo.** I nomi veri stanno in
> `scratchpad/ciclo-schermate/grezzo/parti/p*.txt`, colonna 0 + colonna 1 — ricostruiti come
> `«col0» — «col1»` e riappaiati per (capo, larghezza), che è unica dentro un gruppo di quattro
> bande. 29 su 29, e le quattro impronte sono tornate identiche. *Una base derivata tracciata
> non è ridondanza: è l'undo di una passata che non ne ha uno.*

> **E la previsione locale diceva 44 danneggiati, quelli veri erano 29.** Ogni parte
> ricalcolava la lista dei frame con la stessa regex, quindi i frame rinominati nella parte 0
> uscivano dalla lista della parte 1 e **l'interlacciamento si spostava**: quali frame vengano
> colpiti non è deducibile: si misura. Regola generale: **una passata che rinomina non deve
> poter toccare i nodi il cui nome è una chiave** — si escludono per tipo e per posizione
> (i frame di pagina, gli SLOT, i COMPONENT e i COMPONENT_SET), non per fiducia nel predicato.

⚠ Danno collaterale identico e più piccolo: un blocco di documentazione su Action è finito
troncato a `block`, perché la guardia proteggeva `block — COMPONENT · x` e i tre tier fratelli
ma non `block — EXAMPLE / DOC · x`. Ricostruito dal cartiglio, che porta pill e titolo. ⚠ **E un
terzo danno è saltato fuori il 16/09, undici giorni dopo**: i **nove** blocchi della sezione Motion
di Foundations non erano stati troncati ma **svuotati**, cioè rinominati `" "` — un singolo spazio —
e per undici giorni nessun censimento scritto sui nomi ha potuto vederli, timbro della versione
compreso. *Una passata che rinomina lascia difetti che si trovano solo cercando i nomi VUOTI, e
il censimento che li trova non è quello che cerca i nomi sbagliati.* *Una
guardia scritta enumerando i valori noti fallisce sul primo valore nuovo.*

## L'underscore dice «stesso componente, altro contesto» (direttiva utente, 04/09)

Convenzione proposta dall'utente e applicata: `accordion` base ·
**`accordion_posteid-credentials`** specializzazione · `accordion-item` building block ·
`.accordion-indicator` atom. **L'underscore separa la base dal CONTESTO in cui quella base
si specializza; dentro ognuno dei due resta il kebab.** Il tier continua a stare nella pill
del cartiglio e nel primo carattere; l'underscore aggiunge una distinzione che il kebab non
sa esprimere.

⚠ **Come il punto, un `_` come PRIMO carattere esclude dalla library pubblicata** — è la
stessa condizione tecnica, non una convenzione grafica. Nella grammatica l'underscore sta
sempre in mezzo: chi scrivesse `_accordion` credendo di fare stile toglierebbe un
componente dalla libreria senza accorgersene.

> **Il discriminante non è la forma del nome, è il KIT — e i due casi sono
> indistinguibili a occhio.** `card-default-icon` (specializzazione) e `tile-content`
> (pezzo) hanno la stessa identica forma: un nome il cui prefisso proprio è a sua volta una
> famiglia. A separarli è l'**ancora**: una specializzazione condivide la classe base
> **sullo stesso elemento** (`class="panel-cards panel-cards-default panel-cards-default-icon"`,
> cioè classi concatenate col punto nel selettore); un pezzo è un'altra classe o un
> discendente (`.panel-tile .tile-row`, cioè uno spazio nel selettore). Il censimento si
> scrive su quello e non sui nomi: **84 candidati, 14 concatenati → underscore, 70
> discendenti → invariati**.

> **La rinomina non perde la proprietà «il nome è il selettore», perché per una
> specializzazione il nome non era già un selettore singolo**: nel kit quella resa la
> producono **due** classi sullo stesso elemento, quindi `card-default-icon` era comunque
> una compressione. L'underscore la rende leggibile invece di lasciarla implicita.

⚠ **E la metà della regola che si perde scrivendo è la seconda.** Tre nomi su quattordici
sono nati `accordion_posteid_credentials`, `footer_milano_cortina`,
`button-default_on_intro` — con l'underscore *dentro* il contesto, contro la regola che
avevo appena scritto io. `posteid-credentials`, `milano-cortina` e `on-intro` sono **un**
contesto ciascuno, non due livelli; `card-picture_mosaic_stretch` ne ha due davvero, ed è
l'unico con due underscore legittimi. *Quando una regola ha due metà, quella che nessuno
ripete è quella che si dimentica: va scritta come esempio, non come principio.*

> ⚠ **E una riga di tavola fatta di SOLO TESTO è una cache senza sorgente**: non si può
> rigenerare, perché non c'è nessun legame da cui leggere. Sul blocco `Component` di `Radius`
> **due righe su nove** erano stantie e una nominava un token cancellato (`component/main/radius`),
> col valore sbagliato per soprammercato. *Dove non c'è un campione da cui rigenerare, l'unica
> difesa è il join nome-per-nome contro le variabili vive* — lo stesso gate che ha trovato gli
> undici `// component=` stantii.
> ⚠ **E una DESCRIZIONE è il caso estremo: una cache che non si rigenera, quindi non diverge —
> resta sbagliata.** Su `cart-promo` (Image assets) la descrizione era il copia-incolla di quella di
> `ico-generic-sim`: file, misura e consumatori tutti di un altro asset. Nessun cancello di geometria
> poteva vederla (nodo giusto, immagine giusta, misure giuste) e nessun censimento sui valori nemmeno:
> a essere falsa era la **prosa**. L'ha trovata l'unica cosa che la legge, cioè riscriverla. *Il
> correttivo non è un gate: è che quando si sostituisce una prosa, l'errore trovato si annota
> nell'archivio accanto al testo vecchio, perché è il solo posto in cui il prossimo giro lo ritrova.*

> ⚠⚠ **E il rilevatore esiste, costa una chiamata e trova la classe intera: il join fra descrizioni
> IDENTICHE e valori DIVERSI.** Sulle 1087 variabili (19/09) ha risposto **19 gruppi**, di cui 13
> voci con un **numero falso nella prosa** — le sei `spacing/margin/*` dichiaravano tutte «8px» e
> tutte «è l'unico margin tokenizzato» su una scala di sei gradini (4·8·16·24·32·40), le quattro
> `spacing/padding/{extralarge,2xlarge,3xlarge,4xlarge}` dichiaravano tutte «32px» valendo
> 32·40·48·64, le tre `size/icon/*` dichiaravano tutte «= 1.5rem = 24px» valendo 24·32·48. Il testo
> era vero quando la famiglia aveva **un** membro, ed è stato copiato sui fratelli nati dopo.
> ⚠ Il predicato va qualificato, o accusa la popolazione sana: una descrizione identica su valori
> diversi è un difetto **solo se dice qualcosa del valore** — le 108 primitive che condividono «valore
> grezzo della scala, non legarlo su un nodo» parlano del tier, non del numero, e sono giuste.
> *Da cui il correttivo che chiude la classe: una descrizione non ripete i numeri che il pannello
> mostra già.* Sulle variabili quel principio toglie tre cache in un colpo — il valore risolto, la
> catena di alias e l'elenco degli ambiti — e la media è scesa da oltre 400 a 215 caratteri.

> ⚠ **La stessa classe, in forma di copia moltiplicata**: le 24 descrizioni di
> `tech/grid/width/{container,content}/col-*` portavano **2 400 caratteri identici a testa, 61 kb**, e
> dichiaravano ancora «a sm la base in file è 743, e il vero è 744» — lo stato del file **prima della
> ribasatura del 01/08**, che questo stesso file documenta due sezioni più sopra. Una prosa duplicata
> non invecchia in un posto: invecchia in ventiquattro.


> ⚠ **E il COLORE di una tavola è un vocabolario: riusarlo su un'altra tassonomia fa mentire la
> tavola.** La palette di documentazione ha una famiglia per ogni tier di COMPONENTE
> (`tier/{public,internal,atom,structure,content,documentation}/{surface,border,pill,label}`), quindi una
> card verde dice «questo è un COMPONENT» anche su una tavola che parla d'altro. Costruendo la
> sezione `Tokens` (18/09) clonando `Tassonomia`, le sei card hanno portato i sei colori dei tier
> dei componenti sopra i tre tier dei TOKEN: neutralizzate su `tier/lane/{surface,border}`. *È la
> classe «il valore giusto sul carrier sbagliato» applicata al colore di una tavola — e a vederla
> non è stata l'API, è stato lo screenshot.*

> **Una tavola che documenta i nomi è una cache dei nomi, e diverge a ogni rinomina — e la
> VETRINA di un componente lo è quanto una tavola.** La `sample tray` di `.grid-column` scrive il
> token nel **nome del frame** e nel **testo dell'etichetta**: due cache per otto varianti, e il
> 12/09 tre voci su otto erano stantie — una da chissà quando, che dichiarava un token
> (`tech/grid/wrap/xs-1-sm-2`) mai esistito. *Non si correggono a mano: si **rigenerano dal
> legame**, leggendo `boundVariables` e ricostruendo la stringa, così non possono divergere di
> nuovo senza che qualcuno tocchi il legame.* Una correzione mirata trova i difetti che stai
> cercando; una rigenerata dalla fonte trova anche quelli che non sapevi — a costo identico. La
> sezione Tassonomia di Foundations citava `building-block-button-default` e
> `building-block-table-row-cap` — il prefisso `building-block-` non esiste più nei nomi
> dei set — e teneva fra le «eccezioni dichiarate» il `.layout/` che il 03/09 era stato
> sciolto. Nessuno dei tre produceva un difetto di resa: producevano un lettore che cerca
> un set col nome sbagliato. Corretti nello stesso giro, e al posto di `.layout/` ci sta
> ora il vincolo dell'underscore in testa.

**Cancello**: quattro impronte identiche al baseline (3722701944 · 3799039282 · 3548158092 ·
3036692565), 200 frame, zero sbordi; `npx tsc --noEmit` pulito; i due gate Code Connect a
**349 template confrontati** e **189 enum**, zero drift. *Un cambio di vocabolario si
verifica dal fatto che NON muove niente* — e i 17 template allineati con una passata che
ordina le chiavi **per lunghezza decrescente**, altrimenti `card-picture-mosaic` si mangia
`card-picture-mosaic-stretch`.

I quindici (`abstract_my-poste` si è aggiunto il 12/09): `accordion_posteid-credentials` · `box-summary_account` ·
`button-default_on-color` · `card-bg-config-01_stretch` · `card-default_call` ·
`card-default_icon` · `card-default_news` · `card-detailed-bg_stretch` ·
`card-picture_mosaic` · `card-picture_mosaic_stretch` · `card-picture_stretch` ·
`card-reactive_icon` · `footer_co-branding` · `media_wizard` · `abstract_my-poste`.

## Quando serve davvero una variabile, una variante, un nome (06/09) — la regola

Direttiva dell'utente: *«abbiamo messo davvero tante, troppe variabili, anche con valori
letterali fin troppo puntuali. Definiamo quando serve davvero una variabile.»* La regola
esisteva gia' — in **otto formulazioni sparse** fra questo file e cinque diari — e due si
contraddicevano. Questa sezione le sostituisce tutte; misure del giro in
[`scratchpad/pulizia-token-06-09.md`](scratchpad/pulizia-token-06-09.md).

### 1. Un valore merita una variabile se **almeno una** e' vera

| | criterio | perche' e' insostituibile |
|---|---|---|
| 1 | **cambia col contesto** (breakpoint o tema) | e' l'unico carrier Figma per «cambia col contesto»: nessuna relazione di layout lo esprime |
| 2 | **ha ≥2 consumatori che devono restare d'accordo** | e' una *decisione condivisa*, non una misura locale |
| 3 | **e' un gradino di una scala dichiarata** | una scala si tiene intera: e' documentazione, e vale **anche a zero consumatori** |
| 4 | **e' l'unico modo di esprimere quel fatto** (colore, opacita', presenza) | non esiste un `FILL` del colore |

### 2. E **non** lo merita quando

- **una relazione di layout lo produce da se'** — `FILL`/`HUG`, `itemSpacing`,
  allineamento. ⚠ Ma il predicato va misurato sul **genitore**, non sul nodo: v. §5;
- ha **un consumatore solo, e' costante e non appartiene a una scala** → e' una misura
  locale, e sta sul nodo — **il nome porta l'elemento, la ragione sta nella descrizione del
  set** (direttiva del 04/09). ⚠ Ma «un consumatore solo» ha DUE eccezioni che il predicato
  ingenuo non vede, e insieme valgono 71 casi su 74: v. §2-bis;
- **non ha un'ancora** e prenderebbe il nome di una scala a cui non appartiene: chiamarlo
  `spacing/…` rende **falsa** la sua ancora (precedenti: il `10` dell'accordion, il `+16`
  di `card-picture`, la tipografia del cookie banner, i `#EEDC00` di TG Poste);
- e' **arredo di Figma o materiale incollato** (il fill di default di un rettangolo, una
  palette di terze parti): quello non deve avere un token, mai.

### 2-bis. «Un consumatore solo» conta anche il CAMPIONE e la CATENA

Il predicato «mono-consumatore + costante» sembra la fetta automatica del giro e non lo e':
sul file di oggi ne accusa **74**, e i candidati veri sono **due**. A ridurli sono due
popolazioni legittime che quel predicato non distingue.

- **Un gradino di scala documentato ha per costruzione un consumatore: il suo campione in
  tavola.** Su 74, ventuno sono `motion/duration/*`, cinque `motion/easing/*`, otto
  `effect/drop-shadow/*`, cinque `spacing/*`, undici `typography/*`, e il loro unico
  consumatore e' il nodo che li mostra su Foundations. Il criterio §1.3 vince: *una scala si
  tiene intera*, e documentarla non la rende una misura locale.
- **Un token che ALIASA un semantico non e' una misura locale: e' un consumo della catena.**
  `component/accordion/pills-gap` ha un consumatore, e' costante ai quattro modi e sembra il
  caso da sciogliere — ma il suo valore e' `→ spacing/padding/lg → spacing/3`. Sostituirlo con
  un letterale **romperebbe la catena di tier**, cioe' farebbe l'opposto di una pulizia. Il
  candidato e' un mono-consumatore che porta un **letterale**, mai un alias.

> **Il predicato onesto e' «mono-consumatore, costante, LETTERALE, e non un gradino di
> scala».** Con gli altri tre termini restano due token su 1039, ed erano tutti e due gia'
> dichiarati o difettosi — nessuna sostituzione da fare. *Un censimento serve tanto a dire
> dove lavorare quanto a dire dove non lavorare, e qui il numero che decide non e' 74: e' 2.*

### 3. Il predicato dei morsetti ha TRE termini, non uno

Questa e' la contraddizione che il giro ha sciolto. Un morsetto (`min`/`maxWidth`,
`min`/`maxHeight`) si toglie solo se **tutti e tre**:

1. **inerte sulla main** — il nodo e' `FIXED`, quindi il morsetto non decide niente;
2. **inerte su ogni istanza viva** — *un morsetto inerte dentro il main puo' mordere su
   un'istanza dove il contenuto e' diverso*;
3. **senza ancora nel kit** — *non si toglie perche' e' inerte: si toglie perche' non ha
   un'ancora*. Un `maxWidth` che oggi non morde puo' essere il cap che il kit dichiara.

> **«Morde» ordina il lavoro, non lo autorizza.** Il primo termine dice **da dove
> cominciare**; sono il secondo e il terzo a dire se si tocca. Le due frasi che
> sembravano in conflitto rispondevano a due domande diverse, ed erano vere tutt'e due.

### 4. La variante e' l'ULTIMO carrier

| la differenza e' | carrier | |
|---|---|---|
| un valore deciso dal **contesto** (breakpoint, tema) | **variabile per modo** | si scrive una volta e vale ovunque |
| un valore deciso **per istanza** (`Size`, `State`, `Type`) | **la variante, e non c'e' alternativa** | Figma non sceglie una variabile per istanza |
| il **contenuto** | slot | rimuove la property che governava quel contenuto |
| la **struttura** | variante | |

> ⚠ **E il carrier fedele al KIT e quello fedele al MODELLO non sono sempre lo stesso: a
> decidere è chi porta GIÀ quella distinzione in Figma** (17/09). L'ombra del dialogo nel kit
> cambia con una media query — soglia misurata fra 767 e 768 — quindi il carrier fedele sarebbe
> una variabile per modo, che è stata costruita e **disfatta nello stesso giro**: il set `modal`
> ha già un asse `breakpoint` e le due ombre (`0 3 9` a xs, `0 5 15` da sm) sono distribuite
> correttamente su quello. Un token per modo risolverebbe sulla banda del frame che ospita
> l'istanza, quindi su un frame lg la variante xs renderebbe l'ombra di lg. *Su `panel` la banda
> non era da nessuna parte e il collasso a variabile per modo era giusto; su `modal` la banda È
> la variante, e ci si appoggia.*

> ⚠⚠ **Il pin della main SI STAMPA sull'istanza NUOVA, e quelle già vive non lo seguono** (misurato il
> 24/09 con istanze usa-e-getta): la variante `md` di `abstract-default`, pinnata `md`, istanziata in una
> cornice xs e in una lg risolve **md** in tutte e due; le 354 istanze di `panel` già sulle bande, con la
> main pinnata `lg`, risolvono invece la banda del frame. Quindi un pin di **presentazione** sulla main
> (quello che serve solo a far vedere la tavola) finisce addosso a chiunque componga da lì in poi: va sul
> **contenitore padre** (`sample tray`, `campione`), direttiva dell'utente del 24/09. Il pin **coerente
> con l'asse** della variante (`breakpoint=md` → `md`) invece resta ⚠ **tranne sulla variante PIÙ ALTA quando il set non
> ha tutte le bande** (25/09): `md` di un set senza `lg` serve anche lg, e il suo pin si stampava sulle istanze lg —
> 19 varianti in 7 set; il pin di anteprima di quella variante va sul **set**, e le istanze nuove risolvono la cornice.
> Negli altri casi il pin coerente resta, perché è ciò che rende la variante uguale a
> sé stessa ovunque la si trascini. *La frase che stava qui — «un'istanza NON eredita i modi espliciti
> della propria variante» — descriveva le istanze vecchie di `panel` ed era falsa come regola.* Da qui in
> giù vale per le istanze **senza** pin: Ne discende il predicato che dice se un
> asse `breakpoint` porta ancora qualcosa: si cercano le istanze la cui banda **discorda** dal
> frame e si legge il valore **risolto** lì. Su `panel` erano otto, e rendevano tutte il valore
> della banda giusta — l'asse portava la sola larghezza di anteprima, e venti varianti sono
> diventate cinque a cancello identico. *Affiancare le varianti fa vedere `16/24/24/24` e sembra
> che a dirlo sia l'asse: a dirlo è il carrier, e la variante lo sta solo accompagnando.*

> ⚠⚠ **«Identiche salvo la larghezza» va provato su TUTTI i campi di layout, altezze comprese** (25/09, RESIDUI §121):
> un confronto su struttura, token, testi e allineamenti ha dato per gemelle coppie che differivano per un'altezza
> `FIXED` (il pavimento dell'equalizzazione), un `minHeight`, un `maxHeight` di troncamento, un peso di crescita o un
> `minWidth`/`maxWidth` legato — e fonderle ha mosso quattro bande. E lo `swapComponent` fra due varianti perde gli
> override chiavati sugli id dei figli (testi) e **parcheggia** il contenuto degli slot se le property slot differiscono:
> si trasferiscono property, testi e visibilità per posizione, e si verifica la firma in una chiamata pulita.

> ⚠ **E una coppia di varianti identiche non autorizza un collasso: il collasso è
> dell'ASSE, non della coppia.** Se `md == lg` in **tre gruppi su sei**, collassare dà cinque
> valori d'asse dove il kit ha quattro bande — un modello peggiore di quello che stavi
> correggendo. *Prima di collassare, chiedi se le sorelle dello stesso asse sono identiche
> allo stesso modo*: il precedente che si è tentati di citare (`abstract-search`, quattro
> varianti identiche su quattro) è l'altro caso.

> ⚠ **E il gruppo su cui si confronta è quello ottenuto tenendo fissi TUTTI gli altri assi.**
> Su `hero-intro` avevo letto tre righe sospette come «gruppi di una variante, niente da
> confrontare»: erano i gruppi dell'asse `columns`, mentre quelli del `breakpoint` — a
> `concept` e `columns` fissi — hanno **quattro bande ciascuno**. Avevo contato i gruppi di un
> asse e concluso sull'altro. *Raggruppare sull'asse sbagliato non produce un numero sbagliato:
> produce un insieme vuoto, e un insieme vuoto si legge come «niente da fare».*

> **Una property opzionale che il kit non esercita MAI è un secondo carrier per una scelta
> che il kit fa altrove.** L'heading di fascia non compare in **nessuna** delle 68 fasce
> semplici e sta invece sulle `.content-multiwrap`, che hanno il proprio componente:
> offrirlo dentro la ricetta della pillola avrebbe messo lì metà di un'altra fascia. ⚠ E il
> confine è leggibile senza il kit — le fasce che l'heading ce l'hanno portano un fondo,
> le altre no.

⚠ **Il predicato «firma strutturale identica» NON autorizza un collasso**, ed e' gia' stato
smentito da questo file: su `card-bg-default` due varianti differivano solo per la
larghezza, e la larghezza **era** il modello. Sul file di oggi quel predicato accusa **555
varianti su 990** — cioe' descrive se' stesso. Quello onesto guarda l'asse `breakpoint` e
chiede se la struttura cambia: **50 set, 307 varianti, 36 con struttura davvero diversa** — e
i **12 sospetti** che restano, misurati uno per uno, sono giustificati **tutti e dodici**
(§«L'asse `breakpoint` sospetto», in coda a questo file).

### 5. La misura che smentisce l'intuizione, e va conosciuta prima di ripeterla

Sembra che mezzo file possa passare a `FILL`: **547 `width` sono legate a una variabile**, e
169 valgono esattamente lo spazio del genitore. **Ne sparisce UNA.**

| genitore | n | |
|---|---:|---|
| `HUG` | 207 | e' la figlia a dettare: il legame e' **necessario** |
| `FIXED` **nudo** | **168** | il genitore quella larghezza non la determina da se': togliere la variabile la **sposterebbe su un letterale** |
| `FILL` o legato | **1** | l'unica che si scioglie davvero |

> **Una variabile si toglie solo se qualcun altro porta gia' quel valore per una ragione
> propria.** Se il genitore e' `FIXED` nudo, `FILL` sul figlio non elimina la decisione: la
> trasloca su un nodo che la dichiara peggio. *Prima di sostituire un carrier, chiedi chi
> porterebbe il valore dopo — se la risposta e' «nessuno», non e' una semplificazione.*

### 6. Il vocabolario: tre nomi che devono coincidere

**Il nome del token = il nome del componente Figma = la classe del kit.**

- il **tier** si scrive nel nome solo dove la collection non lo dice gia': in `Component`
  **senza** prefisso `component/` — la collection lo dichiara — e in `Responsive` **con**,
  perche' li' la collection dichiara un *asse* e non un tier;
- una famiglia `component/<X>` deve corrispondere a un **component set esistente**;
- **una forma sola per famiglia**: `main-pills` oppure `main/pills`, mai tutte e due.

⚠ **E la seconda meta' della regola: quando il set NON c'e', il nome deve corrispondere a
una CLASSE del kit o a un ruolo dichiarato.** Applicata alle 336 variabili di componente,
198 hanno un set omonimo e 138 no, in 24 famiglie — di cui **17 sono classi base del kit**
(`.box-frame`, `.panel-cards`, `.progress`, `.login-content`…), **3 sono ruoli trasversali a
piu' set** (`button`, `section`, `search-filter`) e **3 erano il difetto**: `message` dove il
set e' `box-message-*` e la classe `.box-messages`, `summary` dove sono `box-summary` e
`.box-summary`, `chip` dove il set e' `button-group-chip`. ⚠ Il predicato «primo segmento =
nome di un set» e' **troppo stretto** e accusa 16 famiglie sane: `button/group/margin` sta
sotto `button-default`, quindi si prende il **prefisso piu' lungo** che corrisponde a un set.

> **Un nome inventato non si riconosce dal suono, si riconosce grep-pando il kit.**
> `component/pricing/price-unit` e `price-cent` erano il nome piu' plausibile del file — e
> nel kit `price-unit` e `price-cent` **compaiono zero volte**: le classi sono `.price-value`
> e `.price-supvalue`. La stessa ricerca ha promosso `login`, che sembrava un nome di pagina
> come `cerca`, e invece e' `.login-content`.

### 7. ⚠ Tre letture concordi non provano che una geometria sia FRESCA — e nemmeno il kit la arbitra

`height`, `absoluteBoundingBox` e `absoluteRenderBounds` sono tutti e tre derivati dalla
**stessa** scatola: su un nodo non ricalcolato concordano fra loro sul valore vecchio, e la
loro concordanza si legge come una prova. Il 06/09 il cancello ha accusato **+44 su una riga**
(`ui-elements-form lg`) durante un giro di pulizia delle variabili che quella pagina non
poteva raggiungere.

⚠ **La prima stesura di questo paragrafo, scritta la mattina dello stesso giorno, era
sbagliata in tutte e due le sue conclusioni.** Diceva che il rilevatore e' ricalcolare il
sottoalbero del nodo sospetto invece del frame, e che a decidere il verso e' *quale dei due
valori combacia col kit*. La misura ha smentito l'una e l'altra:

- **il ricalcolo non scioglie niente, per quanto lo si faccia bene.** Camminata completa del
  frame **foglie per prime** (5100 nodi, radice per ultima) piu' rilettura in chiamata pulita:
  il valore resta. Non era una scatola stantia;
- **il kit combaciava col valore SBAGLIATO.** L'inchiostro della stringa su una riga sola e'
  **715** e la scatola Figma gliene da' **714**: a quella larghezza le due righe sono
  *forzate*, quindi il valore che combaciava col kit non e' un valore che il modello attuale
  possa produrre. Il difetto era del modello — v. `RESIDUI.md` §54.

> **Il criterio «quale dei due combacia col kit» vale finche' il modello e' giusto, ed e'
> proprio quando NON lo e' che serve.** Se un difetto di modello sposta una scatola sopra una
> soglia di riflusso, il valore *vecchio* e' quello che combacia col kit — per coincidenza
> della soglia, non per correttezza. Da qui il ping-pong: nella storia del baseline quel ±44
> va e viene da tre commit, e tre giri ne hanno scritto **tre diagnosi**, ognuna con la
> propria aritmetica che tornava.

**Il rilevatore che chiude e' una prova STRUTTURALE, indipendente dalla cache di layout.**
Qui: misurare l'inchiostro della stringa su una riga (`textAutoResize = 'WIDTH_AND_HEIGHT'`
su un clone usa-e-getta) e confrontarlo con la larghezza della scatola. Se l'inchiostro non ci
sta, le due righe non sono un'opinione. La stessa forma vale per ogni difetto di soglia:
*non chiedere quale numero e' fresco, chiedi quale numero il modello puo' produrre.*

> ⚠ **E un clone appena creato e' LUI la scatola non ricalcolata.** I due box clonati su una
> page rendevano i valori del kit e sembravano la prova che il posto era stantio: il clone era
> **internamente incoerente** — un `txt` alto 32 con dentro un TEXT alto 48. *La firma di una
> scatola non ricalcolata non e' il numero che ti aspetti: e' un genitore `HUG` piu' corto del
> figlio che contiene*, e va cercata prima di credere a un clone.

> **Cancellare uno stile non cambia nessun valore, ma forza la ri-risoluzione della tipografia
> su tutto il file — e un relayout puo' sciogliere una scatola ferma da giri.** Una riga che si
> muove dopo una cancellazione a zero consumatori non e' per forza causata da quella
> cancellazione: si escludono i legami del nodo (qui sei, tutti vivi) e poi si cerca la causa
> nel modello. *Il sospettato ovvio e' l'ultima scrittura; il colpevole e' spesso il primo
> ricalcolo che quella scrittura ha innescato.*

> **Una scatola dimensionata al pixel sul proprio inchiostro non e' un residuo: e' un
> interruttore.** Il difetto di modello (12px) c'era a tutte e quattro le bande e produceva un
> numero solo dove la soglia cadeva in mezzo — sm e lg si', xs e md no. *Un difetto che salta
> due bande su quattro non e' meta' difetto: e' un difetto intero con due testimoni.*

### 8. Dove vive una famiglia, e chi decide la sua page

**Il conteggio che separa una fascia da un pezzo è quello degli OSPITI — chi la istanzia —
non quello delle istanze in pagina.** Un set istanziato solo dalle pagine è una fascia; uno
istanziato da un altro COMPONENT è un pezzo, e **la casa gliela dà l'ospite**.

- ⚠ **L'ospite va risolto al COMPONENT_SET genitore**: dentro un set, `c.name` è il nome
  della **variante** (`breakpoint=xs, recommended=no`), quindi un censimento che si ferma al
  COMPONENT risponde con stringhe che non sono nomi di famiglia e nessuna riga si abbina.
- ⚠ **Un set che risulta senza ospiti può averne uno che il censimento non sa vedere: lo
  SWAP.** Un censimento degli ospiti legge le **main**, quindi un override di `mainComponent`
  gli è invisibile per costruzione — e la conclusione ingenua («nessuno lo usa, è una fascia»)
  è esattamente rovesciata.
- **Una famiglia trasversale non appartiene alla maggioranza dei suoi ospiti.** Con ospiti su
  due page diverse, assegnarla al gruppo più numeroso è una **scelta travestita da misura**:
  la terza uscita è una sezione sua. *Quando due candidati hanno lo stesso diritto, la
  risposta non è scegliere il più forte — è che la cosa non appartiene a nessuno dei due.*
- ⚠ **Un giro di spostamento si verifica interrogando i NODI, non rileggendo la nota che lo
  dichiara.** Di tre blocchi destinati a una page ne era stato mosso **uno**, e questo file li
  dava per spostati tutti e tre: il residuo si è visto solo leggendo il tier dei quindici
  blocchi della page.
- **La famiglia si sposta intera o non si sposta**, e si sposta il **blocco** col suo
  cartiglio (l'id del COMPONENT non cambia, quindi nessuna istanza se ne accorge). ⚠ Il
  **tier** è una proprietà del componente, la **page** è la tassonomia della famiglia: un
  componente può stare fuori dalla page del proprio tier senza che sia un'incoerenza — e va
  scritto, o la prossima passata lo «uniforma».
- ⚠ **Un blocco spostato in una sezione più stretta non si rompe: sborda.** La sezione si
  allarga dello sbordo **esatto** e la fila si ricolloca subito, perché allargare una sezione
  sposta tutto ciò che le sta a destra. E `layoutAlign: 'STRETCH'` viene **reinterpretato**
  quando cambia il `layoutMode` del genitore (da «stirati in altezza» a «FILL orizzontale»):
  a dire che nessun pixel di prodotto si è mosso è la **firma dei set dentro**, non l'altezza
  del blocco.

> **Un catalogo che tiene un'istanza per scheda non è una vetrina: è il CONTATORE della
> migrazione.** Il `mainComponent` di ognuna dice se quella voce è già su una ricetta
> dedicata o è ancora una composizione — e si legge in una chiamata. *Il componente dedicato
> e la composizione documentata non sono due convenzioni in concorrenza: sono il prima e il
> dopo della stessa migrazione, e a distinguerli non è guardare meglio ma aprire il
> catalogo.*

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

> **E la prova che avevo scritto qui non teneva — due volte, e la seconda contro la
> correzione della prima.** Avevo messo `git merge-base --is-ancestor <head> origin/main`:
> vale solo se il merge e' un **merge commit**. Su un **squash merge** l'SHA cambia — PR #29
> e' su main come `5ceafb6 … (#29)`, non come il mio `8d722e4` — e l'antenato risponde «non
> merged» su un PR merged. Ho quindi scritto qui `grep '(#29)'`, cioe' il **numero del PR nel
> log di main**: ed e' single-mode anche quello, nel verso opposto. Un merge commit ha per
> oggetto `Merge pull request #77 from …`, **senza parentesi**, quindi su PR #77 quel grep
> risponde **0**. Su questa main convivono i due modi — **14 merge commit e 28 squash** su 42
> PR merged — cioe' una prova scritta contro uno dei due sbaglia su un terzo del repo.
>
> ⚠⚠ **E i modi sono TRE, non due: la terza volta l'ha pagata il PR #91** (24/09). La riga qui
> sopra diceva «il predicato che regge tutti e due», e su #91 — mergiato davvero — risponde
> **zero**. Il merge e' scritto a mano: `Merge #91 (Composizione, abstract-funnel, descrizioni)
> nel ramo, conflitti risolti`. Non ha le parentesi attorno al numero, quindi `\(#N\)` non
> aggancia; non dice «pull request», quindi l'altro ramo nemmeno. Contate su questa main (689
> commit): **25 squash, 24 `Merge pull request`, 8 scritti a mano** — la regex ne copre 49 su
> 57, e gli otto che perde sono tutti della forma che nessuno aveva censito.
>
> Il predicato che regge tutti e tre, e che non prende `#770` per `#77`, non prova a leggere la
> FRASE: guarda solo il numero col suo confine.
> ```
> git log origin/main --oneline | grep -E '#N([^0-9]|$)'
> ```
> ⚠ E l'ancestry non e' il rimedio: `git merge-base --is-ancestor` regge i 32 merge commit
> (standard e a mano, che l'SHA lo conservano) e cade sui 25 squash — cioe' i due controlli si
> coprono a vicenda ma **nessuno dei due da solo**, e la loro unione (`ancestry OPPURE il grep
> sul numero`) e' la sola forma completa. La prova che ha chiuso #91 era pero' la terza:
> l'evento webhook `pull_request.closed` con `outcome: merged`, che non legge ne' SHA ne' testo
> e **non dipende dalla strategia**. *Una prova scritta contro i modi che hai visto vale finche'
> non ne compare un altro, e la correzione di una prova incompleta puo' essere un'altra prova
> incompleta: il controllo che le separa non e' verificare la nuova sul caso che aveva rotto la
> vecchia — e' contare la popolazione di OGNI forma, e accorgersi che la somma non torna.*
> Qui 25 + 24 = 49 su 57 PR mergiati, e quel buco di otto era leggibile senza aspettare #91.
