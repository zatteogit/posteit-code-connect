// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8762-177038
// source=kit_posteit_current/includes-da/object/cards-default-00.html
// component=Card/simple/default
import figma from 'figma'

const instance = figma.selectedInstance

// Titolo e testo della card. Nel kit finiscono rispettivamente in
// `<h3 class="cards-text-heading">` (cards-default-00.html riga 4) e nel <p>
// dentro `.cards-content` (riga 9).
const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// `mode` è l'unico asse di variante della card.
//   default -> nessuna classe: è il layout allineato a sinistra di
//              cards-default-00.html riga 1.
//   center  -> `mode-center`: _base-element.scss 1991-1993
//              (`.panel-cards-default.mode-center .panel-body / .panel-heading /
//              .panel-footer { text-align: center }`), usata p.es. in
//              cards-default-icon-00b.html riga 1.
// Entrambi i valori dell'enum sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const modeClass = instance.getEnum('mode', {
  default: '',
  center: 'mode-center',
})

const panelClasses = ['panel', 'panel-cards', 'panel-cards-default', modeClass]
  .filter(Boolean)
  .join(' ')

// Il gruppo di bottoni del footer è un'istanza figlia già mappata: la risolvo
// per id Code Connect (non per nome layer, così non si rompe se il layer viene
// rinominato) ed eseguo il suo template. `executeTemplate().example` è un
// `ResultSection[]`: va SOLO interpolato dentro figma.code, mai concatenato con
// `+` o `.join()` (produrrebbe `[object Object]`).
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da verificare col team.
// 1) SPAZIATURA DEL FOOTER. Nel kit il contenitore dei bottoni è
//    `<div class="btn-container clearfix mt-2">` (cards-default-00.html riga
//    16), mentre `button-group/default` emette `btn-container clearfix` senza
//    `mt-2`. `mt-2` è un'utility di spaziatura decisa dalla card, non dal
//    gruppo, ma un template genitore non può iniettare classi nell'output di un
//    figlio. Finché la property non esiste su `button-group/default`, il margine
//    va aggiunto in integrazione. Servirebbe una property `margin` sul gruppo.
// 2) CENTRATURA RESPONSIVE NON MODELLATA. Il kit ha `mode-xs-center`
//    (_base-element.scss 5991-5993, dentro `@media (max-width: 767px)`) e
//    `mode-sm-center` (6758-6760, dentro `@media (min-width: 768px) and
//    (max-width: 991px)`): sono classi responsive REALI e distinte da
//    `mode-center`, usate p.es. in cards-default-icon-00a.html riga 1. In Figma
//    `mode` ha solo `default`/`center`, quindi la centratura per singolo
//    breakpoint non è esprimibile. Servirebbero varianti `mode=xs-center` /
//    `mode=sm-center` (o una property booleana per breakpoint).
// 3) ID E ARIA NON HANNO PROPERTY. Nel kit l'`<h3>` porta un id
//    (`cards-text-heading-default-01`) referenziato dall'`aria-labelledby` del
//    bottone (righe 4 e 17): è l'aggancio di accessibilità della card. In Figma
//    non esiste nessuna property per quell'id, quindi NON lo emetto — sarebbe
//    un valore inventato e duplicato su ogni istanza. Servirebbe una property
//    TEXT `card-id`.
// 4) LIVELLO DI HEADING. Il kit usa `<h3>` in questo include, ma il livello
//    corretto dipende dalla gerarchia della pagina e non è modellato in Figma.
// 5) CONTENUTI EXTRA NON MODELLATI. cards-default-01.html mostra che
//    `.cards-content` può contenere anche liste (`ul.list-arrow.list-bordered`)
//    oltre al <p>. In Figma il corpo è un solo layer di testo, non uno SLOT:
//    quei contenuti non sono rappresentabili. Servirebbe una property SLOT.
export default {
  example: figma.code`<div class="${panelClasses}"><div class="cards-wrap panel-wrap"><div class="panel-heading"><h3 class="cards-text-heading">${heading}</h3></div><div class="panel-body"><div class="cards-content"><p>${paragraph}</p></div></div><div class="panel-footer">${buttonGroupCode}</div></div></div>`,
  id: 'card-simple-default',
  metadata: {
    nestable: true,
    props: { mode: modeClass },
  },
}
