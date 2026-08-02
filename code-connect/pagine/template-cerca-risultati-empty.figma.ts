// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2966-37052
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-risultati.shtml
// component=template-Cerca - Risultati Empty -1.10
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina dei risultati di ricerca quando non c'è nessun risultato. Vedi
// `README.md` per lo scheletro comune.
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

const abstract = child('abstract-search')
const tabs = child('tab-tab')
// `.legacy/accordion-header/search/parent` è stato RITIRATO il 01/08 (atto 25):
// portava i colori di `.btn-filter`, classe morta nel kit, e non era fedele
// nemmeno a quella. Non c'è più niente da risolvere, quindi non emetto nulla al
// suo posto: il toggle vero di questa pagina è `.btn.btn-link.show-more`.
const accordionParent = ''
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT NON ESISTE UNA PAGINA DI RISULTATI VUOTI. Le pagine di ricerca
//    (cerca-risultati.shtml, cerca-risultati-luoghi.shtml) mostrano sempre dei
//    risultati: lo stato vuoto non ha markup. Emetto la stessa ossatura della
//    pagina risultati senza il blocco dei risultati, che è tutto ciò che si può
//    ricavare — ma il messaggio di "nessun risultato", che è l'unica cosa che
//    distingue questa pagina, non ha controparte. Va aggiunto al kit.
// 2) MANCA L'HEADER. A differenza di tutti gli altri template di pagina, questo
//    dichiara solo `main-header-DTO` — di libreria esterna — e non
//    `header/pubblica`. Non risolvo nessun header ed emetto la pagina senza: è
//    un'omissione da correggere in Figma, non una scelta.
// 3) IL NOME CONTIENE UN NUMERO DI VERSIONE (`-1.10`). Nove dei trenta template
//    di questa page lo hanno, gli altri no: è un residuo di un versionamento
//    manuale che rende i nomi instabili e difficili da cercare. Da togliere —
//    la cronologia dei file Figma è già un versionamento.
// 4) VALGONO ANCHE QUI I PUNTI 1-4 di template-cerca-risultati.figma.ts: tre
//    componenti per l'accordion di ricerca, `tab/tab` duplicato con
//    `tab/tab/xs`, `form control component /small subtitle` con il nome
//    malformato.
export default {
  example: figma.code`
    <body id="cerca-risultati-empty" class="no-js">
      <nav id="skiplink" aria-label="Navigazione di pagina">
        <ul>
          <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
        </ul>
      </nav>
      <main id="accessibility-anchor" tabindex="-1">
        <div class="content" id="content-main">
          ${abstract}
          <div class="content-wrap">
            <div class="container">${tabs}${accordionParent}</div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-template-cerca-risultati-empty',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
