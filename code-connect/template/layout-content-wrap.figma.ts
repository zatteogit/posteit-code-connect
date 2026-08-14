// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12580-40
// source=kit_posteit_current/pages/posteit/home.shtml
// component=layout/content-wrap
import figma from 'figma'

const instance = figma.selectedInstance

// La FASCIA: è questo il livello che dipinge lo sfondo e che centra il
// `.container`. La regola che vale la pena ricordare, perché è quella che si
// sbaglia più spesso:
//
//   .content  →  .content-wrap  →  .container
//
// il `.content` NON dipinge quasi mai (misurato su 54 pagine: dipinge solo
// nelle intestazioni), e una pagina con due fasce di colore diverse è **un
// `.content` con due `.content-wrap`**, non due `.content`.
//
// Il `.container` è Bootstrap puro (bootstrap.css 1584-1604): 744 · 964 · 1164
// da 768 · 992 · 1200, e **nessuna width sotto 768**, cioè a xs resta fluido.
// In Figma la larghezza è legata a `tech/container/{min,max}-width`, che è il
// modo di dire la stessa cosa: il fluido a xs non è un valore, è l'assenza di
// un valore.
const contenuto = instance.getSlot('Contenuto')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LO SFONDO NON HA PROPERTY. È la ragione per cui questo componente esiste
//    separato dal `.content`, ma quale fascia dipinge — `content-bg`,
//    `bg-cyan`, un gradiente per pagina — non è modellato. Emetto la fascia
//    nuda; il colore lo mette chi compone.
// 2) IL `.row` NON È QUI. Nel kit dentro il `.container` c'è quasi sempre un
//    `.row` (bootstrap.css 1611, margin `0 -12`), ma non sempre: le
//    intestazioni ne hanno più d'uno e alcune sezioni nessuno. Lo lascio allo
//    slot, che è il punto in cui la composizione decide.
export default {
  example: figma.code`
    <div class="content-wrap">
      <div class="container">${contenuto}</div>
    </div>
  `,
  id: 'layout-content-wrap',
  metadata: {
    nestable: true,
  },
}
