// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18103-7446
// source=kit_posteit_current/pages/posteit/brand.shtml
// component=navigation-lever-strip
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')

// `mode-center` NON e' un allineamento, ed e' per questo che il 04/09 ha smesso
// di essere un asse variante e ha preso la forma di una BOOLEAN non visiva.
//
// Nel CSS quella classe non ha NESSUNA regola su questo elemento: e' l'aggancio
// di uno script (start-script.js 77-84 -> scrollTabsCentered, utilita.js 950)
// che scorre la `<ul>` finche' la voce `.active` non e' al centro, e morde solo
// dove la striscia sborda. Misurato dal DOM su cinque consumatori per quattro
// larghezze: `justify-content: normal` in tutti e venti i rilievi, e la prima
// voce sempre al bordo sinistro del wrapper — anche con `.mode-center`.
//
// Nel kit la portano `brand` e `hub-indice`; non `bacheca`, `conti`, `carte`.
// Default `false`.
//
// ⚠ Nessun nodo puo' referenziare questa property, quindi ogni censimento delle
// orfane la propone per la cancellazione. La leggono solo i template Code
// Connect: e' la stessa forma di `Is Link`, e la ragione sta anche nella
// descrizione del set.
const modeCenter = instance.getBoolean('mode-center')

// Items contiene i soli navigation-lever-item. Il componente padre possiede il
// wrapper scrollabile e la `<ul>`; ogni figlio possiede il proprio `<li>` e
// riusa link-lever per il contenuto interattivo.
export default {
  example: figma.code`
    <div class="scroll-content-x${modeCenter ? ' mode-center' : ''}">
      <ul class="list-inline-basic">${items}</ul>
    </div>
  `,
  id: 'navigation-lever-strip',
  metadata: { nestable: true, props: { modeCenter } },
}
