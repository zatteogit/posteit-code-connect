// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3958-97308
// source=kit_posteit_current/pages/posteit-area/private/myposte/profilo.shtml
// component=template-myposte-profilo
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina profilo dell'area clienti. Vedi `_SKELETON.md` per lo scheletro
// comune e per il motivo per cui quasi nessuna dipendenza è risolvibile.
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
const abstract = child('abstract-profilo-posteid')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'HEADER DICHIARATO HA IL BREAKPOINT NEL NOME. La dipendenza è
//    `header/privata/xs`, cioè la versione mobile di un componente che in questo
//    file esiste come `header/privata` senza suffisso. Le due convivono in file
//    diversi e sono lo stesso header: risolvo quella interna. Nel kit non esiste
//    una navbar diversa per xs — le differenze sono classi di visibilità già nel
//    markup (`hidden-xs` sul link "Vai a Poste.it").
// 2) TRE DIPENDENZE SU SEI SONO `pattern/myposte/profilo/*` — head, riepilogo
//    dati, cards-grid — tutte di LIBRERIA ESTERNA. Sono l'intero contenuto della
//    pagina: senza, il template emette solo l'ossatura.
// 3) `pattern/myposte/profilo/head` SI SOVRAPPONE A `abstract/profilo-PosteId`.
//    Entrambi disegnano l'intestazione del profilo, uno interno e uno esterno.
//    Uno dei due va eliminato — vedi il punto 1 di _SKELETON.md.
// 4) NEL KIT LA PAGINA PROFILO HA UN'INTESTAZIONE MOLTO DECORATA
//    (`concept-app mode-reverse content-pattern pattern-01 profile`), che
//    `abstract/profilo-PosteId` emette cablata perché nessuna property la
//    governa — vedi il punto 5 di abstract-profilo-posteid.figma.ts.
export default {
  example: figma.code`
    <body id="myposte-profilo" class="no-js">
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
  id: 'page-template-myposte-profilo',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
