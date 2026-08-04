# Studio di fusione — UI Library Poste.it

Data: 02/08/2026  
Fonte di verità: DOM renderizzato del kit `kit_posteit_current/`  
Figma: `UI Library - Poste.it` (`h5vaYJomRGgEPKXR1LsfYu`), sola lettura durante lo studio

## Esito

Lo studio parte dagli otto TSV di fedeltà e incrocia Code Connect, markup/CSS/JS, forza dell'ancora e consumatori Figma `N` / scan vivo `M`.

- 12 interventi sostenuti dalle prove;
- 18 falsi doppioni o contratti di rappresentazione esplicitamente da mantenere distinti;
- 6 fusioni, 3 rifattorizzazioni, 1 ricollocazione e 2 ritiri;
- 28 decisioni su 30 ad alta confidenza; 2 a confidenza media;
- fase applicativa aggiornata al 03/08/2026: 10 interventi completati, 2 sospesi a gate source-first e 0 ancora da eseguire; il kit runtime non è stato modificato.

## Regola decisionale

La stessa ancora non autorizza una fusione. Due famiglie si consolidano soltanto quando modellano lo stesso carrier DOM e le differenze residue sono esprimibili con assi, property, modi o contenuto composabile. Un pseudo-elemento o uno stato runtime non diventa un componente autonomo: viene assorbito dal proprietario. Il numero di consumatori dimensiona la migrazione, ma non decide se una famiglia debba esistere.

## Interventi candidati

| ID | Area | Azione | Sorgente | Destinazione | Priorità | Rischio |
|---|---|---|---|---|---|---|
| `A-01` | Section / abstract | fondere | `abstract/default-12col`; `abstract/default-6col` | `abstract/default`, larghezza al layout padre | alta | media |
| `A-02` | Section / CAPTCHA | riclassificato | `OTP-item`; `codice_OTP` | mantenere distinto da `.atom/input/OTP`; `text-field/OTP` | alta | alta |
| `A-03` | Section / outcome | rifattorizzare | `outcome` | proprietà CTA mutuamente esclusiva; ramo xs strutturale | media | media |
| `A-04` | Section / media-wizard | ricollocare | `media-wizard` | `main-pills` wrapper + contenuto `media-wizard` | media | media |
| `A-05` | Section / pill-showcase | fondere | immagini `verticale`; `estesa` | `.atom/pill-showcase/image`, assi asset/preview/focus | alta | media |
| `B-01` | Input | fondere | ghost `file-upload` | `file-upload` `3665:27860` | alta | media |
| `B-02` | Input | fondere | tre `square-controls/*` | `square-control`, assi `state`, `ratio`, `selection` e matrice sparsa | alta | media |
| `B-04` | Feedback | rifattorizzare | progress e due preset nominativi | progress canonico con valore/segmenti configurabili | alta | alta |
| `C-NAV-01` | Navigation | fondere | `tab/alfabeto`; `tab/tab` | `tab/tab` con allineamento e items | alta | media |
| `C-NAV-03` | Navigation | rifattorizzare | breadcrumb `level=root|middle|last` | `.atom/breadcrumbs-item` con `current`, `first`, `trim`, `label`, `href`, `title` | media | media |
| `C-NAV-04` | Navigation | ritirare | `tab/mobile` | nessuna; futuro wrapper della select nativa | media | bassa |
| `C-DAT-01` | Data display | fondere | row e row-bordered | una row; bordi/striped/hover sul Table | alta | media |
| `C-OVR-01` | Overlays | riclassificare/ritirare | `popover-link`; `popover` | popover documentale + property del trigger | media | media |

Il dettaglio riproducibile di evidenza, consumatori, migrazione, dipendenze e note è in `studio-fusione.tsv`.

## Sequenza raccomandata

### Ondata 1 — piccolo perimetro, prova del metodo

1. `C-NAV-04`: confermare zero riferimenti file-wide e completare il ritiro di `tab/mobile`.
2. `B-01`: migrare l'unica istanza del ghost `file-upload` sul main vivo.

Ogni voce richiede census prima/dopo, firma geometrica in call separata, screenshot scala 1 della board reale e cancello d'ordine della pagina.

### Ondata 2 — fusioni strutturali circoscritte

`A-01`, `A-05`, `B-02`, `C-DAT-01`, poi i rifattori locali `A-03` e `A-04`. Sono lavori con destinazione chiara e migrazione limitata, ma cambiano il contratto delle property o il carrier.

### Ondata 3 — migrazioni o contratti più costosi

`C-NAV-01`, `C-NAV-03` e `B-04`. Qui entrano in gioco molti consumatori,
accessibilità, slot o proprietà testuali. `A-02` è uscito dal programma dopo il
gate visuale: le sorgenti sono un CAPTCHA, non un campo OTP. `C-OVR-01` resta
per ultimo: la fusione è plausibile ma la scelta slot/property ha confidenza
media e va prezzata prima della scrittura.

