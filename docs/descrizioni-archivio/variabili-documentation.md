# Archivio descrizioni — variabili, collection `.Documentation` (143)

Il testo tecnico che stava nelle descrizioni prima della riscrittura del 19/09. `.Documentation` è
privata — il punto in testa al nome la esclude dalla libreria — e contiene l’**arredo**: i colori,
le misure e la tipografia con cui sono fatte le tavole di questo file, non i componenti. Una
fotografia: non si aggiorna.

## I contrasti misurati

Le decisioni di accessibilità dell’arredo stavano nelle descrizioni, ed erano l’unica cosa
irrecuperabile senza ri-misurare:

- **`ink/strong`** — è il colore del testo del kit (`core.css:138-142`): «fra i quattro quasi-neri
  che convivevano nella corsia doc — #000000, #1a1c1e, #1f1f1f, #333333 — è l’unico che porta un
  significato. Gli altri tre non erano una scelta: #000000 è il default di Figma».
- **`ink/muted`** — «6,9 su bianco, 6,4 sulle tre superfici dei tier: un livello sotto ink/strong e
  sopra ink/faint, che è la gerarchia che le tavole di Foundations usano davvero».
- **`ink/faint`** — «5,2 su bianco, 4,8 sulle tre superfici dei tier: passa 4,5 ovunque, ed è il
  gradino più chiaro che lo faccia. ⚠ #737373, che la generazione più recente dell’arredo usava,
  rende 4,39 su #f2f8ff: SOTTO soglia per un testo da 16px».
- **`accent/info`** — «⚠ ERANO SETTE BLU per lo stesso ruolo: #3366cc, #3b5bdb, #1d4ed8, #3373d9,
  #2762ca, #0f52e0, #3f51b5. Vale #0f52e0, il più scuro fra quelli in uso su testo piccolo: 6,24 su
  bianco».
- **`accent/warning`** — «⚠ ERANO TRE AMBRE: #994000, #ae5700, #99591a. Vale #994000: 6,78».
- **`accent/notice`** 5,80 su bianco · **`accent/success`** 5,17.
- **Le quattro bande** — tinta e saturazione invariate, «luminosità abbassata al primo valore che
  regge 4,5 sul fondo peggiore: vale sia come testo sia come fondo di un badge con testo bianco».
  I valori di prima e il loro contrasto: xs #407AF5 = 3,53 · sm #29B58C = 2,32 · md #F2A129 = 1,89
  («il più basso della famiglia») · lg #E04757 = 3,60.
- **`tier/atom/pill`** «contrasto 6,49 col bianco dell’etichetta, il più alto dei quattro livelli» ·
  **`tier/structure/pill`** 5,45 · **`overlay/margin/badge`** 6,6 · **`overlay/padding/badge`** 6,1.

## I tre testi che valgono lo stesso, e perché

`text/default`, `text/strong` e `text/heading` risolvono tutti a `ink/strong`: «a distinguerli è il
RUOLO, non il valore, e il valore è uguale perché i tre quasi-neri che convivevano sono stati
collassati sull’unico che ha un significato». I valori di prima: `text/default` #000000 («il
default di Figma: nessuno l’aveva scelto»), `text/heading` #333333, `text/strong` #1f1f1f («a un
gradino da #1a1c1e e indistinguibile: due quasi-neri per lo stesso ruolo»). E `text/muted` valeva
#000000, «che è il contrario di muted: il ruolo diceva una cosa e il valore un’altra».
Popolazioni misurate: `text/row-label` 534 nodi («la più grande della corsia»), `text/caption` 235,
`text/eyebrow` 133, `text/muted` 13, `text/on-swatch` 8.

## I tier, la presentazione e le due forme

«PRESENTAZIONE A CARTIGLIO (Card, Containment, Action, Section): il colore codifica il livello.
L’altra presentazione, a corsia (Data display, Feedback), è neutra e usa `tier/lane/*`.» Le
definizioni dei sei livelli, come stavano scritte: **public** «la libreria lo espone e i consumatori
lo istanziano» · **internal** «building block, componibile ma non un punto d’ingresso» · **atom**
«elemento ripetibile che vive nella struttura interna dei componenti. L’utente non lo usa mai
direttamente, quindi la libreria NON lo pubblica (il prefisso . lo esclude)» · **structure** «il
guscio che DÀ FORMA alla pagina — il body, i blocchi main > .content, i wrap, la riga e la colonna
della griglia, lo sfondo» · **content** «il componente modella un blocco main > .content delle
pagine di esempio — il guscio completo con lo SLOT dove la pagina autora ciò che le serve» ·
**example** «materiale che mostra, non materiale che si usa».

