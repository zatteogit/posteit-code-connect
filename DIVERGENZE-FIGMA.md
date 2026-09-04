# Divergenze fra la libreria Figma e il kit HTML

Documento per il team design, ricavato dalla mappatura Code Connect di **266 template**
sulla libreria **UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`): **173 componenti** —
oggi la copertura e' completa, ogni componente vivo ha il suo template — piu' **93 icone**
su `wh4cIS4loTocyflgpCl1ce`.

⚠ **Aggiornato il 14/08, e i numeri precedenti erano di mesi fa.** Qui c'era scritto «274
template, 166 componenti, 92 icone, 16 template della page Pagine»: la page Pagine e'
diventata frame e i suoi template sono stati rimossi, la copertura e' stata chiusa, e i
template sono stati **pubblicati** (`npx figma connect publish`, etichetta `Code`) — quindi
quello che segue non e' piu' una nota interna, e' cio' che chi apre la library vede in Dev
Mode.

Ogni voce nasce da un tentativo concreto di tradurre un componente Figma nel markup del
kit (`kit_posteit_current/`). Dove la traduzione non è stata possibile — o è stata
possibile solo a metà — il motivo è annotato nel template corrispondente, sotto
l'intestazione `DIVERGENZE FIGMA/CODICE`. Questo documento raccoglie quelle note e le
raggruppa per tipo di intervento.

**Come leggerlo.** La Parte A elenca cosa va cambiato in Figma, la Parte B cosa va
cambiato nel kit HTML/CSS. Sono due liste separate perché vanno a due squadre diverse.
La Parte C propone un ordine di lavorazione. La Parte D riguarda la sola page Pagine,
che ha uno statuto diverso dalle altre.

> **Da leggere insieme a [`MEDIAZIONE-FIGMA.md`](MEDIAZIONE-FIGMA.md), non da solo.**
> Questo documento guarda Figma *dal codice*, e con ciò assume che dove i due divergono sia
> Figma a sbagliare — la Parte A si intitola infatti "Da correggere in Figma". L'assunto non
> regge: la libreria ha un impianto a token (sei collection, tredici modi) che il kit non ha
> e non può avere. `MEDIAZIONE-FIGMA.md` rilegge la Parte A voce per voce distinguendo
> l'errore dal contratto, e **ribalta tre voci**: A1 (i componenti da non eliminare), il
> breakpoint nei nomi in A8 (è il meccanismo dei token responsive, non rumore) e A3.2 (parte
> dei testi è già legata alle Personas). Le voci ribaltate qui sotto sono lasciate com'erano
> per non riscrivere la storia: la correzione sta nell'altro documento.

Riferimenti come `card-bg-default.figma.ts` puntano ai file in `code-connect/`, dove
ogni divergenza è argomentata con i numeri di riga del kit.

---

## Il giro consolidato sulle divergenze (14/08)

Raccolte a macchina dai blocchi `DIVERGENZE FIGMA/CODICE` dei 266 template.
**596 voci in tutto, 34 gia' chiuse, 562 aperte su 135 template.** Non e' un
arretrato nascosto: e' la somma di mesi di note scritte accanto al codice che le ha
trovate, ed e' la prima volta che vengono contate insieme.

| Categoria | Voci | Template | Cos'e' |
|---|---|---|---|
| **MODELLO** | 74 | 56 | cambiano la FORMA del componente: due componenti che dovrebbero essere un asse, un asse che dovrebbe essere due, un nome che dice il contesto |
| CONTENUTO | 156 | 98 | property TEXT mancanti, `href` e `alt` senza carrier: il template emette segnaposto |
| KIT | 21 | 19 | difetti del **kit**, non di Figma — vanno segnalati a chi lo mantiene |
| ESTERNI | 16 | 14 | dipendenze da librerie esterne senza Code Connect, da sostituire con gli equivalenti interni |
| ALTRO | 295 | 123 | note di misura e di meccanismo, che non chiedono una modifica |


> ⚠ **Il primo censimento di questo peso era sbagliato, e vale la pena dire come.**
> Avevo pesato usando l'elenco delle istanze **troncato ai primi 40** componenti, e ne
> era uscito «46 su 56 a zero istanze» — un numero che non descriveva il file ma la mia
> lista. Con il conteggio completo sono **27**. Un elenco tronco non si annuncia: risponde
> a tutte le domande, coi numeri di quelli che ha.

### Ordine di attacco, per raggio d'azione (15/08)

Le istanze contate camminando i **200 frame delle pagine d'esempio**, che e' dove
vivono i consumatori veri — non con `getInstancesAsync`, che sugli alberi con SLOT
sbaglia in entrambe le direzioni. **29 dei 56 componenti hanno istanze vive, 27 no**:
e' la prima cosa che il peso dice, e da sola dimezza il lavoro.

| istanze | voci | componente |
|---:|---:|---|
| 940 | 1 | `.atoms/social-icons` |
| 339 | 2 | `.atom/top-menu-item` |
| 259 | 2 | `button/text/on-brand` |
| 192 | 1 | `Card/simple/icon` |
| 155 | 1 | `button/text/on-light` |
| 84 | 1 | `.atom/pagination/item` |
| 81 | 2 | `button-group/default` |
| 68 | 4 | `.building-blocks/list/item` |
| 68 | 1 | `hero/intro` |
| 48 | 1 | `.building-blocks/tile/content` |
| 32 | 2 | `Card/picture/stretch` |
| 24 | 2 | `.atom/pagination/control` |
| 24 | 1 | `.atom/tab/tab-item` |
| 24 | 1 | `.building-blocks/advantage-detail-spec/riga` |
| 20 | 1 | `.atoms/carousel-b` |
| 20 | 1 | `hero-homepage` |
| 16 | 1 | `Card/call/default` |
| 16 | 1 | `.atom/animation-objgroup` |
| 12 | 2 | `pagination` |
| 12 | 1 | `carousel-services` |
| 8 | 2 | `.pattern/card/picture/mosaic` |
| 8 | 1 | `Box summary/Default` |
| 8 | 1 | `.pattern/card/wizard` |
| 8 | 1 | `abstract/myposte-conti` |
| 8 | 1 | `media-wizard` |
| 6 | 3 | `.atom/content-pattern` |
| 4 | 2 | `abstract/my-poste` |
| 4 | 1 | `abstract/myposte-bacheca` |
| 4 | 1 | `Footer-MiCo` |

A **zero istanze** (le voci restano vere, ma non muovono nessun pixel oggi): `.atom/accordion-header/VOL/open/true`, `.building-blocks/accordion/item`, `.atom/text-input/input-field/prefix`, `toggle/element/switch`, `list/content`, `.atom/button-group/chip/multiple`, `.atom/accordion-header/closed/lg`, `box-message/rack/file`, `Embed/Video`, `Object related/Default`, `.atom/table/figcaption`, `.building-blocks/table/row`, `Figure/Table`, `List/Default`, `.atom/message/state`, `.atom/steps/item`, `.atom/slider-item/track`, `.atom/slider-items/label-container`, `select`, `text-field/text-field`, `toggle/boxed-group`, `.building-blocks/drilldown/separator`, `.atom/modal-header`, `abstract/default-6col`, `.atoms/carousel-arrow`, `cosa-ti-serve`, `.atom/skip-link`.


### Le 74 strutturali, per tema

#### Altro strutturale — 36 voci

- **.atom/button-group/chip/multiple** (`9187:14846`) — `Selected` E `Checked` NON SONO SEPARABILI IN CODICE. In Figma sono due varianti booleane distinte (presumibilmente: fondo pieno contro spunta ✓), ma nel DLS discendono entrambe dallo stesso `input:checked`: - il fondo pieno da `.switch input:checked + span.lever` (riga 1100); - la spunta da `.switc
- **button/text/on-brand** (`9223:641`) — IL CSS AGGANCIA I FIGLI PER POSIZIONE, non per classe: `> span:nth-child(1)` è l'icona e `> span:nth-child(2)` l'etichetta. Aggiungere o riordinare uno <span> rompe il layout senza che nessuna classe lo segnali. Da irrobustire nel DLS.
- **button/text/on-light** (`9225:20778`) — Vale anche qui la nota di `button/default/on-dark`: la famiglia on-white / on-light / on-dark è una tassonomia di CONTESTO applicata al componente sbagliato. Nel CSS il contesto è `.mode-light` / `.mode-dark` sulla sezione (11 occorrenze di `content-wrap … mode-light` nel kit), mai una classe sul bo
- **box-message/rack/file** (`12377:10458`) — IL TIPO DI FILE È UNA CLASSE, non un dato: `list-file-pdf`, `-doc`, `-excel` scelgono il glifo. In Figma non c'è l'asse corrispondente, e nel kit di produzione compare `list-file-excel`. Emetto quella, ma un componente che disegna un allegato senza saperne il tipo è incompleto.
- **.building-blocks/accordion/item** (`10711:86`) — `presentation` è espressa solo a metà sull'item: `panel-pills` sta sul .panel, ma la classe che governa davvero la resa (`panel-group-accordion` vs `panel-group-pills`) sta sul CONTENITORE, che un template di item non può emettere. Per `standard` l'item non porta nessuna classe distintiva: le due va
- **.building-blocks/accordion/item** (`10711:86`) — `disabled` esiste solo per `presentation=pills` (nel set non c'è la combinazione standard+disabled) e la classe `panel-pills-disabled`, pur presente nel CSS, NON è usata in nessuna pagina del kit: è codice morto o mai adottato. Da verificare col team prima di considerarla supportata.
- **.building-blocks/tile/content** (`10717:154`) — `expanded` non ha controparte dentro `.tile-row`. Nel kit l'espansione è l'idioma Bootstrap collapse e vive su DUE elementi che stanno FUORI da questo componente: - la classe `.collapsed` sul bottone `.show-more` (pills-light-genericform-tile.html riga 122); - il pannello fratello `.panel-collapse.c
- **Card/picture/stretch** (`417:4584`) — e la classe storica `panel-cards-picture-stretch`, entrambe senza controparte in Figma. Servirebbero quattro property booleane (`stretch-xs/sm/md/lg`) invece di un enum, più un valore `all`.
- **Card/simple/icon** (`250:3377`) — `Icon Type` NON HA CONTROPARTE NEL DOM. In Figma è un INSTANCE_SWAP che punta a componenti `Badge-80x80/...`; nel kit l'icona è una `background-image: url('/assets-da/core/img/ico/ico-generic-document@2x.png')` inline sul `.panel-wrap`. Non essendoci un elemento da renderizzare, emetto il percorso s
- **Embed/Video** (`11302:10471`) — IL COMPONENTE NON HA NESSUNA PROPERTY, e quindi non dice quale delle due forme sia. Sono due markup diversi con lo stesso contenitore: serve un asse `sorgente = file \| youtube`. Emetto la forma `basic`, che è quella con i sottotitoli e quindi la più completa.
- **Object related/Default** (`11304:10483`) — L'AREA CLICCABILE CAMBIA COL VALORE DELL'ASSE (vedi sopra) e il disegno non lo mostra: due varianti che sembrano «con e senza titolo» sono in realtà «tutto il blocco è un link» contro «solo il titolo lo è». Va scritto sul componente.
- **.pattern/card/picture/mosaic** (`417:4370`) — `line-clamp line-clamp-3` sul paragrafo (cards-picture-mosaic-01.html riga 23) TRONCA il testo a un numero fisso di righe: è la classe che tiene allineate le card in una griglia. Non ha nessuna property in Figma, dove il testo è semplicemente più corto. La emetto perché senza di essa le card in riga
- **.pattern/card/picture/mosaic** (`417:4370`) — TRONCA il testo a un numero fisso di righe: è la classe che tiene allineate le card in una griglia. Non ha nessuna property in Figma, dove il testo è semplicemente più corto. La emetto perché senza di essa le card in riga si disallineano, ma il numero di righe (3 qui, `line-clamp-2 line-clamp-sm-3 l
- **.atom/table/figcaption** (`10844:10938`) — IL PADDING DIPENDE DA UNA CLASSE CHE FIGMA NON MODELLA. Il CSS distingue: dentro `.figure-table-bordered` il padding è `16px 24px` col filetto visibile, altrimenti `16px 0` col filetto trasparente (core.css 11829-11832). `Figure/Table` non modella `figure-table-bordered`, che nel kit è la forma più 
- **.building-blocks/list/item** (`10725:95`) — La famiglia `file` ha nel kit tre modificatori sul <li> (`list-file-pdf`, `list-file-doc`, `list-file-excel`) che in Figma non hanno property: emetto `list-file-pdf` come default. Da notare che oggi i tre modificatori sono VISIVAMENTE IDENTICI — puntano tutti allo stesso background-image `076a-descr
- **.building-blocks/list/item** (`10725:95`) — Nella famiglia `applfunction` il markup del kit avvolge il bottone in <span class="applfunction applfunction-download"> (cerca-spedizioni.shtml riga 252). Il modificatore (-print / -download / -share) non ha property in Figma, quindi emetto la sola classe base `applfunction`. Nota: `.applfunction` n
- **List/Default** (`10725:209`) — `tone` sta sull'item (`.building-blocks/list/item`) ma la classe è `list-black` sull'<ul> (`.list-file.list-black li a`, _base-element.scss 3755), quindi appartiene a QUESTO componente. Va spostata qui: oggi l'item espone un valore che non può rendere e la lista non ha modo di dichiararlo.
- **.atom/message/state** (`2228:16829`) — `.icon-small-square` da sola non ha colore: tutte le regole sono nella forma `.box-messages.box-success .icon-square-success` (riga 4106), quindi l'icona si colora SOLO dentro un `.box-messages` con la classe di stato corrispondente. Questo atomo emette markup valido solo lì dentro, e la classe `box
- **.atom/steps/item** (`11666:3035`) — `ultimo` NON HA CONTROPARTE NEL MARKUP. In codice è `:last-child`, quindi si risolve da sé componendo la lista; in Figma è un asse di variante. Se l'ultima voce del disegno non ha `ultimo=true`, il markup emesso resta corretto e a divergere è il disegno.
- **.atom/slider-item/track** (`2276:11091`) — `state` DUPLICA quella di `.atom/slider-item` e di `slider`. La classe `form-range-disabled` sta su `.form-range`, cioè sul componente `slider`: va dichiarata solo lì e fatta scendere.
- **.atom/text-input/input-field/prefix** (`8841:165767`) — MANCA LO STATO DISABILITATO. Quando il campo è disabilitato l'addon nel kit prende `input-group-addon-disabled` (righe 136, 148, 250, 273): è una classe a sé, non ereditata dal `.form-group.disabled`. Questo atomo non ha nessuna property `state`, quindi dentro un campo disabilitato emette un addon c
- **.atom/text-input/input-field/prefix** (`8841:165767`) — `phone` e `monetary` PRODUCONO LO STESSO MARKUP a meno del testo: sono lo stesso `.input-group-addon`. Con una property TEXT per il contenuto le due varianti collasserebbero in una, lasciando solo `phone-choice` come forma davvero diversa.
- **text-field/text-field** (`8841:166211`) — `form-group-abs` è la classe dell'etichetta flottante ed è su TUTTI i campi del kit: non è modellata in Figma, la emetto sempre. Se esistesse un campo con etichetta fissa servirebbe una variante.
- **toggle/element/switch** (`2054:1249`) — LO STATO DISABILITATO È A METÀ. `toggles-disabled` sta sul contenitore `.toggles`, che è emesso dal genitore `toggle/single/switch`: questo atomo può solo mettere l'attributo `disabled` sull'input. Senza la classe, il binario resta colorato. Espongo il valore in metadata.props e lo faccio leggere al
- **toggle/element/switch** (`2054:1249`) — NEL DLS `.lever` È SOVRACCARICO. La stessa classe disegna due controlli diversi: qui il binario dell'interruttore (`.toggles label input + .lever`, _forms.scss 1218-1297) e altrove la pastiglia dei chip (`.switch input + span.lever`, righe 1079-1150). Le due regole non si sovrappongono solo perché i
- **.atom/pagination/control** (`2250:10390`) — MANCANO I CONTROLLI "PRIMA" E "ULTIMA". Il kit ha anche `.pagination-first` e `.pagination-last` con le etichette testuali "Prima" e "Ultima" (righe 1137-1143 e 1162-1168), nascosti con `class="hide"` sul <li>. La variante `versus` ha solo due valori: servono `first` e `last`.
- **.atom/pagination/item** (`2250:10234`) — LO STATO DISABILITATO RESTA UN LINK ATTIVABILE. Nel kit `.pagination-disabled` è solo vernice — colore e `cursor: not-allowed` — su un `<a href="#">` che resta focalizzabile e cliccabile. Emetto la classe del kit senza inventare `aria-disabled`, ma è un difetto del kit, non una scelta di questo temp
- **pagination** (`2250:10427`) — I CONTROLLI "PRIMA" E "ULTIMA" NON SONO ISTANZE. `.atom/pagination/control` copre solo precedente e successiva, quindi devo scrivere qui il loro markup invece di riusare il figlio mappato. Aggiungendo i due valori all'atomo si risolverebbe.
- **.atom/modal-header** (`11964:70`) — LA CLASSE `.modal-basic` NON STA QUI. Sta sul `.modal` radice, che è emesso dal genitore: questo atomo può cambiare il proprio contenuto (h2 → span) ma non può dichiarare la classe che ne produce la resa. `kind` viene quindi esposta in metadata.props e letta dal genitore.
- **.atom/content-pattern** (`13803:5119`) — ⚠ SU `.mode-reverse` NON È QUESTA SAGOMA. Con quella classe il kit rende una figura diversa — alta 28, a `bottom: 0`, `background-position: top center`, e a xs due forme fatte solo di `box-shadow` bianca (core.css 8695-8703 e 12901-12920). Le due pagine dell'area clienti sono entrambe `mode-reverse`
- **.atom/content-pattern** (`13803:5119`) — `concept-app` È UN PREREQUISITO, non un contorno: il selettore è `#content-abstract.concept-app.content-pattern::after` e senza quella classe la regola non aggancia. Non è modellato come dipendenza.
- **.atom/content-pattern** (`13803:5119`) — IL CARRIER SUI CONSUMATORI È QUESTA STESSA ISTANZA. Sui tre `abstract/*` che ospitano l'onda la property è un BOOLEAN `content-pattern`, che non sa dire quale dei due disegni; ma ogni variante da sm in su **contiene un'istanza di questo set** (il layer `content-pattern ::after`), che l'asse ce l'ha.
- **.atom/top-menu-item** (`2904:6468`) — NEL RAMO CON TENDINA `active` NON È EMETTIBILE. Il kit non mette mai `active` sul `<button>`: la classe esiste solo sull'`<a>`. Espongo comunque il valore in metadata.props, ma con `has-dropdown=true` non produce markup.
- **.atoms/carousel-arrow** (`13465:5144`) — `disabled` NON TOGLIE IL BOTTONE, lo spegne: resta focalizzabile e nel flusso. Nel kit non porta `disabled` né `aria-disabled` — solo la classe. Emetto la classe del kit senza inventare l'attributo, ma un bottone che sembra disattivato e resta premibile è un difetto, del kit.
- **carousel-services** (`3514:50248`) — `equalize-group` NON È MODELLATA. È la classe che pareggia l'altezza delle voci (`equalize-group-1` sulla home, `equalize-group-2` più `equalize-forced` nell'area riservata): senza, le voci con etichetta su due righe sballano l'allineamento. La emetto, ma il numero del gruppo dipende da quanti grupp
- **.atom/skip-link** (`12579:46`) — QUALE BOTTONE, NON SOLO CHE È UN BOTTONE. `tipo=azione` copre due casi che il JS tiene distinti, `skipBtnHelp` e `skipMenu`, con etichette e bersagli diversi. Emetto il primo, che è quello presente ovunque; se servono entrambi, l'asse deve avere tre valori e non due.