## Falsi doppioni da non fondere

- appointment office/consultant;
- `Footer`/`Footer-MiCo`;
- `Card/bg/config-01`/stretch;
- dot-bar Slick parent/item;
- progress circle/profile;
- OTP gruppo/casella;
- file upload grande/piccolo;
- livelli toggle;
- stato input/stato messaggio;
- `List/Default`/`list/content`;
- viewport responsive/`Figure/Table`;
- modal header/`Modal`;
- caption/figcaption;
- pagination control/item;
- tab item/list content item.
- `.atom/tab/line`, componente documentale non componibile: il filetto è già in `tab/tab` e l'indicatore è già nello stato selected del tab-item.
- `progress-bar/divider`, componente documentale non componibile: quattro istanze
  definiscono il `::before` dei quattro toni extra nel nuovo item canonico.
- `OTP-item`/`codice_OTP` contro `.atom/input/OTP`/`text-field/OTP`: i primi
  sono immagine CAPTCHA + azioni Ascolta/Riprova, i secondi sono vere caselle
  OTP; nomi e Code Connect storici avevano prodotto un falso doppione.

In questi casi la somiglianza è nominale o visiva; ownership DOM, semantica, comportamento o livello compositivo sono differenti.

## Correzione del gate pre-scrittura — 03/08/2026

`C-NAV-02` è stato riclassificato da assorbimento a contratto di rappresentazione. Il main `.atom/tab/line` è già marcato `DOCUMENTALE — NON COMPONIBILE`; `MEDIAZIONE-FIGMA.md` A1 ne vieta esplicitamente l'eliminazione. Il censimento fresco delle 12 istanze e gli screenshot dei root mostrano inoltre che la cromatura è già nei proprietari: tre baseline in `tab/tab` e l'indicatore nel solo `tab-item[selected]`. La rimozione non consoliderebbe nulla e cancellerebbe il campione documentale.

## Prossimo intervento consigliato

Tutti i lotti applicabili sono chiusi. `C-OVR-01`, `B-04`, `C-NAV-01` e
`C-NAV-03` sono completati; `A-01` e `C-DAT-01` restano correttamente sospesi ai
gate source-first, non sono lavoro eseguibile senza una decisione/prova nuova.
Restano separatamente aperte le property
per-istanza di `.atom/tab/tab-item` (`label` e aggancio pannello), che non sono
state incluse per evitare una mutation non censita sui 140 consumer.

## Stato di esecuzione — 03/08/2026

- `C-NAV-04` completato: `tab/mobile` (`4117:43833`) confermato ghost `parent:null` con zero istanze; mapping Code Connect rimosso senza ri-ancorare il main. Il futuro wrapper della select nativa resta a backlog.
- `B-01` completato: `8827:39478` migrata dal ghost `2606:5658` al main vivo `3665:27877`; ghost 1→0, destinazione 0→1. L'override annidato del label `Annulla` è stato riallineato al token `VariableID:10858:40`; screenshot prima/dopo byte-identico. La page Input è stata normalizzata a margine 80 e gutter 200, con zero overlap e zero loose node.
- `B-03` riclassificato: `progress-bar/divider` è già documentale/non componibile e la sua unica istanza vive nel proprietario corretto; nessuna rimozione Figma.
- `B-02` completato: creato `square-control` (`11753:16908`) con quattro varianti e matrice sparsa `4-3/single` (radio) + `2-1/multiple` (checkbox), entrambe `default|selected`. I rapporti sono esatti, l'asse `size` è stato eliminato perché appartiene alla griglia; dopo il gate visivo/strutturale i tre set sorgente a zero consumatori sono usciti dalla tree e l'API li risolve come ghost `parent:null`. Code Connect converge su un solo mapping.
- `A-04` completato: il monolite `media-wizard` (`2743:32802`, zero consumatori) è ora ghost `parent:null`. Il contenuto canonico `media-wizard` (`11760:2736`) conserva `breakpoint=lg|md|sm|xs` e `has-button`; il nuovo wrapper `main-pills` (`11765:3880`) possiede `tone=default|accent`, breakpoint, superficie e `SLOT Content`. Le otto composizioni passano il gate senza overflow; Code Connect emette separatamente `.main-pills > .main-pills-wrap` e `.media.media-wizard`.
- `A-01` sospeso al gate: le famiglie `abstract/default-12col` e `6col` sono strutturalmente fondibili e non hanno consumer vivi, ma manca una pagina reale 6-col e va decisa la parità di `back-sm-xs` mobile. Nessuna mutazione applicata.
- `A-05` completato: creato `.atom/pill-showcase/image` (`11777:62`) con 12 varianti `asset=01|02 × preview=desktop|mobile × focus=top|center|bottom`. Migrati sei consumer legacy e due frame raw nelle otto varianti di `pill-showcase`; left usa 01a/01b, right 02a/02b, con focus annidato esposto. Le due sorgenti sono ghost `parent:null`; geometrie del parent invariate e Code Connect consolidato.
- `A-03` completato: `outcome` (`2438:28389`, zero consumer) conserva i quattro breakpoint e l'esito positivo supportato dal kit. `has-cta-h` è diventata `has-cta` ed è collegata al singolo gruppo CTA di ogni variante; `has-cta-v` e il secondo gruppo verticale del solo xs sono stati rimossi. La mutation probe `has-cta=false` ha nascosto il carrier su lg/md/sm/xs e rifluito le altezze; zero overlap e overflow. Code Connect segue il nuovo contratto senza introdurre CSS non pubblicato.
- `C-DAT-01` sospeso al gate source-first: `row-bordered` è realmente duplicata, ma `Table/Default` usa ancora un enum `style` esclusivo e un solo slot piatto `Rows`. Prima servono booleani cumulabili `bordered/striped/hover` e regioni `Head/Body/Foot`; nessuna mutazione parziale applicata.
- `C-NAV-03` completato: `.atom/breadcrumbs-item` canonico `11805:1531` con 8 varianti `current × first × trim`, TEXT `label/href/title`, 84 riferimenti migrati in 30 parent fisici; legacy `2287:5564` ghost a zero riferimenti. Parent `breadcrumbs` conserva `SLOT Items`; Code Connect parse valido.
- `A-02` riclassificato al gate visuale: `OTP-item` `2403:17522` è un asset
  IMAGE CAPTCHA 142×34 e `codice_OTP` `2403:17525` lo compone con Ascolta/Riprova;
  non sono doppioni delle caselle OTP Input. Zero mutation Figma; rimossi i due
  mapping Code Connect che emettevano markup OTP errato.
