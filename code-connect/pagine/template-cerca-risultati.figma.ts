// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2960-33163
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-risultati.shtml
// component=template-cerca-risultati
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina dei risultati di ricerca. Vedi `README.md` per lo scheletro
// comune.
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
const tabs = child('tab-tab')
// `.legacy/accordion-header/search/parent` è stato RITIRATO il 01/08 (atto 25):
// portava i colori di `.btn-filter`, classe morta nel kit, e non era fedele
// nemmeno a quella. Non c'è più niente da risolvere, quindi non emetto nulla al
// suo posto: il toggle vero di questa pagina è `.btn.btn-link.show-more`.
const accordionParent = ''
// Anche `.legacy/accordion-header/search/child` è stato RITIRATO il 01/08
// (atto 26): `.building-blocks/accordion/item` cita la STESSA classe e le stesse
// righe (`.panel-group-accordion .accordion-toggle`, core.css:10664-10708), quindi
// era un doppione esatto — e non aveva nessuna istanza viva. Chi compone questa
// pagina usa `Accordion/Default` con il suo item.
const accordionChild = ''
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) TRE COMPONENTI PER LO STESSO ACCORDION DI RICERCA. Il template dichiara
//    `.context-specific/accordion-header/search/parent` e `/child` — mappati in
//    questo file — E `accordion-search-sm-xs-a/xs/close`, che è di libreria
//    esterna e ha il breakpoint nel nome. Risolvo i due interni; il terzo va
//    eliminato.
// 2) `tab/tab` E `tab/tab/xs` SONO DUE DIPENDENZE PER LO STESSO COMPONENTE:
//    stesso problema di `template-myposte-BancoPosta-online`, punto 1.
// 3) `form control component /small subtitle` HA UN NOME MALFORMATO — spazio
//    prima della barra, e "component" dentro il nome di un componente. È di
//    libreria esterna e non risolvibile; presumibilmente è un campo di form con
//    sottotitolo, cioè `text-field/text-field` con `has-supporting-text` di
//    questo file.
// 4) `appuntamento` E `card/default/icon-center/default` SONO SCHEDE RISULTATO,
//    entrambe esterne, che duplicano `Card/simple/*` di questo file.
// 5) NEL KIT I RISULTATI SONO UNA LISTA SEMPLICE, non card. cerca-risultati.shtml
//    usa `ul.list-arrow` con i link ai risultati: le card che il componente
//    Figma dichiara appartengono ai risultati "luoghi" e "spedizioni", che sono
//    pagine diverse (cerca-risultati-luoghi.shtml, cerca-spedizioni.shtml). Il
//    template Figma sembra sovrapporre tre pagine in una.
export default {
  example: figma.code`
    <body id="cerca-risultati" class="no-js">
      <nav id="skiplink" aria-label="Navigazione di pagina">
        <ul>
          <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
        </ul>
      </nav>
      ${header}
      <main id="accessibility-anchor" tabindex="-1">
        <div class="content" id="content-main">
          ${abstract}
          <div class="content-wrap">
            <div class="container">${tabs}${accordionParent}${accordionChild}</div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-cerca-risultati',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
