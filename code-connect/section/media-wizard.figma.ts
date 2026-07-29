// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2743-32802
// source=kit_posteit_current/includes-da/object/pills-light-wizard-04.html
// component=media-wizard
import figma from 'figma'

const instance = figma.selectedInstance

// La sezione "Risparmia tempo": testo a sinistra, illustrazione a destra, con
// una CTA. Nel kit è `.media.media-wizard` dentro `.main-pills-wrap`
// (pills-light-wizard-04.html righe 1-26).
//
// ATTENZIONE a non confonderla con `.pattern/card/wizard` della page Display:
// quella è `panel panel-cards panel-cards-wizard` con una griglia interna, senza
// `.media`. Sono due componenti diversi con lo stesso nome comune.
const hasButton = instance.getBoolean('has-button')

// `bg color` è la classe di sfondo del contenitore `.main-pills`, non della
// sezione — vedi DIVERGENZE punto 1. Entrambi i valori sono mappati: un valore
// non mappato diventerebbe `undefined` a runtime.
const bgClass = instance.getEnum('bg color', {
  default: 'main-pills-xs-basic',
  accent: 'main-pills-clear bg-cyan',
})

// ATTENZIONE — varianti breakpoint.
// Sotto 768px il kit impila testo e illustrazione e centra tutto
// (_base-element.scss 6322-6348): è CSS sullo stesso markup. Tutti i valori
// mappano quindi a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const ICO = '/assets-da/core/img/ico'

// Nel kit la CTA sta in una colonna sua (`col-xs-12 col-sm-3`) accanto al testo
// (`col-xs-12 col-sm-9`): senza il bottone, il testo occuperebbe comunque solo
// nove colonne. Vedi DIVERGENZE punto 3.
const textCol = hasButton ? 'col-xs-12 col-sm-9' : 'col-xs-12'

const buttonBlock = hasButton
  ? figma.code`<div class="col-xs-12 col-sm-3"><div class="btn-container mt-sm-2 text-center"><a class="btn btn-xs btn-primary" href="#" title="Accedi">Accedi</a></div></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `bg color` È UNA PROPERTY DEL CONTENITORE. Nel kit lo sfondo lo decide il
//    `.main-pills` che avvolge la sezione: `main-pills-clear bg-cyan` per la
//    versione accentata, `main-pills-xs-basic` per quella neutra
//    (ui-elements-applicative-components.shtml righe 222-237). La sezione in sé
//    non ha classi di sfondo. Emetto il contenitore per non perdere
//    l'informazione, ma è un caso in cui il componente Figma include qualcosa
//    che nel markup gli sta sopra.
// 2) L'ILLUSTRAZIONE HA DUE TAGLIE E NON SONO MODELLATE. Il kit ha
//    `.media-wrap` (215px, wizard-04) e `.media-wrap-small` (130px, wizard-05),
//    che è la differenza fra i due include: in Figma non c'è nessuna variante.
//    Emetto la taglia grande. Serve una VARIANT `image-size`.
// 3) `has-button` CAMBIA ANCHE LA LARGHEZZA DEL TESTO. Senza il bottone, la
//    colonna del testo dovrebbe prendere tutte e dodici le colonne invece di
//    nove — cosa che nel kit non si vede, perché wizard-05 (quello senza
//    bottone) ha una struttura diversa e non una colonna vuota. Gestisco il caso
//    esplicitamente, ma è una regola implicita che andrebbe documentata.
// 4) NESSUN TESTO HA UNA PROPERTY: titolo, paragrafo, label della CTA. Emetto
//    segnaposto.
// 5) L'ILLUSTRAZIONE È CABLATA. `ico-cloud-risparmia-tempo` è nel markup e non
//    ha property in Figma, dove la dipendenza dichiarata è
//    `Risparmia tempo Copy` — un componente di libreria esterna il cui nome
//    contiene per di più il suffisso "Copy", segno di un duplicato mai
//    rinominato. Va sostituito con una property o un'istanza pulita.
export default {
  example: figma.code`
    <div class="main-pills ${bgClass}">
      <div class="main-pills-wrap">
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
            <div class="media-wrap">
              <img loading="lazy" class="media-object img-responsive" src="${ICO}/ico-cloud-risparmia-tempo.png" srcset="${ICO}/ico-cloud-risparmia-tempo@2x.png 2x" alt="">
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'media-wizard',
  metadata: {
    nestable: true,
    props: { bgColor: bgClass, breakpoint, hasButton },
  },
}
