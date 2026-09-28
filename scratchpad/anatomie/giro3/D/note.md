# Gruppo D — note del terzo giro (29/09)

210 parti riscritte su 220 (più la `desc` di `.input-state`). Le dieci invariate dicevano già solo comportamento o
configurazione. Righe di `core.css` riferite a `kit_posteit_current/assets-da/core/css/core.css`.

## Differenze kit ⇄ Figma

| blocco | kit | Figma |
|---|---|---|
| `text-field`, `text-area`, `select` | due label: fissa (`.form-group`, 14/24, `core.css:4822-4827`) e **flottante** (`.form-group-abs`, sta nel campo a 16/24 e al focus o col campo pieno sale e passa a 14, `core.css:4851-4915`; JS `utilita.js:728-733`). Sui campi di testo del kit la flottante è la **maggioranza** (18 `type="text"` su 25 nelle prime righe dei `.form-group`) | c’è solo la fissa. ⚠ La label di `text-field` è dichiarata 16/24, cioè la misura della flottante **a riposo**, su una label fissa: la fissa del kit è 14/24 (come `text-area` e `select` in Figma). Da misurare |
| `text-field`, `text-field-otp`, `select` | con `.has-error/-warning/-success` la label si colora e **porta davanti l’icona di esito** (`<span class="icon"><img input-state-*.svg>` dentro la `label`, `pills-light-genericform.html:40-68`, `forms-vol-example-01.html:18-24`) | `.input-state` è descritto come «icona dentro il campo»: la desc è stata corretta; da verificare se `text-field` la mette nella label |
| `text-field` supporting text | il testo di aiuto (`small.note`) **resta grigio** con un esito: `.has-error` colora solo `.help-block` e `.control-label` (`core.css:5026-5061`), `.note` no (`:4839`) | da verificare che Figma non lo colori con `feedback` |
| `text-field` prefix/suffix | al focus il filetto dell’addon diventa blu insieme a quello del campo (`focus-siblings`, `utilita.js:745-757`); nel campo disabilitato l’icona dell’addon sparisce (`.input-group-addon-disabled .icon {display:none}`, `core.css:5255`) | non verificato |
| `text-field-otp` | stacco fra le caselle **4 px a xs e sm, 8 px da md** (`core.css:5700-5706`, `:6710`, `:6750`); il focus accende solo la casella attiva (`.input-group-otp` escluso da `focus-siblings`, `utilita.js:750`) | Figma dichiara 4 px: probabile costante su tutte le bande |
| `text-field-search` | ha anche lo stato disabilitato/readonly (bordo tratteggiato, `core.css:5135-5138`) | nessun valore `disabled` sull’asse `state` |
| `text-area` | alta `rows="6"` e **non cresce**: un testo più lungo scorre dentro (bootstrap `textarea.form-control {height:auto}` batte `textarea {height:2.5rem}`) | — |
| `toggle-boxed-group` | da selezionato **bordo blu 2 px e fondo azzurro** `#f2f8ff` (`core.css:5564-5570`); con `.box-recommended` bordo giallo a riposo (`:5572-5578`); label del radio in semibold (`:5580`) | la parte diceva solo il bordo: fondo azzurro da verificare sulla variante |
| `toggle-element-switch`, `toggle-single-switch` | le regole del track e del thumb disabilitati **spenti** sono commentate (`core.css:6040-6050`): da disabilitato cambia solo il thumb acceso (blu chiaro, `:6052`) e la label (`.toggles-disabled`, grigio chiaro, `:6036`) | la parte diceva «`state=disabled` lo spegne» (il track) |
| `toggle-single-checkbox-radio` | — | ⚠ i `props` dell’ingresso sono quelli di `toggle-group` (`Items`, `label`, `show-label`, `layout`): o l’ingresso li ha copiati male o il set espone davvero quelle property. Ho usato solo `layout=stacked/inline`, che sta nell’elenco |
| `square-control` | larghezza **fluida** (100% della colonna) con `aspect-ratio 4/3` e `min-height 100` (`core.css:5597-5611`); solo nella vetrina `ui-elements-form` | Figma dichiara 168×126: è una larghezza d’esempio, non la misura del componente |
| `.slider-item-label-container` | il valore è **semibold blu primario** (`.form-range-rangeBubble`, `core.css:6466-6476`) e segue il thumb in tempo reale (`utilita.js:973-1000`) | Figma dichiara Regular 14/20 |
| `slider` | anello di focus arancione sul thumb (`core.css:1458-1464`) | non modellato (nessuna property `Focus Ring`) |
| `file-upload` | «Annulla» durante il caricamento è un **`btn-default`** (secondario), «Carica» è `btn-primary` (`pills-light-genericform.html:591-592`, `:636`); durante il caricamento l’illustrazione è sostituita dalla percentuale (`:631`) | la parte diceva `button-solid` per entrambi |
| `header` top bar | **a xs e sm** le voci si riducono a un solo bottone «Privati ▾» che apre «I nostri siti» (`header-content-fedbar*.html`: `visible-md visible-lg` / `hidden-md hidden-lg`) | non verificato che Figma lo modelli per banda |
| `header` sticky | scendendo oltre 2× l’altezza dell’header esce **tutto** l’header (−108), risalendo torna la sola navbar (−44), in cima torna la top bar (`utilita.js:910-946`, `core.css:8391-8414`) | nessuna variante di stato scroll oltre `sticky-cta` |
| `navbar-object` | il cerchio diventa trasparente a xs **solo sul menu** (`icon-round-xs-trasparent`, 3 include su 10, `core.css:12734`); la ricerca tiene il cerchio giallo a tutte le bande | la parte diceva «`icon=round` trasparente a xs». Ho assunto che `icon=round-menu` sia la forma del menu: **da verificare** |
| `.user`, `.top-menu-action` | il nome si tronca con i puntini (`max-width 10rem`, 7,155rem a md; `core.css:8342-8349`, `:14250`) e compare solo da md nella navbar (`sr-xs-only sr-sm-only`) | non verificato |
| `footer` | le colonne diventano accordion **a xs e sm**, non solo a xs (`visible-sm visible-xs`, `footer-content-info.html:118`), una voce aperta alla volta (`data-parent`); da md i social vanno in colonna (`core.css:14252`, `:14363`) | la parte diceva «a xs» |
| `offcanvas` | largo **548 px** da sm (padding compreso), 100% a xs (`core.css:11997-12008`, `:12831-12835`); entra in 0,4 s; «I nostri siti» da sinistra, assistenza/bacheca/profilo da destra; overlay che chiude al tocco, Esc, focus intrappolato, scroll della pagina bloccato (`utilita.js:446-486`, `:566-680`) | la parte diceva 414 px: è la board xs, non la larghezza del pannello |
| `.breadcrumbs` | tutte le 38 occorrenze usano `breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`: a xs e sm le intermedie diventano «...», a md si troncano a 60 px, a lg sono intere; tornano complete in hover/focus (`core.css:8934-8977` e le media query) | gli assi `trim` ci sono; il legame con la banda è solo nel testo |
| `pagination` | le etichette degli estremi sono **«Prima» e «Ultima»** (`bacheca.shtml:420`, `:440`); passo 6 px da sm, 4 px a xs (`core.css:11469-11481`, `:13122`) | le property si chiamano `has-first` / `has-last`: «dopo» non è l’etichetta del kit |
| `list-content` | è la stessa `.vertical-nav-tabs` di `tab-vertical` (vedi `code-connect/navigation/list-content.figma.ts`); a xs è sostituita da una select (`pills-light-infotabs.html:9-27`) | lo slot si chiama **`items`** minuscolo (la parte diceva `Items`); famiglia doppia di `tab-vertical`, già segnalata in RESIDUI |
| `navigation-lever-strip` | `mode-center` **non centra la riga**: fa scorrere la riga per portare al centro la voce toccata o attiva (`start-script.js:75-84`, `utilita.js:948-961`) | corretto il testo |
| `navigation-lever-item` | hover blu chiaro/testo bianco, attiva blu primario (`.link-lever`, `core.css:5913-5951`) | nessuna property di stato: il componente non ha i tre stati |
| `modal` | a xs larga lo schermo meno 10 px per lato; da sm 600 px centrata; `modal-lg` 900 px da md (bootstrap 3); entra con fade + translate dall’alto | coerente con gli assi `breakpoint` e `size` |
| `popover` | trigger al clic (default bootstrap), 4 campi con `data-trigger="focus"`; contenuto largo 140 px fisso (`core.css:9833`) | non verificato che Figma tenga la larghezza fissa |