- `B-04` completato: `progress-bar/item` `11820:284` espone 8 varianti
  `tone × kind` e TEXT `value/label`; `progress-bar` `11822:290` espone
  `layout=single|overlap|overlap-extra` e SLOT `Segments`. L'unico consumer
  `2354:8641` è migrato; lo stepper completo è byte-identico. Parent, item e due
  preset legacy sono ghost `parent:null`; Code Connect converge sui due canonici.
- `C-OVR-01` completato e riclassificato: `popover-link` non ha una controparte
  link-list nel kit. Il canonico documentale `popover` è ora `11830:83`, conserva
  i quattro placement ed espone le property del trigger Bootstrap. I due set
  precedenti sono ghost `parent:null`; Code Connect emette il trigger runtime.

### C-NAV-03 — fase 0 / gate pre-scrittura — 03/08/2026

- **Status:** complete; nessuna mutazione Figma applicata in questa fase.
- **Sorgente e rollback:** set `.atom/breadcrumbs-item` `2287:5564`, tre
  varianti `level=root|middle|last`, property TEXT `label#10891:0`; parent
  `breadcrumbs` `6255:190657`, componente singolo con `SLOT Items#10889:0`.
  Il rollback resta il set legacy intatto finché il candidato non supera i gate.
- **Contratto bloccato:** l'atomo espone `label`, `href`, `title`, `current`,
  `trim` e `first`. `current` governa link vs
  `li.active[aria-current="page"]`; `trim` è indipendente; `first` rende in
  Figma l'assenza del separatore iniziale. Il parent conserva `<ol>`, classi
  responsive e slot `Items`.
- **Evidenza kit:** 38 breadcrumb / 96 item: 38 root, 20 middle, 38 current;
  tutti i 58 non-current sono `li>a>span`, tutti i current sono non-link.
  `data-trim="trim"` è presente su 17 middle ma assente su 3; 20 title
  differiscono dalla label e 15 href valgono `#`, quindi `label`, `href` e
  `title` non sono collassabili.
- **Evidenza Figma:** varianti sorgente 35/51/58×24; root non ha prefisso,
  middle usa `/`, last usa `→`; testo e colore sono tokenizzati e `label` è già
  collegata. Il parent contiene già lo slot, perciò i commenti Code Connect su
  label/slot mancanti sono obsoleti. Ricerca nella libreria pubblicata: nessun
  breadcrumb alternativo, solo risultati non pertinenti.
- **Baseline visiva:** `breadcrumb-item-baseline.png` SHA-256
  `4f09b3c98bc5646b1cbc0ad381b0e9cae7287fc39bf6b24100dbf935d5fac9bb`;
  `breadcrumbs-baseline.png` SHA-256
  `ef13c315896bbe5b83ca677d6a7844d0427529ced229fa5f29b5d6fc7282341b`.
- **Gate:** GO a un set candidato parallelo con matrice minima
  `current=false|true` e proprietà indipendenti `first`/`trim`; NO-GO alla
  rimozione di separator/arrow o del legacy prima di una resa equivalente e
  della preservazione degli override `label`.