#### Il nome dice il contesto, non la forma — 26 voci

- **button/text/on-brand** (`9223:641`) — QUESTO NON È UN BOTTONE TESTUALE. Il nome `button/text/on-brand` lo mette nella famiglia di `button/text/on-white\|on-light\|on-dark`, ma non condivide NIENTE con loro: non è un `.btn`, non ha `Size` né `Margin`, non ha lo stato `disabled`, e le sue regole CSS stanno nel blocco navbar e non in quell
- **.atom/accordion-header/VOL/open/true** (`2448:21959`) — `VOL` NEL NOME È IL CONTESTO, non la forma. Il markup è quello del wizard VOL, ma non c'è nessuna classe `vol-*`: è la stessa intestazione che userebbe qualunque `.panel-group-pills`. Il nome dice dove è stata vista, non com'è fatta.
- **Box summary/Default** (`11305:81027`) — `receipt` NON È UNA VARIANTE DELLE ALTRE TRE. È una ricevuta: ha un titolo `h5`, righe di prezzo a 14, un TOTALE semibold e una nota 12/18, cioè un CONTENUTO diverso, non un contenitore diverso. Le altre tre si distinguono solo per la superficie. Metterle sullo stesso asse fa sembrare intercambiabil
- **Card/call/default** (`633:9270`) — L'illustrazione non ha property per `src`/`srcset`/`alt`: l'INSTANCE_SWAP sceglie l'asset in Figma ma il nome del componente non è un percorso. Emetto gli asset del kit (`ico-cloud-assistenza-01`). Nel kit l'`alt` è "Lorem impsum" — refuso del kit, non lo riporto: emetto un alt vuoto perché l'immagi
- **.pattern/card/wizard** (`6283:102526`) — L'illustrazione non ha property per `src`/`srcset`/`alt`: l'INSTANCE_SWAP sceglie l'asset in Figma ma il nome del componente non è un percorso. Emetto l'asset del kit (`ico-cloud-consulente`). L'`alt` nel kit ripete il titolo ("Ti chiamiamo noi", riga 34): lo emetto vuoto perché l'immagine è decorat
- **.building-blocks/list/item** (`10725:95`) — `family` NON è una property dell'item. Nel kit TUTTE le classi di famiglia (`list-check`, `list-arrow`, `list-file`, `list-bordered`, `list-icon`, `list-inline-basic`, `list-applfunction`) stanno sull'<ul>, mai sul <li> (_base-element.scss 3367, 3391, 3447, 3467, 3520, 3724 — tutti i selettori sono 
- **.atom/slider-items/label-container** (`2276:10896`) — Il nome del componente è al plurale (`slider-items`) ma descrive UNA sola etichetta. Da uniformare con `.atom/slider-item`, che è al singolare.
- **select** (`2019:4719`) — `show-label=false` È UN RISCHIO DI ACCESSIBILITÀ. In Figma nasconde l'etichetta; in codice non posso semplicemente non emetterla, perché la select resterebbe senza nome. Emetto la label con `sr-only`, che è l'idioma che il kit usa altrove per lo stesso scopo (form-searchbar, OTP). La property andreb
- **toggle/boxed-group** (`2076:4704`) — IL GRUPPO NON C'È. Questo componente si chiama "boxed-GROUP" ma disegna UNA SOLA opzione: nel kit sono n `.box-rack` fratelli dentro un `<fieldset>` con la sua `<legend>` (righe 1000-1064), ed è la legend a dare il nome al gruppo per gli screen reader. Qui emetto il singolo `.box-rack`. Va rinominat
- **.atom/pagination/control** (`2250:10390`) — `versus` è un nome poco chiaro (e non è una parola italiana né inglese d'uso): meglio `direction`.
- **.atom/tab/tab-item** (`2442:24153`) — `tab state` è un nome con lo spazio: da rinominare `state`, coerentemente con il resto della libreria.
- **.building-blocks/drilldown/separator** (`11317:460`) — `drilldown-section-obj` È LA CLASSE DI TUTTI I BLOCCHI della sezione, e il separatore la porta come tutti gli altri: non è un elemento a parte, è un blocco che invece di contenuto porta una linea. Emetto entrambe le classi — con la sola `-separator` il blocco perde le spaziature comuni.
- **list/content** (`587:4441`) — IL NOME È GENERICO. `list/content` non dice che si tratta di una navigazione a tab: convive nella stessa libreria con `List/Default` della page Display, che è tutt'altra cosa. Da rinominare, per esempio `tab/vertical`.
- **pagination** (`2250:10427`) — I NOMI DELLE PROPERTY SONO OPACHI. `has-prima` e `has-dopo` sono in italiano e non corrispondono a ciò che governano: nel kit le due classi sono `pagination-first` e `pagination-last`, cioè "prima" e "ULTIMA" — non "dopo". Vanno rinominate `has-first` e `has-last`.
- **abstract/default-6col** (`4289:38891`) — È LO STESSO COMPONENTE DI `abstract/default-12col`. L'unica differenza è la classe di colonna, che nel kit è comunque una responsabilità della PAGINA che ospita l'intestazione, non dell'intestazione stessa — come già documentato per le card in `card-bg-default.figma.ts`. I due vanno unificati con un
- **abstract/my-poste** (`3447:63563`) — `has subtitle` GOVERNA LA DATA DELL'ULTIMO ACCESSO, non un sottotitolo: il nome della property non dice cosa mostra. Da rinominare.
- **abstract/myposte-bacheca** (`3988:100021`) — `option` HA UN SOLO VALORE (`close`), e per di più il nome non dice cosa governa: presumibilmente un accordion di filtri chiuso. Una variante con un valore solo non è una variante. Da rinominare e completare, o rimuovere.
- **abstract/myposte-conti** (`4028:131786`) — `has subtitle` NON GOVERNA UN SOTTOTITOLO. Nel kit il blocco a destra è fatto di due metadati — il canale ("BancoPosta online - Internet Banking") e la data dell'ultimo accesso — allineati a destra e in corpo piccolo: non è un sottotitolo né per posizione né per funzione. La property va rinominata (
- **.building-blocks/advantage-detail-spec/riga** (`3132:45865`) — IL NOME È TROPPO GENERICO. `list` convive nella stessa libreria con `List/Default` (Display) e `list/content` (Navigation), che sono tutt'altro: questa è UNA RIGA di una tabella di caratteristiche, non una lista. Da rinominare, per esempio `.atom/hero/spec-row`.
- **.atom/animation-objgroup** (`13835:5270`) — NON SONO TUTTE BOLLE. Nel gruppo 01 lo span 4 è un **triangolo** fatto coi border (`width:0; height:0` più due border trasparenti), e gli span 3, 5 e 6 sono **anelli** (border 4px), non dischi. Il nome del componente dice «objgroup» e non «bolle» per questo.
- **.atom/top-menu-item** (`2904:6468`) — NEL KIT LA VOCE "TG Poste" È UN'IMMAGINE, non testo (riga 30): un `<img class="logo-tgposte">` al posto dello `<span>`. Non è modellata come variante e non è emettibile da qui. In Figma esiste come componente separato (`tgposte`, di libreria esterna) fra le dipendenze di `header` (la famiglia unica:
- **.atoms/carousel-b** (`2885:36225`) — IL NOME È OPACO. `.atoms/carousel-b` non dice che è la barra dei controlli dell'hero: "b" distingue questo carosello da un altro, ma solo per chi conosce la convenzione. Da rinominare, per esempio `hero/carousel-controls`.
- **.atoms/social-icons** (`2993:2104`) — IL COMPONENTE COPRE DUE BARRE DIVERSE, e il nome dice solo la prima. Nel kit lo stesso markup serve la barra del FOOTER (`includes-da/footer/footer-content-main.html`: facebook, instagram, twitter, youtube, linkedin — «Visita il nostro canale X», href al profilo) e la barra CONDIVIDI (`includes-da/o
- **cosa-ti-serve** (`2724:29160`) — NEL KIT NON È UN COMPONENTE. Nessun include, nessuna classe `cosa-ti-serve`, una sola occorrenza in una pagina di esempio. Quello che emetto è la composizione che quella pagina usa — quindi markup reale — ma non è riusabile: se il componente deve entrare nella libreria, va estratto in un include del
- **hero/intro** (`12357:2958`) — IL BREADCRUMB È UNA RIGA A SÉ dentro questa sezione (`col-sm-7 hidden-sm hidden-xs`), non un componente esterno: sotto md sparisce e basta. In Figma non è un asse.
- **media-wizard** (`11760:2736`) — L'ILLUSTRAZIONE È CABLATA. `ico-cloud-risparmia-tempo` è nel markup e non ha property in Figma, dove la dipendenza dichiarata è `Risparmia tempo Copy` — un componente di libreria esterna il cui nome contiene per di più il suffisso "Copy", segno di un duplicato mai rinominato. Va sostituito con una p

#### Asse responsive mancante o finto — 7 voci

- **button-group/default** (`9187:14807`) — `layout=stacked` NON È UNO STATO STABILE, è una banda. Il `block-xs` che impila vale solo sotto 767: da sm i due bottoni tornano affiancati comunque. In Figma `layout` è un asse senza breakpoint, quindi una variante `stacked` guardata a lg descrive una resa che il kit non ha. O l'asse diventa respon
- **button-group/default** (`9187:14807`) — `responsive` HA LO STESSO PROBLEMA AL CONTRARIO: la classe `btn-responsive` (`core.css` media query :6393) va sul singolo `.btn`, non sul contenitore, e un template genitore non può iniettare classi nell'output dei figli. Il valore resta esposto in metadata.props e basta.
- **.atom/accordion-header/closed/lg** (`2448:21952`) — IL NOME DEL COMPONENTE PORTA `lg`, MA NON È UN BREAKPOINT. Nel kit non esiste nessuna regola responsive su `.accordion-toggle` dentro `.panel-group-pills`: è la stessa intestazione a tutte le bande. È lo stesso schema già segnalato su `square-controls/lg` e `progress-bar/blu-stimato-25%` — una tagli
- **Card/picture/stretch** (`417:4584`) — IN FIGMA I BREAKPOINT SONO ESCLUSIVI, NEL KIT NO. `breakpoint` è un enum a scelta singola, ma nel kit le classi si combinano liberamente: `mode-lg-stretch mode-xs-stretch` (cards-picture-stretch-01.html riga 1), `mode-sm-stretch mode-md-stretch mode-lg-stretch` (stretch-00.html riga 1), `mode-lg-str
- **list/content** (`587:4441`) — `breakpoint` HA UN SOLO VALORE (`lg-md-sm`), e il nome dice perché: sotto sm questa navigazione NON esiste. Il kit la nasconde con `hidden-xs` sulla colonna (riga 30) e al suo posto mostra una `<select class="form-control self-select">` con le stesse voci (righe 12-27), collegata dal JS tramite `dat
- **abstract/my-poste** (`3447:63563`) — `mode-reverse` NON HA PROPERTY, e cambia il disegno della sagoma. È la classe che trasforma la banda azzurra sporgente in un filetto bianco alto 28 dentro il bordo (vedi la nota su `content-pattern`). Entrambe le pagine dell'area clienti ce l'hanno, quindi qui la emetto come parte del markup; ma se 
- **hero-homepage** (`3657:96423`) — `sm-wide` E `md-wide` NON SONO BREAKPOINT, e il nome non lo dice. Sono la larghezza massima della banda che porta lo stesso nome senza suffisso (991 per sm, 1199 per md — misurato sul set, con altezza e figli identici al gemello). Servono perché il pannello è fluido e una variante Figma ha una largh

#### Due componenti che sono un asse — 2 voci

- **.atom/accordion-header/VOL/open/true** (`2448:21959`) — QUESTO E `closed/lg` SONO LO STESSO COMPONENTE IN DUE STATI. Le differenze sono `aria-expanded` e la spunta, che sul gemello è già un booleano: un asse `state = closed \| open` li unirebbe, e ogni correzione dal kit si pagherebbe una volta invece di due. Nel nome di questo, per giunta, lo stato comp
- **Footer-MiCo** (`7153:133065`) — NON È UN FOOTER DIVERSO. Rispetto a `Footer` cambiano solo la larghezza e l'ordine delle due colonne della prima riga, più il blocco `.partnership-area`. Con una BOOLEAN `has-partnership` e una VARIANT per la disposizione, i due componenti collasserebbero in uno — evitando che una modifica al footer

#### Asse senza controparte nel markup — 2 voci

- **.building-blocks/list/item** (`10725:95`) — `state` non ha nessuna controparte nel markup, per tutti e quattro i valori: - `hover` è la pseudo-classe `.list-file li a:hover` / `.list-arrow li a:hover` (_base-element.scss 3749, 3548); - `first` / `rest` sono la posizione nella lista, resa da `.list-bordered li:first-child` (_base-element.scss 
- **.building-blocks/table/row** (`10663:13760`) — `state=hover` non ha controparte nel markup (pseudo-classe CSS): mappato a stringa vuota. Utile in Figma per la documentazione, inerte nel codice.

#### Serve uno slot invece di un asse — 1 voci

- **Figure/Table** (`10698:192`) — `placement=bottom` È INCOMPLETO E LO RESTERÀ finché non si tocca l'atomo. L'ordine nel DOM lo controllo da qui, ma la classe `caption-bottom` va sull'elemento <figcaption>, che è emesso da `.atom/table/figcaption` — il quale non ha nessuna property per dichiararla e scrive sempre e solo `class="figc


## Parte A — Da correggere in Figma

### A1. Componenti che non producono markup (da eliminare o da segnare come documentali)

Tre componenti Figma rappresentano decorazioni che nel CSS sono `::before` / `::after`.
Nel DOM non esiste nessun elemento corrispondente: i template li mappano a stringa vuota,
perché qualunque markup emesso raddoppierebbe la linea già disegnata dal CSS.

| Componente | Cos'è davvero |
|---|---|
| `.atom/tab/line` | due pseudo-elementi distinti: il filetto grigio di `.default-nav-tabs-container::after` e l'indicatore blu di `.default-nav-tabs>li.active::after` |
| `progress-bar/divider` | il `::before` del segmento `.progress-bar-extra` |
| `.atom/accordion/indicator` | il `+`/`−` degli accordion è `content:` su `.accordion-toggle::after` |

Averli come componenti indipendenti invita a posizionarli a mano nel disegno, mentre in
codice compaiono (o non compaiono) da soli.

**Un secondo gruppo ha lo stesso problema per un motivo diverso: lo genera slick a
runtime.** Frecce, puntini e bottone di pausa dei caroselli non sono nel markup — il kit
scrive solo contenitori vuoti (`campaign-slick-dots`, `campaign-arrows`) che il JS
riempie. Componerli in pagina produce controlli doppi: i propri e quelli di slick.

- `.atoms/carousel-arrows` — le frecce di slick sono `background-image` su
  `<button class="slick-prev">` (`accessible-slick-theme.scss` 314-336)
- `.atoms/carosusel-b-item` — il puntino, con la barretta di autoplay che si riempie con
  continuità in 8 secondi: `empty`/`full` sono i due estremi di un'animazione, non due stati
- il bottone di pausa di `.atoms/carousel-b` — l'icona è un **carattere Unicode** (`⏸`),
  non il simbolo `057a-pause-m` dello sprite che il componente dichiara; e nel DOM slick
  lo mette in cima allo slider, non dentro `.hero-h-scroll-controls`
- `.atom/carousel-scroll` — stessa cosa per le frecce dello scroll orizzontale

Va deciso caso per caso se il componente serve a **comporre** (e allora va tolto, perché
non si compone) o a **documentare** uno stato generato (e allora va segnato come tale).

→ `atom-tab-line.figma.ts`, `progress-bar-divider.figma.ts`,
`atom-accordion-indicator.figma.ts`, `atoms-carousel-arrows.figma.ts`,
`atoms-carosusel-b-item.figma.ts`, `atoms-carousel-b.figma.ts`,
`atom-carousel-scroll.figma.ts`

### A2. Componenti duplicati (da unificare)

Coppie o gruppi di componenti che producono lo stesso markup, o che differiscono per
qualcosa che dovrebbe essere una property.

- **`button/*/on-white`, `/on-light`, `/on-dark`** — nel DLS il tema è un *contesto*:
  `.mode-light` / `.mode-dark` stanno sulla sezione (`_base-element.scss` 2684-2760), mai
  sul bottone. Quattro componenti producono markup identico. Vanno unificati in un solo
  `button/text` e `button/default`, spostando la scelta del fondo su un componente di
  sezione con variante `mode`.
- **`.atom/user` (Section) e `progress-profile-level` (Feedback)** — lo stesso
  `.navbar-object` con lo stesso cerchio di avanzamento e lo stesso nome utente.
- ~~`codice-OTP`/`OTP-item` duplicati della famiglia OTP Input~~ — **smentito dal
  gate A-02 del 03/08/2026**. I due componenti Section rendono un CAPTCHA
  immagine con azioni Ascolta/Riprova; i componenti Input rendono caselle OTP.
  Sono contratti distinti e i vecchi Code Connect Section erano errati.
- **`abstract/default-12col` e `/default-6col`** — identici a meno di `col-sm-12` contro
  `col-sm-6`. E la larghezza è comunque una responsabilità della pagina che ospita
  l'intestazione, non dell'intestazione.
- **`.atom/pill-showcase/image/verticale` e `.atom/pills-showcase/image/estesa`** — un
  solo `<picture>` con due `<source>`: l'art direction la fa il browser con una media
  query, non la scelta di un componente diverso. (Da notare anche il singolare/plurale
  incoerente fra i due nomi.)
- **`Footer` e `Footer-MiCo`** — cambiano solo larghezza e ordine di due colonne, più il
  blocco `.partnership-area`. Basterebbe una BOOLEAN `has-partnership`.
- **`box-message/frame` e `box-message/head-my-poste`** — stesso `.box-frame`, stessa
  tripletta picture-wrap / box-wrap / CTA. Differiscono per colore e icona: due property
  che a `frame` mancano.
- **`popover` e `popover-link`** — identici a meno del contenuto. Con uno slot
  collasserebbero in uno.
- **`.pattern/card/picture/mosaic` e `/mosaic-stretch`** — differiscono per due classi di
  layout e per il componente immagine usato (uno interno, uno esterno).
- **`square-controls/lg` e `/sm`** — `.square-control` non ha nessuna classe di taglia: la
  dimensione la decide la colonna Bootstrap che lo contiene.
- **`.building-blocks/table/row` e `/row-bordered`** — producono markup identico; esistono
  solo perché `bordered` è modellato sia come variante della tabella sia come componente
  riga.

### A3. Property mancanti

#### A3.1 — Slot al posto di elenchi fissi

Il numero di figli è cablato nel disegno: non se ne possono aggiungere né togliere.
`List/Default` ha già lo slot giusto ed è il modello da estendere.

`toggle/group`,
`button-group/chip`, `Box-Rack`, `pagination`, `breadcrumbs`, `slider`, `text-field/OTP`,
`header/pubblica`, `Footer`, `Accordion/Default`, `carousel-services` (dieci voci),
`banner-campaign` (n pannelli), `hero/scheda-prodotto/boxed` (tre pillole),
`hero/scheda-prodotto/tabella` (quattro righe), `cosa-ti-serve`,
`.atom/carousel-scroll`.

**Checkpoint C-NAV-01 (03/08/2026).** Per i tab il census ha ristretto la
correzione al solo main vivo `tab/tab`: `tab/alfabeto` e i suoi 8 consumer sono
ghost. Il contratto candidato sostituisce gli otto booleani con `SLOT Items` e
aggiunge `align=default|distributed`; prima della mutation è obbligatoria una
probe isolata della condivisione dello slot fra varianti. La cardinalità reale
del glossario è 25 item, non 26.

La probe del 03/08 è passata: due varianti hanno condiviso una sola definition
`SLOT Items` e un'istanza ha accettato il terzo figlio. Il materiale temporaneo
è stato rimosso. `instance.getSlot` non appartiene al Plugin runtime (è un
helper Code Connect): per i census usare il figlio diretto `type=SLOT`.

Il candidato `11796:1734` applica ora il contratto: 8 varianti, un solo slot,
10 item default e 25 distributed, senza i BOOLEAN. Il legacy resta intatto
fino al gate a 26 item. Per neutralizzare i binding copiati la sola sequenza
accettata dall'API è component sublayer → clear refs → slot.

Gate di cardinalità superato: 25→26 item su xs, altezza e baseline invariate,
overflow soltanto orizzontale e slot custom preservato al cambio `align`.

**Risolto C-NAV-01.** Il nuovo main `tab/tab` `11796:1734` ha sostituito le due
voci rimosse dall'elenco sopra: 8 varianti, un solo `SLOT Items`, zero BOOLEAN,
10/25 item e gate a 26. Legacy e alfabeto restano ghost perché tutti i loro
consumer sono ghost. Code Connect usa lo slot sul nuovo ID. Le property testuali
e di aggancio di `.atom/tab/tab-item` restano una divergenza separata.

Il caso peggiore è `text-field/OTP`: ogni casella emette lo stesso `id` segnaposto, perché
l'atomo non sa in che posizione si trova. Il markup risultante ha otto elementi con lo
stesso id — HTML non valido, che rompe il legame `label[for]`.

#### A3.2 — Testi cablati nel disegno

Componenti senza **nessuna** property di testo, quindi non utilizzabili così come sono:

`Card/comparison/default`, `.pattern/card/news`, `.pattern/card/appointment/office`,
`.pattern/card/appointment/consultant`, `stepper`, `breadcrumbs`, `.atom/tab/tab-item`,
`.atom/breadcrumbs-item`, `.atom/pagination/item`, `abstract/default-12col` e `-6col`,
`abstract/login`, `abstract/logo-PosteID-Prelogin`, `abstract/my-poste`,
`abstract/myposte-bacheca`, `abstract/VOL`, `hero-homepage`,
`hero/scheda-prodotto/*` (tutti e quattro), `head-pill`, `list`, `media-wizard`,
`outcome`, `pill-showcase`, `carousel-services`, `cosa-ti-serve`, `.atoms/modal-header`,
`.atom/carousel-serviceso/sm-xs`, `footer` (colonne di link).

Fa eccezione **`abstract/registrazione-prelogin`**, che le property TEXT ce le ha
(`h1`, `subtitle`): è il modello da estendere agli altri dodici abstract. Il nome `h1`
però descrive il tag e non il contenuto — meglio `title`.

I casi più gravi sono quelli in cui il testo cablato è **informazione contrattuale**:
il prezzo di `abstract/VOL` (l'intestazione di un flusso di acquisto), la nota legale
sotto le pillole di `hero/scheda-prodotto/boxed` e di `hero-homepage`, la nota in piccolo
di `pill-showcase`.

#### A3.3 — Valori numerici resi come enum

`progress-bar-circle` (`state` a quattro quarti), `slider` (`value` = 0/50/100,
e mancano del tutto `min`, `max`, `step`). Nel DOM
sono numeri liberi: le varianti coprono solo alcuni casi.

`progress-bar` è stato risolto in B-04: il valore è TEXT sull'item e il parent
modella soltanto il layout compositivo con SLOT.

#### A3.4 — Altre property mancanti

- `text-field/text-field` non ha il **tipo di campo**: nel kit lo stesso componente copre
  `text`, `tel`, `number` e `password`, che cambiano la tastiera su mobile e la validazione.
- ~~`.atom/table/figcaption` non ha come dichiarare `caption-bottom`~~ — **RISOLTO**, e questa
  voce era già stantia quando l'ho riletta il 29 luglio 2026. L'atomo è un component set con
  la variante `placement=top|bottom`, e la variante `bottom` porta fondo `#f5f5f7`
  (`VariableID:2641:3589`), filetto `#c6c6c9` (`/3583`), padding `16 24 16 24` e peso
  Regular. `placement=bottom` **non è più visivamente rotto**.

  Restava però un residuo, corretto il 30 luglio: `line-height`. Il kit dà
  `1.375rem` = **22px** (`core.css` 11841), Figma ne aveva 24 — ereditati da
  `semantic/typography/body/line-height/medium`, condiviso con tutto il corpo del testo. La
  scala non aveva un gradino da 22 (salta da 20 a 24), quindi sono stati aggiunti
  `primitive/typography/line-height/2-5` = 22 e
  `semantic/typography/body/line-height/compact`. La variante `bottom` scende da 84 a 80px,
  la `top` resta a 24 e a 52px.

  Due note tecniche per chi ci torna: `boundVariables.lineHeight` è un **array** come
  `letterSpacing`, quindi `setBoundVariable` vi si **accoda** invece di sostituire — va usato
  `setRangeBoundVariable(0, len, "lineHeight", v)`, che rimpiazza il segmento e collassa
  l'array (verificato: una binding, non due). E i quattro testi dell'atomo **non portano
  nessun text style** (`textStyleId` vuoto): legano `fontSize`, `fontFamily`, `fontWeight`,
  `lineHeight` e `letterSpacing` **per nodo**, cioè scavalcano il carrier che dovrebbe
  governarli. Non l'ho cambiato perché riguarda l'intero componente e non la sola resa, ma è
  la stessa classe di difetto dei token su `ALL_SCOPES`.
- `Figure/Table` non modella `figure-table-bordered`, che è la forma più comune nel kit
  (3 occorrenze su 5).
- `.atom/text-input/input-field/prefix` non ha uno stato disabilitato, quindi in un campo
  disabilitato il prefisso resta acceso.
- `button-group/default` non ha l'allineamento: `Card/comparison/default` ha bisogno di
  `btn-container-center`, che il gruppo non sa emettere.
- **Gli oggetti di barra non dichiarano se sono `<a>` o `<button>`.** Nel kit l'assistenza
  è un `<button>` che apre un pannello, l'area personale un `<a href>` che naviga: stessa
  forma, comportamenti opposti. Manca su `.atom/top-menu-action`, `.atom/main-menu-item`,
  `.atom/top-menu-item` (dove `has-dropdown` fa da proxy implicito).
- **Gli attributi che legano un oggetto al suo pannello sono per-istanza e non hanno
  property**: `aria-controls`, `data-menu-pnl`, gli `id` che reggono `aria-labelledby`.
  Senza, il bottone non apre nulla. Vale per `.atom/top-menu-item`,
  `.atom/main-menu-item`, `.atom/user`.
- Le **immagini sono cablate** ovunque: nessuna property per `src`, `srcset` o `alt` su
  `.atom/pill-showcase/image/*`, `hero/scheda-prodotto/*`, `media-wizard`,
  `abstract/logo-postepay-text` (che esiste **per** mostrare un logo),
  `Footer-MiCo` (che esiste **per** mostrare il logo di un partner),
  `.atom/carousel-serviceso/sm-xs`.
- `.atoms/social-icons` non ha property per l'`href`: su un link social l'URL è il
  contenuto principale.
- `outcome` non ha una VARIANT `state`: sa rappresentare solo il successo (vedi A10).
- `head-pill` e `.atom/top-menu-action` hanno **istanze icona fisse** dove servirebbe una
  property INSTANCE_SWAP.

### A4. Property sul componente sbagliato

La classe che governa la resa vive sul contenitore, la property sul figlio (o viceversa).

| Property | Sta su | Dovrebbe stare su |
|---|---|---|
| `family`, `tone` | `.building-blocks/list/item` | `List/Default` (nel DLS `.list-*` è sull'`<ul>`) |
| `presentation` | `.building-blocks/accordion/item` | `Accordion/Default` |
| `expanded` | `Tile/Default` | dove sta anche il bottone che apre il collapse |
| `feedback` | `.atom/input/OTP` | `text-field/OTP` (la classe `has-*` è sul gruppo) |
| `state` (errore) | `toggle/element/checkbox-radio` | `toggle/single/checkbox-radio` (`has-error` è sul `.form-check`) |
| `state` (disabled) | `toggle/element/switch` | `toggle/single/switch` (`toggles-disabled` è sul contenitore) |
| `position` | `.atom/user` | il componente header (nel kit è sul `.navbar-wrap`) |
| `responsive` | `button-group/default` | il singolo bottone (`btn-responsive` è sul `.btn`) |
| `active` | `.atom/slider-item/track` | non esiste: il binario è unico |
| `focus` | `.atom/pill-showcase/image/verticale` | `pill-showcase` (`mode-img-*` sta due livelli sopra) |
| `bg color` | `media-wizard` | il `.main-pills` che lo avvolge |

### A5. Property duplicate fra genitore e figlio

Vanno tenute allineate a mano e nulla lo impone.

- `presentation` — `Accordion/Default` e il suo item
- `family` — `List/Default` e il suo item
- `layout` — `Tile/Default` e `.building-blocks/tile/content`
- ~~`type` — `toggle/group`, `toggle/single/checkbox-radio` **e** `toggle/element/checkbox-radio`~~
  **CHIUSA il 05/08**: l'asse e' stato tolto dal gruppo (ricostruito senza varianti). Resta su
  singolo e atomo, ma non e' duplicazione di emissione: l'`<input type>` lo scrive solo l'atomo,
  e la property del singolo serve a scegliere quale variante dell'atomo mostrare
- ~~`state` — su tutta la catena dei toggle, con nomi diversi a ogni livello~~ **CHIUSA il
  05/08 (atto 31)**: un solo vocabolario, `state = enabled|disabled|error` e
  `selected = true|false`. Erano **quattro nomi per due domande**. Resta aperto l'incrocio
  **disabilitato + errore**, che il kit rende e un asse solo non puo' esprimere

### A6. Il valore non scende nel figlio

Un template genitore non può iniettare classi o stili nell'output di un figlio. Dove la
property sta sul genitore ma il markup che la esprime sta nel figlio, i due **non possono**
restare allineati finché non si aggiunge la property all'atomo.

- ~~**`progress-bar` → `progress-bar/item`**~~ **Risolto B-04:** `value` e
  `label` vivono sull'item; il parent emette lo SLOT senza fallback 25%.
- **`text-field` → `.atom/text-input/input-field/prefix`**: lo stato disabilitato non
  raggiunge il prefisso.
- **`Figure/Table` → `.atom/table/figcaption`**: `placement=bottom` non può aggiungere
  `caption-bottom`.
- **`pill-showcase` → `.atom/pill-showcase/image/verticale`**: con
  `picture-position=right` il genitore cambia la classe del blocco testo ma non quella
  dell'immagine, che ha `picture-wrap-left` cablata. **La variante `right` è incompleta.**

### A7. Istanze che puntano all'asset sbagliato

- **`.atom/input/state`** contiene istanze dello sprite (`base/003a-error-m`,
  `dettaglio/006a-success-m`, `dettaglio/009a-close-m`), ma nel kit lo stato del campo è un
  `<img>` verso tre file autonomi (`input-state-error/warning/success.svg`). Due asset set
  diversi. In più l'istanza per l'avviso è una **X di chiusura**, non un simbolo di avviso.
- **`.atom/message/state`** punta alle varianti `b` (`003b`, `005b`) mentre il kit usa le
  `a` (`003a`, `005a`), che sono le uniche presenti nell'include.
- **`.atom/pagination/control`** dichiara due icone dello sprite; il kit usa i glifi `«` e `»`.
- **`.atom/top-menu-action`** dichiara l'icona placeholder `000a-placeholder-c` invece di
  `028a-help-m` / `027a-account-circle-m`.
- **`.building-blocks/list/item`**: `icon=card` punta a una cornetta
  (`dettaglio/038a-call-m`). ~~`icon=shipping` a un segnaposto
  (`dettaglio/062a-my-location-m`)~~.

  *Ricensito il 29 luglio 2026.* **`icon=shipping` è già corretta**: punta a
  `dettaglio/070a-local-shipping-2-m`. Metà di questa voce non è più vera.

  **`icon=card`: l'icona giusta non esisteva, ora esiste.** `066a-credit-card-m` era nello
  sprite e nel kit come tre file (`066a-credit-card-m.svg`, `-neutral100`, `-primary33`) — e
  **usata in 3 file reali** (`right-side-offcanvas-profilo.html`,
  `pages/posteit-area/private/myposte/index.shtml`) — ma non nella libreria icone Figma: la
  sequenza saltava da `dettaglio/065a-phone-iphone-m` a `dettaglio/067a-redeem-m`.

  Creata il 29 luglio 2026 come `dettaglio/066a-credit-card-m` (`15094:151`, key
  `8db44a00b02d9cdb6a3c50fa7457abfbfeea96ce`), costruita **dall'SVG del kit** con
  `createNodeFromSvg`, quindi la geometria è quella del kit e non una ricostruzione: Vector
  19,9×15,95 a (2, 4). Struttura verificata campo per campo contro le sorelle — COMPONENT
  24×24, un solo `Vector`, fill legato a `VariableID:8434:737` (`🎨 Illu_Cross/Nero`),
  constraints `SCALE`/`SCALE`, winding `NONZERO`. Aggiunto anche il template Code Connect
  che mancava.

  **Pubblicata e agganciata il 30 luglio 2026: questa voce è CHIUSA.** `icon=card` punta ora
  a `dettaglio/066a-credit-card-m`, e tutte e tre le varianti `family=icon` corrispondono
  all'icona che il template dichiara (`sim`→`064a`, `card`→`066a`, `shipping`→`070a`).
  Maschera, dimensione 24×24 e rettangolo del colore verificati dopo lo swap: invariati.

  Una nota di processo che è costata un giro a vuoto: la prima pubblicazione della libreria
  **non ha incluso il componente nuovo** — le sorelle leggevano `CURRENT` e lui
  `UNPUBLISHED`. Nel dialogo di pubblicazione i componenti nuovi stanno in una sezione da
  spuntare a parte. Verificare sempre con `getPublishStatusAsync()` prima di dare per fatto
  un aggancio.
- **`.atoms/social-icons`**: le icone social esistono nello sprite (`503a`…`507a`) ma nella
  libreria icone Figma gli id `501a`-`510a` sono categorie di prodotto. **La numerazione
  delle due parti è disallineata.**

  *Precisato il 29 luglio 2026.* Non è un disallineamento di posizione, è una **collisione
  uno-a-uno**: gli stessi cinque numeri portano significati diversi nei due sistemi.

  | id | sprite del kit | libreria icone Figma |
  |---|---|---|
  | `503a` | facebook | `myposte/503a-conti` |
  | `504a` | Instagram | `myposte/504a-finanziamenti` |
  | `505a` | twitter | `myposte/505a-investimenti` |
  | `506a` | youtube | `myposte/506a-energia` |
  | `507a` | linkedin | `myposte/507a-posta-pacchi` |

  Una sola numerazione non può ospitare entrambi, quindi non è risolvibile aggiungendo
  componenti: va deciso quale dei due sistemi rinumera. È il motivo per cui quei cinque id
  restano senza template Code Connect.

  Gli altri due id dello sprite scoperti — `060a-pin-drop-m` e `500a-cap-c` — **non sono
  invece una lacuna**: cercati su tutti gli `.html` e `.shtml`, compaiono solo in
  `sprite-viewer.html`, il catalogo dello sprite. Nessuna pagina li rende, quindi non c'è
  resa da pareggiare e non serve crearli in Figma.
- **`.atoms/carousel-b`** dichiara `dettaglio/057a-pause-m`, un id che nel kit compare solo
  *dentro* lo sprite: nessun markup lo usa (l'icona reale è il carattere `⏸`).
- **`head-pill`** dichiara `Icon/Hardware/065a-phone-iphone-m`, con un prefisso
  (`Icon/Hardware/`) che non corrisponde ai `dettaglio/` e `base/` usati ovunque altrove.

### A8. Nomi

**Refusi** — `reccomended` con una `m` sola (`Card/detailed/bg`, `toggle/boxed-group`);
`botton` per `bottom` (`popover`); `carosusel` per `carousel` (`.atoms/carosusel-b-item`,
propagato anche nella dipendenza dichiarata da `.atoms/carousel-b`);
`has-breacrumb-back` per `has-breadcrumb-back` (`abstract/logo-PosteID-Prelogin`);
`template-template-form-esito` con il prefisso ripetuto; `template-cerca -cerca` con uno
spazio prima del trattino e il nome ripetuto; `abstract/myposte-bacheca ` con **uno spazio
in coda**, che rende il componente difficile da cercare; `file-upload_small` con
l'underscore fuori convenzione.

**Nomi duplicati** — due componenti diversi si chiamano entrambi `square-controls/sm`
(nodi `2128:1645` e `2128:1661`). Differiscono per aspect ratio, che nel DLS ha già la
classe `.ratio-2-1`: vanno rinominati per rapporto (`4-3` / `2-1`), non per taglia.

**Nomi automatici** — `Property 1` su `popover`, `popover-link` e `template-form`: è il
nome che Figma assegna a una variante senza nome. Su `carousel-services` il terzo valore di
`breakpoint` si chiama letteralmente `breakpoint3`, segnaposto mai rinominato.

**Numeri di versione nel nome** — nove dei trenta componenti della page Pagine portano un
suffisso `-1.10` o `-1.11`, e i numeri divergono fra componenti che dovrebbero essere
coerenti (`template-Form - VOL -1.10` contro `template-Form - Base -1.11`). È un
versionamento manuale che rende i nomi instabili: la cronologia dei file Figma lo fa già.

**Il contesto o il breakpoint nel nome** — dice *dove* si usa il componente, non *com'è
fatto*, e quasi sempre è impreciso. `.atom/carousel-serviceso/sm-xs` (nel kit la voce è la
stessa a tutti i breakpoint: cambia solo `slidesToShow` lato JS), `head-pill` con
`myposte-bacheca-lg` e `-sm`, `square-controls/lg`,
`header/privata/xs`, `header/VOL-dispositive-preventivi/xs`, `tab/tab/xs`,
`accordion-search-sm-xs-a/xs/close`, `list/bullet-link/lg-md-sm/5`, `lista-item-lg`.

**Nomi fuorvianti** — `Box-Rack` emette la `<ul class="list-file">` che contiene le righe,
mentre nel DLS `.box-rack` è la **riga**; `toggle/boxed-group` disegna una sola opzione, non
un gruppo; `button/text/on-brand` non è un bottone testuale; `list/content` non dice che è
una navigazione a tab; `list` (Section) è **una riga** di una tabella di caratteristiche e
convive con `List/Default` e `list/content`, che sono tutt'altro;
`hero/scheda-prodotto/tabella` non produce nessuna `<table>`;
`abstract/logo-PosteID-Prelogin` non è un'intestazione ma un blocco di contenuto dentro la
pagina di login; `.atoms/carousel-b` non dice di essere la barra controlli dell'hero;
`Empty State - Ora sei pronto per migliorare_yellow` contiene una frase d'interfaccia e un
colore; `Risparmia tempo Copy` porta il suffisso "Copy" di un duplicato mai rinominato;
`form control component /small subtitle` ha uno spazio prima della barra e la parola
"component" dentro il nome di un componente.

**Lingua e convenzioni miste** — `has-prima` / `has-dopo` su `pagination` sono in italiano,
e `dopo` non corrisponde a `last`; `versus` su `.atom/pagination/control` non è né italiano
né inglese d'uso (meglio `direction`); `has-panel-RinnovoServizio-PosteID` mescola italiano,
inglese e CamelCase; `tab state` con lo spazio; `Box-Rack` con maiuscole e trattino contro
`box-rack-item` tutto minuscolo; `Breakpoint` maiuscolo su `login-template` contro
`breakpoint` ovunque altrove; `has-breadcrumb`/`has-button` col trattino su
`abstract/profilo-PosteId` contro `has breadcrumb`/`has button` con lo spazio sugli altri
abstract; `.atoms/` e `.atom/` convivono come prefisso, così come
`.atom/pill-showcase/…` al singolare e `.atom/pills-showcase/…` al plurale.

### A9. Componenti nella page sbagliata

- **`button/text/on-brand`** (Action) e **`progress-profile-level`** (Feedback) sono
  oggetti della barra di navigazione: il loro CSS vive nel blocco navbar e vale solo dentro
  `#content-navbar`. Vanno in Navigation o Section.
- **`template-modale`** (Pagine) è l'unico componente vero di quella page: è un pannello
  sovrapposto, riusabile. Va in Section o in Feedback, e il prefisso `template-` va tolto.
- **`codice-OTP` e `OTP-item`** (Section) sono un CAPTCHA storico, non un campo
  OTP. Non vanno spostati in Input né assorbiti; una futura rinomina CAPTCHA
  richiede prima una vera ancora DOM/accessibilità.

### A10. Varianti disegnate ma mai implementate

Non hanno nessuna classe nel DLS né occorrenze nel kit. Vanno implementate o rimosse.

- ~~`file-upload`: `success`, `error`~~ **RIMOSSE il 05/08 (atto 32)**, con prova per valore: i tre
  colori di stato del kit compaiono su **213 elementi della stessa pagina** e **zero volte** nei
  sottoalberi upload. Ciò che segue un caricamento riuscito è la `ul.list-file` fratella, cioè un
  altro componente da comporre
- ~~`file-upload_small`: `uploading`, `error`~~ **CHIUSA il 05/08 (atto 37): la famiglia è confluita in `list/file/item` ed è stata ritirata.** Il problema era più grande della variante: misurato
  il 05/08, questa famiglia non rende **nessuna** delle due forme del kit (`.dragging-upload` alto 311
  e `.input-upload`, che è il **campo di testo**, alto 40). Lo stato `success` è la riga
  `.box-rack.box-cyan` dentro `ul.list-file`, cioè la stessa classe di **`list/file/item`**, a cui
  mancava lo stato con l'azione «elimina»: era un **asse mancante**, non una cancellazione — aggiunto `action=delete`, le 5 righe vive migrate, il set ritirato con la guardia a zero istanze
- ~~`progress-bar/item`: quattro varianti `+ gradient`~~ **Risolto B-04:** erano
  i quattro stati `kind=extra` reali del kit, ora riclassificati e vincolati a 55 px.
- `box-rack-item`: `ko`
- ~~`toggle/single/checkbox-radio`: `warning`~~ **CHIUSA il 05/08 (atto 31) — e la voce diceva la
  cosa sbagliata**: non era una variante senza classe da implementare o rimuovere, era **l'errore
  chiamato con un altro nome**. Istanziava gia' `enabled error` dell'atomo e dipingeva `#BA1B1B`
  coi token `color/feedback/*/error`, e il kit ha `.form-check.has-error` (`core.css:5417-5424`,
  `5510-5517`). Rinominata `error`. Una lista costruita sui **nomi** propone cancellazioni; la
  stessa lista costruita sulla **resa** propone rinomine.
- `box-message/default/small`: `shadows` (la regola `box-shadow` è **commentata** nel DLS)
- `.atom/list/content-item`: `icon-variant` (le voci del kit sono di solo testo)
- `box-message/head-my-poste`: `has price info`
- `head-pill`: `fill 1`, `fill 2`, `myposte-bacheca-lg`, `myposte-bacheca-sm` — quattro
  varianti su cinque senza nessuna classe nel DLS; le mappo tutte su `box-cyan`, ma è una
  scelta arbitraria da confermare. E `fill 1` / `fill 2` sono indistinguibili fra loro.
- `header/PosteID`: `privata`, `funnel` (il kit ha una sola pagina PosteID)
- `abstract/profilo-PosteId`: `has-illustration`, `has-panel-RinnovoServizio-PosteID` —
  **non emettibili**: non c'è niente da emettere né in Figma né nel kit
- `abstract/myposte-conti`: `has body text`, `has button` (l'intestazione dei conti ha solo
  breadcrumb, titolo e meta)
- `hero/scheda-prodotto/base`: `has price` (nel kit il prezzo compare su `elenco` e
  `tabella`, non su `base`)
- `outcome`: la CTA secondaria non esiste in nessuna pagina del kit

### A11. Combinazioni non realizzabili

Il disegno mostra stati che il CSS non può produrre insieme.

- **`.atom/button-group/chip/multiple`**: `Selected` e `Checked` discendono entrambe da
  `input:checked` — la combinazione `Selected=true` / `Checked=false` non esiste. E il CSS
  **nasconde l'icona** quando il chip è selezionato (`_forms.scss` 1147), quindi
  `Has icon=true` + `Checked=true` non è realizzabile.
- **`.atom/button-group/chip/single`**: `Checked` ha un solo valore ed è inerte sui radio —
  la spunta è un selettore `input[type='checkbox']:checked`.
- **`slider`**: `state` ha `default` ed `enabled`, che producono lo stesso markup.
- **`outcome`**: `has-cta-h` e `has-cta-v` producono lo **stesso** markup, perché nel DLS
  non esiste nessuna classe che impili le CTA in verticale. E sono indipendenti: si possono
  spegnere entrambe, lasciando una pagina di esito senza via d'uscita.
- **`.atom/top-menu-item`**: con `has-dropdown=true` la property `active` non è emettibile,
  perché il kit non mette mai `active` sul `<button>`.
- **`abstract/myposte-conti`**: `breakpoint` ha due valori `xs` (`xs-1`, `xs-2`) fra i quali
  nel markup non cambia nulla.

**Varianti con un solo valore** — non sono varianti: `header/privata`.`state`,
`header/VOL-dispositive-preventivi`.`state`, `list/content`.`state`,
`abstract/myposte-bacheca`.`option` (che per di più non dice cosa governa),
`nav-PosteID`.`user`, `template-form`.`Property 1`. Vanno completate o rimosse.

### A12. Dipendenze da librerie esterne

Non mappabili da questo file, quindi non risolvibili nei template. È la categoria più
numerosa emersa dalla page Section, e la ragione per cui molti template di sezione
emettono il markup del kit invece di comporre figli.

| Esterno | Sostituire con |
|---|---|
| `link` (in `Card/bg/stretch`) | `button-group/default` — nel kit quella CTA è un bottone |
| `list/container` (in `Card/comparison/default`, `Card/detailed/bg`, `abstract/VOL`, `hero/scheda-prodotto/elenco`) | `List/Default` |
| `.atom/card-picture/image` (in `.pattern/card/picture/mosaic-stretch`) | `.building-blocks/media/picture/image` |
| `button/href` (in tutti i `box-message/*`, `file-upload`, `hero-homepage`, `header/pubblica`, `codice-OTP`) | `button/default/on-light` o `button/text/on-white` |
| `single-button/on-light` (in `text-field/search`, `abstract/default-*`, `abstract/logo-PosteID-Prelogin`, `abstract/myposte-bacheca`, `cosa-ti-serve`, `hero/scheda-prodotto/*`, `outcome`, `template-modale`) | `button/icon/on-light` o `button/default/on-light` |
| `.atom/button-href-group` (in `banner-campaign`, `pill-showcase`) | `button-group/default` |
| `breadcrumb`, `breadcrumb/2`, `breadcrumb/3` (in otto componenti) | `breadcrumbs` + `.atom/breadcrumbs-item` |
| `CTA` (in `abstract/login`, `abstract/VOL`) | `button/text/on-white` o `button/default/on-light` |
| `input-field/default`, `input-field/special/*` (nei template di form) | `text-field/text-field` |
| `lista-box-item` (in `template-Form - Funnel Privacy`) | `toggle/group` + `toggle/single/checkbox-radio` |
| `accordion-search-sm-xs-a/xs/close` | `.context-specific/accordion-header/search/*` |
| `Link-switch` (in `abstract/myposte-conti`) | non esiste ancora: va estratto (vedi A14) |
| `atoms/carousel-dots` | `.atoms/carosusel-b-item` |
| `banner md`, `banner-campaign-alfa/left/lg` | `banner-campaign` |
| `card/default/icon-center/default`, `appuntamento` | `Card/simple/*` |
| `card-trendy/trendy/{lg,md,sm,xs}/dark` | `card/trendy/single` e `/stretch` (quattro componenti per un breakpoint: nel kit `.panel-cards-trendy` è uno solo con media query) |
| `Dividers` (in `popover-link`, `template-cerca`) | nel DLS il separatore è un `border-top`, non un componente |
| `Carta postepay` (in `abstract/logo-postepay-text`) | va rimosso: lì c'è un logo, non una carta |
| `Risparmia tempo Copy` (in `media-wizard`) | un'istanza pulita o una property immagine |

**Il caso limite è `template-Form - VOL`, che dichiara sei componenti esterni per lo stesso
accordion** — `.atom/accordion-header/VOL/open/true`, `atoms/accordion-header/closed/lg`,
`accordion/sm/open`, `accordion/sm/close`, `accordion/xs/open`, `accordion/xs/closed` —
mentre `Accordion/Default` con `.building-blocks/accordion/item` li copre tutti con due
property. Lo stesso schema spiega nomi come
`input-field/special/phone-prefix-fixed/default/none/value`: **sei livelli di nome al posto
di due property.** È il motivo per cui la libreria esterna ha così tanti componenti.

Restano legittimamente esterni: `Poste Italiane`, `brand/logo/posteitaliane`, `tgposte`,
`Badge-80x80/*`, `Carte/*`, `Profilo`, `card/dashboard`, `back-sm-xs`, i `pattern/myposte/*`
e i `pattern/homepage/*`.

### A13. Legami di accessibilità che attraversano due componenti

L'`id` sta su un componente e l'attributo che lo referenzia sull'altro: nessuno dei due
può emettere la coppia completa, quindi **il legame va ricucito a mano in integrazione**.

- CTA e titolo nelle card (`aria-labelledby`) — `.pattern/card/news`, le due
  `appointment/*`, `Card/call/default`
- tabella e figcaption (`aria-describedby`) — `Figure/Table`
- etichetta e barra (`aria-labelledby`) — `stepper`
- toggle e legend del gruppo (`aria-labelledby` con due id) — `toggle/group`
- oggetto di barra e pannello (`aria-controls` + `data-menu-pnl`) — tutti gli atomi della
  navbar
- modale: `.modal-backdrop`, focus trap e ritorno del focus non sono modellati (li gestisce
  Bootstrap) — `template-modale`

Caso a parte, più grave: **nessun gruppo di controlli dichiara il proprio `name`**, che è
ciò che rende le opzioni mutuamente esclusive. ~~Manca su `toggle/group`~~ — **aggiunta il
05/08**, property TEXT `group-name` — resta su `button-group/chip` e i `square-controls`:
senza, due gruppi nella stessa pagina si interferiscono.

### A14. Contenitori che non sono modellati (e senza cui il componente non ha resa)

Emerso su tutta la page Section: il componente c'è, ma la classe che lo fa funzionare sta
su un elemento che in Figma non esiste. Il template deve emetterlo, altrimenti il markup
non ha alcuna resa — ma in Figma non c'è modo di configurarlo.

| Contenitore mancante | Senza di lui |
|---|---|
| `.hero-h-scroll` + `.hero-h-scroll-controls` | `hero-homepage` non scorre e `.atoms/carousel-b` non ha dove stare |
| `.main-pills.main-pills-showcase.mode-img-*.equalize-wrap` | `pill-showcase` non affianca i blocchi, l'immagine non ha ancoraggio, le altezze non si pareggiano |
| `.advantage-specs` | le pillole di `hero/scheda-prodotto/boxed` non si dividono lo spazio (`flex: 1 1 0`) |
| `#content-navbar` + `<header class="sticky">` + `.sticky-wrap` | quasi tutto il CSS degli oggetti di barra è scritto come `#content-navbar …` |
| `.main-pills` con `bg-cyan` / `main-pills-xs-basic` | `media-wizard` non ha sfondo (la property `bg color` è sul componente sbagliato) |
| `#content-cart` + `navbar-content-carrello.html` | il flusso di acquisto non mostra cosa si sta comprando — **manca in tre punti diversi** (`header/VOL-dispositive-preventivi`, `abstract/VOL`, `template-Form - VOL`) |
| `#content-filter` con `ul.list-inline-basic` di `a.link-lever` | **Risolto lato libreria:** `link/lever` (`11696:282`) modella la pillola. Resta l'integrazione nelle composizioni che ancora usano `Link-switch` esterno. |
| `<form aria-label action>` | `abstract/search`: premere invio non fa nulla |

**Le classi `equalize-*` sono un contratto di integrazione, non una property.**
`equalize-group-1`, `equalize-wrap-11` e simili portano un numero che dipende da quanti
gruppi ci sono *nella pagina*: nessun componente può conoscerlo. Compaiono su
`carousel-services`, `pill-showcase`, `abstract/logo-PosteID-Prelogin`,
`.atom/carousel-scroll`. Vanno documentate come tali.

### A15. Componenti senza controparte nel kit

Non c'è markup da riprodurre. I template che li mappano emettono una **ricostruzione non
verificata**, ed è segnalato in testa a ciascuno.

| Componente | Situazione |
|---|---|
| `card/codice-sicurezza` | nessun campo CVV in tutto il kit. Il template inventa `inputmode`, `maxlength`, `autocomplete="cc-csc"` — il minimo per un campo di quel tipo, ma da confermare |
| `nav-PosteID` | nessun pannello PosteID nel kit |
| `header/PosteID` | quello che esiste è una navbar generica coi lati svuotati, scritta a mano dentro la pagina invece che come include. E il CSS di PosteID è un `.css` locale alla pagina, non un SCSS del DLS: **è un prototipo one-off, non parte del design system** |
| `cosa-ti-serve` | nessun include, nessuna classe, una sola occorrenza in una pagina d'esempio. Finché non è estratto nel kit, ogni istanza va ricomposta a mano |
| `abstract/registrazione-prelogin` | il flusso di registrazione non ha una pagina nel kit |
| lo stato vuoto della ricerca | le pagine di risultati mostrano sempre dei risultati: il messaggio "nessun risultato" non ha markup |
| il "rinvia codice" accanto all'OTP | cercato su tutti gli `.html` e `.shtml` per "rinvia", "reinvia", "invia di nuovo", "nuovo codice", "cambia numero", "non hai ricevuto": **zero risultati.** È la cosa di cui un campo OTP ha più bisogno, perché senza non c'è via d'uscita se il codice non arriva |
| l'illustrazione di esito negativo | in `/assets-da/app/generic/img/` c'è solo `form-esito-confirm.png` |

Per ciascuno va deciso: **si implementa nel DLS** — e allora il template va riscritto sul
markup vero — **o si rimuove da Figma.**

### A16. Varianti di layout che il kit ha e Figma no

- **`concept-a` / `concept-b`** — ogni hero di scheda prodotto esiste nel kit in due
  impaginazioni, che si distinguono per una classe sul `.content` e cambiano posizione
  dell'immagine, sfondo e trattamento del testo (`.content-bg.concept-b.mode-dark`,
  `_base-element.scss` 546-552). In Figma non c'è nessuna variante: vale per tutti e
  quattro gli hero.
- **`.media-wrap` / `.media-wrap-small`** — 215px contro 130px: è l'unica differenza fra i
  due include di `media-wizard`, e non è modellata.
- **`modal-lg` e `modal-basic`** — larghezza estesa per le modali con form, e header senza
  sfondo né bordo. Entrambe nel DLS, nessuna delle due in Figma.
- **`table-bordered` / `-striped` / `-hover`** — cumulabili nel CSS, e il kit stesso usa la
  combinazione; `Table/Default` le modella come enum a scelta singola.
- **la variante mobile del footer** — sotto sm le colonne diventano un accordion, con
  markup duplicato (vedi B2). Solo la forma a colonne è modellata.
- **`tab/mobile`** — sotto sm il kit sostituisce davvero la barra tab con una `<select>`.
  È un terzo componente, distinto sia da `tab/tab` sia da `tab/tab/xs`.
- **la ricerca nella navbar pubblica** (`025a-search-m`) non compare fra le dipendenze di
  `header/pubblica`, ma nel kit c'è.
- **la bacheca notifiche** (`<span class="icon icon-alert">` con `082a-notifications-m`) non
  è modellata in `header/privata`, che dichiara solo `.atom/top-menu-action` e `.atom/user`.
- **il back-to-top** che chiude il footer non compare fra le dipendenze di `Footer`.
- **il blocco suggerimenti** sotto la barra di ricerca esiste nel kit (oggi con `sr-only`) e
  non è modellato.

---

## Parte B — Da correggere nel kit HTML/CSS

Emerse leggendo il kit, non riguardano Figma.

### B.1 — Bug di markup

1. **`504a-Instagram-c` ha una maiuscola** — unico fra gli otto id della serie 500 dello
   sprite. Gli id dei frammenti SVG sono case-sensitive: chi scrive la forma minuscola non
   vede comparire l'icona.
2. **Un `</span>` di troppo** in `cards-wizard-01.html` riga 24.
3. **`</div>` disallineati** in `pills-campaign-alfa-00.html` (l'ultima riga accorpa due
   `</div>` e ne manca uno di `.campaign-alfa`) e nell'include di `outcome` (righe 9-11,
   `.box-editable-area` non chiuso correttamente rispetto alla `.col-sm-8`).
4. **Attributo troncato**: `rol` invece di `role="group"` alla riga 423 dell'include OTP.
5. **Il `src` del logo Milano Cortina contiene un ritorno a capo** dentro l'attributo.
6. **`rel` usato come ancoraggio** nei tab verticali (`rel="#vtabs1"`): `rel` descrive la
   relazione di un link, non punta a un elemento. L'idioma corretto è `data-target` o
   `aria-controls`.

### B.2 — Accessibilità

7. **Il breadcrumb non è mai avvolto in `<nav aria-label>`** — in nessuna delle 38
   occorrenze. Uno screen reader non ha modo di identificarlo né di saltarlo.
8. **Il toggle "Mostra dettaglio" dell'intestazione VOL è `visible-md visible-lg`** —
   sotto md il dettaglio dell'offerta non è raggiungibile in nessun modo: **un utente su
   mobile non può vedere cosa sta comprando** prima di procedere all'acquisto.
9. **Due `<h1>` nella stessa pagina** — `form-esito-01.shtml` ha un `<h1 class="sr-only">`
   alla riga 33 e poi l'include `outcome` ne emette un secondo.
10. **`alt` e `sr-only` dicono cose diverse** sullo stesso logo Postepay: l'immagine ha
    `alt="Postepay"` e accanto c'è `<span class="sr-only">Postepay Lorem Ipsum</span>`.
    Uno screen reader legge entrambi. O l'immagine è decorativa e il nome sta nello span,
    o viceversa.
11. **`aria-label="Close"` in inglese** sul bottone di chiusura della modale, mentre il
    `<title>` dentro l'`<svg>` è "Chiudi": due nomi accessibili diversi sullo stesso
    bottone, uno nella lingua sbagliata. Stessa cosa per i bottoni del footer della modale
    ("Close", "Save changes").
12. **Il bottone di chiusura precede il titolo nel DOM** della modale: chi naviga da
    tastiera incontra "Chiudi" prima di sapere in che modale si trova.
13. **`<span class="icon"><a>` nella barra social** — il contenitore decorativo avvolge
    l'elemento interattivo: l'area cliccabile è solo il link interno, non il cerchio blu che
    l'utente vede.
14. **`target="_blank"` senza `rel="noopener"`** su tutti i link social e sul link al sito
    olimpico.
15. **Il cerchio di avanzamento non ha `role="progressbar"` né `aria-valuenow`** — a
    differenza della barra lineare, la percentuale non è annunciata.
16. **`tabindex="-1"` su uno `<span>`** nella paginazione: inerte, uno `<span>` non è
    focalizzabile.
17. **Il bottone "Chiudi" di un flusso dispositivo non chiede conferma** — è un `<a href>`
    diretto alla home: l'utente perde i dati già compilati.

### B.3 — Segnaposto e testi rimasti in produzione

18. **Testo lorem visibile** — il sottotitolo della pagina di login ("Sed adescevit ut
    MyPoste nunc aduviet ic ubisque registrato"), quello del blocco Postepay
    ("Semplicemente il futuro. Lorem, ipsum dolor sit amet.").
19. **Segnaposto negli attributi** — `title="lorem ipsum"` su tutte le pagine della
    paginazione, `aria-label="Lorem ipsum"` sul suo `<nav>`, `alt="Lorem impsum"` (con
    refuso) su `Card/call/default`, `title="lorem Chiudi"` in `navbar-content-app-flusso`.
20. **"MyPoste" contro "My Poste"** — il breadcrumb del profilo scrive il nome senza spazio,
    le altre due pagine dell'area con lo spazio.

### B.4 — Duplicazioni e codice morto

21. **Le colonne del footer sono duplicate** — sotto sm quella desktop viene nascosta con
    `hidden-sm hidden-xs` e ne compare una seconda dentro un accordion, con le stesse voci
    riscritte. È già oggi una fonte di disallineamento.
22. **`navbar-content-app.html` e `navbar-content-app-flusso.html` sono la stessa navbar**
    — differiscono per l'id, una parola nell'`aria-label`, un `title` con un segnaposto
    dentro, e una classe di visibilità sull'etichetta "Chiudi".
23. **Codice commentato lasciato accanto a quello attivo** — la versione con lo sprite
    dell'icona CTA nel login (righe 47-53), il sottotitolo dell'hero
    (`<span class="abstract-subtitle">`, righe 36-38), le classi
    `animation-fadeInUp animation-delay-*` sui blocchi di testo dell'hero. In ogni caso la
    struttura c'è ma è disattivata: va decisa e ripulita.
24. **Il "Ciao" dell'area clienti è scritto due volte** nel markup — una per la forma su
    due righe sopra sm, una per quella in linea sotto sm. È un cambio di layout fatto
    duplicando testo invece che in CSS.
25. **`list-file-pdf`, `-doc`, `-excel` sono visivamente identiche** — puntano tutte allo
    stesso `background-image`. O si differenziano le icone, o si collassano in una classe.
    In più `list-file-excel` è usata anche per i PDF.

### B.5 — CSS e convenzioni

26. **Classi senza nessuna regola CSS** — `box-advice`, `square-control-check`,
    `applfunction`, `obj-label`, `panel-group-unique`, `.list-inline-basic li.active`,
    `showcase-wrap`, `slick-scroll`, `input-group-otp`. Alcune sono hook JS legittimi,
    altre sembrano residui: vanno distinte e documentate. Su `input-group-otp` il kit è
    per di più incoerente con se stesso (alla riga 460 non la mette).
27. **I colori delle progress bar sono stili inline** — cinque esadecimali ripetuti a mano
    in tutto l'include, senza classi né variabili.
28. **La percentuale di avanzamento è un `linear-gradient` scritto a mano** nel markup, con
    il valore ripetuto due volte (nel gradiente e nel testo).
29. **Le illustrazioni del carosello servizi sono `style="background-image: url(…)"`** su
    ogni voce: non un elemento del DOM, non una classe. È un valore che il DLS dovrebbe
    assorbire.
30. **Il CSS dei tab aggancia i figli per posizione** (`> span:nth-child(1)` per l'icona,
    `:nth-child(2)` per l'etichetta): aggiungere o riordinare uno `<span>` rompe il layout
    senza che nessuna classe lo segnali. Stesso schema su `.navbar-object`.
31. **Il filetto dell'ultima riga si toglie a mano** — nelle liste e nelle tabelle di
    caratteristiche tutte le righe portano `border-*-bottom` tranne l'ultima. Si risolve
    nel CSS con `:last-child` invece che nel markup.
32. **`.lever` è sovraccarico** — la stessa classe disegna due controlli diversi (il binario
    dell'interruttore e la pastiglia dei chip), distinti solo dal contenitore.
33. **Il logo PosteID sta fra gli asset dell'applicazione di login**
    (`/assets-da/app/login/img/`), non fra i loghi del core: se deve essere un componente
    di libreria va spostato.
34. **Alcune misure sono vincolate dal CSS ma non dichiarate** — l'immagine del banner
    campagna è 520x360 su desktop e 743x360 su mobile con `width` fisso; le illustrazioni
    di `cosa-ti-serve` e degli hero non hanno `width`/`height` nel markup. Chi fornisce gli
    asset deve conoscere quelle misure.

---

## Parte C — Ordine di lavorazione suggerito

**Prima** — sbloccano il Code Connect e non richiedono decisioni di design:

1. Correggere le istanze icona che puntano all'asset sbagliato (A7): sono errori
   oggettivi, e riallineare la numerazione delle social è prerequisito per il footer.
2. Rinominare i due `square-controls/sm` (A8): oggi sono indistinguibili nell'elenco
   componenti, non solo per il codice.
3. Correggere refusi, spazi in coda, nomi automatici e numeri di versione (A8): costo
   nullo, e i nomi malformati rendono i componenti non trovabili.
4. ~~Aggiungere la property per `caption-bottom` a `.atom/table/figcaption`~~ — **fatto**, e
   già prima che questa lista fosse riletta; il residuo di `line-height` è chiuso il 30
   luglio 2026. Vedi A3.4. **Chiuse anche le due property della stessa famiglia**,
   `figure-table-bordered` e `figcaption-light` — vedi sotto.

4b. **`figure-table-bordered` e `figcaption-light` — fatto il 30 luglio 2026.**

   Le combinazioni sono state contate nel kit invece che dedotte: dei 7 `<figcaption>` dentro
   una `.figure-table`, ne esistono **5** distinte, e `plain+default` non compare mai.

   | figure | sfondo | posizione | nel kit |
   |---|---|---|---|
   | plain | light | bottom | ×2 |
   | plain | light | top | ×2 |
   | bordered | default | bottom | ×1 |
   | bordered | default | top | ×1 |
   | bordered | light | bottom | ×1 |

   `.atom/table/figcaption` passa quindi da 2 a **5** varianti, con gli assi `placement`,
   `bordered` e `surface` dichiarati su tutte e realizzati solo nelle combinazioni che il kit
   usa. `Figure/Table` prende una BOOLEAN `bordered` (default `true`, che è la maggioranza).

   **Due errori di resa preesistenti, trovati dal confronto col CSS:** la variante in basso
   aveva il filetto **solo in alto**, cioè l'esatto inverso del kit
   (`border: 1px solid; border-top: 0` → sinistra, destra e basso); e la variante in alto non
   aveva il `padding-bottom: 0.5rem` di `.figure-table .figcaption`. Corretti entrambi.

   `figure-table-bordered` è una classe di **solo markup**: cercata in tutto il CSS non ha
   regole proprie, agisce unicamente sul figcaption discendente. Per questo su `Figure/Table`
   è una BOOLEAN che non cambia nulla visivamente.

   **Il guscio duplicava la didascalia.** Segnalato da Matteo guardando la resa, e non visibile
   in nessuno dei censimenti fatti sull'atomo: lo **slot `Figcaption`** dentro `Figure/Table`
   `placement=bottom` portava lui stesso `padding 16/24`, fondo `#f5f5f7` e un filetto
   **superiore** `#c6c6c9` — cioè esattamente ciò che l'atomo porta già, più il bordo nella
   configurazione sbagliata. Conseguenze: padding applicato due volte (l'istanza finiva a
   x=24, y=16 dentro un'area di contenuto da 752 mentre era larga 800, quindi sbordava
   clippata), 36px di vuoto nello slot, e una riga grigia sopra la didascalia che il kit non
   ha mai.

   Spogliato: lo slot è ora un contenitore nudo e la didascalia porta da sola fondo e filetto.
   La variante scende da 404 a **368** = 288 (tabella) + 80 (didascalia), che è la somma
   esatta. Verificato che nessun nodo del sottoalbero, a parte la didascalia, disegni un
   bordo.

   **E dopo lo spoglio è rimasto un residuo, sempre segnalato da Matteo.** L'istanza restava a
   `x=24` dentro uno slot con padding zero, quindi larga 800 ma disallineata dalla tabella e
   clippata a destra: il `relativeTransform` conservava una traslazione `[[1,0,24],[0,1,0]]`
   pur avendo `layoutPositioning: AUTO` e `layoutSizingHorizontal: FILL`, uno stato che
   l'auto-layout non produce. Né rimettere `FILL` né **reinserire il figlio** l'hanno sciolta;
   ha ceduto solo assegnando `x = 0` esplicitamente. Ora la didascalia è a filo con la
   tabella: stessa x, stessa larghezza 800, variante 368px.

   **Due lezioni di metodo, entrambe costate un giro.**

   La prima: avevo censito l'atomo in ogni suo campo e dichiarato «combacia col kit», ma non
   avevo guardato il **guscio che lo contiene**. Un componente giusto dentro un contenitore
   che lo ristila rende sbagliato lo stesso.

   La seconda: la misura via API diceva `captionLeft: 0, aligned: true` mentre lo **screenshot
   del nodo tornava 776px invece di 800**. Due metodi indipendenti in disaccordo, e aveva
   ragione il render. `absoluteBoundingBox` può restituire una posizione già riconciliata
   mentre il `relativeTransform` è ancora sporco: **la larghezza del PNG restituito da
   `get_screenshot` è il controllo incrociato più economico che ci sia**, e va usato quando
   una geometria «risulta giusta» ma qualcosa non torna a occhio.

   Nota API: `editComponentProperty` **rifiuta la `description` sulle property BOOLEAN**
   (`Must pass in valid name, defaultValue, preferredValues, description, or slotSettings`,
   anche passando `name` insieme). Le descrizioni funzionano sugli slot; per le booleane la
   spiegazione sta nel commento del template.
5. Aggiungere la property per il lato dell'immagine a
   `.atom/pill-showcase/image/verticale` (A6): la variante `right` del genitore è oggi
   incompleta per la stessa ragione.

**Poi** — richiedono una decisione, ma sono circoscritte:

6. Decidere su ognuno dei componenti senza controparte nel kit (A15): implementare nel DLS
   o rimuovere da Figma. Finché restano, i loro template emettono markup non verificato.
7. Eliminare i componenti che non producono markup (A1), distinguendo i tre
   pseudo-elementi dai quattro generati da slick.
8. Decidere su ogni variante mai implementata (A10) e su ogni variante con un solo valore
   (A11): implementare nel DLS o rimuovere.
9. Aggiungere i testi mancanti ai componenti senza property (A3.2), partendo dai tre casi
   in cui il testo cablato è informazione contrattuale: il prezzo di `abstract/VOL` e le
   note legali degli hero.

**Infine** — interventi strutturali, da pianificare:

10. Introdurre gli slot al posto degli elenchi fissi (A3.1), partendo da `text-field/OTP`
    che oggi produce HTML non valido.
11. Sostituire le dipendenze esterne che hanno già un equivalente interno (A12). Da sola
    questa voce elimina la maggior parte dei buchi nei template di sezione, e il caso
    `template-Form - VOL` (sei componenti per un accordion) mostra quanto pesa.
12. Unificare i componenti duplicati (A2), a cominciare dalla famiglia
    `on-white`/`on-light`/`on-dark`, che da sola elimina quattro componenti.
13. Modellare i contenitori mancanti (A14) — o quantomeno documentarli, insieme alle
    `equalize-*`, come contratto di integrazione.
14. Spostare le property sul componente giusto (A4) ed eliminare le duplicazioni (A5).
15. Modellare i legami di accessibilità (A13), o quantomeno documentarli come contratto
    di integrazione.

---

## Parte D — La page Pagine

I trenta componenti della page **Pagine** non sono componenti: sono *composizioni*, cioè
esempi di come si mettono insieme gli altri. Il kit li ha come pagine costruite
(`kit_posteit_current/pages/`) proprio per questo — mostrare la struttura, non fornire un
pezzo riusabile.

**Decisione presa: in Figma diventano frame nello stesso file, non componenti.** Il Code
Connect è un legame fra un componente e il codice che lo realizza; una pagina non ha un
"codice che la realizza" da riusare, ha una struttura da leggere. Sedici template sono
comunque stati scritti prima di questa decisione e restano nel repo come materiale
d'analisi: le divergenze che hanno fatto emergere sono confluite nelle Parti A e B.
Le istruzioni per rimuoverli sono in `code-connect/pagine/README.md`.

Quello che va invece conservato è **lo scheletro**, che è la parte davvero riusabile e che
oggi non è modellata in nessun componente:

- `code-connect/pagine/page-shell.html` — l'ossatura estratta da `home.shtml`, con i tre
  pezzi che in Figma non esistono marcati `[NON IN FIGMA]`
- `code-connect/pagine/README.md` — il diagramma, le due regole di struttura che si
  sbagliano più spesso e la tabella di composizione delle otto famiglie di pagina

### D1. I tre pezzi che nessun componente Figma modella

Sono in ogni pagina del kit e in nessun componente Figma. Senza, una pagina composta dalla
libreria **non è navigabile da tastiera**:

1. **Gli skip link** — `<nav id="skiplink">` con i tre salti a contenuto, assistenza e footer
2. **`<main id="accessibility-anchor" tabindex="-1">`** — l'ancora di destinazione del primo
   skip link
3. **Gli `<aside>` offcanvas** — i pannelli laterali di assistenza e menu

### D2. Problemi specifici dei template di pagina

Confluiti nelle Parti A e B dove erano generali; questi restano propri della page.

- **Tre template per lo stesso modulo** — `template-form`, `template-Form - Base -1.11` e
  `template-Form - VOL -1.10` hanno dipendenze quasi identiche e nomi che non dicono quale
  caso rappresentino. Vanno confrontati e ridotti.
- **L'header dichiarato è spesso quello sbagliato** — `login-template` e `template-myposte`
  dichiarano `header/pubblica`, ma il kit usa rispettivamente la navbar di flusso e quella
  privata; `template-cerca-risultati-empty` non ne dichiara nessuno.
  `template-Form - VOL` ne dichiara **due**, entrambi diversi da quello reale.
- **Il prefisso `template-` è ridondante** su tutti e trenta: la page si chiama già "Pagine".
- **`template-modale` non è una pagina** (vedi A9).
- **`abstract/myposte-bacheca` comprende già i filtri**, che nel kit sono un `.content`
  separato: il template di pagina non ha modo di mettere niente fra intestazione e filtri,
  perché arrivano insieme dal figlio.
- **`template-cerca-risultati` sembra sovrapporre tre pagine in una** — dichiara card
  risultato che nel kit appartengono a `cerca-risultati-luoghi.shtml` e
  `cerca-spedizioni.shtml`, mentre `cerca-risultati.shtml` usa una semplice `ul.list-arrow`.
