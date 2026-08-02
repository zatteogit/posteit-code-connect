// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4028-124315
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=template-myposte-BancoPosta-online
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina conti di BancoPosta online. Vedi `README.md` per lo scheletro
// comune.
//
// Nel kit ha `#content-abstract` (breadcrumb, titolo, meta), `#content-filter`
// (selettore del conto) e `#content-main` con le tab movimenti / dettagli /
// impostazioni (conti.shtml righe 40-103 e 440 in avanti).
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
const abstract = child('abstract-myposte-conti')
const tabs = child('tab-tab')
const rack = child('box-message-rack-custom')
const services = child('carousel-servizi')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `tab/tab` E `tab/tab/xs` SONO DUE DIPENDENZE PER LO STESSO COMPONENTE. La
//    seconda è la versione mobile, presa da una libreria esterna; in questo file
//    `tab/tab` è uno solo, con `breakpoint` come variante — e infatti nel kit la
//    barra tab è la stessa a ogni breakpoint, con `scroll-content-x` a gestire
//    l'eccedenza. Il doppione va sciolto. Nota però che sotto sm il kit
//    sostituisce davvero la barra con una `<select>`: quello è `tab/mobile`,
//    ancora un altro componente — vedi il punto 3 di tab-tab.figma.ts.
// 2) ~~IL SELETTORE DEL CONTO NON È MODELLATO.~~ CHIUSA il 02/08 (atto 27).
//    Costruita la famiglia `link/lever` (11696:282) sull'ancora `a.link-lever`
//    (core.css:5913-5951) e migrate su di essa sia le 8 istanze del selettore di
//    conto sia le 15 dei filtri della bacheca: è davvero lo stesso componente,
//    ed è ora uno solo. `Link-switch`, che qui era dichiarata «di libreria
//    esterna», era in realtà un **ghost locale** (`remote: false`,
//    `parent: null`, `UNPUBLISHED`): resta ghost a zero istanze vive.
// 3) DUE `pattern/myposte/*` SONO ESTERNI (`conto-carte`,
//    `bacheca-messages-list`), più `operazioni-veloci`: sono le sezioni che
//    riempiono la pagina.
// 4) L'HEADER DICHIARATO È `header/privata/xs`, con il breakpoint nel nome:
//    stesso problema di `template-myposte-profilo`, punto 1.
export default {
  example: figma.code`
    <body id="myposte-bpol" class="no-js">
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
            <div class="container">${tabs}${rack}${services}</div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-myposte-bancoposta-online',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