- **Prossimo passo:** costruire candidato idempotente sulla page Navigation,
  verificare struttura/immagine e una matrice di istanze root-middle-current;
  poi migrare esclusivamente consumer vivi verificati.

### C-NAV-03 — candidato, probe e migrazione parent — 03/08/2026

- **Status:** pass; legacy ancora presente come rollback, non ancora ritirato.
- **Candidato:** `11805:1531`, 8 varianti complete
  `current=false|true × first=true|false × trim=false|true`; TEXT
  `label#11805:0`, `href#11805:9`, `title#11805:18`. Geometrie 35/51/58×24,
  token e text style clonati dalle tre rese sorgente.
- **Gate visivo/strutturale:** metadata 8/8 senza overlap; screenshot candidato
  SHA-256 `e7ec307b6029de8334ef97688fa564660e73330d6053c9d0710f2eb62337968a`.
  Root non ha prefisso, middle usa `/`, current usa `→`; `trim` non altera la
  resa base.
- **Probe istanza:** label `Livello`, href `/area`, title `Vai a Livello` e
  `trim=true` restano identici nel passaggio middle→current→root; dimensioni
  60→67→44×24; zero nodi `__probe__` residui.
- **Migrazione verificata:** i soli tre consumer vivi nel `SLOT Items` di
  `breadcrumbs` sono ora `11807:45` (root), `11807:47` (middle), `11807:51`
  (current). Ordine, label e geometrie 87/60/64×24 preservati; parent resta
  247×24. Nessun consumer ghost è stato toccato.
- **Pixel gate:** il PNG post-swap differisce dal baseline in 57 pixel confinati
  al glifo `→`; sublayer, font, style, token, trasformazione e geometria del
  glifo sono esattamente uguali. Trattato come antialias del renderer Figma, non
  regressione strutturale; gli export isolati delle tre istanze sono integri.
- **Code Connect locale:** atomo puntato al candidato e aggiornato a
  `label/href/title/current/first/trim`; parent usa `getSlot('Items')` senza
  limite cinque. `figma connect parse` passa.
- **Prossimo gate:** census legacy=0 consumer vivi e candidato=3; se confermato,
  promuovere il candidato e ritirare il legacy nella stessa mutation.

### C-NAV-03 — promozione e chiusura — 03/08/2026

- **Status:** complete. `11805:1531` è l'unico main vivo chiamato
  `.atom/breadcrumbs-item`; il legacy `2287:5564` è rinominato
  `.atom/breadcrumbs-item [legacy retired C-NAV-03]`, `parent:null`, zero
  riferimenti.
- **Contratto finale:** 8 varianti `current=false|true × first=true|false ×
  trim=false|true`; TEXT `label#11805:0`, `href#11805:9`, `title#11805:18`.
  Root/middle/current sono rispettivamente `false/true`, `false/false`,
  `true/false`; `trim` resta indipendente.
- **Migrazione completa:** 54 override SLOT legacy su 21 istanze fisiche del
  parent più i 30 riferimenti già nuovi = 84 riferimenti canonici in 30 parent
  fisici. Breakdown della seconda ondata: 11 root, 20 middle, 20 last; il pilot
  ne aveva 1/1/1. Zero variazioni di larghezza/altezza su item e parent.
- **Evidenza visiva:** consumer reale `3055:34228` byte-identico prima/dopo,
  SHA-256 `2e1ec6bb79d35f0b1e30809bf9d1410b7649826fd2084c6fa6d3120f0a5183e6`.
  Screenshot set finale SHA-256
  `e7ec307b6029de8334ef97688fa564660e73330d6053c9d0710f2eb62337968a`;
  parent finale `16e5eb486788a85918d860f82edbd05536b292eee20d7f1bb39a6331c626029d`.
- **Parent e residui:** `breadcrumbs` `6255:190657` resta componente con un solo
  `SLOT Items`; 3 consumer diretti e 27 annidati/customizzati. Zero nodi
  candidate/probe e host `atoms` ridotto al solo set canonico.
- **Code Connect:** atomo punta a `11805:1531` ed emette link/current, href,
  title e `data-trim`; parent usa `getSlot('Items')` senza limite di cardinalità.
  `figma connect parse` passa. Il mapping MCP remoto è vuoto come prima: il
  contratto resta nel repository locale e non è stato pubblicato esternamente.
- **Prossimo lotto:** `A-02`, assorbimento `OTP-item`/`codice_OTP`, partendo dal
  gate su ID progressivi, testo accessibile, length/slot e contatore tentativi.

### A-02 — gate visuale e riclassificazione — 03/08/2026

