# Gruppo C — note del terzo giro (differenze kit ⇄ Figma, comportamenti non verificati)

Riferimenti CSS: `kit_posteit_current/assets-da/core/css/core.css` (le pagine caricano `core.min.css`), tema slick
`assets-da/vendor/accessible-slick/css/accessible-slick-theme.css`, configurazioni slick in
`assets-da/core/js/poste-it.js`. Media query: blocco xs `core.css:12703-13595`, sm `13596`, md `14029`, lg `14257`.

## Differenze kit ⇄ Figma

| blocco | kit | Figma |
|---|---|---|
| carousel-b-item | Le pill dell’hero sono larghe 46 px e **tutte uguali** a sm, md e lg (`#content-abstract-hero .slick-dots li button`, `core.css:7356`, `:7394`, `:7456`: la regola con l’id batte `.slick-dots li.slick-active button`); solo a xs valgono 16 / 28 px del tema slick (`accessible-slick-theme.css:158-180`). Il riempimento è JS: gradiente sulla pill attiva in 8 s (`poste-it.js:458-520`, `autoplaySpeed: 8000`). | La pill corrente è sempre più larga (16/28) e la desc diceva «uguale a tutti i breakpoint»: desc corretta, il testo dice che la differenza di larghezza vale solo a xs. Dedotto dalla specificità, non misurato sul DOM. |
| banner-campaign | Dot e frecce: `.campaign-scroll` non usa `appendDots`, quindi i dot escono nel `.slick-dots` di default (`position: absolute; bottom: -40px`) a tutti i breakpoint; il contenitore `.campaign-slick-dots hidden-xs hidden-sm` del markup (`includes-da/object/pills-campaign-alfa-01.html`) resta vuoto. `autoplay: false`, `infinite: true`, `fade: true` (`poste-it.js:531-554`). | Non verificato sul DOM se i dot siano davvero visibili a xs/sm: il testo non lo dice. |
| banner-campaign | Da sm la colonna del testo è alta 360 px con `overflow-y: auto` (`core.css:6806-6819`): un testo lungo **scorre**, non allunga il pannello. | Da verificare se lo slot Figma cresce o ritaglia. |
| box-summary_account | «Nascondi saldi» ha l’etichetta `hidden-xs`: da sm si vede icona + testo (`pages/posteit-area/private/myposte/bpol/conti.shtml:164-176`, `bpol/carte.shtml:317`). | La parte diceva «di sola icona» su un esemplare mostrato a sm. |
| password-requirement | L’icona c’è solo sul requisito soddisfatto (`.object-state.state-success::after`, `core.css:7959-7983`); quello non soddisfatto è `box-rack box-small box-grey` senza `object-state`, quindi senza icona né rientro (`includes-da/object/pills-light-genericform-otherelements.html:204-213`). Il componente vive solo nella vetrina `ui-elements-form`. | Da controllare se `state=unmet` disegna un’icona. |
| box-message-default-medium | La CTA va sotto il testo a xs e **a destra da sm** (`col-xs-12 col-sm-4 col-md-3 text-sm-right`, `includes-da/object/pills-light-genericform-message.html:184-187`). | La parte diceva «16 px sotto il testo» su un esemplare a sm. |
| box-message-default-large / medium | Il bottone `.close.box-messages-dismiss` è nel markup (`pills-light-genericform-message.html:51`, `conti.shtml:128`) ma **nessuno script lo gestisce** (niente `data-dismiss`, nessun handler in `utilita.js`, `start-script.js`, `poste-it.js`): non chiude. | Figma lo modella come chiusura. Difetto del kit da segnalare in `CENSIMENTO.md`. |
| table / table-row-bordered | Nel kit `table-hover` convive con `table-bordered` su 3 tabelle su 10 (`pills-light-genericform-table.html:19,55,91`). | L’asse `style` è esclusivo: `hover` e `bordered` non si combinano. |
| table-responsive-viewport | A xs Bootstrap mette `white-space: nowrap` su tutte le celle e toglie i filetti esterni della tabella a bordi (`bootstrap.css:2454-2497`); gli indicatori di scorrimento sono un filetto arancione 2 px a sinistra/destra (`core.css:11796-11802`, JS `poste-it.js:599-641`). | Da verificare che le righe Figma a xs non vadano a capo e che `position` disegni il filetto arancione. |
| divider-separator | `hr.separator` è un `border-bottom: 8px solid #f0f0f3` **senza raggio** (`core.css:4797-4807`). | La parte diceva «raggio 8 px». |
| list-file-item | Nel kit esiste solo la forma `delete` (icona a sm+, parola «elimina» a xs, `pills-light-genericform.html:721-757`). Le forme `download` e `downloaded` dentro una `list-file` non hanno markup. | Asse `action` con tre valori. |
| media_wizard | `.media-right` (Bootstrap `table-cell`) resta a destra del testo a tutti i breakpoint, anche a xs; nessuna regola la sposta sopra (`core.css:9866-9880`, `includes-da/object/pills-light-wizard-04.html`). | L’asse `layout=grid` («sopra») non ha un’ancora trovata. Lasciato nel testo perché è la property, ma da verificare. |
| media | Idem: l’illustrazione resta accanto al testo anche a xs (`pills-light-media-object-01.html`). | — |
| .panel-showcase-image | Il `<picture>` è ancorato a `top: 0` a tutti i breakpoint (`core.css:9620-9624`, `:13402`): il kit non implementa `center`/`bottom`, che vengono solo dalla specifica asset (ASSET-GRAFICI, Pills Showcase verticale). | Asse `focus` a tre valori. |
| object-related | Gli include `object-related-01/02/03.html` non sono inclusi da nessuna pagina (già noto in CLAUDE.md). | Famiglia viva. |
| embed-video | Il kit usa `<video controls>` nativo e l’`iframe` di YouTube (`pills-light-content-video-basic.html`, `-youtube.html`): play e barra sono del player, non del kit. | `show-play` disegna un cerchio bianco: nessuna ancora CSS trovata. |
| profile-completion-ring / .progress-bar-circle | L’unico anello nel kit è `.circle-progress` dell’header, 32 px, conic-gradient blu su grigio `#e2e2e6` (giallo scuro `#DAC900` sulla navbar), `core.css:8352-8388`. Nessuna ancora trovata per un anello da 50 o 64 px. | Testi lasciati neutri, misure tolte. |
| progress-bar | Il segmento ha `min-width: 1.25rem` (resta visibile anche allo 0%, `core.css:6534-6553`); il colore è inline nel markup (giallo di default, blu nel tracciamento `cerca-spedizioni`, tavolozza `#458CFB`/`#F0873C`/`#FBCD45` nella vetrina). Nel tracciamento la barra cresce da 0 in 4 s (`.tracking-wrap .progress-bar`, `core.css:11895`). | Da verificare se il segmento Figma ha la larghezza minima. |
| .steps-item | Il pallino `active` lampeggia (`animation: 3s infinite ease-in-out blink`) tranne sulla prima voce (`core.css:11983-11985`). | Stato statico, dichiarato solo nel testo. |
| .tag | `white-space: nowrap` e altezza fissa (`core.css:10421-10438`); nel markup 5 tag su 25 portano `fs-small`, che alza il corpo a 14 px. | Da valutare se serve una variante. |
| outcome | A xs `#content-outcome` diventa giallo Poste e il pannello è `main-pills-xs-basic` (trasparente, senza box) (`core.css:6687-6690`, `pages/posteit-area/form-generic/form-esito-01.shtml:66-74`). Il kit ha un solo bottone (`pills-light-genericform-esito.html`). | Da verificare che la variante `breakpoint=xs` sia su fondo giallo. |

