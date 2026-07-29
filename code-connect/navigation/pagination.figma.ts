// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-10427
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=pagination
import figma from 'figma'

const instance = figma.selectedInstance

// La paginazione completa: nel kit è
//   <div class="pagination-wrap">
//     <nav aria-label="…" class="text-center">
//       <ul class="pagination"> …li… </ul>
//     </nav>
//   </div>
// (conti.shtml righe 1135-1170). Il `<nav>` con `aria-label` è ciò che permette
// a uno screen reader di saltare al blocco di paginazione.
//
// `has-prima` e `has-dopo` governano i controlli "vai alla prima pagina" e "vai
// all'ultima" — vedi DIVERGENZE punto 1.
const hasPrima = instance.getBoolean('has-prima')
const hasDopo = instance.getBoolean('has-dopo')

// I numeri e le frecce sono istanze figlie già mappate: le risolvo per id Code
// Connect — condividono il nome del layer, quindi `findConnectedInstance`
// restituirebbe sempre la prima. `executeTemplate()` torna `ResultSection[]`:
// le sezioni vanno solo interpolate, mai concatenate con `+` o `.join()`.
const controls = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-pagination-control',
)

const items = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-pagination-item',
)

function controlAt(index: number) {
  const control = controls[index]
  if (control && control.type === 'INSTANCE') {
    return control.executeTemplate().example
  }
  return ''
}

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const prevControl = controlAt(0)
const nextControl = controlAt(1)

const page1 = itemAt(0)
const page2 = itemAt(1)
const page3 = itemAt(2)
const page4 = itemAt(3)
const page5 = itemAt(4)

// I controlli "Prima" e "Ultima" non sono un'istanza risolvibile —
// `.atom/pagination/control` non ha i valori corrispondenti (vedi il suo punto
// 2) — quindi li scrivo qui, con il markup del kit. Nel kit sono sempre presenti
// nel DOM ma nascosti con `class="hide"` sul <li>: li emetto solo quando la
// property è vera, che è la lettura più utile.
const firstControl = hasPrima
  ? figma.code`<li><a title="Vai alla prima pagina" href="#" aria-label="Vai alla prima pagina" class="pagination-first"><span aria-hidden="true" tabindex="-1">Prima</span></a></li>`
  : ''

const lastControl = hasDopo
  ? figma.code`<li><a title="Vai all'ultima pagina" href="#" aria-label="Vai all'ultima pagina" class="pagination-last"><span aria-hidden="true" tabindex="-1">Ultima</span></a></li>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) I NOMI DELLE PROPERTY SONO OPACHI. `has-prima` e `has-dopo` sono in italiano
//    e non corrispondono a ciò che governano: nel kit le due classi sono
//    `pagination-first` e `pagination-last`, cioè "prima" e "ULTIMA" — non
//    "dopo". Vanno rinominate `has-first` e `has-last`.
// 2) IL NUMERO DI PAGINE È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo
//    fino a cinque numeri, quanti ne mostra il kit. Una paginazione reale ne ha
//    un numero variabile e di solito un'ellissi per i salti, che qui non è
//    modellata affatto. Serve una property SLOT.
// 3) I CONTROLLI "PRIMA" E "ULTIMA" NON SONO ISTANZE. `.atom/pagination/control`
//    copre solo precedente e successiva, quindi devo scrivere qui il loro markup
//    invece di riusare il figlio mappato. Aggiungendo i due valori all'atomo si
//    risolverebbe.
// 4) NEL KIT SONO NASCOSTI, NON ASSENTI. Il kit li lascia sempre nel DOM con
//    `class="hide"` (righe 1137 e 1162): scelta discutibile, perché un link
//    nascosto con `display:none` non è raggiungibile ma resta nel documento.
//    Emetto la loro assenza, che è più pulita, e segnalo la differenza.
// 5) L'`aria-label` DEL `<nav>` È "Lorem ipsum" NEL KIT (riga 1136): segnaposto
//    rimasto in produzione. Non ha property in Figma; emetto un testo sensato.
export default {
  example: figma.code`<div class="pagination-wrap"><nav aria-label="Paginazione dei risultati" class="text-center"><ul class="pagination">${firstControl}${prevControl}${page1}${page2}${page3}${page4}${page5}${nextControl}${lastControl}</ul></nav></div>`,
  id: 'pagination',
  metadata: {
    nestable: true,
    props: { hasFirst: hasPrima, hasLast: hasDopo },
  },
}
