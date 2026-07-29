// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3447-60586
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=template-myposte
import figma from 'figma'

const instance = figma.selectedInstance

// La home dell'area clienti. Vedi `_SKELETON.md` per lo scheletro comune e per
// il motivo per cui quasi nessuna dipendenza è risolvibile.
//
// Nel kit la pagina ha `#content-abstract` (saluto + box consulente) seguito da
// più blocchi `.content`, alcuni dei quali caroselli orizzontali
// (`slick-h-scroll`, righe 198 e 330).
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

const header = child('header-pubblica')
const abstract = child('abstract-my-poste')
const services = child('carousel-servizi')
const rack = child('box-message-rack-custom')
const frame = child('box-message-frame')
const scroll = child('atom-carousel-scroll')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'HEADER È QUELLO SBAGLIATO. Il componente dichiara `header/pubblica`, ma
//    nel kit l'area clienti usa `navbar-content-default-logged.html`, cioè
//    `header/privata` — quello con il link "Vai a Poste.it" a sinistra e i tre
//    oggetti a destra. Risolvo `header/pubblica` perché è quello dichiarato, ma
//    l'istanza va sostituita in Figma.
// 2) SETTE DIPENDENZE SU DICIANNOVE SONO `pattern/myposte/*` — operazioni
//    veloci, attività, evidenza, patrimonio, notizie, dipendenti, 3cards — tutte
//    di LIBRERIA ESTERNA. Sono le sezioni che riempiono la pagina: senza di esse
//    il template emette solo l'ossatura. È il caso in cui il doppione con le
//    librerie esterne pesa di più.
// 3) `operazioni-veloci.list` E `pattern/myposte/operazioni-veloci` SONO DUE
//    DIPENDENZE PER LA STESSA COSA, entrambe esterne, mentre in questo file
//    esiste già `carousel-servizi` che emette proprio quel carosello. Tre
//    componenti per un elemento.
// 4) `news` È DICHIARATO SIA COME COMPONENTE ESTERNO SIA DENTRO
//    `pattern/myposte/news`. Anche qui il doppione è doppio.
// 5) `atoms/carousel-dots` è esterno, mentre in questo file i puntini sono
//    `.atoms/carosusel-b-item` — con il refuso nel nome. Vanno unificati.
export default {
  example: figma.code`
    <body id="myposte" class="no-js">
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
            <div class="container">${services}${rack}${frame}</div>
          </div>
        </div>
        ${scroll}
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-myposte',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
