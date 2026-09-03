// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-11732
// source=kit_posteit_current/includes-da/object/cards-default-appuntamento-consulente.html
// component=card-appointment-consultant
import figma from 'figma'

const instance = figma.selectedInstance

// Il badge rotondo in alto a destra: in Figma è un'istanza di
// `Badge-80x80/Info/Consulente`, di una LIBRERIA ESTERNA a questo file e
// quindi senza (e non può avere qui) un Code Connect — vedi DIVERGENZE
// punto 2. Nel kit non è nemmeno un componente ma una semplice `<img>`
// (cards-default-appuntamento-consulente.html riga 9), quindi il nome non
// era comunque interpolabile come markup — serviva solo a esporlo in
// metadata.props.
// ⚠ `Image Type` NON C'È PIÙ come property dichiarata sul set (dichiarate
// oggi: address, heading, label — nessuna `Image Type`): leggerla darebbe
// sempre `undefined`. Tolta la lettura e l'asset segnaposto del kit resta
// cablato come prima.
//
// LE TRE PROPERTY TEXT DI DIVERGENZE PUNTO 1 CI SONO GIÀ (label, heading,
// address): la DIVERGENZA È RISOLTA in Figma da quando questo template è
// stato scritto — la leggo qui invece di lasciare il segnaposto, con i
// valori del kit (cards-default-appuntamento-consulente.html righe 6, 16,
// 23) come fallback se una property risultasse vuota.
const kind = instance.getString('label') || 'Con il tuo consulente'
const consultantName = instance.getString('heading') || 'Mario Francesco Rossini'
const address = instance.getString('address') || 'Via Regina Margherita 10, 00055 Ladispoli (RM)'

// Gruppo bottoni riusato via id Code Connect. `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`; nel kit quel contenitore
// porta anche `mt-2` (riga 32), che un genitore non può iniettare nell'output
// del figlio.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const footer = buttonGroupCode
  ? figma.code`<div class="panel-footer">${buttonGroupCode}</div>`
  : ''

// Questa card condivide con `.pattern/card/appointment/office` la stessa root
// `panel-cards-default-up`: la differenza è solo nel contenuto della
// `.panel-heading-subinfo` (qui un'immagine del consulente, lì il tag distanza)
// e nell'assenza delle tre azioni rapide.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ✅ CHIUSA: le tre property TEXT (`label`, `heading`, `address`) ora
//    esistono sul set e sono lette sopra, coi valori del kit come fallback.
// 2) IL BADGE USA UN COMPONENTE ESTERNO senza Code Connect, e nel kit non è
//    affatto un componente ma un `<img>` con `srcset` (righe 8-10). Non è quindi
//    risolvibile e lo emetto cablato. Se il badge deve restare un componente,
//    va portato in questo file e mappato; altrimenti servono property per
//    `src`/`srcset`/`alt`.
// 3) L'`aria-labelledby` della CTA "Prenota" punta all'id dell'<h3>
//    (`cards-text-heading-up-011`, righe 17 e 34): senza quel legame la CTA è
//    indistinguibile fra più consulenti in elenco. L'attributo vive dentro
//    `button-group` e l'id qui: nessuno dei due lo modella, va aggiunto
//    in integrazione.
// 4) `equalize-3` (riga 23) è l'hook JS che pareggia l'altezza di tre card
//    affiancate: dipende da quante card ci sono nella riga, cioè da un contesto
//    che questo componente non conosce. La emetto come nel kit, ma è un valore
//    che va rivisto in integrazione.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-default panel-cards-default-up">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="panel-heading-subinfo mb-4">
            <div class="row">
              <div class="col-xs-7 col-md-8"><span class="kind text-note">${kind}</span></div>
              <div class="col-xs-5 col-md-4">
                <div class="relative">
                  <span class="abs abs-top abs-right">
                    <img loading="lazy" alt="" src="/assets-da/core/img/ico/ico-consulente.png" srcset="/assets-da/core/img/ico/ico-consulente@2x.png 2x">
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="border-xs-bottom border-sm-bottom pb-2">
            <h3 id="cards-text-heading-up-01" class="h2 cards-text-heading inline me-3">${consultantName}</h3>
          </div>
        </div>
        <div class="panel-body">
          <div class="cards-content equalize-3">
            <div class="mt-4">
              <div class="row">
                <div class="col-xs-12">
                  <p>${address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'pattern-card-appointment-consultant',
  metadata: {
    nestable: true,
    props: { kind, consultantName, address },
  },
}