- **Status:** false duplicate; nessuna mutation Figma.
- **Prova decisiva:** `OTP-item` `2403:17522` è un COMPONENT 141.67×34 con un
  solo RECTANGLE `img-OTP`, fill IMAGE hash
  `7352143a649fc0ff55e825836ef61541c84f865f`; screenshot CAPTCHA SHA-256
  `6acb38034b212237adb8510f8b7580fd7b7c0d06449979be628e54964b055671`.
- **Composizione sorgente:** `codice_OTP` `2403:17525` è 222×102 e contiene una
  sola istanza dell'immagine più due `button/text/on-light` con label Ascolta e
  Riprova. Screenshot SHA-256
  `7f1ba3e54093eff9a6ed8fe686ddcf3c28f5769b9f97003d723d4d4da0cb65ef`.
- **Target non equivalente:** `.atom/input/OTP` `5111:88023` è un set di 10
  varianti 32×42 e ha 48 consumer fisici; `text-field/OTP` `5105:87947` è un set
  di 6 varianti, ciascuna con 8 caselle, legend/supporto/feedback. Il gruppo ha
  zero consumer esterni ma è la sola famiglia che rappresenta il DOM `.form-otp`.
- **Census sorgente:** `OTP-item` N=1, esclusivamente dentro `codice_OTP`;
  `codice_OTP` N=0. Nessuna alternativa CAPTCHA nella libreria pubblicata e
  nessuna ancora CAPTCHA/Ascolta nel kit corrente.
- **Verdetto:** NO-GO a swap, assorbimento o ritiro Figma. CAPTCHA e input OTP
  hanno semantica, struttura, interazione e accessibilità diverse. I due file
  Code Connect Section sono rimossi perché mappavano il CAPTCHA a otto input con
  ID duplicati, codice non corrispondente al disegno né al kit.
- **Residuo separato:** l'OTP Input necessita ancora `index/id`, value TEXT,
  label/supporting text e slot/cardinalità; resta backlog del componente vero,
  non prerequisito per una fusione CAPTCHA.
- **Prossimo lotto:** `B-04` progress-bar.

### B-04 — fase 0 / gate pre-scrittura — 03/08/2026

- **Status:** complete; nessuna mutation Figma in questa fase.
- **Sorgenti:** `progress-bar` `2393:14979` (5 step, N fisico=1),
  `progress-bar/item` `2141:1711` (8 colori, N totale=11/fisico=10), preset
  `blu-stimato-25%` `2197:4936` e `blu-reale-extra` `2197:4937` (N=0),
  divider documentale `2141:4988` (N=1 nel preset extra).
- **Contratto kit:** parent `layout=single|overlap|overlap-extra`; `overlap`
  sovrappone segmenti assoluti, `overlap-extra` aggiunge
  `progress-extra-content` e riserva 60 px.
  Il segmento extra è `progress-bar-extra`, sempre largo 55 px nel kit; il
  divider è il suo `::before`, non DOM autonomo.
- **Contratto candidato corretto dopo audit:** `progress-bar/item` con
  `tone=yellow|orange|blue-light|blue-dark`, `kind=standard|extra`, TEXT `value`
  e `label`; i quattro gradient correnti sono gli stati extra reali del kit e
  vanno riclassificati, non eliminati. `progress-bar` con
  `layout=single|overlap|overlap-extra` e slot `Segments`, senza limite tecnico
  di cardinalità (contratto reale 1–3; extra esattamente una volta e per ultimo).
- **Rappresentazione:** `value` governa Code Connect (`aria-valuenow` e testo
  accessibile); la larghezza standard visuale resta un override ridimensionabile,
  perché Figma non lega una TEXT property alla width. `kind=extra` resta fisso a
  55 px indipendentemente da `value` e incorpora la resa del divider documentale.
- **Consumer/gate:** l'unico consumer del parent è `2354:8641` nel carrier
  stepper, 627×12. Deve restare byte-identico dopo lo swap. I preset a zero
  consumer si ritirano solo dopo candidate item+parent e test single/multiple/
  extra. I riferimenti dell'item dentro sorgenti ritirate non vanno migrati
  separatamente.
- **Baseline:** main
  `f8286dfc2cc476a7cc46421f12efc972b2000f00ae206c98129971b0bff9f233`;
  item `9b40e14ee4120fbb7a55b0afd76325dbe29bc484c6791e0675c6feff3e3fef2d`;
  extra `be0d83d8e9595a71f63b7977d444814aa2694aadb457438c028c8a2a5f246fed`;
  consumer `a69576e502e8cc8558b0cac8dca70cc27d2f81793aa9a056654b89770376e28a`.
- **Libreria:** il solo risultato pertinente è il `progress-bar` corrente;
  nessuna terza destinazione canonica.
- **Prossimo passo:** costruire candidate-first l'atomo, validare 8 varianti e
  probe `value/label/kind`; poi costruire il parent con slot.

