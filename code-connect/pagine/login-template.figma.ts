// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2958-16871
// source=kit_posteit_current/pages/posteit-area/login/login.shtml
// component=Login Template
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina di accesso. Vedi `_SKELETON.md` per lo scheletro comune.
//
// Nel kit usa `navbar-content-app-flusso.html` — la navbar ridotta dei flussi —
// non quella pubblica: login.shtml riga 25. Vedi DIVERGENZE punto 1.
const breakpoint = instance.getEnum('Breakpoint', {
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
const abstract = child('abstract-login')
const posteid = child('abstract-logo-posteid-prelogin')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'HEADER DICHIARATO È QUELLO SBAGLIATO. Il componente dichiara
//    `header/pubblica`, ma nel kit la pagina di login usa
//    `navbar-content-app-flusso.html`, cioè la navbar ridotta senza menu — la
//    stessa di `header/VOL-dispositive-preventivi`. È una scelta voluta: in un
//    flusso di autenticazione non si offre la navigazione del sito. Risolvo
//    quella corretta e segnalo che l'istanza va sostituita in Figma.
// 2) `pattern/login/cards` È ESTERNO e non risolvibile: è il blocco centrale con
//    le modalità di accesso. In questo file esiste `abstract/logo-PosteID-Prelogin`,
//    che è una delle sue parti — vedi il punto 1 di
//    abstract-logo-posteid-prelogin.figma.ts, dove segnalo che quel componente
//    non è un'intestazione ma un blocco di contenuto di questa pagina.
// 3) LA MODALE DEL SECONDO FATTORE NON È MODELLATA. Nel kit la pagina contiene
//    `#loginModal` — "Controlla il tuo smartphone" — una modale SENZA
//    `modal-header`, con titolo e illustrazione nel body (login.shtml righe
//    230-244). In Figma `.atoms/modal-header` esiste ma questa modale non lo usa,
//    e non c'è nessun componente per la modale completa.
// 4) `Breakpoint` HA L'INIZIALE MAIUSCOLA, a differenza di quasi tutti gli altri
//    template di pagina che usano `breakpoint`. Da uniformare.
export default {
  example: figma.code`
    <body id="login" class="no-js">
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
          <div class="content-wrap"><div class="container">${posteid}</div></div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-login-template',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
