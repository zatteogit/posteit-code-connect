# Censimento componentizzabilita e slottizzabilita

Baseline del 30/08/2026, seguita da un primo intervento strutturale verificato.
Il censimento confronta la libreria Figma live, le pagine di esempio, il kit
HTML/CSS e i template Code Connect.

L'obiettivo non e' trovare soltanto gli slot gia esistenti. Per ogni struttura
ricorrente il censimento distingue fra:

1. **componente**: possiede identita, semantica o layout stabile;
2. **slot**: e' una regione variabile di un componente e ha un contratto;
3. **componente con slot**: struttura stabile e contenuto componibile;
4. **property**: variazione scalare (`TEXT`, `BOOLEAN`, `ENUM`, instance swap),
   che non deve essere trasformata in slot;
5. **wrapper posseduto dal padre**: dettaglio tecnico da assorbire, non nuova
   entita pubblica.

## 1. Perimetro e numeri

- 12 pagine Figma di componenti, 241 famiglie pubbliche o non-variant;
- 37 famiglie Figma dotate di almeno uno slot;
- 81 definizioni di property `SLOT`;
- 3.890 occorrenze di slot nelle `Pagine di esempio`;
- 4.337 frame/group grezzi inseriti negli slot, con 459 nomi distinti;
- 200 file HTML/SHTML del kit analizzati sotto `pages` e `includes-da`;
- 306 template Code Connect nella baseline; 317 al controllo finale.

Le copie Figma responsive moltiplicano lo stesso pattern logico per quattro o
piu' campioni. I conteggi Figma non sono quindi direttamente confrontabili con
le occorrenze HTML, ma indicano il costo di authoring e manutenzione.

### Stato dei contratti slot esistenti

| metrica | valore |
|---|---:|
| property SLOT totali | 81 |
| con `slotSettings` | 36 |
| con descrizione | 32 |
| con almeno una preferred instance | 29 |
| con `Only allow preferred instances` | 18 |
| senza configurazione | 45 |
| senza descrizione | 49 |
| senza preferred instances | 52 |

Nove famiglie dichiarano 41 property per soli nove ruoli logici: 32 property
sono frammentazione per variante/breakpoint.

| famiglia | property attuali | ruoli logici | eccesso |
|---|---:|---:|---:|
| `button-group/default` | 4 | 1 `Items` | 3 |
| `reactive/icon` | 2 | 1 `Body` | 1 |
| `detailed/bg` | 8 | 1 `Body` | 7 |
| `service` | 2 | 1 `Fields` | 1 |
| `.atom/carousel-b` | 3 | 1 `Dots` | 2 |
| `hero-homepage` | 3 | 1 `Slides` | 2 |
| `pill-showcase` | 6 | 1 `Body` | 5 |
| `banner-campaign` | 8 | 1 `Slides` | 7 |
| `main-pills` | 5 | 1 `Content` | 4 |

## 2. Regola di classificazione

Una struttura e' **componentizzabile** quando ricorrono almeno due dei seguenti
segnali:

- ha semantica o responsabilita proprie;
- ricorre in famiglie o pagine indipendenti;
- possiede layout, stile, stato o accessibilita propri;
- ha figli opzionali o ripetibili governabili da un contratto;
- esiste come unita nel kit, nel flusso editoriale o nel comportamento JavaScript.

Una regione e' **slottizzabile** quando:

- il padre resta riconoscibile mentre i figli cambiano;
- la cardinalita ha un significato (`0..1`, `1..1`, `1..n`, intervallo finito);
- e' possibile dichiarare istanze preferite o ammesse;
- sostituire il contenuto non richiede staccare o ricostruire il padre.

Non diventano slot i testi semplici, gli interruttori di presenza, gli stati e
le scelte enumerabili. Non diventano componenti i wrapper che esistono soltanto
per implementare il markup del padre.

## 3. Candidati da introdurre o estrarre

### 3.1 Candidati forti: componente con slot

