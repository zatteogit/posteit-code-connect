// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11465-333
// source=kit_posteit_current/includes-da/header/navbar-content-carrello.html
// component=header-cart-bar
import figma from 'figma'

const instance = figma.selectedInstance

// La barra carrello del flusso dispositivo: la riga blu sotto la navbar che
// dice cosa si sta comprando, e che aperta mostra il dettaglio dei costi
// (`navbar-content-carrello.html`; inclusa da `vol-01.shtml` riga 34).
//
// ⚠ NEL KIT È INCLUSA CON CLASSE HIDE. L'include è avvolto in
// `<div class="content hide" id="content-cart">` e nel browser la classe `hide`
// nasconde la barra a meno di rimuoverla per ispezionare il markup renderizzato.
//
// L'etichetta è spezzata in due perché nel kit lo è: testo normale + `<strong>`
// nella stessa riga (riga 11), con due stili distinti in Figma
// (`component/cart/title` 400 e `component/cart/title-strong` 700).
// ⚠ `label` e `product` NON CI SONO PIÙ come property (dichiarate oggi: la
// sola `state`): leggerli darebbe `undefined`. A differenza di altri
// contenuti variabili nel file, questa barra ha un SOLO consumatore in
// tutto il kit — `vol-01.shtml`, unico include di
// `navbar-content-carrello.html` — quindi il testo letterale non è un
// segnaposto qualunque: è l'unico contenuto reale che esista
// (navbar-content-carrello.html riga 10-11).
const label = 'Stai acquistando:'
const product = 'Postepay Digital &euro; 10,00'

// Accordion Bootstrap 3 nativo, **chiuso di default** (`collapsed` sul toggle,
// `collapse` senza `in` sul pannello). Il `+` che diventa `−` non è markup: è
// un `::after` assoluto del toggle (top 6, right 0, 30px) che passa a 40 da
// aperto, governato da `aria-expanded`.
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
})
const isOpen = state === 'open'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL DETTAGLIO DEI COSTI NON È MODELLATO. Aperta, la barra mostra una
//    `ul.cart-prices` con n righe «voce + prezzo» (righe 18-22): è tutto il
//    contenuto dello stato `open`, e in Figma non c'è né uno slot né un asse.
//    Emetto le tre voci del kit come segnaposto — cablarle è meno sbagliato
//    che emettere un pannello vuoto, ma è comunque contenuto inventato.
// 2) LA VARIANTE xs NON SERVE, ed è una decisione già presa e misurata
//    (01/08): non esiste **nessuna** regola CSS per xs, e a 414 il kit rende
//    41 come a 768. Il titolo va a capo sotto ~401px perché chiede 325,45px e
//    ne ha `viewport − 76` — cioè è riflusso, non una banda. Reso col
//    riflusso, non con una variante.
// 3) I QUATTRO RIFERIMENTI INCROCIATI DELL'ACCORDION (`href`, `aria-controls`,
//    `data-parent`, l'`id` dell'intestazione) non hanno property: senza, il
//    toggle non apre nulla. Emetto segnaposto coerenti fra loro.
// 4) LA BARRA È UNA `<section class="cart cartbar-cart">` dentro un
//    `.content-cart-wrap` con la sua `.row`: il componente Figma parte dal
//    pannello blu, quindi chi lo istanzia deve ricostruire due livelli di
//    contenitore che il modello non mostra. Li emetto.
const dettaglio = figma.code`
                        <div id="collapse-cart" class="panel-collapse collapse${isOpen ? ' in' : ''} nojs-block" role="tabpanel" aria-labelledby="heading-cart">
                          <div class="panel-body">
                            <ul class="cart-prices">
                              <li>Costo emissione carta <span>&euro; 100,00</span></li>
                              <li>Canone annuo <span>&euro; 100,00</span></li>
                              <li>Ricarica minima <span>&euro; 100,00</span></li>
                            </ul>
                          </div>
                        </div>`

export default {
  example: figma.code`
    <div class="content-cart-wrap">
      <div class="row">
        <div class="col-sm-12">
          <section class="cart cartbar-cart">
            <div class="panel-group panel-group-unique panel-group-accordion" id="accordion-cart">
              <div class="panel">
                <div class="panel-heading" id="heading-cart">
                  <h3 class="panel-title">
                    <a class="accordion-toggle${isOpen ? '' : ' collapsed'}" role="button" data-toggle="collapse" data-parent="#accordion-cart" href="#collapse-cart" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="collapse-cart" title="${label} ${product}">${label} <strong>${product}</strong></a>
                  </h3>
                </div>${dettaglio}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
  id: 'header-cart-bar',
  metadata: {
    nestable: true,
    props: { state },
  },
}
