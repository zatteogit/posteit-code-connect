// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2924-30718
// source=kit_posteit_current/pages/posteit-area/form-generic/form-privacy.shtml
// component=template-Form - Funnel Privacy -1.11
import figma from 'figma'

const instance = figma.selectedInstance

// Il passo privacy di un flusso. Vedi `_SKELETON.md` per lo scheletro comune.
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
const abstract = child('abstract-registrazione-prelogin')
const stepper = child('stepper')
const toggle = child('toggle-single-checkbox-radio')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'HEADER DICHIARATO HA IL BREAKPOINT NEL NOME
//    (`header/VOL-dispositive-preventivi/xs`), mentre in questo file lo stesso
//    header esiste senza suffisso. Risolvo quello interno — nel kit la navbar dei
//    flussi è una sola, senza varianti per breakpoint.
// 2) `lista-box-item` È ESTERNO e non risolvibile. Nel kit i consensi privacy
//    sono `.form-check` dentro un `<fieldset>` con la sua `<legend>`
//    (pills-light-genericform.html righe 940-990), cioè `toggle/group` e
//    `toggle/single/checkbox-radio` di questo file. Risolvo il secondo; il
//    componente esterno va sostituito.
// 3) IL COMPONENTE NON MODELLA LA STRUTTURA A CONSENSI. Una pagina privacy è
//    fatta di n blocchi "testo informativo + coppia Accetto/Non accetto": in
//    Figma c'è una sola istanza di toggle e nessuno slot. Il kit ne mostra
//    quattro. Serve una property SLOT.
// 4) IL NUMERO DI VERSIONE NEL NOME È `-1.11`, mentre gli altri template della
//    stessa famiglia hanno `-1.10`: i numeri divergono fra componenti che
//    dovrebbero essere coerenti. Vanno tolti — vedi il punto 3 di
//    template-cerca-risultati-empty.figma.ts.
export default {
  example: figma.code`
    <body id="form-privacy" class="no-js">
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
                <div class="main-pills-wrap">${stepper}<form><fieldset>${toggle}</fieldset></form></div>
              </div>
            </div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-form-funnel-privacy',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