## Comportamenti non verificati (lasciati fuori dai testi o scritti in forma prudente)

- **Hover su `btn-link`** (link con freccia di `box-message-rack-custom`, `box-message-head-my-poste`): non ho cercato la regola, quindi non ho scritto la sottolineatura.
- **show-spec** di `banner-campaign-slide`: non ho trovato a che cosa corrisponda nel kit; il testo non la cita.
- **`template=base` e `template=elenco-np`** di `abstract-advantage`: il testo cita solo elenco, tabella e boxed.
- **`layout=fluid|fixed|selectable`** di `tile-content`: testo originale lasciato invariato, non ho misurato le larghezze.
- **Soglia e numero di card** di `.carousel-track`: i numeri (3 da md, 2 a sm, 1,2 a xs) sono della configurazione `.slick-h-scroll-items` (`poste-it.js:264-284`), la più usata; altre configurazioni (`-cards-payment`, `-item-double-optdevice-fullspace`) hanno numeri diversi.
- **Frecce nascoste** quando tutte le slide ci stanno: è il comportamento di slick, non l’ho verificato sul DOM, quindi non è nei testi.
- Le parti `1 · Slot Items` di `list-file`, `3 · Colonne` di `table-row`, `3 · Prezzo pieno` e `5 · Livello` del container, `1 · Box` di `embed-video`, `2 · Triangolo` e `3 · Rail` di objgroup-01, `3 · Link` di `summary-field`, `4 · Layout` di `tile-content`, `1 · Cella estesa` di poster, `1 · Cella vuota` di pacchetti: il testo originale era già corretto e senza misure, non le ho cambiate.
