// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11304-10483
// source=kit_posteit_current/includes-da/object/object-related-03.html
// component=Object related/Default
import figma from 'figma'

const instance = figma.selectedInstance

// Il rimando a un contenuto correlato: una freccia blu e un testo cliccabile.
// Nel kit (`core.css` 10995-11030) la freccia è lo `::before` di
// `.object-related-wrap`, cioè `001b-arrow-forward-m-primary33.svg`: non è un
// elemento, e non va emessa come markup.
//
// L'asse `heading` non aggiunge un titolo sopra lo stesso corpo: **cambia dove
// sta il link**, ed è la differenza che conta.
//   no  -> object-related-01/02: il link avvolge il testo,
//          `<div class="object-text-body"><a><span>…</span></a></div>`
//   yes -> object-related-03: il link è nel TITOLO e il corpo è testo nudo,
//          `<div class="object-text-heading"><h4><a>…</a></h4></div>` +
//          `<div class="object-text-body"><span>…</span></div>`
// Con `heading=yes` il corpo smette di essere cliccabile: è una scelta di
// interazione, non di composizione.
const heading = instance.getEnum('heading', {
  no: false,
  yes: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUN TESTO HA UNA PROPERTY: né il titolo né il corpo, che sono le due
//    sole cose che questo componente comunica. Emetto segnaposto. Servono due
//    property TEXT.
// 2) L'`href` NON HA PROPERTY, e su un rimando la destinazione è il contenuto.
//    Emetto `#`.
// 3) L'AREA CLICCABILE CAMBIA COL VALORE DELL'ASSE (vedi sopra) e il disegno
//    non lo mostra: due varianti che sembrano «con e senza titolo» sono in
//    realtà «tutto il blocco è un link» contro «solo il titolo lo è». Va
//    scritto sul componente.
// 4) IL `title` DEL LINK NEL KIT È «lorem ipsum» in tutte e tre le varianti:
//    segnaposto rimasto in produzione. Emetto il testo della voce, che è ciò
//    che serve a chi usa uno screen reader, e segnalo il difetto al kit.
export default {
  example: heading
    ? figma.code`
    <div class="object-related">
      <div class="object-related-wrap">
        <div class="object-text-heading">
          <h4 class="fs-medium"><a href="#" title="SDA: Consegna pacchi">SDA: Consegna pacchi</a></h4>
        </div>
        <div class="object-text-body">
          <span>Testo del contenuto correlato.</span>
        </div>
      </div>
    </div>
  `
    : figma.code`
    <div class="object-related">
      <div class="object-related-wrap">
        <div class="object-text-body">
          <a href="#" title="Testo del contenuto correlato"><span>Testo del contenuto correlato.</span></a>
        </div>
      </div>
    </div>
  `,
  id: 'object-related-default',
  metadata: {
    nestable: true,
    props: { heading },
  },
}
