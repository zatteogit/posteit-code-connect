// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4017-78990
// source=kit_posteit_current/pages/posteit-area/private/myposte/bacheca.shtml
// component=template-myposte-bacheca
import figma from 'figma'

const instance = figma.selectedInstance

// La bacheca dei messaggi. Vedi `_SKELETON.md` per lo scheletro comune.
//
// Nel kit la pagina ha tre blocchi: `#content-abstract` (breadcrumb + titolo),
// `#content-filter` (ricerca e filtri) e `#content-main` con l'elenco dei
// messaggi (bacheca.shtml righe 38-70 e seguenti).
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

const header = child('header-privata')
const abstract = child('abstract-myposte-bacheca')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ELENCO DEI MESSAGGI È UNA DIPENDENZA ESTERNA
//    (`pattern/myposte/bacheca-messages-list`) e non è risolvibile: è l'intero
//    contenuto della pagina. Il template emette solo l'ossatura più
//    l'intestazione.
// 2) `abstract/myposte-bacheca` COMPRENDE GIÀ I FILTRI, che nel kit sono un
//    `.content` separato — vedi il punto 1 di
//    abstract-myposte-bacheca.figma.ts. Qui la conseguenza è che il template di
//    pagina non ha modo di mettere qualcosa fra intestazione e filtri, perché
//    arrivano insieme dal figlio.
// 3) L'HEADER DICHIARATO È `header/privata/xs`, con il breakpoint nel nome: stesso
//    problema di `template-myposte-profilo`, punto 1.
// 4) IL NOME DEL COMPONENTE HA UNO SPAZIO IN CODA nell'elenco delle dipendenze
//    (`abstract/myposte-bacheca `): è un refuso che rende il componente
//    difficile da cercare. Da correggere.
export default {
  example: figma.code`
    <body id="myposte-bacheca" class="no-js">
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
          <div class="content-wrap"><div class="container"></div></div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-myposte-bacheca',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
