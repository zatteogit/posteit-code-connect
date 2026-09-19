# Archivio descrizioni — variabili, collection `Component` (78)

Il testo tecnico che stava nelle descrizioni delle variabili di `Component` prima della
riscrittura del 19/09. `Component` ha un modo solo (`valore`): è la collection dei numeri e dei
colori che valgono per un componente e non variano né con la banda né col tema. Una fotografia:
non si aggiorna.

## Una regola che torna su un terzo delle voci

Metà di queste variabili esiste perché il valore del kit **non sta su nessuna scala del file**, e
la descrizione lo dichiarava ogni volta: «letterale di proposito», «la scala semantica ha 8 e 16,
nessun gradino a 10», «legarlo a un grigio vicino cambierebbe la resa». I casi, con il valore e la
ragione: `card/service/radius` 12 · `cart/radius-bottom` 10 · `cart/heading-padding-y` 6 ·
`cart/panel-padding-x` 14 · `button/text/radius-xs` 10 · `modal/title/font-size` 26 ·
`link/lever/line-height` 29,008 · `offer-box/line-height` 20 su 16 di corpo ·
`password/requirement/padding-block` 10 e `-inline` 14 · `tag/success/padding-block` 3 e
`-inline` 10 · `footer/social/gap` 10,5 e `gap-vertical` 6 · `footer/info/accordion-group-margin-bottom` 20 ·
`pagination/item/min-width` 32,8 · `carousel/dot/radius` 13,2 · `button-group-chip/round/min-width` 35,04.
E i colori: `progress/divider-color` #222427 («i quasi-neri del file sono #1a1c1e, #46474a,
#595959, #6e6e6e: legarlo a color/gray/30 è un token col valore sbagliato, quattro livelli più
chiaro»), `square-control/border-default` #D8D8D8, `text-area/border-default` #CCCCCC,
`form-range/muted` #adb5bd (ereditato da Bootstrap), `toggle/knob-on-disabled` #4270e4 («i soli
token semantici a questo valore hanno ruolo hover, e legarli a uno stato disabled mentirebbe nel
nome»), `header/user/ring-color` #0047BB e `ring-track` #DAC900.

## Le voci con una misura o un verbale

**`abstract/cart-heading/{font-size,line-height,letter-spacing}`** — `h1.clearfix` dentro `div.abstract-heading` di `#content-abstract.content-cart.display-pop` (vol-01.shtml:65). Sotto 768 `.content-cart h1` (core.css:6726-6730, media a :6677) riscrive SOLO corpo e interlinea a 20/28: peso 600 e tracking 0,19 restano quelli dell’h1. Da 768 il titolo torna sulla rampa dell’h1 e va su `heading/title-large`. `.content-cart` esiste su UNA SOLA pagina del kit.

**`abstract/heading/margin-bottom`** — 8, costante. Ancora: `#content-abstract .abstract-heading h1` su `bacheca`. ⚠ Il margine ESCE dalla catena `.abstract-heading > .abstract > .abstract-wrap`, che non ha né padding né bordo: da sm si ferma sulla `.col-sm-12`, che galleggia ed è quindi un BFC; a xs la colonna NON galleggia e il margine esce fino alla `.row`.

**`abstract/hero/text-column-height`** — SOLO a xs: `#content-abstract-hero .hero-h-scroll .abstract-wrap:first-of-type { display:flex; height:310px }` sotto `@media (max-width:767px)`. Da sm la stessa regola vale `height:auto` e la colonna è content-driven, quindi questo token NON va usato sulle altre bande. Il blocco interno è centrato verticalmente.

**`advantage-detail-spec/border-color`** — 1px solid #C6C6C9, cioè le utility `border-{xs|sm|md|lg}-{lato}` (core.css:2575, :2769, :3468, :4152). Due consumatori, stessa classe e stesso valore: il contenitore (che la porta come `border-md-left` / `border-sm-left`) e la riga.

**`advantage-detail-spec/border-color-mode-light`** — Lo stesso filetto quando un antenato porta `.mode-light`: 1px solid #1A1C1E (core.css:2599-2604, e :2791, :3490, :4174). La regola base dà #C6C6C9; `.mode-light` la sovrascrive con `!important` e porta il filetto al quasi-nero.

**`advantage-detail-spec/row/min-height`** — 46, costante. Ancora: `#content-abstract .abstract-advantage.abstract-advantage-list .advantage-detail-spec` (core.css:8822). ⚠ La regola è SCOPATA all’`abstract-advantage-list`: non vale per ogni `.advantage-detail-spec` del kit, ma solo dentro il template elenco. È quel minimo, non il contenuto, a fare i 46 di una riga.

