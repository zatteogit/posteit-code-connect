// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=184-2583
// source=kit_posteit_current/includes-da/object/cards-reactive-01.html
// component=card-reactive
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')
const hasCtas = instance.getBoolean('has-ctas')

// "mode" ha una sola classe corrispondente nel DLS: `mode-center`
// (_base-element.scss 1768-1770, 1778-1779), che centra sfondo/testo di
// picture-wrap, panel-body e panel-heading. "default" non aggiunge nulla.
const mode = instance.getEnum('mode', {
  default: '',
  center: 'mode-center',
})

// "cta-on-heading" decide se il CTA principale sostituisce l'heading (link
// dentro l'<h3>, cards-reactive-02.html righe 10-21) oppure se l'heading resta
// testo semplice con eventuale button-group in coda nel panel-footer
// (cards-reactive-01/05/06.html). Entrambi i valori sono mappati.
const ctaOnHeading = instance.getEnum('cta-on-heading', {
  false: 'false',
  true: 'true',
})

// Il link dentro l'heading è l'istanza già collegata: la risolviamo
// dinamicamente, mai hardcoded. Vedi DIVERGENZE punto 1 per la discrepanza di
// markup che ne risulta.
// Aggiornato il 02/09: era `link-default` e il nodo era un FRAME STACCATO, quindi
// non risolveva. Ora è un'istanza di `building-block-title-link` (id `title-link`):
// un `<a>` dentro `h3.cards-text-heading` è 20/30, non il 16/24 di `.btn-link`.
const headingLink = instance.findConnectedInstance('title-link')
let headingLinkCode
if (headingLink && headingLink.type === 'INSTANCE') {
  headingLinkCode = headingLink.executeTemplate().example
}
// Se cta-on-heading=true ma il link non risolve, ripieghiamo sul testo
// semplice dell'heading invece di lasciare un buco nel markup.
const headingContent = ctaOnHeading === 'true' && headingLinkCode ? headingLinkCode : heading

const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// L'allineamento del button-group nel footer (btn-container-center o nessun
// modificatore) non ha una property propria: negli esempi reali del kit non è
// nemmeno coerente con "mode" (cards-reactive-05.html è mode=default con
// bottone centrato "btn-container-center"; cards-reactive-06.html è
// mode=center con bottone "btn-container-left"). In assenza di una property
// dedicata, lo alliniamo a "mode" perché è l'unico segnale disponibile e
// coerente con il centering di heading/body dato da mode-center. Vedi
// DIVERGENZE punto 2.
const footerAlignClass = mode === 'mode-center' ? 'btn-container-center' : ''

// Il button-group va in un panel-footer solo quando has-ctas è attivo e il
// CTA non è già stato messo sull'heading (altrimenti nel kit non c'è alcun
// panel-footer, vedi cards-reactive-02.html).
const footer =
  hasCtas && ctaOnHeading === 'false'
    ? figma.code`
      <div class="panel-footer">
        <div class="row">
          <div class="col-xs-12">
            <div class="btn-container ${footerAlignClass} clearfix">${buttonGroupCode}</div>
          </div>
        </div>
      </div>
    `
    : ''

const classes = ['panel', 'panel-cards', 'panel-cards-reactive', mode].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Il CTA-on-heading usa l'istanza `building-block/link/base/base`, che nel kit produce un
//    link "pillola" (`btn btn-xs btn-default btn-link`, vedi
//    link-default.figma.ts). Nella card reactive il CTA in heading è invece
//    un `<a>` NUDO senza classi bottone, solo `<span class="icon">`
//    (cards-reactive-02.html riga 12): due componenti Figma diversi puntano
//    oggi allo stesso `building-block/link/base/base`, che qui produce quindi markup non
//    fedele al kit. Servirebbe una variante di link dedicata (senza le classi
//    btn) o un componente Figma diverso per questo slot.
// 2) L'allineamento del button-group nel footer non ha una property propria e
//    negli esempi reali del kit non segue "mode" in modo coerente (vedi
//    commento sopra). Andrebbe introdotta una property dedicata (es.
//    "cta-align") sul componente.
// 3) "stretched-link" non compare in nessuno degli include
//    cards-reactive-*.html: è usato solo dalla famiglia cards-default-icon /
//    cards-bg, quindi non è pertinente a questo componente.
// 4) Le classi responsive mode-xs/sm/md/lg-center (_base-element.scss
//    5991-7431) esistono nel DLS solo per `.panel-cards-default` e
//    `.panel-cards-default-icon`, mai per `.panel-cards-reactive`: non hanno
//    quindi alcuna applicazione qui, anche se il componente non ha una
//    property "breakpoint" che potrebbe far pensare il contrario.
export default {
  example: figma.code`
    <div class="${classes}">
      <div class="cards-wrap panel-wrap-pre">
        <div class="picture-wrap">
          <picture>
            <img loading="lazy" src="/assets-da/publisher/img/prodotto/generic/campaign-alfa-01a.jpg" class="img-responsive" alt="Lorem ipsum">
          </picture>
        </div>
      </div>
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <h3 class="cards-text-heading">${headingContent}</h3>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <div class="cards-content">
                <p>${paragraph}</p>
              </div>
            </div>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'card-reactive-default',
  metadata: {
    nestable: true,
    props: { mode, ctaOnHeading, hasCtas },
  },
}
