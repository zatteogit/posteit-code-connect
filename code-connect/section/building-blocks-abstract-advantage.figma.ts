// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12415-18271
// source=kit_posteit_current/pages/posteit/scheda-concept-a01-elenco.shtml
// component=building-blocks/abstract-advantage
import figma from 'figma'

const instance = figma.selectedInstance

// I cinque template di intro si SCAMBIANO, non si compongono a mano. È la
// ragione per cui `template` è un asse e non una somma di booleani: le cinque
// forme sono alternative, non ingredienti.
const template = instance.getEnum('template', {
  base: 'base',
  elenco: 'elenco',
  'elenco-np': 'elenco-np',
  tabella: 'tabella',
  boxed: 'boxed',
})

// ⚠ IL CONTENITORE NON HA PADDING PROPRIO — misurato 0 su tutte e 11 le pagine.
// Il rientro superiore lo porta l'utility scritta **per pagina**: `pt-3` = 16
// (elenco, elenco-np, tabella), `pt-2 pt-sm-3` = 8 a xs e 16 da sm (boxed),
// niente (base). Per questo in Figma il 16 sta sul CONTENUTO dello slot e non
// sul contenitore: così `base`, cioè lo slot vuoto, resta esatto.
const utility =
  template === 'boxed' ? ' pt-2 pt-sm-3' : template === 'base' ? '' : ' pt-3'

// TRE SLOT, e sono tre perché i cinque template ne riempiono di diversi:
// `Voci` contiene esattamente un list/default; `Box` il riquadro; `Righe` le
// righe della tabella. Il padre limita tipo e cardinalità, mentre list/default
// possiede semanticamente l'<ul> e il proprio slot Items.
const listaSlot = instance.getSlot('Voci')
const box = instance.getSlot('Box')
const righe = instance.getSlot('Righe')

const hasCta = instance.getBoolean('has-cta')
const nota = instance.getBoolean('nota')
// `elenco-np` non implica da solo una larghezza: a02 usa `col-xs-12`, mentre
// b02 conserva `col-xs-12 col-md-8` anche senza la cella prezzo. La property
// descrive questa differenza di consumer senza sdoppiare il template.
const listColMd8 = instance.getBoolean('list-col-md-8')

// Il markup non cambia con la banda: il riflusso è tutto nelle classi di
// colonna già presenti. Mappati TUTTI i valori.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Lo slot esegue il template del list/default annidato: non ricostruiamo qui
// una seconda <ul>. Il modificatore `abstract-spacing` della lista conserva le
// utility richieste dal kit senza trasferire al padre la responsabilità del
// contenitore semantico.
const lista =
  template === 'elenco' || template === 'elenco-np'
    ? listaSlot
    : ''

// ⚠ LA CTA È UNA CELLA DELLA STESSA `.row`, NON UN FRATELLO DEL CONTENITORE, ed
// è l'errore che questo template esiste per non far ripetere. In `elenco` la
// riga è tre celle — `col-xs-12 col-md-8` la lista, `col-xs-6 col-md-4` il
// prezzo (con `border-md-left`), `col-xs-6 col-md-12` il bottone — e in `base`
// la stessa riga contiene solo il bottone. Chi mette il `.btn-container` fuori
// dalla riga ottiene la stessa resa a lg e un layout rotto a md.
//
// `elenco` rifluisce sempre a md. `elenco-np` ha invece due consumer reali:
// a02 resta a colonna piena, b02 usa la stessa `col-xs-12 col-md-8` della lista
// con prezzo, lasciando vuoti i 4/12 finali. `boxed` cambia solo la larghezza
// della prima cella (`col-sm-12 col-md-10`); `base` e `tabella` sono pieni.
const ctaTabella = figma.code`
        <div class="col-sm-12">
          <div class="btn-container text-xs-center text-sm-left mt-3">
            <span class="block-xs"><a href="#" title="Acquista online" class="btn btn-responsive btn-primary">Acquista online</a></span>
            <span class="block-xs"><a href="#" title="Acquista con operatore" class="btn btn-responsive btn-default"><span class="icon"><svg focusable="false"><title>Acquista con operatore</title><use xlink:href="/assets-da/core/img/iconset/sprite.svg#001b-arrow-forward-m" href="/assets-da/core/img/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>Acquista con operatore</a></span>
          </div>
        </div>`