| candidato | evidenza kit | evidenza Figma | modello consigliato |
|---|---|---|---|
| `content/editable-area` | 156 occorrenze, 56 file, 40 strutture dirette | 162 frame normalizzati; 100 top-level negli slot | componente editoriale con `Content 1..n`; preferred non esclusive finche' testo e layer grezzi restano ammessi |
| `layout/grid-row` | `row-space` 143/42 file, `row-fix` 74/35 | 1.068 row grezze | componente layout con `Columns 1..n`; modifier/recipe per i pochi comportamenti stabili |
| `layout/grid-column` | centinaia di combinazioni Bootstrap | 1.172 colonne grezze | componente con `Content 1..n` e un insieme finito di recipe osservate, non il prodotto cartesiano xs/sm/md/lg |
| `form/fieldset` o `form/section` | 59 occorrenze, 21 file, 10 strutture | 48 frame in `main-pills.Content` | `Legend` testo, presentazione legend, `Content 1..n`, `Actions 0..1` |
| `building-blocks/card/shell` | `cards-wrap` 121/70 file; heading/body/footer 160/144/52 | strutture duplicate fra molte famiglie Card | base interna con `Header 0..1`, `Body 1..n`, `Footer 0..1`; non nuovo componente pubblico generico `.panel` |
| `building-blocks/box/shell` | `box-rack` 71/15, `box-wrap` 51/8, `box-body` 111/22, footer 11/4 | composizioni ripetute in message, summary, payment e file | base interna con `Heading`, `Body`, `Footer` e, dove serve, `Leading` |
| `building-blocks/abstract/heading` | 47 occorrenze in 43 file; heading sempre presente | duplicato nelle famiglie Abstract/Hero | titolo e sottotitolo come property testo; solo l'eventuale `Actions 0..1` e' slot |
| `tab/content` + `tab/panel` | 43 pannelli in 5 file; 3-26 pannelli per contenitore | il componente Tab modella oggi soprattutto le linguette | `tab/content.Panels 1..n`, esclusivo per `tab/panel`; ogni panel ha `Content 1..n` |
| `offcanvas/panel` | 5 pannelli e 6 content-wrap in 4 file | Offcanvas ha due slot non configurati | `Panels 1..n`, preferenza esclusiva per `offcanvas/panel`; il panel ha `Content 1..n` |
| `carousel/track` | track orizzontali in 5 pagine e campaign con 1-2 slide | molti track restano frame; gli slot esistono quasi solo sui controlli | `Items 1..n`, piu' slot/regioni opzionali per controls e dots quando realmente authoring-time |
| `form/compound-group` | 293 `form-group`, 26 strutture; la maggioranza e' gia' coperta dagli input | restano wrapper grezzi in form e tile | introdurlo soltanto per i casi composti; i campi semplici continuano a possedere il proprio `form-group` |

### 3.2 Pattern da modellare come composizioni specializzate

Questi pattern sono componentizzabili, ma non devono gonfiare il componente
generico che li contiene:

- sezione documenti + consensi;
- toolbar filtri/risultati;
- gruppo campi + azioni di una sezione form;
- hero/carousel panel;
- campaign slide;
- card content pattern ricorrenti;
- summary/receipt field groups.

La soglia e' la ricorrenza in piu' contesti reali. Un pattern presente soltanto
come quattro copie responsive dello stesso esempio non e' ancora una famiglia.

## 4. Strutture da assorbire nel padre

| struttura | kit | Figma | proprietario corretto |
|---|---:|---:|---|
| `main-pills-wrap` | 97 occorrenze, 75 file | almeno 73 frame esatti, 124 normalizzati | lo slot `main-pills.Content` deve rappresentare direttamente il wrap |
| `.content-wrap > .container` | 570, sempre un solo figlio strutturale | ripetuto nelle composizioni | `layout/content-wrap` |
| `tile-row`, `tile-col`, `tile-wrap` | 31 / 44 / 115 | raw dentro `tile.Content` e `tile/content.Fields` | `building-blocks/tile/content`; lo slot di Tile deve contenere la sua istanza, non ricostruirla |
| `panel-body` accordion | 44 collapse con un body | raw in alcuni slot | `building-blocks/accordion/item` |
| campaign element wrap | 8 slide con struttura stabile | duplicato nelle varianti | `building-blocks/campaign-slide` |
| hero scroll element | wrapper tecnico del carosello | `slide-current` e simili | `hero-homepage` / `hero-slide` |
| card heading/body/footer | ricorrenti ma dipendenti dalla famiglia | duplicati | oppure slot del card shell interno, non componenti pubblici autonomi |

## 5. Strutture gia' coperte da componenti da usare al posto dei frame

