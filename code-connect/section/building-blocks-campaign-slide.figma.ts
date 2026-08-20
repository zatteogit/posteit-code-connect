// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14381-122266
// source=kit_posteit_current/includes-da/object/pills-campaign-alfa-01.html
// component=.building-blocks/campaign-slide
import figma from 'figma'

const instance = figma.selectedInstance

// UN pannello del banner di campagna: nel kit è `.campaign-alfa-element`
// (pills-campaign-alfa-00.html righe 5-30, ripetuto due volte in -01.html),
// cioè la coppia immagine + blocco di testo. Il contenitore che li mette in
// sequenza è `banner-campagna`, che dal 19/08 lo ospita in uno SLOT `Slide`.
//
// PERCHÉ ESISTE COME COMPONENTE A SÉ. Fino al 19/08 il testo del pannello stava
// come property sul contenitore (`title`, `lead`, `p`, `note` su
// `banner-campagna`), e quel modello poteva descrivere UN pannello solo — il
// punto 3 delle divergenze di banner-campagna.figma.ts diceva esattamente
// questo. Con carosello attivo il kit ne ha due o più: quanti sono lo decide la
// pagina, quindi il pannello è un componente e il contenitore uno slot.
const title = instance.getString('title')
const lead = instance.getString('lead')
const paragraph = instance.getString('p')
const note = instance.getString('note')

// `mostra-specifica` NON HA CONTROPARTE NEL KIT, ed è corretto che non ce
// l'abbia: accende il rettangolo `SPECIFICA FOCUS — 350×360 @ X85 Y0` sopra il
// segnaposto dell'immagine, cioè la focus area che `ASSET-GRAFICI.md` prescrive
// a chi consegna l'asset. È annotazione di documentazione dentro il disegno, non
// markup. La leggo per dichiarare che la conosco e non emetto niente: un
// template che la ignorasse in silenzio lascerebbe il dubbio che sia un pezzo
// dimenticato. Stessa forma su `Card/comparison/default`.
const mostraSpecifica = instance.getBoolean('mostra-specifica')

// `position` NON è del pannello: la classe speculare (`campaign-alfa-left` /
// `-right`) sta sulla RADICE `.campaign-alfa` (_campaign.scss 20-32 e 60-63), e
// il pannello non porta nessuna classe propria — nel kit è
// `class="campaign-alfa-element"` in tutte e cinque le include, con e senza
// carosello. In Figma l'asse esiste perché il disegno deve mostrare l'immagine
// dal lato giusto. Mappo entrambi i valori a stringa vuota — un valore non
// mappato renderebbe `undefined` — e li espongo in metadata.
const position = instance.getEnum('position', {
  left: '',
  right: '',
})

// Stessa cosa per il breakpoint: sotto 768 il kit impila immagine e testo a
// tutta larghezza (_campaign.scss 419-490), ed è CSS sullo stesso markup.
// TUTTI i valori mappati.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const PUBLISHER = '/assets-da/publisher/img/prodotto/generic'

// La CTA è un'istanza figlia di `button-group/default`, già mappata: la risolvo
// per id Code Connect invece che per nome layer. `executeTemplate()` torna
// `ResultSection[]` — si interpola, non si concatena.
const cta = instance.findConnectedInstance('button-group-default')
let ctaCode
if (cta && cta.type === 'INSTANCE') {
  ctaCode = cta.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'OCCHIELLO NON ESISTE (ereditata da banner-campagna, e ancora vera). Il
//    blocco di testo del kit ha `<h2>`, due `<p>` (`fs-large` e `fs-small`) e il
//    `.disclaimer`: nessun testo sopra il titolo. Grep su tutto il kit per
//    `occhiello`, `eyebrow`, `kicker`: zero. Mappo `lead` sul `<p class="fs-large">`,
//    che è il payoff, e `p` sul `<p class="fs-small">`. Se in Figma `lead` è
//    disegnato SOPRA il titolo, quel testo non ha controparte.
// 2) IL `my-3` DELLA CTA SI PERDE, e non è un difetto di questo template: nel kit
//    il contenitore è `btn-container my-3 clearfix`, mentre `button-group/default`
//    emette `btn-container clearfix`. Un template genitore non può iniettare
//    classi nell'output di un figlio (è la stessa ragione scritta nel punto 2 di
//    button-group-default.figma.ts per `btn-responsive`). L'utility `my-3`
//    **sostituisce** il `margin-bottom: 8` di `.btn-container` (core.css 12744):
//    chi incolla lo snippet deve aggiungerla.
// 3) LE MISURE DELL'IMMAGINE SONO VINCOLATE: 520×360 da 768 e 743×360 sotto, con
//    `width` fisso in CSS (_campaign.scss 76-80 e 419-490), e la focus area sta
//    nel nome del segnaposto Figma. Non è modellato come property: chi fornisce
//    l'asset deve leggere `ASSET-GRAFICI.md`.
// 4) L'`alt` DELL'IMMAGINE NON È UNA PROPERTY. Nel kit varia pannello per
//    pannello («Lorem ip sum», «Lorem ipsum sed»): emetto vuoto, che è la scelta
//    onesta finché il componente non lo espone.
export default {
  example: figma.code`
    <div class="campaign-alfa-element">
      <div class="campaign-alfa-element-wrap picture-wrap">
        <picture>
          <source media="(max-width: 767px)" srcset="${PUBLISHER}/campaign-alfa-01a.jpg" type="image/jpeg">
          <source media="(min-width: 768px)" srcset="${PUBLISHER}/campaign-alfa-01b.jpg" type="image/jpeg">
          <img src="${PUBLISHER}/campaign-alfa-01b.jpg" class="img-responsive" alt="">
        </picture>
      </div>
      <div class="campaign-alfa-element-wrap campaign-text-wrap">
        <div class="box-editable-area">
          <h2>${title}</h2>
          <p class="fs-large">${lead}</p>
          <p class="fs-small">${paragraph}</p>
        </div>
        ${ctaCode}
        <div class="fs-extrasmall disclaimer"><span>${note}</span></div>
      </div>
    </div>
  `,
  id: 'building-blocks-campaign-slide',
  metadata: {
    nestable: true,
    props: { position, breakpoint, mostraSpecifica },
  },
}
