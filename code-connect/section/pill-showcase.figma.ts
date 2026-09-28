// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=645-11491
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=panel-showcase
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('Title')
// ⚠ LO SLOT E' PER VARIANTE, non uno solo. `createSlot()` genera un id di
// property nuovo a ogni chiamata, quindi il set ne dichiara SEI — `Corpo XS
// Left`, `Corpo XS Right`, `Corpo SM Left`, … — uno per combinazione di
// `breakpoint` x `picture-position`. Il template ne leggeva uno chiamato
// `Corpo`, che non esiste: `getSlot` tornava `undefined` e il corpo della
// vetrina spariva dal markup emesso, senza errore.
// Il nome si compone dalle due varianti, che il template gia' legge.
// Dal 25/09 (RESIDUI §121) le varianti sono `xs | sm-md-lg`: gli slot `Body LG *`
// sono stati cancellati insieme alle varianti lg, e da sm in su il corpo sta in
// `Body SM *` — il nome dello slot porta ancora la banda da cui e' nato.
const corpoBanda = instance.getEnum('breakpoint', { 'sm-md-lg': 'SM', xs: 'XS' })
const corpoLato = instance.getEnum('picture-position', { left: 'Left', right: 'Right' })
const corpo = instance.getSlot(`Body ${corpoBanda ?? 'SM'} ${corpoLato ?? 'Left'}`)

// La vetrina: immagine a tutta altezza da un lato, testo dall'altro. Nel kit i
// due blocchi sono FRATELLI, non annidati (pills-light-showcase-left.html):
//   <div class="showcase-wrap picture-wrap picture-wrap-left">…</div>
//   <div class="showcase-wrap main-pills-wrap main-pills-wrap-right">…</div>
// e il contenitore `.main-pills.main-pills-showcase` è ciò che li affianca
// (_base-element.scss 2177-2246): la colonna testo è `calc(100% - 278px)` con
// un margine negativo che la sovrappone all'immagine.
//
// `picture-position` decide da che parte sta l'immagine, e i due blocchi
// cambiano ENTRAMBI classe in modo speculare:
//   left  -> `picture-wrap-left`  + `main-pills-wrap-right`
//   right -> `picture-wrap-right` + `main-pills-wrap-left`
// Entrambi i valori sono mappati: un valore non mappato diventerebbe `undefined`
// a runtime.
const picturePosition = instance.getEnum('picture-position', {
  left: 'left',
  right: 'right',
})

// ATTENZIONE — varianti breakpoint.
// Sotto 768px il kit impila i due blocchi e porta l'immagine a tutta larghezza
// (_base-element.scss 6268-6312): è CSS sullo stesso markup. Tutti i valori
// mappano quindi a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
// Il set espone `xs | sm-md-lg`: da sm in su la sola differenza era la larghezza,
// che la da' il contenitore (RESIDUI §121).
const breakpoint = instance.getEnum('breakpoint', {
  'sm-md-lg': '',
  xs: '',
})

const isLeft = picturePosition === 'left'
const pictureWrapClass = isLeft ? 'picture-wrap-left' : 'picture-wrap-right'
const textWrapClass = isLeft ? 'main-pills-wrap-right' : 'main-pills-wrap-left'

// L'atomo canonico emette un solo <picture> responsive. `asset` e `preview`
// restano proprietà annidate: il parent le imposta da position/breakpoint,
// mentre `focus` è esposto per scegliere il ritaglio CSS del contenitore.
// `findConnectedInstance` può restituire un ErrorHandle truthy: controllo il
// type prima di leggere property o template.
const image = instance.findConnectedInstance('atom-pill-showcase-image')
const defaultFocusClass = isLeft ? 'mode-img-bottom' : 'mode-img-top'
let focusClass = defaultFocusClass
let imageCode
if (image && image.type === 'INSTANCE') {
  imageCode = image.executeTemplate().example
  focusClass =
    image.getEnum('focus', {
      top: 'mode-img-top',
      center: 'mode-img-middle',
      bottom: 'mode-img-bottom',
    }) ?? defaultFocusClass
}

// DIVERGENZE FIGMA/CODICE residue.
// 1) LA NOTA IN PICCOLO NON HA PROPERTY. Nel kit sotto il paragrafo c'è un
//    `<p class="fs-extrasmall">` con le condizioni (riga 15): emetto un
//    segnaposto. Serve una property TEXT.
// 2) `.button-href-group` è dichiarato fra le dipendenze ma è di una
//    LIBRERIA ESTERNA, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-xs btn-primary">` dentro `.btn-container.mt-2.clearfix`,
//    cioè `button-group` di questo file. Va sostituito; nel frattempo
//    emetto il markup del kit.
// 3) IL TITOLO È UN `<h2>`. Coerente con una sezione di pagina, ma non è
//    modellato né configurabile: se lo showcase finisse dentro una gerarchia più
//    profonda servirebbe un `<h3>`.
export default {
  example: figma.code`
    <div class="main-pills main-pills-showcase ${focusClass} equalize-wrap equalize-wrap-1">
      <div class="showcase-wrap picture-wrap ${pictureWrapClass}">${imageCode}</div>
      <div class="showcase-wrap main-pills-wrap ${textWrapClass}">
        <div class="row">
          <div class="col-xs-12">
            <div class="box-editable-area clearfix">
              <h2>${title}</h2>
              ${corpo}
              <p class="fs-extrasmall">Nota informativa.</p>
            </div>
            <div class="btn-container mt-2 clearfix">
              <a href="#" title="Azione" class="btn btn-xs btn-primary">Azione</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'pill-showcase',
  metadata: {
    nestable: true,
    props: { picturePosition, breakpoint, focus: focusClass },
  },
}