| frame/markup grezzo | componente esistente | azione |
|---|---|---|
| `btn-container` (235 occorrenze, 104 file) | `button-group/default` | estendere alignment/flow responsive e migrare; unificare i quattro slot in `Items` |
| `panel-group > panel` | `accordion/default` + `accordion/item` | usare le istanze; rendere `Items` esclusivo quando tutte le varianti sono coperte |
| `list-check`, `list-arrow` | `list/default` | usare `Items`; preferenza esclusiva per il building block corretto |
| `list-file` | `list/file` | contratto gia' corretto `1..n`, esclusivo |
| tabelle e figure | `table/default`, `figure/table`, responsive viewport | eliminare tabelle grezze dagli slot |
| `box-summary` fields | `box-summary/riepilogo` + summary field | configurare `Fields 1..n`, esclusivo |
| progress segments | `progress-bar` + item | contratto gia' corretto `2..n`, esclusivo |
| toggle group | `toggle/group` + single item | contratto gia' corretto `2..n`, esclusivo |
| breadcrumbs | `breadcrumbs` + item | contratto gia' corretto `2..4`, esclusivo |
| pagination | `pagination` + item/control | usare composizione esistente; non ricostruire 9-10 `li` grezzi |

## 6. Revisione di tutti i gruppi slot esistenti

### 6.1 Contratti sostanzialmente validi

- `.building-blocks/level-range.numbers`: `2..n`, solo value;
- `progress-bar.Segments`: `2..n`, solo progress item;
- `toggle/group.Items`: `2..n`, solo toggle item;
- `breadcrumbs.Items`: `2..4`, solo breadcrumb item;
- `tab/tab.Items`: `2..n`, solo tab item;
- `list/file.Items`: `1..n`, solo file item;
- `table/default.Caption`: `0..1`, solo caption;
- `table/default.Rows`: `1..n`, solo row/row-bordered;
- `figure/table`: `Figcaption 1..1` + `Table 1..1`, esclusivi;
- `table/responsive-viewport.Table`: `1..1`, esclusivo;
- `hero/intro.Advantage`: `1..1`, esclusivo;
- `building-blocks/abstract-advantage`: `Voci 1..n`, `Box 2..3`, `Righe 1..n`, esclusivi;
- `layout/content.Wrap`: `1..3`, preferred `layout/content-wrap` ma non
  esclusivo finche' ricerca, hero e carrier storici restano figli legittimi;
- `.layout/content-multiwrap.wraps`: `1..3`, solo `layout/content-wrap`; i due
  bordi grafici sono struttura interna del componente;
- `layout/page-shell.Intestazione` e `Footer`: `1..1`, esclusivi;
- `layout/page-shell.Contenuto`: `1..n`, volutamente eterogeneo.

### 6.2 Contratti da correggere o completare