### B-04 — fase 1 / candidato item — 03/08/2026

- **Status:** complete; legacy invariato.
- Creato `progress-bar/item [candidate B-04]` `11820:284`, otto varianti
  `tone=yellow|orange|blue-light|blue-dark × kind=standard|extra`.
- Standard 40×12 con raggio 24; extra 55×12, raggio 4/16/16/4, gradiente DLS e
  divider documentale a −5 px, cioè il gap/reserva strutturale del kit.
- Property TEXT: `value#11820:0`, `label#11820:9`.
- Probe riuscito: `value=73` e `label=Completamento ordine` sopravvivono a
  `orange/extra → blue-dark/standard → blue-dark/extra`; width 55→40→55.
- Screenshot candidato SHA-256:
  `cd9188732b167c633c78ae1ecd270d67d97678e13a780bed41296c5816262d38`.
- **Prossimo passo:** parent candidate-first con `layout` e SLOT `Segments`.

### B-04 — fase 2 / candidato parent — 03/08/2026

- **Status:** complete; legacy e consumer invariati.
- Creato `progress-bar [candidate B-04]` `11822:290`, varianti
  `layout=single|overlap|overlap-extra` e un solo SLOT condiviso
  `Segments#11822:7`.
- Default slot: 1/2/3 item ordinati; `overlap-extra` usa track 965 px, gap 5 px
  ed extra 55 px, per un ingombro totale 1025 px.
- Probe slot verde: 1→2→3 item e ritorno tra i layout senza perdita di contenuto.
  Un quarto item è tecnicamente ammesso da Figma ma censito come violazione del
  contratto; l'extra deve essere unico e ultimo.
- Probe responsive verde: 1025→627; track e slot 627×12, segmento 20%
  125,4 px esatti.
- Screenshot parent candidate SHA-256:
  `dd71400aa4c337de9e8bd5498dbdd25bb07a9d0843ef1186b528bac6c694b052`.
- **Prossimo passo:** swap dell'unico consumer `2354:8641`, confronto byte e
  rollback immediato in caso di drift.

### B-04 — fase 3 / promozione — 03/08/2026

- **Status:** complete.
- Migrato `2354:8641` da `2192:5895` al canonico `11822:290`, layout `single`,
  mantenendo 627×12. Il segmento conserva il rapporto legacy esatto
  0,19921875 (124,91015625 px a 627).
- Il PNG isolato esponeva un artefatto alpha dello SLOT; il carrier reale
  `stepper` `2354:8649` è byte-identico prima/dopo, SHA-256
  `5c0dfbd54df2a1084304ec8c35ac4f389b05e3b75c3f8bfeee98a90a022720a8`.
- Promossi `progress-bar/item` `11820:284` e `progress-bar` `11822:290`.
  Ritirati a ghost `parent:null`: `2393:14979`, `2197:4936`, `2197:4937`,
  `2141:1711`.
- Census finale: parent N=1 fisico; item N=6 fisici + 1 virtuale; divider
  documentale N=4 fisici + 1 virtuale.
- Code Connect aggiornato sui canonici; rimossi i due mapping dei preset. Parse
  valido. Remote MCP map ancora vuote e non pubblicate.
- Screenshot finali SHA-256: item
  `cd9188732b167c633c78ae1ecd270d67d97678e13a780bed41296c5816262d38`;
  parent `22fcf4a66729ab88d4ff15f3e97b8cc31451ef2563d741c2e5a4fa405f716d3a`.
- **Prossimo lotto:** `C-OVR-01`, ultimo intervento applicabile.

### C-OVR-01 — fase 0 / gate source-first — 03/08/2026

- **Status:** complete; nessuna mutation Figma in questa fase.
- Census fresco: `popover` `2131:5104` N=0; `popover-link` `3504:57788` N=0.
- Il kit contiene un solo Bootstrap 3 Popover generato runtime dal trigger
  `data-toggle=popover`; content e title arrivano da `data-content`/`title`.
  Nessun markup o consumer contiene una lista di link dentro il popover.
- La vecchia proposta SLOT è respinta: il dismissible usa `data-trigger=focus` e
  si chiude al focusout, quindi contenuto interattivo/link non sarebbe raggiungibile.
- Contratto candidato: mantenere la vista overlay come campione documentale a 4
  placement, aggiungere property semantiche del trigger `content`, `title`,
  `trigger-label`, `dismissible`; nessun `content-kind` e nessuno SLOT.
- Baseline SHA-256: popover
  `a86d21a7b7ba2efa18dfb2cc3280255e0445f97d5582ef04b4c9d51182fe0aa9`;
  popover-link `46eb10e82c12222e2587c3ee980c753e3443fca51b42de7c0fd7e5039592bc59`.
- **Prossimo passo:** clone candidate-first del popover, probe property e Code
  Connect del trigger; poi ritiro di `popover-link` a zero riferimenti.