Gli hue, e la ragione per cui sono quelli: verde public, viola internal, grigio atom, arancio
example, teal structure («scelto perché i quattro hue già in uso sono presi»), magenta content
(«sesto hue, scelto perché i cinque già in uso sono tutti occupati»). E il bordo: «bordo del
cartiglio e filo sotto la testata sono lo STESSO valore — il filo è la continuazione del bordo, e
tenerli separati li ha già fatti divergere: un blocco interno di Containment portava il filo
pubblico».

**La ricetta del cartiglio**, che stava ripetuta su più voci: «block padding-inline 32 · header
padding 16/24 gap 12 · body padding-block 24 gap 24 · tray padding 16 gap 16». ⚠ E il verbale del
03/09: «prima convivevano due carrier per lo stesso ruolo — `tier/gap/public` (31 consumatori) e
`content/gap` (11)», e `tier/caption/header-padding-inline` era legato a `tier/padding/public`,
«valore giusto (24) e ruolo sbagliato, su cartigli di ogni livello». Su `tier/caption/tray-padding`:
«sei sample tray su 211 hanno padding orizzontale 0 di proposito (campione a filo) e restano
letterali».

## I diagrammi e gli overlay

Il criterio che li governa era scritto voce per voce: **il valore non è una scelta, è quello che la
legenda del blocco dichiara**. `diagram/column` («Colonna» su Breakpoint & Griglia e «Contenuto» su
Push & Offset), `diagram/column-empty` («Offset (colonne vuote)» — «su Content Recipes lo stesso
ruolo portava #e5e7eb, che è della palette di Tailwind»), `diagram/gutter`, `diagram/margin` («nove
consumatori, tutti in quel blocco: è l’unico che disegna i margini»). E le incoerenze fra fratelli
trovate il 17/09: la scatola LG di Breakpoint & Griglia «aveva un bordo BLU a 1,5px (#2E73FA) che
nessun cancello numerico poteva vedere»; la pastiglia LG portava #DBEAFE invece di #EEF2FF; i due
pannelli «Demo» portavano #EBEBEB, «un valore a un livello di distanza per lo stesso ruolo, che è la
firma della regola d’igiene §6».

`diagram/curve` è «l’inchiostro dei 255 campioni delle sei curve di easing su Motion, che devono
restare d’accordo fra loro perché sono lo stesso grafico ripetuto sei volte».
`diagram/track` — «su Larghezza Contenuto ogni riga col-N è uno Spacer a piena larghezza (la pista)
con dentro uno Spacer legato all’accento della banda (la barra): due nodi annidati, due ruoli».

Gli overlay di misura seguono «la convenzione dei dev tools: azzurro il margine, rosa il padding», e
il contorno delle scatole è teal «per non confondersi col blu dei margini né col rosa dei padding».
Due note di API: `overlay/column/base` «esiste perché COMPOSE_COLOR rifiuta un colore letterale come
primo argomento: la base di un colore traslucido deve essere un alias»; e in `overlay/column/fill`
«l’alfa sta DENTRO la variabile e non sul paint, perché `setBoundVariableForPaint` restituisce un
paint nuovo che perde i campi non-colore».

## Le voci con una ragione propria

- **`section/gap`** — «Gutter fra due sezioni della page: 80. NON ha un portatore — Figma non lega
  la distanza fra due SECTION — quindi resta zero legami per costruzione: è la forma scritta di una
  convenzione, e il cancello di igiene la verifica misurando le x delle sezioni. Non cancellare.»
- **`section/color/border/card`** — «Popolazione misurata il 17/09: 15 nodi, tutti su Motion, zero
  altrove. Valore #E5E7EB, che nessun altro token del file porta.»
- **`meta/document-version`** vs **`-complete`** — «Figma lega il contenuto INTERO di un TEXT, non
  un frammento, quindi la stringa completa sta nella seconda: sono due campi, non uno.»
- **`sample/border`** — «Il tratteggio dice dove il campione comincia e finisce anche quando il
  componente è bianco su sample tray bianco, ed è la convenzione che distingue un confine di
  documentazione da un bordo di prodotto.»
- **`sample/surface`** — aliasa `color/display/surface/page` = #FDFDFD, il fondo che il kit dà al
  `body`: «il piano d’appoggio della documentazione imita la pagina su cui il componente vive
  davvero».
- **`divider/color/{row,group,rule,status}`** — quattro filetti distinti dal RUOLO e non dal valore:
  «a dirlo non è il valore ma i vicini». Il filetto di gruppo «è fiancheggiato da uno Spacer per
  parte, mentre quello di riga sta fra due voci di contenuto» — 25 consumatori nelle due tabelle di
  Typography. E «prima della misura del 16/09 i 35 filetti di Foundations…» (la coda del verbale non
  era conservata).
- **`swatch/{backdrop,border}`** — «DECISIONE DICHIARATA (18/09): sulla tavola convivono DUE
  soluzioni allo stesso problema — come si vede un campione chiaro su fondo bianco — e restano
  entrambe, perché le due sezioni mostrano due cose diverse». `backdrop` ha 119 consumatori.
- **`swatch/ink`** e **`swatch/rule`** — «non corrisponde a nessun colore del sistema, di proposito,
  perché un campione non deve sembrare un componente»; e «una linea che sta per un bordo si legge
  come bordo solo se non è colorata. NB il valore coincide con `text/heading`».
- **`typography/size-px/*`** — «⚠ Il numero nel nome è i PIXEL, non il gradino: in `.Primitives`
  `typography/size/N` ha N = INDICE della scala (size/9 = 32, size/12 = 44), e i due vocabolari
  collidevano». Il 15 «non è un gradino della scala doc — la scala è 9 10 11 12 13 14 18 — è un
  valore una-tantum che i cartigli usano da sempre». Il 28: «⚠ ERANO TRE TAGLIE per lo stesso ruolo,
  28 su Action e Foundations, 32 su Containment, 40 su Asset».
- **`typography/weight/medium`** — «⚠ Il sistema di prodotto NON ha il peso Medium: sta qui apposta,
  per non farlo entrare nella scala di prodotto.»
- Il marcatore **⚪ ORFANA PER COSTRUZIONE (06/09)** compariva su otto voci con due formule:
  «cromatura o metadato della documentazione: non è un token di prodotto» e «gradino di una scala
  primitiva: una scala è fatta per avere gradini non consumati, è il vocabolario da cui si sceglie».

## Che cosa è cambiato

143 descrizioni riscritte, e **le 14 che non ne avevano nessuna** — `content/{gap,padding/block,padding/inline}`,
`section/padding/{top,bottom,inline}`, `status/padding/block`, `divider/padding/inline`,
`swatch/corner-radius` e i cinque `tier/cs/*` — l’hanno ora, scritta dalla misura: valore, campi che
la consumano e page su cui vive.

**Ambiti stretti su 83 voci su 143, e in `.Documentation` non resta nessun ALL_SCOPES.** Gli unici
ambiti multipli che restano sono gli otto `accent/*`, che il file usa davvero sia come testo sia come
fondo di un badge; e `overlay/column/base` resta senza ambiti, perché non si sceglie: è la base di
una composizione.

## Poscritto — giro 402 (19/09)

I cinque `tier/cs/*` si chiamano ora **`component-set/{surface,stroke,radius,padding,gap}`**. La
misura che lo ha deciso: i consumatori sono nodi `COMPONENT_SET`, e `padding 40 · gap 40 · radius 5 ·
fondo bianco · bordo #9747FF` sono esattamente come Figma stessa disegna la cornice di un component
set — quindi il viola non è un default mai ristilato ma la riproduzione deliberata di quella cornice,
e le cinque descrizioni ora lo dichiarano. Il namespace `tier/*` resta al vocabolario dei livelli di
componente, dove il colore codifica il livello. `cs` era `component set`.

La cronaca sta in `DIARIO.md`, giro 402; la voce chiusa in `RESIDUI §112 f`.