| famiglia | problema | contratto proposto |
|---|---|---|
| `main-pills` | nella baseline: `Content Base 1..1` e quattro slot Alt | **eseguito**: un solo `Content 1..n`, sei preferred non esclusive; il padre possiede il ruolo di `main-pills-wrap` |
| `layout/content-wrap` | preferisce solo `main-pills`, ma nel kit contiene heading, row e grid | `Content 1..n`; preferred: grid row, main-pills, content heading/pattern; non esclusivo |
| `button-group/default` | quattro property per lo stesso ruolo, nessuna preferred | `Items 1..3` osservato; solo Button/Link compatibili; un solo slot |
| `accordion/default` | preferred item non esclusiva | `Items 1..n`, esclusivo dopo copertura completa degli item |
| `accordion/item` | `Content 0..1`, mentre il body del kit puo' avere piu' blocchi | `Content 0..n` oppure `0..1` solo se il figlio e' un componente body compositivo |
| `list/default` | preferred item non esclusiva | rendere esclusivo se tutte le family di item vivono nello stesso set |
| `list/content` | descrizione dice minimo 1, settings minimo 2 | riallineare a `1..n` o correggere la descrizione sulla base del widget reale |
| `tile/default.Content` | preferisce tile/content ma ammette altro | `1..1`, esclusivo; `Details 0..1` con preferred dedicata |
| `tile/content.Fields` | preferred tile/field non esclusiva | `1..n`, esclusiva quando leading/action non vengono mescolati nei Fields |
| `tile/content.Actions` | il preferred attuale non rappresenta sempre il vero disclosure button del kit | prima correggere il componente azione; poi `0..1`, esclusivo |
| `tile/field.Label` e `Value` | due slot senza contratto per contenuti spesso testuali | testo come property; slot soltanto per accessory/tag/rich value realmente variabile |
| `box-summary/riepilogo` | `Campi` senza settings | `Fields 1..n`, solo summary field |
| `modal.Body` | nessun contratto | `Body 1..n`, libero/guidato; `Actions 1..2`, solo Button o un Button Group |
| `offcanvas/default` | nella baseline: due slot non descritti e Code Connect su un nodo obsoleto | **eseguito**: `Primary items 1..n` e `Secondary items 0..n`, preferred `offcanvas/item`; aggiunti `offcanvas/item` e `offcanvas/panel` per le nuove composizioni |
| `.atom/carousel-b` e `carousel-dots` | quattro property Dots complessive senza contratto | un solo `Dots 1..n`, solo dot; valutare se i dots runtime debbano restare illustrativi e non authoring-time |
| `hero-homepage` | tre `Slide`; Code Connect legge anche `Pillole`, non presente nelle definition live | un solo `Slides 1..n`, solo hero-slide; spostare Pillole dentro hero-slide/advantage se e' contenuto del pannello |
| `banner-campaign` | otto property Slide senza settings | un solo `Slides 1..n`, solo campaign-slide; il kit osservato ne usa 1-2 ma il massimo non va congelato senza vincolo |
| `pill-showcase` | sei `Corpo` | un solo `Body 1..n` o `1..1` se il figlio e' un content pattern compositivo |
| `detailed/bg`, `reactive/icon`, `bg/stretch`, `news/default` | body slot assenti o frammentati, senza contratto | un `Body` per famiglia; cardinalita derivata dal shell scelto |
| `service` | due `Campi` per tono | un solo `Fields 1..n`, preferred input/form group; esclusivo solo dopo copertura dei compound field |
| footer accordion item | `Voci` senza settings | `Items 1..n`, preferred footer link/item |

## 7. `box-editable-area`: confine editoriale probabile

Il nome e il comportamento sono coerenti con una regione popolata da un
WYSIWYG, ma il repository non contiene una configurazione o una whitelist
autorevole del sistema di authoring. Il changelog la definisce come area per "contenuti testuali
semplici", escludendo liste di link e tabelle.

Il markup reale, tuttavia, contiene nelle 156 aree:

- 159 paragrafi, 61 `h3`, 22 `h2`;
- 58 liste con 267 `li`;
- 27 link;
- eccezioni con figure, tabelle, video e iframe.

Queste eccezioni possono essere demo, debito o ampliamenti successivi. Non vanno
trasformate automaticamente nella whitelist editoriale.

Modello Figma consigliato:

```text
content/editable-area
└─ SLOT Content 1..n
   preferred: Rich text, Heading, List, Media, Figure/Table...
   allowPreferredValuesOnly: false finche' testo/layer grezzi sono legittimi
```

Se tutti i blocchi WYSIWYG diventano componenti Figma, lo slot puo' diventare
esclusivo e rappresentare davvero la whitelist. Prima serve una fonte di verita'
del sistema di authoring.

## 8. Cose che non vanno componentizzate

- utility di spaziatura, allineamento e visibilita;
- ogni combinazione Bootstrap come variante autonoma;
- `row-space`, `row-fix`, `row-group` come tre componenti distinti: sono
  comportamenti/recipe di Grid Row;
- `panel`, `panel-heading`, `panel-body` come componenti pubblici universali:
  la stessa classe e' usata da card, accordion e tile con semantiche diverse;
- heading puramente tipografici senza layout o comportamento: usare text style
  e property testo;
- wrapper runtime creati da Slick: in Figma possono essere illustrati, ma non
  devono essere esposti come contenuto da authoring se il DOM li genera da solo;
- frame che esistono solo per compensare una misura del campione Figma.

## 9. Ordine di intervento

1. **Definire i confini**: confermare whitelist editoriale, Grid recipe e semantica dei
   body di Card/Box.
2. **Eliminare i carrier certi**: `main-pills-wrap`, tile wrappers, tabelle,
   liste e button container grezzi quando esiste gia' il componente.
3. **Unificare le 32 property frammentate**, preservando prima il contenuto delle
   istanze per property key.
4. **Configurare le 45 property senza settings**: descrizione, min/max,
   preferred, esclusivita, display-empty e stretch.
5. **Costruire i candidati forti**: Editable Area, Grid Row/Column, Fieldset,
   Tab Content/Panel, Offcanvas Panel.