**`box-frame/min-height`** — 66 (`4.125rem`), costante (core.css:11198-11202). È la stessa misura della barra colorata `::before`, che rende il box quadrato quando il contenuto è corto. ⚠ Non confonderla con la larghezza della barra a xs, che scende a 50 (:13089): il `min-height` non cambia.

**`box-message/small/min-height`** — 53,6 (`min-height: 3.35rem`, core.css:11411). Verificata dal DOM su `posteid`: `getComputedStyle().minHeight` risponde 53.6px e la scatola resa è 53,59. Il padding è `8/8/8/50,4` (:11399-11401), e i 50,4 a sinistra sono il posto dell’icona. ⚠ Non è il `min-height: 2.25rem` = 36 di `.box-messages` base: `-small` lo sovrascrive.

**`button/margin-bottom`** — 8, costante (core.css:9929). Gemello di `button/margin-top`, va come `paddingBottom` della radice del gruppo. ATTENZIONE: dentro un `.panel-cards` il kit lo azzera (:9111), quindi il gruppo dentro una card vale btn + 8 e non btn + 16 — il discriminante è l’ANTENATO, non la banda (RESIDUI §35).

**`button/margin-top`** — 8, costante (core.css:9118), il margine che il gruppo bottoni porta SEMPRE. Dove il contenitore ha anche `mt-2` i due si sommano a 16, ed è il valore che `card-simple` tiene sulla main; dove l’utility non c’è — come nelle card di `cerca-mappa-risultati`, che scrivono `<div class="btn-container clearfix">` nudo — il padding resta 8.

**`card/trendy/min-height`** — 360, costante (core.css:9464-9466). In Figma sta sul COMPONENT delle sei varianti, dove prima era un letterale.

**`card/trendy/surface-dark` e `-light`** — #00297a (core.css:9478) e #e2e2e6 (:9468). Si vedono solo per 1px sui bordi destro e inferiore (e anche a sinistra a lg, dove la card è 1140 e l’asset 1138): `background-size: auto` con un asset 1138×1138 ancorato in basso a destra al PADDING box non arriva al border box, e `background-clip: border-box` lascia lì il colore. Sotto il resto della card l’immagine lo copre.

**`card/service/*`** — `.panel-cards-service` (myp.css:19-24) raggio 12; `.box-rack.box-summary` dentro la card raggio 16 (myp.css:55-58), che sovrascrive quello generico; `.box-yellow` reso #FFF47E; `.bg-yellow` reso #EEDC00, fondo editoriale (6 delle 10 card di `myposte-index`) e non un ruolo di feedback.

**`cart/title/line-height`** — `a.accordion-toggle` dentro `.cartbar-cart` rende 16/20: il `.panel-title` sopra dichiara 30, ma l’ancora lo sovrascrive. Misurato dal DOM il 31/07 su `vol-01`.

**`footer/logo/width`** — `logo-poste-italiane-medium.png` reso alla dimensione naturale 128×16: nessuna regola CSS lo ridimensiona (footer-content-main.html:7).

**`footer/sostenibili/width` e `height`** — `crescere-sostenibili.png`, naturale 152×49, nessuna regola lo ridimensiona (footer-content-extra.html:5).

**`footer/social/gap`** — Passo fra due cerchi meno il diametro. Passo misurato 42,5 (li a x 190/232,5/275/317,5/360 a 1200), cerchio 32 → 10,5: sono 6 di padding dei due li adiacenti (core.css:11531) più 4,5 di spazio bianco fra inline-block.

**`footer/social/gap-vertical`** — Da md la `.social-bar` è verticale: `li { display:block; padding:3px 0 }` (core.css:14252, :14363). Passo 38 per voce, cerchio 32 → 6. Cinque voci = 190.

**`footer/social/padding-x`** — `.social-bar li { padding: 0 3px }` (core.css:11531). Il primo e l’ultimo li lasciano 3px ai bordi: box 208, cerchi 202. Alias su `spacing/padding/compact-block`.

**`footer/social/size`** — `.icon.icon-round.icon-round-blue` (core.css:7858): cerchio 2rem con padding .25rem e glifo 24 bianco. Non responsive.

**`form/fieldset-separator` e `form/fieldset/separator-color`** — `fieldset.separator`, `hr.separator` (core.css:4797-4800): `border-bottom: 8px solid #F0F0F3` più `padding-bottom: 8px`, quindi il separatore vale 16 oltre il contenuto. In Figma è uno stroke di 8 sul lato inferiore con `strokesIncludedInLayout: true`. ⚠ Non esiste un semantico con questo ruolo: aliasa `color/neutral/95`.

