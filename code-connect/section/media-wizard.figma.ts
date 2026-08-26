// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11760-2736
// source=kit_posteit_current/includes-da/object/pills-light-wizard-04.html
// component=media-wizard
import figma from 'figma'

const instance = figma.selectedInstance

// Il contenuto "Risparmia tempo": testo a sinistra, illustrazione a destra e
// CTA opzionale. Questo componente possiede soltanto `.media.media-wizard`;
// superficie e padding sono del wrapper `main-pills` (11765:3880).
//
// ATTENZIONE a non confonderla con `.pattern/card/wizard` della page Display:
// quella è `panel panel-cards panel-cards-wizard` con una griglia interna, senza
// `.media`. Sono due componenti diversi con lo stesso nome comune.
const hasButton = instance.getBoolean('has-button')

// ATTENZIONE — varianti breakpoint.
// Sotto 768px il kit impila testo e illustrazione e centra tutto
// (_base-element.scss 6322-6348): è CSS sullo stesso markup. Tutti i valori
// mappano quindi a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
// ⚠ IL TAGLIO, NON L'ETICHETTA: il set è stato collassato a `xs | sm` (giro
// del 06/08 sugli assi responsive). Con la cascata Bootstrap `sm` vale
// sm-md-lg: `md` e `lg` erano chiavi morte, nessuna istanza le risolve.
const breakpoint = instance.getEnum('breakpoint', {
  sm: '',
  xs: '',
})

// `wizard-04` usa il wrapper illustrativo standard; `wizard-05` aggiunge
// `.media-wrap-small`. A xs il CSS rende comunque il wrapper fluido e conserva
// la dimensione naturale 200x120 dell'asset; da sm la classe lo porta a 130x78.
const imageSize = instance.getEnum('image-size', {
  large: 'media-wrap',
  small: 'media-wrap media-wrap-small',
})

const ICO = '/assets-da/core/img/ico'

// Nel kit la CTA sta in una colonna sua (`col-xs-12 col-sm-3`) accanto al testo
// (`col-xs-12 col-sm-9`): senza il bottone, il testo occuperebbe comunque solo
// nove colonne. Vedi DIVERGENZE punto 2.
const textCol = hasButton ? 'col-xs-12 col-sm-9' : 'col-xs-12'

const buttonBlock = hasButton
  ? figma.code`<div class="col-xs-12 col-sm-3"><div class="btn-container mt-sm-2 text-center"><a class="btn btn-xs btn-primary" href="#" title="Accedi">Accedi</a></div></div>`
  : ''

// DIVERGENZE FIGMA/CODICE residue.
// 1) `has-button` CAMBIA ANCHE LA LARGHEZZA DEL TESTO. Senza il bottone, la
//    colonna del testo dovrebbe prendere tutte e dodici le colonne invece di
//    nove — cosa che nel kit non si vede, perché wizard-05 (quello senza
//    bottone) ha una struttura diversa e non una colonna vuota. Gestisco il caso
//    esplicitamente, ma è una regola implicita che andrebbe documentata.
// 2) NESSUN TESTO HA UNA PROPERTY: titolo, paragrafo, label della CTA. Emetto
//    segnaposto.
// 3) L'ILLUSTRAZIONE È CABLATA. Le varianti `small` usano ora il componente
//    locale fedele a `ico-cloud-risparmia-tempo`; le `large` conservano ancora
//    la dipendenza remota `Risparmia tempo Copy`. Una futura INSTANCE_SWAP
//    renderebbe esplicita la scelta dell'asset anche nel template.
export default {
  example: figma.code`
    <div class="media media-wizard">
      <div class="media-body">
        <div class="media-wrap">
          <div class="row">
            <div class="col-xs-12"><h2>Risparmia tempo!</h2></div>
            <div class="${textCol}"><p>Testo della sezione.</p></div>
            ${buttonBlock}
          </div>
        </div>
      </div>
      <div class="media-right">
        <div class="${imageSize}">
          <img loading="lazy" class="media-object img-responsive" src="${ICO}/ico-cloud-risparmia-tempo.png" srcset="${ICO}/ico-cloud-risparmia-tempo@2x.png 2x" alt="">
        </div>
      </div>
    </div>
  `,
  id: 'media-wizard',
  metadata: {
    nestable: true,
    props: { breakpoint, hasButton, imageSize },
  },
}
