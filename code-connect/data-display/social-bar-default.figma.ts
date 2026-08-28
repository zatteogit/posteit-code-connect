// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11303-80965
// source=kit_posteit_current/includes-da/object/pills-light-content-social.html
// component=social-bar/default
import figma from 'figma'

const instance = figma.selectedInstance

// La barra «Condividi»: una didascalia e quattro cerchi blu. Nel kit è
//   <div class="social-bar-container social-bar-container-right clearfix border-xs-top border-sm-top mt-4">
//     <ul class="social-bar">
//       <li>Condividi <span class="hidden-xs">questo articolo</span>:</li>
//       … quattro <li> con le icone …
// (pills-light-content-social.html righe 22-27; core.css 11529-11572 e
// 7811-7886 per `.icon.icon-round.icon-round-blue`).
//
// ⚠ NON È LA BARRA DEL FOOTER, anche se le voci sono lo stesso componente.
// Le due liste non coincidono: qui ci sono facebook, twitter, linkedin e
// **mail**; nel footer ci sono facebook, instagram, twitter, youtube e
// linkedin. E cambiano i testi — «Condividi via X» contro «Visita il nostro
// canale X» — e gli href, che qui sono sharer e un `mailto:`. Vedi il punto 6
// di atoms-social-icons.figma.ts: è lì che la differenza è misurata.
//
// Le voci sono istanze figlie di `.atoms/social-icons`, già mappato: le
// risolvo per id Code Connect. Condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: si interpola, non si concatena.
const icone = instance.findConnectedInstances((node) => node.codeConnectId() === 'atoms-social-icons')

function iconaAt(index: number) {
  const icona = icone[index]
  if (icona && icona.type === 'INSTANCE') {
    return icona.executeTemplate().example
  }
  return ''
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA DIDASCALIA È UN `<li>`, non un'etichetta a parte, e contiene un pezzo
//    che sparisce a xs: `Condividi <span class="hidden-xs">questo
//    articolo</span>:`. In Figma non è modellata né come property né come
//    variante responsive. La emetto col taglio del kit.
// 2) `social-bar-container-right` ALLINEA A DESTRA, ed è una scelta della
//    pagina, non della barra: senza di essa la barra sta a sinistra. Non è
//    modellata. La emetto perché è la forma dell'unica occorrenza.
// 3) I DUE BORDI SUPERIORI (`border-xs-top border-sm-top`) sono la riga che
//    separa la barra dal contenuto sopra, e valgono **solo a xs e sm**: da md
//    la barra non ha filetto. È l'unica differenza responsive del componente e
//    in Figma non c'è.
// 4) IL NUMERO DI VOCI NON È MODELLATO: nel kit sono quattro, il componente non
//    ha né slot né asse. Emetto le istanze che trova, fino a quattro.
export default {
  example: figma.code`
    <div class="social-bar-container social-bar-container-right clearfix border-xs-top border-sm-top mt-4">
      <ul class="social-bar">
        <li>Condividi <span class="hidden-xs">questo articolo</span>:</li>${iconaAt(0)}${iconaAt(1)}${iconaAt(2)}${iconaAt(3)}
      </ul>
    </div>
  `,
  id: 'social-bar-default',
  metadata: {
    nestable: true,
  },
}
