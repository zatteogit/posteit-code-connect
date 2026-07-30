// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=417-4584
// source=kit_posteit_current/includes-da/object/cards-picture-stretch-01.html
// component=Card/picture/stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// CASO RARO: qui `breakpoint` NON è "la stessa card vista a larghezze diverse".
// Nel kit esistono quattro classi REALI e distinte, ognuna attiva dentro la sua
// media query, che accendono il layout affiancato immagine|testo:
//   mode-xs-stretch -> _base-element.scss 6127-6172, `@media (max-width: 767px)` (blocco da riga 5435)
//   mode-sm-stretch -> _base-element.scss 6823-6867, `@media (min-width: 768px) and (max-width: 991px)` (blocco da riga 6525)
//   mode-md-stretch -> _base-element.scss 7188-7231, `@media (min-width: 992px) and (max-width: 1199px)` (blocco da riga 7046)
//   mode-lg-stretch -> _base-element.scss 7378-7421, `@media (min-width: 1200px)` (blocco da riga 7322)
// (più le regole globali comuni alle quattro, righe 1674-1680 e 1957-1973).
// Quindi ogni valore Figma ha una classe propria e la mappatura è 1:1 — non è il
// caso, frequente in questo kit, in cui il responsive è solo media query sullo
// stesso markup. Tutti e quattro i valori sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
const breakpointClass = instance.getEnum('breakpoint', {
  xs: 'mode-xs-stretch',
  sm: 'mode-sm-stretch',
  md: 'mode-md-stretch',
  lg: 'mode-lg-stretch',
})

const panelClasses = ['panel', 'panel-cards', 'panel-cards-picture', breakpointClass]
  .filter(Boolean)
  .join(' ')

// Nel layout stretch i due wrapper portano i suffissi `-left` / `-right`,
// richiesti dalle regole CSS sopra (p.es. `.panel-cards-picture.mode-xs-stretch
// .picture-wrap-left { float: left; width: 150px }`, riga 6145-6151): senza di
// essi il layout affiancato non si attiva. cards-picture-stretch-01.html righe 2 e 13.

// Immagine: istanza `.building-blocks/media/picture/image` già mappata, risolta
// per id Code Connect. `executeTemplate().example` è un ResultSection[]: solo
// interpolato, mai concatenato con `+` o `.join()`.
const picture = instance.findConnectedInstance('building-blocks-media-picture-image')
let pictureCode
if (picture && picture.type === 'INSTANCE') {
  pictureCode = picture.executeTemplate().example
}

// Gruppo di bottoni, in una variabile separata dall'immagine.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// `line-clamp line-clamp-2 line-clamp-xs-3` è presente sul <p> in TUTTE e
// quattro le varianti stretch del kit (cards-picture-stretch-00/01/02.html riga
// ~29, -mosaic-01.html con in più `line-clamp-sm-3`): fa parte dell'idioma di
// questa card, che deve stare in altezza fissa accanto all'immagine. Non è una
// property Figma — vedi DIVERGENZE 2.
const paragraphClasses = 'line-clamp line-clamp-2 line-clamp-xs-3'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma / da verificare col team.
// 1) IN FIGMA I BREAKPOINT SONO ESCLUSIVI, NEL KIT NO. `breakpoint` è un enum a
//    scelta singola, ma nel kit le classi si combinano liberamente:
//    `mode-lg-stretch mode-xs-stretch` (cards-picture-stretch-01.html riga 1),
//    `mode-sm-stretch mode-md-stretch mode-lg-stretch` (stretch-00.html riga 1),
//    `mode-lg-stretch mode-md-stretch` (stretch-mosaic-01.html riga 1). Esiste
//    inoltre `mode-stretch` (senza breakpoint, attiva a tutti: righe 6128, 7188,
//    7378) e la classe storica `panel-cards-picture-stretch`, entrambe senza
//    controparte in Figma. Servirebbero quattro property booleane
//    (`stretch-xs/sm/md/lg`) invece di un enum, più un valore `all`.
// 2) `line-clamp` NON È MODELLATO. Il numero di righe del testo è fissato dal
//    kit (2, 3 su xs) e in Figma non c'è property: lo emetto nella forma
//    dominante del kit. La variante mosaic aggiunge `line-clamp-sm-3`.
// 3) `formato` DELL'IMMAGINE SENZA CONTROPARTE. Qui il figlio varia davvero fra
//    `estesa` (lg/md) e `verticale` (sm/xs), ma nel kit l'`<img>` non ha classi
//    modificatrici: il ritaglio è gestito da `<source media="...">` nel
//    `<picture>` (cards-picture-stretch-01.html righe 4-9), che il building
//    block `media/picture/image` non emette. Servirebbe una property per le
//    sorgenti responsive; oggi l'informazione va persa.
// 4) DECORATORI DI CONTESTO NON MODELLATI: `mode-ctaset`, `myp-mixedcard`,
//    `equalize-height equalize-height-forced` (stretch-00.html riga 1) e
//    `mosaic-wrap` (stretch-mosaic-01.html riga 13) sono applicati dal contenitore
//    di pagina, non dalla card: non li emetto.
// 5) TIPO DI BOTTONE. Nel kit le card stretch usano un solo CTA
//    (`btn btn-xs btn-default` con freccia, o `btn-link` in stretch-00), mentre
//    `button-group/default` emette sempre la coppia primario + testuale. La
//    differenza va gestita a livello di `button-group/default`, non qui.
// 6) `src` / `alt` / `href` / `title` non hanno property in Figma: restano i
//    segnaposto dei template figli.
export default {
  example: figma.code`<div class="${panelClasses}"><div class="cards-wrap picture-wrap picture-wrap-left">${pictureCode}</div><div class="cards-wrap panel-wrap panel-wrap-right"><div class="panel-heading"><h3 class="cards-text-heading">${heading}</h3></div><div class="panel-body"><div class="row"><div class="col-xs-12"><div class="cards-content"><p class="${paragraphClasses}">${paragraph}</p></div></div></div></div><div class="panel-footer"><div class="row"><div class="col-xs-12">${buttonGroupCode}</div></div></div></div></div>`,
  id: 'card-picture-stretch',
  metadata: {
    nestable: true,
    props: { breakpoint: breakpointClass },
  },
}