**`form/label/margin-bottom`** — 4, costante (core.css:4818-4825). ⚠ Vale finché la label NON porta anche `.control-label` dentro un `.form-inline`: lì da sm Bootstrap lo azzera (bootstrap.css:2948) e il portatore è il gemello per modo `component/form/label/margin-bottom-with-icon`.

**`header/search/padding-right`** — 10 = 6 di padding dell’ancora + 4 di spazio inline. L’`a.navbar-object` della lente calcola `display:block` (la regola `.nav > li > a{display:block}`, specificità 0-0-1-2, batte `.navbar-object{display:flex}`, 0-0-1-0), quindi i suoi due span sono inline e il ritorno a capo del sorgente fra `</span>` e `<span>` rende uno spazio.

**`header/top-menu-item/line-height`** — `.fedbar-nav a.pi-targetarea`: il kit rende 16/26 semibold. Esiste perché la voce usava lo stile `component/button/label/md`, che porta 46 — l’interlinea di un bottone grande su un elemento di menu: il testo sbordava di 7,5px sopra e sotto su tutte e 50 le pagine.

**`header/user/ring-color` e `ring-track`** — Anello di avanzamento del bollino utente, #0047BB, arco 0→270° orario; la traccia è #DAC900 sulla navbar gialla (`#content-navbar .circle-progress::before`) e #E2E2E6 altrove. Il resto sta in CLAUDE.md, «Fatti kit misurati (header)».

