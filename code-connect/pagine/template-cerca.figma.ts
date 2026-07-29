// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2960-28195
// source=kit_posteit_current/pages/posteit-area/cerca/cerca.shtml
// component=template-cerca -cerca
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina di ricerca. Vedi `_SKELETON.md` per lo scheletro comune.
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
const abstract = child('abstract-search')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL NOME DEL COMPONENTE È MALFORMATO: `template-cerca -cerca`, con uno spazio
//    prima del trattino e il nome ripetuto. Da correggere — e va corretto anche
//    lo schema generale, perché `template-` come prefisso su tutti e trenta i
//    componenti di questa page è ridondante: la page si chiama già "Pagine".
// 2) NEL KIT LA PAGINA NON HA UN `#content-abstract`. Titolo e barra di ricerca
//    stanno dentro `#content-main` (cerca.shtml righe 60-92), non in una sezione
//    di intestazione separata: `abstract/search` è modellato come intestazione
//    ma nel markup non lo è. Lo emetto dentro `#content-main`, che è dove il kit
//    lo mette.
// 3) IL BLOCCO SUGGERIMENTI È DISATTIVATO NEL KIT. Sotto la barra c'è una
//    sezione "Qualche suggerimento?" con `sr-only` sul contenitore (righe
//    100-108): esiste nel markup ma è invisibile. In Figma non è modellata. Da
//    chiarire se serve.
// 4) TRE DIPENDENZE SONO ESTERNE: `banner md`, `atoms/carousel-dots`,
//    `.atom/list/link/5` e `Dividers`. Le prime due duplicano
//    `banner-campagna` e `.atoms/carosusel-b-item` di questo file.
export default {
  example: figma.code`
    <body id="cerca" class="no-js">
      <nav id="skiplink" aria-label="Navigazione di pagina">
        <ul>
          <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
        </ul>
      </nav>
      ${header}
      <main id="accessibility-anchor" tabindex="-1">
        <div class="content" id="content-main">${abstract}</div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-cerca',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