6. **Estrarre le basi interne** di Card, Box e Abstract soltanto con migrazione
   visiva controllata.
7. **Rendere esclusivi gli slot** solo quando ogni figlio legittimo ha un
   componente e un Code Connect.
8. **Aggiungere guardie**: nessun nuovo frame `main-pills-wrap`, `tile-row`,
   `btn-container`, List o Table grezzo dentro uno slot gia' coperto.

## 10. Drift rilevati nella baseline

- ~~descrizione `main-pills.Content Base` troppo specifica rispetto al kit~~:
  risolta con `Content 1..n` e preferred compositive;
- `list/content`: min 1 in descrizione, min 2 nei settings;
- ~~Offcanvas Code Connect dice "contenuto non slot", ma il componente live ha
  gia' due slot non configurati~~: mapping spostato sul nodo live e contratti
  completati;
- Hero Code Connect legge `Pillole`, assente dalle property SLOT live rilevate;
- molti commenti Code Connect dicono che i limiti numerici non sono esposti
  dall'API, mentre il file live espone `slotSettings.minChildren/maxChildren`;
- 49 slot non avevano descrizione e 45 non avevano settings, quindi il nome era
  spesso l'unico contratto disponibile.

## 11. Intervento eseguito

### 11.1 Componenti e contratti introdotti

| componente | node ID | contratto principale |
|---|---|---|
| `layout/grid-column` | `17982:61` | 8 recipe; `content 1..n` |
| `layout/grid-row` | `17982:72` | 5 recipe; `columns 1..n`, solo Grid Column |
| `content/editable-area` | `17985:401` | `Content 1..n`, preferred non esclusive |
| `form/fieldset` | `17985:1257` | legend accessibile/visibile, separatore, `Content 1..n` |
| `tab/panel` | `17988:112550` | ID, `aria-labelledby`, stato active, `Content 1..n` |
| `tab/content` | `17988:112551` | `Panels 2..n`, solo `tab/panel` |
| `offcanvas/item` | `17996:2650` | ritmo del `.side-offcanvas-obj`, `Content 1..n` |
| `offcanvas/panel` | `17996:112733` | livello/ID/nome menu, `Items 1..n`, solo `offcanvas/item` |
| `.layout/content-multiwrap` | `18027:63` | pattern `01/02`; `wraps 1..3`, solo `layout/content-wrap`; pseudo-elementi interni |

`form/fieldset` e' quindi sia componente sia contenitore slottizzato: la
struttura semantica appartiene al componente, mentre i campi sono governati
dallo slot del padre. Non e' stato trattato come eccezione, ma come applicazione
della stessa regola usata per Tab e Offcanvas.

### 11.2 Componenti esistenti corretti

- `reactive/icon` (`8773:190534`): due property corpo consolidate in
  `Corpo#14349:3`; ripristinata `has-CTAs`; preservati 8/8 contenuti popolati;
- `main-pills` (`11765:3880`): cinque property consolidate in
  `Content#11765:0` su tutte le 20 varianti; cardinalita' `1..n`, sei preferred
  non esclusive e descrizione esplicita del possesso del wrapper;
- `atom/tab/tab-item` (`2442:24153`): aggiunte `Label`, `Target` e `Control ID`,
  ora usate dal markup per i legami ARIA;
- `offcanvas/default` (`11315:454`): i due slot live sono ora `Primary items`
  e `Secondary items`, con preferred `offcanvas/item`; Code Connect non punta
  piu' al vecchio set `11315:81023`.
- `layout/content` (`12580:43`): `wrap 1..3` mantiene
  `layout/content-wrap` come preferred, ma non e' piu' esclusivo. Le 32
  occorrenze residue contengono strutture legittime e ancora eterogenee:
  ricerca, hero, row e carrier fluidi.
- `.atom/content-multiwrap-pattern` (`15136:5866`): resta l'atomo visuale dei
  bordi, ma Code Connect non gli attribuisce piu' il markup del contenitore.

Per `main-pills` il censimento pre-migrazione ha trovato 365 istanze: 357
contenuti sulla chiave Base e 8 contenuti `lead` sulla chiave Alt D; Alt A/B/C
non avevano contenuti. Gli 8 override sono stati salvati e ripristinati durante
il ricablaggio, con geometria invariata. Dei 75 frame chiamati esattamente
`main-pills-wrap`, solo 4 erano carrier neutri e sono stati appiattiti. Gli altri
71 hanno gap, padding o clipping e non possono essere rimossi senza prima
trasformare il loro layout in una composizione equivalente.

