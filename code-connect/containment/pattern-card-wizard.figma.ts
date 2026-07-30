// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6283-102526
// source=kit_posteit_current/includes-da/object/cards-wizard-01.html
// component=.pattern/card/wizard
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// `has-CTAs` governa la presenza del gruppo bottoni. Nel kit la CTA c'è sempre
// (cards-wizard-01.html righe 15-25) ed è dentro `.cards-content`, non in un
// `.panel-footer` — vedi DIVERGENZE punto 2.
const hasCtas = instance.getBoolean('has-CTAs')

// ATTENZIONE — varianti breakpoint.
// `.panel-cards-wizard` non ha classi per breakpoint: il responsive è tutto
// nelle colonne Bootstrap già presenti nel markup (`col-xs-7 col-sm-8` per il
// testo, `col-xs-5 col-sm-4` per l'illustrazione). Il markup è lo stesso nei
// quattro breakpoint, quindi tutti i valori mappano a stringa vuota — mappati
// TUTTI, così nessuno resta `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'illustrazione è un vero `<img>` nel DOM (riga 30), non una background-image.
// Non essendoci property per src/srcset/alt ne leggo solo il nome per
// metadata.props ed emetto gli asset segnaposto del kit.
const heroImage = instance.getInstanceSwap('Image Type')
const heroImageName = heroImage && heroImage.type === 'INSTANCE' ? heroImage.name : ''

// Gruppo bottoni riusato via id Code Connect: `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (hasCtas && buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'illustrazione non ha property per `src`/`srcset`/`alt`: l'INSTANCE_SWAP
//    sceglie l'asset in Figma ma il nome del componente non è un percorso.
//    Emetto l'asset del kit (`ico-cloud-consulente`). L'`alt` nel kit ripete il
//    titolo ("Ti chiamiamo noi", riga 34): lo emetto vuoto perché l'immagine è
//    decorativa e ripeterlo raddoppierebbe l'annuncio per gli screen reader.
// 2) LA CTA È DENTRO `.cards-content`, NON IN UN `.panel-footer`. È l'unica card
//    del kit costruita così (cards-wizard-01.html righe 12-26): il
//    `.btn-container` sta nella stessa colonna del paragrafo, perché deve
//    restare a sinistra dell'illustrazione. Rispetto la struttura del kit, ma è
//    un'eccezione da confermare col team: tutte le altre card usano il footer.
// 3) Nel kit la CTA è `<a class="btn btn-xs btn-default btn-link">` con icona
//    freccia (riga 16), cioè un LINK testuale, mentre `button-group/default` è
//    modellato sui bottoni pieni. Riuso comunque il figlio mappato — mai markup
//    hardcoded — e segnalo lo scarto: o Figma usa il componente sbagliato, o a
//    `button-group/default` manca la variante link.
// 4) Il markup del kit ha un `</span>` di troppo alla riga 24 (chiude due volte
//    lo `<span class="icon">`): non lo riproduco. Da correggere nel kit.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-wizard">
      <div class="panel-wrap">
        <div class="panel-heading">
          <h3 class="cards-text-heading">${heading}</h3>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <div class="row">
                <div class="col-xs-7 col-sm-8">
                  <div class="cards-content">
                    <p>${paragraph}</p>
                    ${buttonGroupCode}
                  </div>
                </div>
                <div class="col-xs-5 col-sm-4">
                  <img loading="lazy" class="img-responsive m-auto" src="/assets-da/core/img/ico/ico-cloud-consulente.png" srcset="/assets-da/core/img/ico/ico-cloud-consulente@2x.png 2x" alt="">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'pattern-card-wizard',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
      hasCtas,
      imageType: heroImageName,
    },
  },
}