### C-OVR-01 — fase 1 / candidato — 03/08/2026

- **Status:** complete; legacy invariato.
- Creato `popover [candidate C-OVR-01]` `11830:83`, clone delle quattro varianti
  `placement=left|top|right|bottom`.
- Property: `content#11830:0` collegata ai quattro testi,
  `title#11830:5`, `trigger-label#11830:10`, `dismissible#11830:15`.
- Probe verde: contenuto e property semantiche persistono in tutti i placement;
  nessuno SLOT e nessun ramo link-list.
- Export isolato legacy/candidato byte-identico, SHA-256
  `331464ee77ff4526c1ac89cf6afe59b18dbd0f8e6455af4d633ec19653399548`.
- **Prossimo passo:** Code Connect sul trigger Bootstrap, parse, promozione e
  ritiro dei due set legacy a N=0.

### C-OVR-01 — fase 2 / promozione — 03/08/2026

- **Status:** complete.
- Promosso `popover` `11830:83` nel container originario `8836:150254`, posizione
  223,5/80, quattro placement e zero loose node.
- Ritirati `2131:5104` (`popover` legacy) e `3504:57788` (`popover-link`
  unsupported): entrambi ghost `parent:null`; zero riferimenti prima/dopo.
- Code Connect `popover.figma.ts` emette button/click oppure anchor/focus in base
  a `dismissible`; rimosso il mapping statico `popover-link`. Parse valido.
- Export finale isolato byte-identico al legacy, SHA-256
  `331464ee77ff4526c1ac89cf6afe59b18dbd0f8e6455af4d633ec19653399548`.
- Remote MCP map vuota/non pubblicata. Nessun contenuto interattivo è supportato
  nel pannello focus-dismiss.
- **Programma:** tutti i lotti applicabili sono esauriti; restano soltanto i due
  gate sospesi `A-01` e `C-DAT-01`.

### C-NAV-01 — fase 0 / gate pre-scrittura — 03/08/2026

- **Status:** in progress; nessuna mutazione Figma applicata in questa fase.
- **Contract proposto:** destinazione `tab/tab`; asse comportamentale
  `align=default|distributed`; contenuto variabile tramite slot `Items`;
  breakpoint da verificare `lg|md|sm|xs`.
- **Baseline:** `tab/tab` = 18 consumer, tutti dentro alberi ghost;
  `tab/alfabeto` = 8 consumer, tutti ghost. La sorgente `tab/tab` è pubblicata
  sulla page Navigation; `tab/alfabeto` e i suoi consumer hanno `parent:null`.
- **Cardinalità:** il glossario reale e le quattro varianti Figma contengono 25
  lettere (`A–J`, poi `L–Z`; nessuna `K`), non 26. Il carrier runtime è lo
  stesso `.default-nav-tabs` con `.scroll-content-x`; la distribuzione alfabetica
  è espressa da `justify-content-between`, non da `mode-center`.
- **Evidenza:** census code/Figma; screenshot pre-mutation di `tab/tab` a scala
  nativa; screenshot diretto del ghost rifiutato da Figma perché il nodo non è
  su una page visibile; ricerca nella libreria locale restituisce il solo
  `tab/tab`, quindi non esiste una terza destinazione canonica.
- **Gate:** GO al prototipo isolato di `SLOT Items`; NO-GO a scambi di consumer,
  modifica dei pannelli/ID e ritiro fisico del ghost, perché non esistono
  consumer vivi su cui operare. Rollback circoscritto al sorgente `tab/tab`.
- **Prossimo passo:** verificare in un componente temporaneo la propagazione di
  uno slot condiviso fra varianti; solo dopo decidere la mutation sul main vivo.

### C-NAV-01 — probe slot isolata — 03/08/2026

- **Status:** pass; probe creata e rimossa nella stessa operazione, zero residui
  sulla page Navigation.
- Due componenti `breakpoint=lg|sm`, ciascuno creato con `createSlot()`, dopo
  `combineAsVariants` condividono una sola definition
  `Items#11790:5` di tipo `SLOT`, oltre all'asse `breakpoint`.
- Ogni variante conserva un nodo diretto `SLOT` chiamato `Items`; nell'istanza
  lo slot parte con 2 figli e accetta un terzo figlio (2→3) senza cambiare il
  resto dell'albero.
- **Trappola API:** `instance.getSlot` non è disponibile nel Plugin runtime;
  l'omonimo usato nei template è un helper Code Connect. In mutation e verifica
  Figma lo slot va risolto come figlio diretto `type=SLOT`, non via `getSlot()`.
- **Gate aggiornato:** GO alla mutation controllata del solo sorgente vivo
  `tab/tab`; snapshot di struttura/property/geometry obbligatorio per rollback.

### C-NAV-01 — candidato parallelo — 03/08/2026

