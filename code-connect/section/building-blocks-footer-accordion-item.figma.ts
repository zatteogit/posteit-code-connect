// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14246-119148
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=.building-blocks/footer/accordion-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una colonna del piede quando, sotto 992, diventa una voce di accordion.
// Nel kit è un `.panel` dentro
// `.panel-group.panel-group-unique.panel-group-accordion#accordion-footer-info`
// (footer-content-info.html righe 118-136), e l'intera riga che lo contiene è
// `visible-sm visible-xs`: da md le stesse colonne tornano fila di link.
//
// `data-parent="#accordion-footer-info"` più `panel-group-unique` sono l'idioma
// Bootstrap dell'accordion a voce singola: aprendone una si chiude l'altra.
const label = instance.getString('label')

// IL CORPO È UNO SLOT, e la ragione è editoriale prima che tecnica: le cinque
// colonne del piede hanno link diversi e in numero diverso l'una dall'altra.
// Cablare tre voci nel componente le farebbe comparire in ogni colonna.
// `getSlot` torna `ResultSection[]`: si interpola, mai concatenato.
const voci = instance.getSlot('Voci')

// closed/open è l'idioma Bootstrap `collapse`, e tocca DUE elementi con due
// coppie di classi che devono restare coerenti (footer-content-info.html 124-128
// per la forma chiusa; right-side-offcanvas.html 29-36 per quella aperta):
//   chiuso  <a class="accordion-toggle collapsed" aria-expanded="false">
//           <div class="panel-collapse collapse nojs-block">
//   aperto  <a class="accordion-toggle" aria-expanded="true">
//           <div class="panel-collapse collapse in nojs-block">
// `nojs-block` è il ripiego senza JavaScript: senza Bootstrap il pannello resta
// aperto invece di sparire.
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
})
const aperto = state === 'open'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) GLI `id` SONO ACCOPPIATI A COPPIE E NON SONO UNA PROPERTY. Nel kit ogni
//    voce ha `id="headingFooterNN"` sull'intestazione e `id="collapsefooterNN"`
//    sul corpo, richiamati da `href`, `aria-controls` e `aria-labelledby`: sono
//    quattro riferimenti che devono restare coerenti. Emetto `01`: chi incolla
//    più di una voce deve rinumerarle, o l'accordion apre sempre la prima.
// 2) IL SEGNO `+`/`-` NON È UN NODO. Nel kit è lo pseudo-elemento
//    `.panel-group-accordion .accordion-toggle::after` — `+` chiuso e `-`
//    aperto — quindi non compare nel markup e non va emesso. In Figma è un
//    layer, ed è giusto che lo sia: va solo saputo che non si copia.
// 3) IL COMPONENTE NON DICE CHE VALE SOLO SOTTO 992. Non ha asse breakpoint, e
//    la riga che lo contiene nel kit è `visible-sm visible-xs`: da md questa
//    forma non esiste. Chi guarda il set da solo non può saperlo.
// 4) IL `title` DELL'ANCORA È DIVERSO DALL'ETICHETTA. Nel kit sono due testi
//    (`title="Lorem ipsum eiusdem sic"` sull'ancora che dice «Lorem ipsum»):
//    il componente espone una property sola, quindi li emetto uguali.
export default {
  example: figma.code`
    <div class="panel">
      <div class="panel-heading" id="headingFooter01">
        <div class="panel-title">
          <a class="accordion-toggle${aperto ? '' : ' collapsed'}" role="button" data-toggle="collapse" data-parent="#accordion-footer-info" href="#collapsefooter01" aria-expanded="${aperto ? 'true' : 'false'}" aria-controls="collapsefooter01" title="${label}">${label}</a>
        </div>
      </div>
      <div id="collapsefooter01" class="panel-collapse collapse${aperto ? ' in' : ''} nojs-block" role="region" aria-labelledby="headingFooter01">
        <div class="panel-body">
          <ul class="footer-column list-unstyled">${voci}</ul>
        </div>
      </div>
    </div>
  `,
  id: 'building-blocks-footer-accordion-item',
  metadata: {
    nestable: true,
    props: { state },
  },
}
