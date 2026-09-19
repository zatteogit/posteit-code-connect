// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2287-5937
// source=kit_posteit_current/pages/posteit/approfondimento.shtml
// component=abstract-funnel
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di un passo di flusso (era abstract-registrazione-prelogin: rinominato
// il 19/09, il nome veniva dall'uso e non da un'ancora). È l'UNICO abstract di questa page
// che ha davvero le property di testo — vedi DIVERGENZE punto 1.
const h1 = instance.getString('h1')
const subtitleText = instance.getString('subtitle')
const hasSubtitle = instance.getBoolean('has subtitle')

// LA SAGOMA AZZURRA SOTTO LA FASCIA. `content-pattern` accende lo `::after` di
// `#content-abstract`: 120px a `bottom: -120px`, cioè una banda che sborda
// SOTTO la fascia e su cui la card si appoggia (core.css 8669-8688), disegnata
// da `bg-pattern-cyan-0{1,2}.png`.
//
// ⚠ `concept-app` è un PREREQUISITO del selettore
// (`#content-abstract.concept-app.content-pattern::after`), non un contorno:
// senza, la regola non aggancia. Nel kit le due classi compaiono sempre
// insieme, quindi le emetto insieme. Il NUMERO del pattern invece ce l'ha
// l'istanza annidata, e si legge da lì.
const hasContentPattern = instance.getBoolean('content-pattern')
// IL NUMERO DEL PATTERN NON VA INDOVINATO: sta sull'istanza annidata. Dentro
// ogni variante da sm in su c'è un'istanza di `.content-pattern`
// (`content-pattern ::after`), che porta l'asse `pattern = 01 | 02` — e il
// booleano qui sopra ne governa la visibilità. La leggo per id Code Connect
// invece di emettere `pattern-01` per maggioranza: il carrier esisteva già, e
// cercarlo era il lavoro. `findConnectedInstance` torna un ErrorHandle truthy
// in caso di fallimento, non `null`.
const patternInstance = instance.findConnectedInstance('atom-content-pattern')
let patternClass = 'pattern-01'
if (patternInstance && patternInstance.type === 'INSTANCE') {
  patternClass =
    patternInstance.getEnum('pattern', {
      '01': 'pattern-01',
      '02': 'pattern-02',
    }) || 'pattern-01'
}

const abstractClasses = ['content', hasContentPattern ? `concept-app content-pattern ${patternClass}` : '', 'display-pop']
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
  id: 'abstract-funnel',
  metadata: {
    nestable: true,
    props: { breakpoint, hasSubtitle, contentPattern: hasContentPattern },
  },
}
