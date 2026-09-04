// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10711-86
// source=kit_posteit_current/includes-da/object/pills-light-accordion-more.html
// component=accordion-item
import figma from 'figma'

const instance = figma.selectedInstance

// Il testo del toggle. Nel kit finisce sia nel contenuto dell'<a> sia nel
// `title` (pills-light-accordion-more.html righe 7-9).
const label = instance.getString('label')

// Il corpo dell'accordion è una property SLOT: la risolvo con getSlot e la
// interpolo dentro figma.code. È un ResultSection[], quindi va SOLO interpolato
// e mai concatenato con `+` o `.join()`.
const content = instance.getSlot('Content')

// Le due presentation sono due famiglie CSS distinte del kit:
//   standard -> `.panel-group-accordion` (_base-element.scss 3299-3347): il
//               .panel ha solo il border-bottom, nessuna classe aggiuntiva
//               sull'item stesso.
//   pills    -> `.panel-group-pills` + `.panel-pills` (_base-element.scss
//               2299-2376): card bianca con bordo, ombra e radius.
// Vedi DIVERGENZE punto 2: la classe discriminante sta quasi tutta sul
// contenitore, non sull'item.
const presentation = instance.getEnum('presentation', {
  standard: 'standard',
  pills: 'pills',
})

// closed/open: nel kit è l'idioma Bootstrap collapse — `.collapsed` sul toggle
// (+ aria-expanded) e `.in` sul pannello (righe 7-12 aperto, 36-41 chiuso).
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
})

// disabled=true corrisponde a `.panel-pills-disabled`, che nel CSS grigia
// heading, titolo e link (_base-element.scss 2367-2374). Vedi DIVERGENZE 3.
const disabled = instance.getEnum('disabled', {
  false: false,
  true: true,
})

// LA SPUNTA DELLO STEP COMPLETATO — `has check`, aggiunta il 04/09. Nel kit e'
// `<span class="icon icon-success">` con `sprite.svg#010a-check-m`, e compare a
// sinistra del titolo solo sugli step gia' validati del wizard VOL
// (vol-01.shtml 179-260; core.css 9682-9765). Reso: 24x34, fill #006d36.
//
// ⚠ ERA L'UNICA COSA che distingueva i due componenti sciolti
// `accordion-header-closed-lg` e `.accordion-header-VOL-open-true` da questo
// building block: stessa classe, stesse righe di CSS, stesso markup, e la
// spunta solo li'. Ora che la porta anche l'item, quei due sono doppioni di
// due punti dello spazio di stati `state` x `has check`.
//
// ⚠ MA NON SONO ANCORA RITIRATI, e la ragione e' una misura: `getInstancesAsync`
// li dava a sedici istanze TUTTE ghost, e camminando i frame di pagina se ne
// trovano di VIVE su `vol-01` — che e' una schermata chiusa. Migrarle e'
// un giro di famiglia (geometria da conservare), non una cancellazione.
// Numeri in RESIDUI.md; punto 1 di DIVERGENZE-FIGMA.md ancora aperto.
const hasCheck = instance.getBoolean('has check')

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const check = hasCheck
  ? figma.code`<span class="icon icon-success"><svg viewBox="0 0 24 24"><use xlink:href="${SPRITE}#010a-check-m"></use></svg></span> `
  : ''

const isOpen = state === 'open'

// Ordine classi allineato al markup del kit: panel, presentation, disabled.
const panelClasses = [
  'panel',
  presentation === 'pills' ? 'panel-pills' : '',
  disabled ? 'panel-pills-disabled' : '',
]
  .filter(Boolean)
  .join(' ')

const toggleClasses = ['accordion-toggle', isOpen ? '' : 'collapsed'].filter(Boolean).join(' ')

// `nojs-block` (_utilities.scss 1171) tiene il pannello visibile senza JS ed è
// presente su tutti i panel-collapse dell'accordion nel kit.
const collapseClasses = ['panel-collapse', 'collapse', isOpen ? 'in' : '', 'nojs-block']
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'INDICATORE +/- NON ESISTE NEL MARKUP. In Figma l'item contiene
//    un'istanza di `.accordion-indicator`, ma nel kit entrambe le
//    presentation disegnano il segno con uno pseudo-elemento sul toggle:
//        .panel-group-accordion .accordion-toggle:after          { content: "-" }
//        .panel-group-accordion .accordion-toggle.collapsed:after { content: "+" }
//        (_base-element.scss 3326 e 3338)
//        .panel-group-pills .accordion-toggle::after              { content: "-" }
//        .panel-group-pills .accordion-toggle.collapsed:after     { content: "+" }
//        (_base-element.scss 2345 e 2358)
//    I due <span data-obj="collapsed"> / <span data-obj="in"> documentati in
//    atom-accordion-indicator.figma.ts appartengono a un ALTRO costrutto: i
//    toggle `.btn-link` / `.btn-filter` / `.show-more` (_base-element.scss
//    473-483), cioè il bottone "Mostra altri" di gamma.shtml riga 158 e
//    glossario.shtml riga 334 — non l'item di accordion.
//    Per questo NON risolvo né emetto l'istanza dell'indicatore: non ha
//    controparte nel DOM. Lato Figma l'indicatore andrebbe rimosso dall'item
//    (o l'item ridisegnato senza figlio, con il segno come decorazione).
// 2) `presentation` è espressa solo a metà sull'item: `panel-pills` sta sul
//    .panel, ma la classe che governa davvero la resa
//    (`panel-group-accordion` vs `panel-group-pills`) sta sul CONTENITORE, che
//    un template di item non può emettere. Per `standard` l'item non porta
//    nessuna classe distintiva: le due varianti si distinguono solo dentro il
//    giusto genitore, che è `Accordion/Default` (accordion-default.figma.ts).
//    Poiché `presentation` esiste su ENTRAMBI, i due valori vanno tenuti
//    allineati a mano: va tolta da qui e lasciata solo sul gruppo.
// 3) `disabled` esiste solo per `presentation=pills` (nel set non c'è la
//    combinazione standard+disabled) e la classe `panel-pills-disabled`, pur
//    presente nel CSS, NON è usata in nessuna pagina del kit: è codice morto o
//    mai adottato. Da verificare col team prima di considerarla supportata.
// 4) Gli id di aggancio (`headingOne` / `#collapse01`, e la coppia
//    aria-controls / aria-labelledby) sono per-istanza e non hanno property in
//    Figma. Li emetto come segnaposto `accordion-item-01`: vanno sostituiti in
//    integrazione. Servirebbe una property TEXT `item-id`.
// 5) Nel kit l'accordion "object" usa <h3 class="panel-title"> (riga 6), mentre
//    la variante pills reale usa <h2> (posteid.shtml riga 278): il livello di
//    heading dipende dalla gerarchia di pagina e non è modellato in Figma.
export default {
  example: figma.code`<div class="${panelClasses}"><div class="panel-heading" id="heading-accordion-item-01"><h3 class="panel-title"><a class="${toggleClasses}" role="button" data-toggle="collapse" href="#accordion-item-01" aria-expanded="${isOpen}" aria-controls="accordion-item-01" title="${label}">${check}${label}</a></h3></div><div id="accordion-item-01" class="${collapseClasses}" role="region" aria-labelledby="heading-accordion-item-01"><div class="panel-body">${content}</div></div></div>`,
  id: 'building-blocks-accordion-item',
  metadata: {
    nestable: true,
    props: { presentation, state, disabled, hasCheck },
  },
}