- **Status:** candidate built; legacy `tab/tab` `2447:3850` ancora intatto e
  pubblicato. Nuovo candidato `11796:1734` aggiunto allo stesso contenitore con
  nome temporaneo `tab/tab [candidate C-NAV-01]`.
- **Contratto:** 8 varianti esatte, matrice `breakpoint=lg|md|sm|xs ×
  align=default|distributed`; una sola definition `Items#11796:8` di tipo
  `SLOT`; zero BOOLEAN legacy e zero property reference ereditate.
- **Contenuto:** default = 10 item a ogni breakpoint; distributed = 25 item
  `A–J,L–Z`. Ogni variante contiene uno slot diretto e una sola `Tab Line`.
  Lg distributed usa `SPACE_BETWEEN`; md/sm/xs mantengono `MIN` e il contenuto
  eccedente per il carrier scrollabile del runtime.
- **Geometria:** larghezze `1164/964/744/336`, altezza `47.01` su tutte le
  varianti; default lg conserva slot 976, le altre barre occupano il viewport.
- **Evidenza:** screenshot candidato 1443×737, SHA-256
  `eb191f029d14d5a4aed08546d35fbb33937d5d22835f66c725777f73ea7a258e`;
  old main non modificato. A md/sm/xs il taglio visibile conferma l'overflow
  orizzontale previsto, non la perdita di item nello slot.
- **Trappola API aggiuntiva:** un clone con binding legacy non può cambiare
  `componentPropertyReferences` né fuori da un symbol sublayer né dentro uno
  slot. Sequenza valida: append al nuovo component → clear refs → append allo
  slot. Due tentativi falliti sono stati autocancellati senza residui.
- **Prossimo gate:** probe su istanza a 26 item, census geometrico e promozione
  atomica del candidato; il legacy diventerà ghost solo dopo esito positivo.

### C-NAV-01 — gate 26 item — 03/08/2026

- **Status:** pass; istanza temporanea rimossa, zero residui.
- Sul preset `xs/distributed` una nuova istanza reale di tab-item porta lo slot
  25→26. Il contenuto arriva a x=1179 dentro viewport 336, mentre il componente
  resta 336×47.01 e la baseline resta a y=46: overflow solo orizzontale.
- Lo slot customizzato conserva 26 figli passando `distributed→default→distributed`;
  la property è quindi realmente condivisa fra le otto varianti.
- Clonare un layer ereditato non crea un override; va inserita una nuova istanza.
  Dopo append gli handle dei layer ereditati vengono rimaterializzati: i census
  devono riacquisire i nodi o leggere soltanto handle stabili.
- **Gate aggiornato:** GO alla promozione atomica del candidato.

### C-NAV-01 — promozione e chiusura — 03/08/2026

- **Status:** complete. Il candidato `11796:1734` è l'unico main live chiamato
  `tab/tab` nel frame `Navigation/tab`; il legacy `2447:3850` è stato rinominato
  `tab/tab [legacy retired C-NAV-01]` e ha `parent:null`.
- **Census finale:** main nuovo N=0; legacy N=18, tutti in alberi ghost;
  `tab/alfabeto` N=8 e `parent:null`. Nessun consumer live o pannello è stato
  scambiato; nessun nodo `__probe__` o candidato temporaneo è rimasto.
- **Contratto finale:** 8 varianti `breakpoint=lg|md|sm|xs ×
  align=default|distributed`; un solo `SLOT Items`; zero BOOLEAN; 10 item default,
  25 item distributed; gate a 26 item superato con overflow solo orizzontale.
- **Tavola:** ordine `tab/tab` → `atoms`, frame `tab` alto 1068.08; una sola
  `Tab Line` per variante e geometrie 1164/964/744/336 × 47.01.
- **Screenshot:** le singole varianti promosse sono integre (default/lg SHA-256
  `5698681a2e5594529804544bb2d5eaca155e960e6bd64eda7e984850d87e3425`,
  distributed/lg `5cccd96302dbe54cad6ba056a78f7909f3030b99d9d17687bf6ed0ad7b862df9`).
  L'export del COMPONENT_SET intero dopo il riordino ha restituito un render
  incompleto non coerente col census e con gli export delle varianti: trattato
  come limite del renderer, non come prova di regressione.
- **Code Connect:** `tab-tab.figma.ts` punta a `11796:1734`, usa
  `getSlot('Items')`, include xs e mappa `align`; il file separato
  `tab-alfabeto.figma.ts` è rimosso. `figma connect parse` passa e seleziona il
  nuovo URL. Il `tsc --noEmit` globale resta rosso per errori preesistenti nei
  quattro template header di Section, non toccati dal lotto.
- **Residuo esplicito:** `.atom/tab/tab-item` non espone ancora `label`, `tab-id`
  o stato disabled; pannelli/ID/ARIA restano responsabilità d'integrazione.