## Comportamenti non verificati (testo lasciato prudente)

- `toggle-group` label in errore: non ho trovato una regola che colori la label del gruppo di radio/checkbox; non l’ho scritto.
- `.top-menu-action` e `navbar-object` `State=hover`: l’hover della voce della top bar (blu) è verificato su `.pi-targetarea`; quello delle azioni no.
- `tab-tab-item` in hover: dalla cascata il testo passa al blu chiaro senza sottolineatura (bootstrap `.nav > li > a:hover` batte `a:hover`), ma non l’ho misurato sul DOM: nel testo c’è solo «mostra il passaggio del mouse».
- `social-bar`: una sola occorrenza nel kit (`pills-light-content-social.html`); allineamento a destra e filetto a xs/sm verificati sul markup, non sul DOM.
- `offcanvas-bacheca-content`: che cosa fanno CTA ed «Elimina» non è verificato.
- `drilldown-section` `tone=detail`: ho assunto che corrisponda al fondo `#DBE8F8` del terzo livello (`core.css:12195`).
- `header-cart-bar`: il riepilogo va a capo (`flex-wrap`, `core.css:8621-8625`); l’animazione di apertura (collapse bootstrap) non è citata.

## Convenzione usata

I nomi di **componenti** (`button-icon`, `footer-accordion-item`, `.offcanvas-item`…) sono rimasti fra apici inversi come
nei testi del giro 2, perché sono nomi del sistema; il controllo del brief li segnala come «non in `props`». Tutti i nomi di
**property**, assi e valori sono stati controllati contro `props` del proprio blocco; dove un testo citava una property di
un figlio (`state=active` su `pagination`, `tone=basic` e `Size=xs` sui contenuti degli offcanvas, `icon-variant` su
`list-content`, `Items` su `footer-link`) è stata riscritta a parole.