### 11.3 Raffronto col kit HTML

- Grid Row/Column rappresentano le recipe realmente osservate in `.row`,
  `row-space`, `row-fix` e nelle combinazioni di colonne, senza esporre tutto il
  prodotto cartesiano Bootstrap;
- Fieldset conserva la semantica `<fieldset>/<legend>` e tratta la variante
  visuale della legend separatamente dal contenuto;
- Tab separa correttamente lista delle linguette e pannelli, con ID e relazioni
  `aria-controls`/`aria-labelledby` per istanza;
- Offcanvas separa guscio, pannello navigabile e item ritmico, come i wrapper
  `.offcanvas-panel` e `.side-offcanvas-obj` del kit;
- Editable Area resta permissiva: il repository prova l'uso WYSIWYG, ma non
  prova una whitelist completa e quindi non giustifica ancora uno slot esclusivo.
- `content-multiwrap-pattern` e' ora allineato alla struttura del CSS: lo slot
  contiene soltanto le fasce `.content-wrap`; i due bordi corrispondono a
  `::before` e `::after` e sono posseduti dal contenitore.

### 11.4 Correzione dei warning `layout/content`

Il warning mostrato in Figma era corretto rispetto al contratto dichiarato, ma
il contratto descriveva la struttura sbagliata. Nelle composizioni
`content-multiwrap-pattern` lo slot `Wrap` conteneva:

1. una o due istanze `layout/content-wrap`;
2. l'atomo del bordo superiore;
3. l'atomo del bordo inferiore.

Figma contava quindi quattro layer, superava il massimo di tre e trovava due
istanze non preferred. Nel kit, pero', i bordi sono pseudo-elementi assoluti:
non sono contenuto inseribile.

L'intervento ha:

- creato `.layout/content-multiwrap` con varianti `pattern=01|02`;
- spostato i due bordi nella struttura interna del componente;
- riservato `wraps` alle sole istanze `layout/content-wrap`;
- migrato 40 composizioni responsive, 36 con due wrap e 4 con uno;
- preservato nome, larghezza, altezza e padding responsive di ogni istanza;
- introdotto un'ancora di flusso alta 32 px per legare il bordo inferiore alla
  fine dello slot a xs, sm, md e lg.

### 11.5 Verifica

- `npx figma connect parse --skip-update-check`: 329 template, superato;
- `tools/check_template_props.mjs`: 329 template confrontati con il dump delle
  property live; nessun errore nei template introdotti o modificati in questo
  intervento. La scansione globale registra separatamente 45 drift preesistenti
  in famiglie fuori perimetro; un test negativo ha confermato che `getSlot` su
  una property TEXT viene bloccato;
- audit Figma su tutte le pagine: nessuna `limitViolation` nei componenti
  interessati e nessun frame temporaneo residuo;
- `main-pills`: 365/365 istanze sul solo `Content#11765:0`, 0 riferimenti alle
  quattro chiavi Alt, 8/8 contenuti `lead` presenti;
- `reactive/icon`: entrambe le varianti condividono `Corpo#14349:3`;
- `.layout/content-multiwrap`: 40/40 istanze sul componente finale, zero
  decorazioni dentro `wraps`, zero `limitViolation`; distribuzione 36 x due
  wrap e 4 x un wrap; allineamento del bordo inferiore verificato sui quattro
  breakpoint.

### 11.6 Seconda ondata: strutture ricorrenti e commenti sulle schermate

Il controllo successivo ha esteso la stessa regola oltre Fieldset e
Multiwrap: la semantica e il wrapper stabile appartengono al componente padre;
gli elementi ripetibili diventano slot; testi, ID, URL, stati e label restano
property. Le strutture introdotte o completate sono:

