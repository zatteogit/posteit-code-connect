// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2934-40471
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=template-Form - VOL -1.10
import figma from 'figma'

const instance = figma.selectedInstance

// Il modulo di vendita online. Vedi `_SKELETON.md` per lo scheletro comune.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

function child(id: string) {
  const node = instance.findConnectedInstance(id)
  if (node && node.type === 'INSTANCE') {
    return node.executeTemplate().example
  }
  return ''
}

const header = child('header-vol-dispositive-preventivi')
const abstract = child('abstract-vol')
const stepper = child('stepper')
const message = child('box-message-medium')
const textField = child('text-field')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) SEI DIPENDENZE PER LO STESSO ACCORDION. Il template dichiara
//    `.atom/accordion-header/VOL/open/true`, `atoms/accordion-header/closed/lg`,
//    `accordion/sm/open`, `accordion/sm/close`, `accordion/xs/open` e
//    `accordion/xs/closed`: sei componenti di libreria esterna che sono lo stesso
//    accordion in stati e breakpoint diversi. In questo file esiste
//    `Accordion/Default` con `.building-blocks/accordion/item`, che li copre
//    tutti con due property. È il caso più estremo di frammentazione della
//    libreria.
// 2) `input-field/default` E `input-field/special` SONO ESTERNI, mentre questo
//    file ha `text-field/text-field` con undici property che coprono entrambi.
//    Risolvo quello interno.
// 3) LA BARRA CARRELLO NON È MODELLATA. Nel kit la pagina ha `#content-cart` con
//    `navbar-content-carrello.html` — l'accordion che mostra cosa si sta
//    acquistando (vol-01.shtml riga 34): in Figma non c'è nessun componente. È
//    la stessa mancanza segnalata nel punto 4 di
//    header-vol-dispositive-preventivi.figma.ts e nel punto 6 di
//    abstract-vol.figma.ts — quindi il flusso di acquisto è modellato a metà in
//    tre punti diversi.
// 4) `main-header-DTO` È DICHIARATO INSIEME A `header/pubblica`: due header nello
//    stesso template, entrambi diversi da quello che il kit usa davvero
//    (`navbar-content-app-flusso.html`). Risolvo
//    `header/VOL-dispositive-preventivi`, che è la controparte corretta.
// 5) IL NOME CONTIENE SPAZI E UN NUMERO DI VERSIONE
//    (`template-Form - VOL -1.10`): da normalizzare.
export default {
  example: figma.code`
    <body id="form-vol" class="no-js">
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
  id: 'page-template-form-vol',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
