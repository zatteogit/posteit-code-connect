// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14246-119148
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=footer-accordion-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una colonna del footer quando, sotto 992, diventa una voce di accordion.
// Nel kit è un `.panel` dentro
// `.panel-group.panel-group-unique.panel-group-accordion#accordion-footer-info`
// (footer-content-info.html righe 118-136), e l'intera riga che lo contiene è
// `visible-sm visible-xs`: da md le stesse colonne tornano fila di link.
//
// `data-parent="#accordion-footer-info"` più `panel-group-unique` sono l'idioma
// Bootstrap dell'accordion a voce singola: aprendone una si chiude l'altra.
const label = instance.getString('label')

// ⚠ `Id suffix` NON C'È PIÙ (dichiarate oggi: label, Voci, Focus Ring,
// state): leggerla darebbe `undefined`, cioè id tipo "headingFooterundefined"
// su TUTTE le istanze — peggio del difetto che risolveva. Nel kit
// (footer-content-info.html) le cinque colonne del footer portano i suffissi
// "01".."05", uno diverso per istanza, perché sono cinque voci di
// accordion sulla stessa pagina e gli id devono restare unici. Non c'è un
// unico valore corretto: emetto "01" — la prima colonna, quella del
// `source=` citato in testa — come segnaposto dichiarato, da rendere unico
// in integrazione se più istanze coesistono nella stessa pagina (come già
// accade sempre nel kit).
const idSuffix = '01'

// IL CORPO È UNO SLOT, e la ragione è editoriale prima che tecnica: le cinque
// colonne del footer hanno link diversi e in numero diverso l'una dall'altra.
// Cablare tre voci nel componente le farebbe comparire in ogni colonna.
// `getSlot` torna `ResultSection[]`: si interpola, mai concatenato.
const voci = instance.getSlot('Items')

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

// DIVERGENZE FIGMA/CODICE residue.
// 1) IL SEGNO `+`/`-` NON È UN NODO. Nel kit è lo pseudo-elemento
//    `.panel-group-accordion .accordion-toggle::after` — `+` chiuso e `-`
//    aperto — quindi non compare nel markup e non va emesso. In Figma è un
//    layer, ed è giusto che lo sia: va solo saputo che non si copia.
// 2) IL COMPONENTE NON DICE CHE VALE SOLO SOTTO 992. Non ha asse breakpoint, e
//    la riga che lo contiene nel kit è `visible-sm visible-xs`: da md questa
//    forma non esiste. Chi guarda il set da solo non può saperlo.
// 3) IL `title` DELL'ANCORA È DIVERSO DALL'ETICHETTA. Nel kit sono due testi
//    (`title="Lorem ipsum eiusdem sic"` sull'ancora che dice «Lorem ipsum»):
//    il componente espone una property sola, quindi li emetto uguali.
export default {
  example: figma.code`
    <div class="panel">
      <div class="panel-heading" id="headingFooter${idSuffix}">
        <div class="panel-title">
          <a class="accordion-toggle${aperto ? '' : ' collapsed'}" role="button" data-toggle="collapse" data-parent="#accordion-footer-info" href="#collapsefooter${idSuffix}" aria-expanded="${aperto ? 'true' : 'false'}" aria-controls="collapsefooter${idSuffix}" title="${label}">${label}</a>
        </div>
      </div>
      <div id="collapsefooter${idSuffix}" class="panel-collapse collapse${aperto ? ' in' : ''} nojs-block" role="region" aria-labelledby="headingFooter${idSuffix}">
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
