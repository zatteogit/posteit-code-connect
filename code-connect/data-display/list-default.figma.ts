// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10725-209
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=list
import figma from 'figma'

const instance = figma.selectedInstance

// Gli item sono una property SLOT: la risolvo con getSlot e la interpolo dentro
// figma.code. È un ResultSection[], quindi va SOLO interpolato e mai concatenato
// con `+` o `.join()`. Lo slot rende le istanze di `building-block-list-item`,
// che ha già un template: non lo riscrivo qui.
const items = instance.getSlot('Items')

// Questo è il contenitore che mancava a `building-block-list-item` (vedi
// DIVERGENZE punto 1 di building-blocks-list-item.figma.ts): nel DLS TUTTI i
// selettori di famiglia sono nella forma `.list-X li`, quindi la classe vive
// sull'<ul> e l'item da solo non può dichiarare la propria famiglia.
// Tutti e sette i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
//   check        -> `.list-check`         (_base-element.scss 3467): list-style
//                   none, spunta da ::before/::after sul <li>.
//   arrow        -> `.list-arrow`         (_base-element.scss 3520): freccia da
//                   ::before, il <li> contiene un <a>.
//   file         -> `.list-file`          (_base-element.scss 3724): il <li>
//                   contiene un <a> con background-image di tipo documento.
//   bordered     -> vedi DIVERGENZE punto 1: non è una famiglia autonoma.
//   icon         -> `.list-icon`          (_base-element.scss 3391): background-image
//                   inline sul <li>.
//   inline       -> `.list-inline-basic`  (_base-element.scss 3422): <li> in
//                   display:inline-block.
//   applfunction -> `.list-inline .list-applfunction` (_base-element.scss 3447):
//                   nel kit le due classi vanno sempre insieme
//                   (cerca-spedizioni.shtml, `class="list-inline list-applfunction"`).
//   arrow-large  -> `.list-arrow-large` (core.css 10931-10951): bollino a
//                   1.5rem e rientro a 1.875rem. È un MODIFICATORE, non una
//                   famiglia: nel kit sta sempre insieme a `.list-arrow`
//                   (`class="list-arrow list-arrow-large"`, 6 occorrenze,
//                   nessuna da solo), quindi emetto la coppia — stessa forma
//                   già usata per `bordered`.
const familyClass = instance.getEnum('family', {
  check: 'list-check',
  arrow: 'list-arrow',
  'arrow-large': 'list-arrow list-arrow-large',
  file: 'list-file',
  bordered: 'list-arrow list-bordered',
  icon: 'list-icon',
  inline: 'list-inline-basic',
  applfunction: 'list-inline list-applfunction',
})

// ⚠ `abstract-spacing` NON C'È PIÙ come property dichiarata (dichiarate
// oggi: Items, family): leggerla darebbe sempre `undefined`, cioè la
// classe non verrebbe mai emessa — che è comunque il caso più frequente:
// su 124 liste di famiglia nel kit, solo 7 (dentro `abstract-advantage`)
// portano `px-0 mt-0 mb-3 mb-md-0` sull'<ul>. Tolta la lettura ed emesso
// solo `family`; la property va ripristinata in Figma perché il caso di
// minoranza torni rappresentabile.
const listClasses = [familyClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `bordered` NON è una famiglia: `.list-bordered` ha solo regole sul <li>
//    (border-top + reset su :first-child, _base-element.scss 3367-3380) e nessuna
//    regola sul contenitore. Nel kit non compare mai da sola: l'unica occorrenza è
//    `class="list-arrow list-bordered"`. È un MODIFICATORE che si somma a una
//    famiglia, non un'alternativa alle altre sei. Emetto `list-arrow list-bordered`
//    per non produrre una lista senza famiglia, ma in Figma andrebbe tolto
//    dall'enum `family` e trasformato in una property BOOLEAN `bordered`.
// 2) `tone` sta sull'item (`building-block-list-item`) ma la classe è
//    `list-black` sull'<ul> (`.list-file.list-black li a`, _base-element.scss
//    3755), quindi appartiene a QUESTO componente. Va spostata qui: oggi l'item
//    espone un valore che non può rendere e la lista non ha modo di dichiararlo.
// 3) Tre modificatori usati largamente nel kit non hanno nessuna property in
//    Figma e quindi non sono emettibili:
//      - `list-arrow-large` (freccia e testo più grandi), su tutte le
//        `list-arrow` reali del kit tranne una;
//      - `list-tailback` (rientro del testo a capo);
//      - `list-spaced` (interlinea maggiore fra gli item).
//    Servirebbero property BOOLEAN corrispondenti.
// 4) `family=icon` e `family=file` richiedono un dato per-item (l'URL dell'icona
//    di sfondo, il tipo di file): sono già gestiti nel template dell'item, con i
//    limiti documentati lì ai punti 4 e 5.
export default {
  example: figma.code`<ul class="${listClasses}">${items}</ul>`,
  id: 'list-default',
  metadata: {
    nestable: true,
    props: { family: familyClass },
  },
}
