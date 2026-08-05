// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6283-102526
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas.html
// component=.pattern/card/wizard
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// `has-CTAs` governa la presenza del gruppo bottoni. Nel kit la CTA c'è sempre
// (cards-wizard-01.html righe 15-25) ed è dentro `.cards-content`, non in un
// `.panel-footer` — vedi DIVERGENZE punto 2.
const hasCtas = instance.getBoolean('has-CTAs')

// La forma di PRODUZIONE è questa: `.panel-cards-basic` azzera fondo, bordo,
// ombra e — soprattutto — il padding del `.panel-wrap`, a ogni larghezza
// (core.css:9038-9050). L'asse è nato il 05/08, misurando: la copia che ~50
// pagine rendono davvero la porta, quella della demo no.
const variant = instance.getEnum('variant', {
  default: '',
  basic: 'panel-cards-basic',
})

// ATTENZIONE — varianti breakpoint, e sono DUE.
// `.panel-cards-wizard` non ha classi per breakpoint: il responsive è tutto nelle
// colonne Bootstrap del markup (`col-xs-7 col-sm-8` / `col-xs-5 col-sm-4`) e in
// cinque proprietà che cambiano tutte alla stessa soglia, **767/768**. Dentro il
// box non cambia nulla fra sm, md e lg: la soglia 992 tocca solo il
// `margin-bottom` della card, che è un MARGIN e sta fuori dal componente — per
// questo `md` e `lg` sono state rimosse il 05/08 invece di essere duplicate.
const breakpoint = instance.getEnum('breakpoint', {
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
// 0) ⚠ L'ANCORA STORICA ERA LA COPIA DEBOLE. `cards-wizard-01.html` è incluso da
//    **una sola pagina**, la demo `ui-elements-cards`. La copia vera è **inline**
//    in `includes-da/navigation/right-side-offcanvas.html:112,155,198` — le tre
//    card del pannello Assistenza — inclusa da **~50 pagine di produzione**. La
//    `source` di questo template punta ora lì.
//    E `.panel-cards-wizard` ha **zero regole CSS** in tutti i fogli (controllo
//    positivo: `.panel-cards` ne ha 196): non è un tipo di card, è un'etichetta.
//    Corretti nello stesso passaggio, tutti misurati: fondo **#FFFFFF** sul
//    guscio, padding **24 (16 sotto 768)** sul `.panel-wrap` — non sul guscio —
//    ombra `2px 2px 8px 8px rgba(0,0,0,.05)` assente a xs, bordo che passa da
//    `#E2E2E6` a `#F3F3F3` alla stessa soglia, e il **link** al posto di un gruppo
//    bottoni: nel kit è un `a.btn.btn-xs.btn-default.btn-link` alto **24**.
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
    <div class="${['panel', 'panel-cards', variant, 'panel-cards-wizard'].filter(Boolean).join(' ')}">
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
      variant,
      breakpoint,
      hasCtas,
      imageType: heroImageName,
    },
  },
}
