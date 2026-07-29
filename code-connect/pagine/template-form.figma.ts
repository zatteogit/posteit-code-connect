// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6290-111933
// source=kit_posteit_current/pages/posteit-area/form-generic/form-02.shtml
// component=template-form
import figma from 'figma'

const instance = figma.selectedInstance

// Un modulo con stepper e messaggio. Vedi `_SKELETON.md` per lo scheletro
// comune.
//
// `Property 1` è il nome automatico che Figma assegna a una variante senza nome
// — vedi DIVERGENZE punto 2. È mappato: un valore non mappato diventerebbe
// `undefined` a runtime.
const variant = instance.getEnum('Property 1', {
  Default: 'default',
})

function child(id: string) {
  const node = instance.findConnectedInstance(id)
  if (node && node.type === 'INSTANCE') {
    return node.executeTemplate().example
  }
  return ''
}

const header = child('header-vol-dispositive-preventivi')
const abstract = child('abstract-registrazione-prelogin')
const stepper = child('stepper')
const message = child('box-message-medium')
const textField = child('text-field')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) SI SOVRAPPONE A `template-Form - Base -1.11` E A `template-Form - VOL -1.10`.
//    Tre template di pagina per lo stesso modulo, con dipendenze quasi identiche:
//    questo ha stepper e messaggio come il VOL, i campi come il Base, e un nome
//    che non dice quale caso rappresenti. Vanno confrontati e ridotti a uno con
//    property, o distinti con nomi che spieghino la differenza.
// 2) `Property 1` È IL NOME AUTOMATICO DI FIGMA per una variante senza nome, con
//    un solo valore (`Default`). Va rinominata o rimossa — stesso problema già
//    segnalato sui due popover della page Feedback.
// 3) `input-field/special/phone-prefix-fixed/default/none/value` È UN NOME CON
//    SEI LIVELLI, tutti valori di variante appiattiti nel percorso. In questo
//    file lo stesso campo è `text-field/text-field` con `has-prefix` più
//    `.atom/text-input/input-field/prefix` con `type=phone`: due property invece
//    di sei livelli di nome. È il modo in cui la libreria esterna modella le
//    varianti, ed è la ragione per cui ha così tanti componenti.
// 4) `lista-item-lg` È ESTERNO e ha un nome in italiano con il breakpoint in
//    coda. Nel kit non c'è un elemento corrispondente distinto: presumibilmente è
//    `.building-blocks/list/item` di questo file.
export default {
  example: figma.code`
    <body id="form" class="no-js">
      <nav id="skiplink" aria-label="Navigazione di pagina">
        <ul>
          <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
        </ul>
      </nav>
      ${header}
      <main id="accessibility-anchor" tabindex="-1">
        ${abstract}
        <div class="content" id="content-main">
          <div class="content-wrap">
            <div class="container">
              <div class="main-pills main-pills-xs-basic">
                <div class="main-pills-wrap">${stepper}${message}<form>${textField}</form></div>
              </div>
            </div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-form',
  metadata: {
    nestable: false,
    props: { variant },
  },
}
