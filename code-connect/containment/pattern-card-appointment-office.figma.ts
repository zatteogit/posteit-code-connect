// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8775-196883
// source=kit_posteit_current/includes-da/object/cards-default-appuntamento-up.html
// component=card-appointment/office
import figma from 'figma'

const instance = figma.selectedInstance

// Le tre INSTANCE_SWAP (`Icon 1/2/3 Type`) scelgono le icone delle tre azioni
// rapide. Non le leggo direttamente: le icone arrivano già risolte dentro le tre
// istanze di `building-block/link/base/icon` che le contengono — vedi sotto. Ne leggo solo i nomi
// per esporli in metadata.props, così la scelta fatta in Figma resta visibile.
function swapName(propName: string): string {
  const handle = instance.getInstanceSwap(propName)
  return handle && handle.type === 'INSTANCE' ? handle.name : ''
}
const icon1Name = swapName('Icon 1 Type')
const icon2Name = swapName('Icon 2 Type')
const icon3Name = swapName('Icon 3 Type')

// Il tag della distanza è l'istanza di `.tag`, già mappata: la riuso invece
// di riscrivere `<span class="tag tag-info fs-extrasmall distance">`.
const tag = instance.findConnectedInstance('atom-tag')
let tagCode
if (tag && tag.type === 'INSTANCE') {
  tagCode = tag.executeTemplate().example
}

// Le tre azioni rapide sono tre istanze di `building-block/link/base/icon`, già mappato: le risolvo
// per id Code Connect — hanno nomi di layer diversi ("Action / Visit",
// "Action / Schedule", "Action / Map") ma cercarle per nome legherebbe il
// template a quei nomi — e le tengo in variabili separate.
// `executeTemplate()` restituisce `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
const actionLinks = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'link-icon',
)

function actionItem(index: number) {
  const link = actionLinks[index]
  if (link && link.type === 'INSTANCE') {
    return figma.code`<li>${link.executeTemplate().example}</li>`
  }
  return ''
}

const firstAction = actionItem(0)
const secondAction = actionItem(1)
const thirdAction = actionItem(2)

// Gruppo bottoni riusato via id Code Connect. `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`; nel kit quel contenitore
// porta anche `mt-2` (riga 60), che un genitore non può iniettare nell'output
// del figlio.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const footer = buttonGroupCode
  ? figma.code`<div class="panel-footer">${buttonGroupCode}</div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUN TESTO HA UNA PROPERTY. Occhiello ("Nell'ufficio postale
//    selezionato"), nome dell'ufficio e indirizzo sono cablati nel disegno: le
//    uniche property sono le tre icone. Servono tre property TEXT (`kind`,
//    `heading`, `address`). Finché non ci sono, emetto testo segnaposto.
// 2) `building-block/link/base/icon` emette `<a href="#"><span class="icon">…</span></a>`, mentre
//    nel kit le tre azioni usano `<span class="icon icon-black">` (righe 33, 41,
//    49): `icon-black` forza il nero sull'icona, che altrimenti eredita il
//    colore del link. Il componente `building-block/link/base/icon` non ha una property per il tono,
//    quindi le icone escono nel colore sbagliato. Riuso comunque il figlio
//    mappato — mai markup hardcoded — e segnalo lo scarto: serve una variante
//    `tone` su `building-block/link/base/icon`.
// 3) L'`aria-labelledby` della CTA "Prenota" punta all'id dell'<h3>
//    (`cards-text-heading-up-01b`, righe 17 e 60): senza quel legame la CTA è
//    indistinguibile fra più uffici in elenco. L'attributo vive dentro
//    `button-group/base` e l'id qui: nessuno dei due lo modella, va aggiunto
//    in integrazione.
// 4) Le tre azioni rapide sono tre SLOT FISSI in Figma (`Icon 1/2/3 Type`), non
//    una lista: non se ne possono avere due o quattro, e non c'è property per il
//    `title` di ciascun link (nel kit sono tutti "Lorem Ipusm", refuso incluso).
//    Servirebbe uno slot ripetibile.
// 5) `.distance` sul tag non ha regole nel DLS: è un hook di markup. Arriva
//    dall'atomo `.tag` solo se quello lo emette; qui non lo aggiungo.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-default panel-cards-default-up">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="panel-heading-subinfo mb-4">
            <div class="row">
              <div class="col-xs-7 col-md-8"><span class="kind text-note">Nell'ufficio postale selezionato</span></div>
              <div class="col-xs-5 col-md-4">
                <div class="relative">
                  <span class="abs abs-top abs-right">${tagCode}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="border-xs-bottom border-sm-bottom pb-2">
            <h3 id="cards-text-heading-up-01" class="h2 cards-text-heading inline me-3">Nome ufficio</h3>
          </div>
        </div>
        <div class="panel-body">
          <div class="cards-content equalize-3">
            <div class="mt-4">
              <div class="row">
                <div class="col-xs-7 col-md-8">
                  <p>VIA REGINA MARGHERITA 10, 00055 LADISPOLI (RM)</p>
                </div>
                <div class="col-xs-5 col-md-4">
                  <ul class="list-unstyled list-inline pull-right mt-0">
                    ${firstAction}
                    ${secondAction}
                    ${thirdAction}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'pattern-card-appointment-office',
  metadata: {
    nestable: true,
    props: {
      icon1Type: icon1Name,
      icon2Type: icon2Name,
      icon3Type: icon3Name,
    },
  },
}