// `elenco` ha due consumer reali: a01 usa la sola CTA primaria, mentre b01
// (e la sua gemella `menu`) aggiunge «Scopri di più». Il secondo bottone è
// contenuto dello slot `Bottoni` del gruppo, non una property del template:
// lo rilevo dalla composizione effettiva invece di dedurlo da `template`.
const ctaGroup = hasCta ? instance.findConnectedInstance('button-group-default') : null
const secondaryCta =
  ctaGroup && ctaGroup.type === 'INSTANCE'
    ? ctaGroup.findConnectedInstance('button-text-on-light') ||
      ctaGroup.findConnectedInstance('button-text-on-white')
    : null
let secondaryCtaCode
if (secondaryCta && secondaryCta.type === 'INSTANCE') {
  secondaryCtaCode = secondaryCta.executeTemplate().example
}

const ctaStandard = figma.code`
        <div class="${template === 'elenco' ? 'col-xs-6 col-md-12' : 'col-xs-12'}">
          <div class="btn-container mt-md-3">
            <span class="block-xs"><a href="#" title="Acquista online" class="btn btn-primary btn-responsive">Acquista online</a></span>
            ${secondaryCtaCode ? figma.code`<span class="block-xs">${secondaryCtaCode}</span>` : ''}
          </div>
        </div>`

const cta = hasCta ? (template === 'tabella' ? ctaTabella : ctaStandard) : ''

const notaLegale = nota
  ? figma.code`
        <div class="col-xs-12">
          <p class="fs-extrasmall mt-1 mt-sm-2">Nota informativa sulle condizioni di servizio.</p>
        </div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) La lista non è più ricostruita: `Voci` ammette una sola istanza di
//    list/default e le singole voci vivono nel suo slot Items. Restano invece
//    da consolidare come componenti di composizione le strutture responsive
//    che dispongono lista, prezzo e CTA fra sm e md.
// 2) LE UTILITY DI RIENTRO SONO DELLA PAGINA, non del componente (vedi sopra).
//    Il template le deduce dal template scelto perché nel kit la corrispondenza
//    è costante, ma è una convenzione osservata, non una regola dichiarata: se
//    una pagina nuova scrive `pt-4`, il modello non lo sa.
// 3) NESSUN TESTO HA UNA PROPERTY: né le voci della lista, né il prezzo, né la
//    label della CTA primaria, né la nota legale — che è testo legale, quindi
//    la più necessaria. Il secondo bottone di `elenco`, quando presente nello
//    slot annidato, viene invece eseguito dal suo Code Connect e conserva testo
//    e icona del consumer.
// 4) IL PREZZO HA UN RESIDUO MISURATO E NON SUO: `/contenitore` rende 114 dove
//    il kit dà 102, perché nel kit è `.advantage-detail-spec py-1` (padding
//    4+4, contenuto 94). È del componente prezzo, non di questo.
export default {
  example: figma.code`
    <div class="abstract-advantage${utility}">
      <div class="row">
        <div class="${template === 'elenco' || listColMd8 ? 'col-xs-12 col-md-8' : template === 'boxed' ? 'col-sm-12 col-md-10' : 'col-xs-12'}">${lista}${box}${righe}</div>
        ${template === 'elenco' || listColMd8 ? figma.code`<div class="col-xs-6 col-md-4"></div>` : ''}
        ${notaLegale}
        ${cta}
      </div>
    </div>
  `,
  id: 'building-blocks-abstract-advantage',
  metadata: {
    nestable: true,
    props: { template, breakpoint, hasCta, nota, listColMd8 },
  },
}