| struttura | nodo | decisione Figma | corrispondenza nel kit HTML |
|---|---|---|---|
| `tab/vertical` | `11314:461` | `Items 1..n`, solo item verticali | il padre possiede il `role=tablist`; gli item possiedono i singoli tab |
| `carousel-services` | `3514:50248` | `Services 1..n`, solo `.atom/carousel-serviceso` | il carousel possiede track e controlli; ogni servizio possiede label, link e immagine |
| `footer/link` | `18086:4848` | componente atomico con Label, Href e Title | corrisponde al singolo link della lista footer |
| `footer/accordion-item` | `14246:119148` | `Voci 1..n`, solo `footer/link` | l'accordion possiede heading e `<ul>`; il figlio possiede `<li><a>` |
| `footer/accordion` | `18174:432` | `Items 1..n`, solo `footer/accordion-item` | il padre possiede `panel-group`, comportamento accordion e ID condiviso; gli item restano ripetibili |
| `footer/social-link` | `18087:4869` | varianti per canale e property Href | corrisponde al singolo link social, non a un frame grafico grezzo |
| `footer/social-bar` | `18087:4936` | `Items 1..5`, solo social link; layout verticale/orizzontale | la barra possiede lista, spaziatura e orientamento; i figli possiedono link e icona |
| `box-message/frame` | `2240:6040` | `Action 0..1`, solo link/default | il box possiede testo e layout; la CTA e' un elemento opzionale sostituibile |
| `navigation/lever-item` | `18130:2973` | componente semantico che espone il link annidato | il figlio possiede `<li>`, il link interno possiede `<a>` |
| `navigation/lever-strip` | `18103:7446` | `Items 1..n`, solo lever item; allineamento start/center | il padre possiede scroll wrapper e `<ul>` delle categorie |
| `drilldown/layer` | `18118:2971` | varianti root/category/detail; Heading + `Items` | ogni livello del menu e' un pannello con lista e percorso gerarchico |
| `drilldown/menu` | `14812:1547` | `Layers 1..3`, solo drilldown layer; breakpoint e stato | a mobile mostra il livello corrente, da md mantiene visibile il percorso a tre livelli |
| `.building-blocks/offcanvas/profilo-content` | `17341:2698` | Intro, nome, email, telefono e ufficio come testo; azioni come istanze | i dati scalari non sono slot; i link restano componenti interattivi |
| `offcanvas/default` | `11315:454` | nome/livello profilo, Panel ID, Accessible name e Title come property | ID e attributi ARIA sono configurazione per istanza; i due gruppi di item restano slot |
| `pattern/card/news` | `8847:27602` | Data, heading, testo e Card ID come property; `Corpo` come slot | i campi editoriali semplici sono scalari; il corpo composito e' sostituibile |
| `carousel/h-scroll/box-message` | `18205:132347` | quattro breakpoint; `Items 1..n`, solo `box-message/frame` | il padre possiede pista, clipping, spaziatura e frecce della riga `slick-h-scroll-item-double` |
| `carousel/h-scroll/promotion` | `18205:133210` | quattro breakpoint; `Items 1..n`, solo le due famiglie promozionali | corrisponde alla riga `slick-h-scroll-item-double-optdevice-fullspace` |
| `carousel/h-scroll/mosaic` | `18205:133590` | xs/sm; `Items 1..n`, solo card mosaico | il padre comprende pista e dots della versione mobile di `mosaic-content` |
| `carousel/h-scroll/news` | `18205:135334` | quattro breakpoint; `Items 1..n`, solo `news/default` | il padre comprende pista e dots di `slick-h-scroll-items` |

Sono state inoltre migrate le occorrenze grezze osservate nelle pagine:

- 9 gruppi social del footer sono ora istanze di `footer/social-bar` e
  `footer/social-link`;
- le 4 barre di categorie della pagina Brand sono istanze di
  `navigation/lever-strip`;
- il menu Drilldown ha anche l'esempio `detail / Operazioni` ricostruito dai
  livelli reali del kit;
- le 8 CTA grezze di `box-message/frame` sono state preservate e ricablate
  nello slot `Action`;
- i link dell'accordion footer sono istanze di `footer/link`;
- le due versioni mobili del footer usano ora un'istanza del padre
  `footer/accordion`; audit su 72 istanze: 35 da 390 px, 36 da 720 px e il
  master, senza overflow;
- 14 strutture carousel grezze sono state sostituite dai quattro genitori
  `carousel/h-scroll/*`: 4 box message, 4 promozionali, 2 mosaico e 4 news;
  gli elementi ripetuti sono nello slot `Items`, mentre pista, ritaglio, dots
  e frecce restano proprietà strutturali del padre;
- le icone social ruotate sono state corrette alla fonte in
  `.atom/social-icons`, cosi' tutte le istanze ereditano orientamento zero;