**`input/state/background-{error,success,warning}`** — Disco dell’indicatore di stato di un campo. Ancora: `assets-da/app/generic/img/input-state-*.svg` — il colore sta NELL’ASSET, non nel CSS. Solo su `error` il valore dell’SVG coincide con la rampa (`color/red/40`), quindi lì è un alias e negli altri due un letterale: l’asimmetria è vera, non una svista. ⚠ `success` non è `color/feedback/background/success` (#006D36): quello è il colore che il CSS dà a etichetta e bordo di `.has-success`, e l’SVG usa un verde diverso (#047B42) — i due convivono nello stesso campo. Su `warning` lo stesso valore lo porta `color/orange/focus`, che però è l’anello di fuoco.

**`link/lever/icon-gap`** — 11,4688 misurati dal DOM il 02/08: 8 di `margin-right` dell’icona (core.css:5932) più 3,4688 del glifo spazio del markup, a Inter SemiBold 14px. In Figma lo spazio non può stare dentro la stringa — un TEXT che hugga lo tronca — quindi lo porta l’`itemSpacing` insieme al margine.

**`link/lever/icon-offset-y`** — L’icona sta a +5,3125 dal bordo esterno, cioè 4,1875 sotto il contenuto. NON è centrata: 24 in 29,258 centrato darebbe 2,629. La causa è `vertical-align: middle` su un inline-block dentro una line-box da 29,008, che allinea la metà dell’icona alla metà della x-height.

**`link/lever/line-height`** — `1.813rem` = 29,008px (core.css:5920 e :5850). Misurata dal DOM il 02/08 su 5 pagine × 10 larghezze, sempre 29,008 computed. Blink la usa quantizzata a 29,015625 (1/64 di px): la differenza è della LayoutUnit del motore, non un valore di disegno.

**`link/lever/padding-y`** — ⚠ È un REFUSO DEL KIT, non una scelta: il gemello `.switch input + span.lever` (core.css:5848) dichiara `padding: 0.125rem 1.25rem` e questa `padding: 0.125px 1.25rem` — stesso blocco, un carattere di differenza, e il refuso è nel sorgente (`dls/_forms.scss:1156`). Misurato 0,125px sopra e sotto, invariante.

**`modal/title/line-height`** — 37,1429, misurato dal DOM. È un valore DERIVATO, non scelto: `.modal-header .modal-title` (core.css:9778-9780) cambia solo la `font-size` a 26 e lascia a Bootstrap il moltiplicatore 1,42857143 (bootstrap.css:5925-5928). Nella scala tipografica del kit il gradino 26/37,14 non esiste.

**`offer-box/line-height`** — `.offer-box` (core.css:11576) dichiara `line-height: 20px` sull’inline-block, e vale per TUTTO il suo contenuto: le due righe di `.previous-offer` (16/20 → box 56) e la seconda riga di `.offer-value` (la prima è 24/30, :11618 → box 66). NON è `typography/body/line-height/medium` (24): l’accoppiata 16/20 non ha un nome nella scala semantica.

**`pagination/item/min-width`** — 32,8 (`2.05rem`, core.css:11476). Il commento nel CSS la chiama «fix multiple number»: serve perché una voce a due cifre non sia più larga di una a una cifra. Vale sia per le voci sia per i controlli. La scatola resa è 32,8 × 34,84.

**`panel-showcase/column-min-height`** — 270, costante (core.css:9573-9578). Il kit la scrive due volte — `!important` sui due wrap e sul `.picture-wrap` (:9599-9604) — ma è una decisione sola: le due metà della stessa riga devono essere alte uguale.

**`progress/radius`** — 24 (`1.5rem`, core.css:6586-6592). ⚠ Nel kit NON esiste nessuna `.progress` senza `progress-rounded`: 14 occorrenze su 14 la portano. Il 4 della regola base non rende mai, quindi 24 non è un asse.

**`search-filter/button-height`** — `.btn-filter-search { height: 2.1875rem }` = 35 (`assets-da/app/cerca/css/cerca.css:10`), costante. Il contenitore `.content-filter-button` è alto 41 = 3 + 35 + 3, e i 3 li porta `search-filter/padding-y`. Cablata il 04/09 sugli otto bottoni di `cerca-mappa`: prima era orfana e il 35 era letterale.

**`search-filter/padding-y`** — `.slick-slider .slick-list, .content-filter-button { padding: 0.1875rem 0 }` — `cerca.css:43-46`. NON è in core.css: è il foglio dell’applicazione.

**`square-control/border-default`** — 1px solido #D8D8D8 (core.css:5605). Lo stato selected usa invece `color/interaction/default/border/enabled` a 2px (:5617).

**`square-control/label-color`** — `color: #000` sul `.square-control-button` (core.css:5607). ⚠ È l’UNICA occorrenza di #000 in tutto core.css (misurato il 05/09: 1 su `#000`, 0 su `#000000`), e quindi l’unico testo del kit nero PURO invece del #1A1C1E di ogni altro ruolo. Non è la classe di difetto «nero puro» chiusa tre volte sulle pagine: lì il nero non aveva ancora nel kit, qui ce l’ha.

**`tab/*`** — Indicatore: `.default-nav-tabs > li.active::after { height: .2rem; border-radius: 8px 8px 0 0 }` (core.css:10510-10520). Voce: `.nav-tabs > li > a { margin-right: 2px }` (bootstrap), che sta DENTRO il `li`, quindi il `li` è largo quanto l’`a` più 2 e l’indicatore, `width:100%` del `li`, lo copre — per questo è un padding della voce e non un gap della lista. Etichetta: `padding: .75rem 1.25rem` (:10530-10534, specificità 0,1,3, batte il `10px 15px` di Bootstrap), misurato su 210 elementi, tutti `12px 20px`; interlinea 16 × 1,42857143 = 22,857, che NON è `typography/body/line-height/medium` (24) — usare quello faceva 48 invece di 46,84. Lista: `padding: .25rem 0 1.5rem 0` (:10501-10503), ma il padding inferiore EFFICACE è 23 e non 24, perché `.nav-tabs > li { margin-bottom: -1px }` (bootstrap.css:4004-4007) fa sovrapporre la voce di 1px: l’altezza resa della `ul` è 73,84. Rientro laterale 3px dal `margin-left`/`-right` del primo e ultimo `li` (:10522-10528). Filetto: `.default-nav-tabs-container::after { height: .063rem; background:#c6c6c9 }` (:10490-10499) — ⚠ vale 1 e non 1,008, perché `0.063rem` è l’arrotondamento a tre decimali di `0.0625rem`, cioè un pixel.

**`table/overflow-indicator`** — #e47701, l’arancio del focus del kit: affordance dell’indicatore di scorrimento sulle varianti `position=*` di `table/responsive-viewport`. Sostituisce `color/table/overflow-indicator`, che era battezzata sul componente nel tier sbagliato.

**`text-area/border-default`** — 1px #CCCCCC su TUTTI E QUATTRO i lati, raggio 8 (`textarea.form-control`, core.css:5538). Misurato dal DOM il 05/08. NON è il #909194 degli altri campi, e la ragione è la cascata: la regola `input[type=…], textarea, select.form-control { border:none; border-bottom:1px solid #909194 }` (:5087) elenca textarea come selettore di TIPO, a specificità più bassa.

**`text-area/min-height`** — 137,0625, costante. Ancora: `textarea.form-control rows="6"` (`pills-light-genericform.html:1148`). ⚠ Il morsetto sta su `input-text`, NON sul frame `input` — e la differenza è il modello, non un dettaglio: nel kit l’altezza viene dalle sei righe (interlinea 22,857), nessuna regola CSS la dichiara.

**`progress/divider-color`** — #222427, il separatore che precede il segmento «extra» (`.progress.progress-multiple .progress-bar.progress-bar-extra::before`, core.css:6576-6584).
