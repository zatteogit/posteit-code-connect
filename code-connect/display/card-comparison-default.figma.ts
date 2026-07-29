// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=389-2257
// source=kit_posteit_current/includes-da/object/cards-comparison-01.html
// component=Card/comparison/default
import figma from 'figma'

const instance = figma.selectedInstance

// Questo componente NON HA NESSUNA PROPERTY in Figma: né testi, né varianti,
// né booleane. Tutto il contenuto arriva da istanze figlie o è cablato.
// Vedi DIVERGENZE punto 1.

// I due prezzi (barrato e corrente) sono due istanze di `.atom/offer-box`, già
// mappato: le risolvo per id Code Connect — condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima — e le tengo in
// due variabili separate. `executeTemplate()` restituisce `ResultSection[]`:
// le sezioni vanno solo interpolate, mai concatenate con `+` o `.join()`.
const offerBoxes = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-offer-box',
)

const firstOffer = offerBoxes[0]
let firstOfferCode
if (firstOffer && firstOffer.type === 'INSTANCE') {
  firstOfferCode = firstOffer.executeTemplate().example
}

const secondOffer = offerBoxes[1]
let secondOfferCode
if (secondOffer && secondOffer.type === 'INSTANCE') {
  secondOfferCode = secondOffer.executeTemplate().example
}

// Gruppo bottoni riusato via id Code Connect. `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`; nel kit quel contenitore
// porta anche `btn-container-center mt-2` (cards-comparison-01.html riga 47),
// classi che un genitore non può iniettare nell'output del figlio — vedi
// DIVERGENZE punto 4.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const ctaBlock = buttonGroupCode ? figma.code`<div class="col-sm-12">${buttonGroupCode}</div>` : ''

// `mode-center` centra testo e contenuti della card (`.panel-cards-comparison`
// è una `panel-cards-picture` con immagine in cima). Non è pilotata da property:
// è intrinseca a questo componente nel kit, quindi costante nel template.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY. Titolo, occhiello, la lista dei
//    servizi inclusi, le due note e l'immagine sono tutti cablati nel disegno:
//    per usarlo davvero servono almeno `heading` (TEXT), `p` (TEXT), la nota
//    finale (TEXT) e uno slot per la lista. Finché non ci sono, emetto testo
//    segnaposto: è l'unica cosa che un template può fare senza inventare dati.
// 2) L'IMMAGINE NON È UN COMPONENTE. In Figma è un fill sul frame, non
//    un'istanza di `.building-blocks/media/picture/image` come sulle altre
//    `panel-cards-picture`. Non è quindi risolvibile e la emetto come
//    `<picture><img>` segnaposto. Va sostituita in Figma con l'istanza del
//    componente media, che ha già un Code Connect.
// 3) `list/container` compare fra i figli ma è un componente di una LIBRERIA
//    ESTERNA a questo file: non ha (e non può avere qui) un Code Connect, quindi
//    non è risolvibile. Nel kit quella lista è una `ul.list-check.mt-3`
//    (riga 39), cioè esattamente `List/Default` con `family=check` di questo
//    file: va sostituita con quella.
// 4) Il gruppo bottoni di questa card è CENTRATO (`btn-container-center`,
//    riga 47), mentre `button-group/default` emette solo `btn-container
//    clearfix`. L'allineamento non ha property in Figma né sul gruppo né qui:
//    servirebbe una variante `align` su `button-group/default`.
// 5) `previous-offer` e `offer-value` sono due USI diversi dello stesso atomo, e
//    il primo nel kit è `aria-hidden="true"` con il prezzo dentro un `<del>`
//    (righe 32-34): se `.atom/offer-box` non modella la variante barrata, il
//    prezzo vecchio esce leggibile dagli screen reader e senza barratura.
//    Da verificare sul componente atomo.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-picture panel-cards-comparison mode-center">
      <div class="cards-wrap picture-wrap">
        <picture>
          <img loading="lazy" src="/assets-da/publisher/img/prodotto/postepay/cards-comparison.jpg" class="" alt="">
        </picture>
      </div>
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="row">
            <div class="col-sm-12">
              <h3 class="cards-text-heading">Titolo offerta</h3>
              <div class="cards-content">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>
          </div>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-sm-12">
              <div class="cards-content">
                <div class="row">
                  <div class="col-sm-12 mb-2">
                    ${firstOfferCode}
                    ${secondOfferCode}
                  </div>
                </div>
                <div class="row">
                  <div class="col-sm-12 text-left">
                    <p class="mt-3">Servizi gratuiti e inclusi nel canone</p>
                    <ul class="list-check mt-3">
                      <li>Voce inclusa</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            ${ctaBlock}
            <div class="col-sm-12">
              <div class="cards-content mt-3 fs-small">
                <p>Nota informativa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'card-comparison-default',
  metadata: { nestable: true },
}
