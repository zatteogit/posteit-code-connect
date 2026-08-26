// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11305-81027
// source=kit_posteit_current/includes-da/object/pills-light-genericform-summary.html
// component=Box-summary/default
import figma from 'figma'

const instance = figma.selectedInstance

// Il riepilogo: coppie etichetta/valore in colonne, dentro un contenitore che
// cambia forma (core.css 5657-5749 e 11242-11252).
//
// LE QUATTRO FAMIGLIE SONO QUATTRO COMBINAZIONI DI CLASSI, non quattro
// componenti — e nel kit si leggono tutte sulla stessa riga di apertura:
//   default    -> `box-summary`                        (riga 20): nessun contenitore
//   rack-grey  -> `box-summary box-rack box-grey`      (riga 145)
//   rack-cyan  -> `box-summary box-rack box-cyan box-bg bg-config-01` (riga 189)
//   receipt    -> `box-summary box-receipt`            (riga 90)
// `box-rack` porta padding 24 e raggio 8; `box-grey` e `box-cyan` sono le due
// superfici (#F0F0F3 e #F2F8FF); `box-receipt` è la ricevuta, con bordo e `hr`
// **tratteggiati** #909194.
const family = instance.getEnum('family', {
  default: 'box-summary',
  'rack-grey': 'box-summary box-rack box-grey',
  'rack-cyan': 'box-summary box-rack box-cyan box-bg bg-config-01',
  receipt: 'box-summary box-receipt',
})

// Le coppie sono istanze figlie di `.building-blocks/summary/field`, già
// mappato: le risolvo per id Code Connect. Condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: si interpola, non si concatena.
const voci = instance.findConnectedInstances((node) => node.codeConnectId() === 'building-blocks-summary-field')

function voceAt(index: number) {
  const voce = voci[index]
  if (voce && voce.type === 'INSTANCE') {
    return voce.executeTemplate().example
  }
  return ''
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `bg-config-01` È UN'IMMAGINE DECORATIVA, e la variante cyan la porta senza
//    dichiararla: nel kit è un fondo per-occorrenza (`box-bg bg-config-01`), in
//    Figma un segnaposto. Un componente che disegna un'immagine che non sa
//    scegliere è un componente incompleto: serve l'asse, o va tolta.
// 2) LA GRIGLIA NON È MODELLATA. Nel kit le coppie stanno in `.row` con
//    `col-sm-4` (o altre larghezze a seconda della pagina): quante colonne e
//    quanto larghe è una decisione della composizione, e il componente Figma
//    la congela nel disegno senza esporla. Emetto una colonna sola: emettere
//    una griglia inventata sarebbe peggio.
// 3) `receipt` NON È UNA VARIANTE DELLE ALTRE TRE. È una ricevuta: ha un
//    titolo `h5`, righe di prezzo a 14, un TOTALE semibold e una nota 12/18,
//    cioè un CONTENUTO diverso, non un contenitore diverso. Le altre tre si
//    distinguono solo per la superficie. Metterle sullo stesso asse fa
//    sembrare intercambiabili cose che non lo sono.
// 4) L'ICONA `visibility` ACCANTO AI VALORI PASSWORD non è modellata (kit,
//    riepiloghi con credenziali): il valore si può mostrare o nascondere, e in
//    Figma non c'è nulla che lo dica.
export default {
  example: figma.code`
    <div class="${family}">
      <div class="box-body">
        <div class="row">
          <div class="col-sm-4">${voceAt(0)}${voceAt(1)}${voceAt(2)}</div>
        </div>
      </div>
    </div>
  `,
  id: 'box-summary-default',
  metadata: {
    nestable: true,
    props: { family },
  },
}
