// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2926-34515
// source=kit_posteit_current/pages/posteit-area/form-generic/form-01.shtml
// component=template-Form - Base -1.11
import figma from 'figma'

const instance = figma.selectedInstance

// Il modulo base. Vedi `_SKELETON.md` per lo scheletro comune.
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
const textField = child('text-field')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA LO STEPPER. `template-Form - Funnel Privacy` e `template-form` lo
//    dichiarano, questo no — ma nel kit form-01.shtml è un passo di un flusso
//    come gli altri. Se il modulo base è davvero senza passi va documentato;
//    altrimenti è un'omissione.
// 2) `input-field/default` È ESTERNO, mentre questo file ha
//    `text-field/text-field`. Risolvo quello interno — vedi il punto 2 di
//    template-form-vol.figma.ts.
// 3) IL COMPONENTE NON MODELLA I CAMPI. Una sola istanza di campo e nessuno
//    slot: un modulo è fatto di n campi in n righe. Serve una property SLOT.
// 4) È QUASI IDENTICO A `template-form` (nodo 6290:111933), che ha le stesse
//    dipendenze più stepper, messaggio e `lista-item-lg`. Due template di pagina
//    per lo stesso modulo: vanno confrontati e uno eliminato — vedi il punto 1
//    di template-form.figma.ts.
export default {
  example: figma.code`
    <body id="form-base" class="no-js">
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
                <div class="main-pills-wrap"><form>${textField}</form></div>
              </div>
            </div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-form-base',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