- la barra social dei footer xs usa ora un vincolo centrale rispetto alla
  colonna fluida: verificate 52/52 istanze da 414 px, tutte contenute;
- gli atomi di supporto del footer, inizialmente fuori sezione, sono stati
  ricollocati nel contenitore della sezione Footer.

Per `building-blocks/abstract-advantage` la lista non e' stata trasformata in
un unico blocco opaco: il padre genera `<ul class="list-check">`, mentre lo slot
contiene direttamente gli item che generano i rispettivi `<li>`. In questo modo
le regole dello slot padre governano cardinalita' e tipi ammessi senza perdere
la semantica del kit.

### 11.7 Esito dei commenti verificati

| commento | esito |
|---|---|
| loghi social girati | corrette rotazioni del master e dei layer icona; verificato anche nelle pagine |
| barra social fuori posizione a xs | sostituita la coordinata del master da 767 px con un vincolo centrale fluido; 52/52 istanze contenute |
| componenti footer fuori sezione | spostati nella sezione Footer |
| profilo Offcanvas | dati esposti come property e link come istanze |
| versione menu dal kit | aggiunto stato detail/Operazioni e gerarchia responsive |
| lista senza `<ul>` | ownership assegnata al padre in Code Connect |
| barra categorie Brand | estratta in Lever Strip + Lever Item e migrate le quattro copie |
| carousel servizi | aggiunto slot Services con preferred esclusive |
| accordion e social footer | introdotti componenti figli, padre `footer/accordion` e slot governati dai rispettivi genitori |
| box message | CTA resa slot opzionale `0..1`; la segnalazione sugli elementi ripetuti è stata chiusa introducendo `carousel/h-scroll/box-message` |
| card news | heading mantenuto property; solo il corpo composito resta slot |
| altri carousel orizzontali | estratti i genitori Promotion, Mosaic e News; migrate tutte le 14 strutture censite |
| riga colorata sotto l'immagine A04 | eliminato il bleed nel master `hero/intro`: artwork e foto sono ora ritagliati dal confine dell'hero; verifica visiva xs/sm/md/lg |
| icone del blocco documentale Landing | verificate 36/36 istanze responsive: asset 64x64 visibile, centrato e con opacità 1 |
| profilo Offcanvas, verifica visiva | controllate xs/sm/md/lg: nessun overflow, contenuti e azioni leggibili, oscuramento e ancoraggio coerenti |
| `form/fieldset` fuori sezione | collocato nella nuova sezione `Fieldsets` della pagina Input, con lo stesso margine interno delle sezioni adiacenti |

La segnalazione A04 ha richiesto una correzione reale al master; Landing e
Profilo sono invece state chiuse con un controllo visivo e geometrico completo,
senza alterare componenti già coerenti con il kit.

I nuovi template Code Connect sono presenti e validati nel repository, ma i
nuovi node ID non risultano ancora pubblicati nel registro remoto di Figma. La
pubblicazione va eseguita nella normale release Code Connect: pubblicare ora con
il comando globale coinvolgerebbe tutti i template del file, non soltanto
quelli introdotti da questo intervento.

## 12. Backlog ordinato

Il censimento e l'architettura sono completi; non tutte le 32 property
frammentate vanno pero' ricablate nello stesso intervento. Il prossimo ordine
sicuro e': `service`, carousel dots, `pill-showcase`, `detailed/bg`, banner,
hero e infine `button-group/default`. Ogni famiglia richiede la stessa procedura
usata su `main-pills`: fotografia per property key, salvataggio degli override,
ricablaggio, ripristino e confronto geometrico. I 71 wrapper `main-pills-wrap`
non neutri entrano invece nella migrazione progressiva verso Grid,
Editable Area, Fieldset, List, Accordion e Button Group.

Il controllo finale delle `Pagine di esempio` rileva inoltre 50 warning
preesistenti, nessuno su `layout/content` o `.layout/content-multiwrap`:

- 32 `progress-bar.Segments` con un figlio rispetto al minimo 2;
- 4 `container.content` vuoti rispetto al minimo 1;
- 4 `building-blocks/accordion/item.Content` con tre figli rispetto al massimo 1;
- 2 `figure/table.Table` con un'istanza non preferred;
- 8 `abstract-advantage.Advantage` non preferred, quattro dei quali anche
  sopra il massimo.

Sono problemi di altre famiglie, non residui della migrazione multiwrap, e
vanno affrontati per famiglia senza allentare in blocco i limiti.
