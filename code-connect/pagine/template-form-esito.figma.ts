// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2934-37984
// source=kit_posteit_current/pages/posteit-area/form-generic/form-esito-01.shtml
// component=template-template-form-esito
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina di esito di un modulo. Vedi `_SKELETON.md` per lo scheletro comune.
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
const outcome = child('outcome')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL NOME HA `template-` DUE VOLTE: `template-template-form-esito`. Refuso da
//    correggere.
// 2) `abstract/registrazione-prelogin` È DICHIARATO FRA LE DIPENDENZE ma nel kit
//    la pagina di esito NON ha un'intestazione: ha un `<h1 class="sr-only">`
//    (form-esito-01.shtml riga 33) e poi direttamente `#content-outcome`. Non lo
//    emetto — e nota che quell'`<h1>` invisibile va in conflitto con quello che
//    `outcome` emette, vedi il punto 5 di outcome.figma.ts: due `<h1>` nella
//    stessa pagina.
// 3) IL COMPONENTE NON MODELLA L'ESITO NEGATIVO. `outcome` ha solo l'illustrazione
//    di successo e nel kit non ne esiste altra — vedi il punto 3 di
//    outcome.figma.ts. Una pagina di esito che sa rappresentare solo il successo
//    è metà del lavoro.
export default {
  example: figma.code`
    <body id="form-esito" class="no-js">
      <nav id="skiplink" aria-label="Navigazione di pagina">
        <ul>
          <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
        </ul>
      </nav>
      ${header}
      <main id="accessibility-anchor" tabindex="-1">
        <h1 class="sr-only">Esito della richiesta</h1>
        ${outcome}
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-form-esito',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
