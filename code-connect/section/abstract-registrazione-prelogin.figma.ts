// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2287-5937
// source=kit_posteit_current/pages/posteit/approfondimento.shtml
// component=abstract/registrazione-prelogin
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione del flusso di registrazione. È l'UNICO abstract di questa page
// che ha davvero le property di testo — vedi DIVERGENZE punto 1.
const h1 = instance.getString('h1')
const subtitleText = instance.getString('subtitle')
const hasSubtitle = instance.getBoolean('has subtitle')

// LA SAGOMA AZZURRA SOTTO LA FASCIA. `content-pattern` accende lo `::after` di
// `#content-abstract`: 120px a `bottom: -120px`, cioe' una banda che sborda
// SOTTO la fascia e su cui la card si appoggia (core.css 8669-8688), disegnata
// da `bg-pattern-cyan-0{1,2}.png`.
//
// ⚠ Due cose che la property da sola non dice, e senza le quali la classe e'
// inerte: `concept-app` e' un PREREQUISITO del selettore
// (`#content-abstract.concept-app.content-pattern::after`) e nel kit le due
// classi compaiono sempre insieme; e il NUMERO del pattern non ha property —
// `pattern-01` su tre pagine, `pattern-02` su form-02. Emetto `pattern-01` e
// segnalo che serve un asse `pattern = 01 | 02` invece del booleano.
const hasContentPattern = instance.getBoolean('content-pattern')
const abstractClasses = ['content', hasContentPattern ? 'concept-app content-pattern pattern-01' : '', 'display-pop']
  .filter(Boolean)
  .join(' ')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia fra i quattro breakpoint. Tutti i valori mappano a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const subtitle = hasSubtitle
  ? figma.code`<span class="abstract-subtitle">${subtitleText}</span>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) QUESTO COMPONENTE FA BENE CIÒ CHE GLI ALTRI ABSTRACT NON FANNO: ha le
//    property TEXT `h1` e `subtitle`. Andrebbe preso a modello per gli altri
//    dodici, che hanno i testi cablati nel disegno. Nota però che `h1` come nome
//    di property descrive il TAG e non il contenuto: meglio `title`.
// 2) DUE BREADCRUMB DIVERSI FRA LE DIPENDENZE. Il componente dichiara sia
//    `breadcrumb/2` sia `breadcrumb/3`, entrambi di LIBRERIA ESTERNA e non
//    risolvibili: sono presumibilmente le versioni a due e tre livelli, cioè un
//    componente che dovrebbe avere uno slot invece di una variante per
//    profondità. Vanno sostituiti con `breadcrumbs` di questo file, che un
//    template ce l'ha.
// 3) NON C'È NESSUNA PROPERTY PER IL BREADCRUMB, benché sia dichiarato fra le
//    dipendenze: gli altri abstract hanno `has breadcrumb`. Non lo emetto.
// 4) IL FLUSSO DI REGISTRAZIONE NEL KIT NON HA UNA PAGINA DEDICATA fra quelle
//    presenti: modello la struttura sull'abstract generico, che è quella che il
//    disegno mostra. Da validare col team quando la pagina esisterà.
export default {
  example: figma.code`
    <div class="${abstractClasses}" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1>${h1}</h1>
                  ${subtitle}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-registrazione-prelogin',
  metadata: {
    nestable: true,
    props: { breakpoint, hasSubtitle, contentPattern: hasContentPattern },
  },
}
