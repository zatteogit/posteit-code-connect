// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=645-11491
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=pill-showcase
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('Title')
const paragraph = instance.getString('p')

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
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'immagine è un figlio già mappato: provo il formato verticale e ricado
// sull'esteso — nel kit sono lo stesso `<picture>`, vedi il punto 1 di
// atom-pills-showcase-image-estesa.figma.ts. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo
// è su `type === 'INSTANCE'`.
const verticalImage = instance.findConnectedInstance('atom-pill-showcase-image-verticale')
let imageCode
if (verticalImage && verticalImage.type === 'INSTANCE') {
  imageCode = verticalImage.executeTemplate().example
} else {
  const wideImage = instance.findConnectedInstance('atom-pills-showcase-image-estesa')
  if (wideImage && wideImage.type === 'INSTANCE') {
    imageCode = wideImage.executeTemplate().example
  }
}

const isLeft = picturePosition === 'left'
const textWrapClass = isLeft ? 'main-pills-wrap-right' : 'main-pills-wrap-left'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL CONTENITORE PORTA LE CLASSI CHE CONTANO, e non è modellato. Lo showcase
//    funziona solo dentro
//    `<div class="main-pills main-pills-showcase mode-img-* equalize-wrap equalize-wrap-N">`
//    (ui-elements-components.shtml righe 200 e 243): senza `main-pills-showcase`
//    i due blocchi non si affiancano, senza `mode-img-*` il ritaglio
//    dell'immagine non ha ancoraggio, senza `equalize-wrap` le altezze non si
//    pareggiano. Lo emetto perché senza il componente non ha resa, ma va
//    modellato — a partire da `mode-img-*`, che oggi è una property
//    dell'immagine (`focus`) e non può essere emessa da lì.
// 2) `focus` DELL'IMMAGINE FINISCE QUI. Leggo il valore dall'istanza figlia e lo
//    traduco in `mode-img-*` sul contenitore, che è l'unico posto dove il CSS lo
//    accetta. Funziona, ma è un legame implicito: la property va spostata su
//    questo componente.
// 3) L'IMMAGINE È FISSA A SINISTRA NEL FIGLIO. `picture-wrap-left` è cablata nel
//    template dell'atomo, che non ha una property per il lato: quando
//    `picture-position=right` il genitore cambia la classe del blocco testo ma
//    NON quella dell'immagine, perché non può riscrivere l'output del figlio.
//    La variante `right` è quindi incompleta finché all'atomo non si aggiunge la
//    property. È lo stesso schema già visto su `Figure/Table` e `progress-bar`.
// 4) LA NOTA IN PICCOLO NON HA PROPERTY. Nel kit sotto il paragrafo c'è un
//    `<p class="fs-extrasmall">` con le condizioni (riga 15): emetto un
//    segnaposto. Serve una property TEXT.
// 5) `.atom/button-href-group` è dichiarato fra le dipendenze ma è di una
//    LIBRERIA ESTERNA, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-xs btn-primary">` dentro `.btn-container.mt-2.clearfix`,
//    cioè `button-group/default` di questo file. Va sostituito; nel frattempo
//    emetto il markup del kit.
// 6) IL TITOLO È UN `<h2>`. Coerente con una sezione di pagina, ma non è
//    modellato né configurabile: se lo showcase finisse dentro una gerarchia più
//    profonda servirebbe un `<h3>`.
export default {
  example: figma.code`
    <div class="main-pills main-pills-showcase mode-img-middle equalize-wrap equalize-wrap-1">
      ${imageCode}
      <div class="showcase-wrap main-pills-wrap ${textWrapClass}">
        <div class="row">
          <div class="col-xs-12">
            <div class="box-editable-area clearfix">
              <h2>${title}</h2>
              <p>${paragraph}</p>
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
    props: { picturePosition, breakpoint },
  },
}
