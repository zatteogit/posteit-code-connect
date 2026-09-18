// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12580-40
// source=kit_posteit_current/pages/posteit/home.shtml
// component=content-wrap
import figma from 'figma'

const instance = figma.selectedInstance

// La FASCIA: è questo il livello che dipinge lo sfondo e che centra il
// `.container`. La regola che vale la pena ricordare, perché è quella che si
// sbaglia più spesso:
//
//   .content  →  .content-wrap  →  .container
//
// una pagina con due fasce di colore diverse è **un `.content` con due
// `.content-wrap`**, non due `.content`.
//
// ⚠ MA NON È VERO CHE «il `.content` dipinge solo nelle intestazioni» — riga
// che stava qui e che il DOM smentisce (12/09, `tools/gate/sonda_content_wrap.mjs`
// su `posteid` a 414): `.content bg-cyan` dipinge su **2 blocchi su 3**, e su
// uno di quei due dipinge **anche** il `.content-wrap` (`content-bg bg-cyan
// mode-light`), dello stesso colore. Sono due box dipinti, non uno: è la
// ragione misurata per cui `content` ha l'asse `wrap = flat | nested`.
//
// Il `.container` è Bootstrap puro (bootstrap.css 1584-1604): 744 · 964 · 1164
// da 768 · 992 · 1200, e **nessuna width sotto 768**, cioè a xs resta fluido.
// In Figma la larghezza è legata a `tech/container/{min,max}-width`, che è il
// modo di dire la stessa cosa: il fluido a xs non è un valore, è l'assenza di
// un valore.
//
// ⚠ LO SLOT SI CHIAMA `container` PERCHÉ È IL `.container` (03/09, voce 9).
// Prima c'era un FRAME `container` in mezzo e lo slot dentro: un livello in più
// che il designer doveva aprire per arrivare al contenuto, su tutte e 204 le
// bande. Lo slot è stato spostato al primo livello conservando la propria
// identità — stesso id di nodo, stessa property `12580:0` — e porta ora lui il
// padding 12/12, i morsetti 336/767 e la griglia a 12 colonne. Su uno SLOT il
// nome del nodo È il nome della property: `getSlot('container')`.
const contenuto = instance.getSlot('container')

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
