// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=633-9270
// source=kit_posteit_current/includes-da/object/cards-default-call-01.html
// component=Card/call/default
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('title')

// `has second contact` aggiunge una SECONDA riga contatto: nel kit è
// esattamente la differenza fra cards-default-call-01.html (una `.row.mt-2`) e
// cards-default-call-02.html (due `.row.mt-2` identiche nella struttura).
const hasSecondContact = instance.getBoolean('has second contact')

// ATTENZIONE — varianti breakpoint.
// `.panel-cards-default-call` non ha classi per breakpoint: il responsive è
// tutto nelle colonne Bootstrap già presenti nel markup (`col-xs-12 col-md-9`,
// `col-sm-8 col-lg-9`, `col-sm-4 col-lg-3`) e in `hidden-sm hidden-xs`, che
// nasconde l'illustrazione sotto i 992px. Il markup è lo stesso nei quattro
// breakpoint, quindi tutti i valori mappano a stringa vuota — mappati TUTTI,
// così nessuno resta `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'illustrazione di destra: qui, a differenza delle `panel-cards-bg`, è un
// vero `<img>` nel DOM (cards-default-call-01.html riga 41), non una
// background-image. Non essendoci property per src/srcset/alt ne leggo solo il
// nome per metadata.props ed emetto gli asset segnaposto del kit.
const heroImage = instance.getInstanceSwap('Image Type')
const heroImageName = heroImage && heroImage.type === 'INSTANCE' ? heroImage.name : ''

// L'icona della cornetta è un figlio già mappato (nel file icone, come
// `dettaglio/038a-call-m`): la riuso invece di riscrivere l'<svg>.
// Il wrapper `<span class="icon me-1">` lo mette il genitore, come da contratto
// dei template in code-connect/icons/.
const callIcon = instance.findConnectedInstance('icon-038a-call-m')
let callIconCode
if (callIcon && callIcon.type === 'INSTANCE') {
  callIconCode = callIcon.executeTemplate().example
}

// Una riga contatto: sottotitolo + testo a sinistra, numero cliccabile a destra.
// `.callnumber-elem` è la classe del DLS per il numero di telefono.
// I due `id` (`call-title-01` / `call-subtitle-01`) reggono l'`aria-labelledby`
// del link: sono per-istanza e non hanno property in Figma — vedi DIVERGENZE 3.
const firstContact = figma.code`
  <div class="row mt-2">
    <div class="col-xs-12 col-sm-8 col-lg-9">
      <h4 id="call-subtitle-01" class="cards-text-heading">Sottotitolo contatto</h4>
      <div class="cards-content">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div class="col-xs-12 col-sm-4 col-lg-3 border-sm-left">
      <div class="cards-content py-2 ps-0 ps-sm-1">
        <a class="callnumber-elem" href="tel:0600000000" title="Chiama il numero 06.0000.0000" aria-labelledby="call-title-01 call-subtitle-01">
          <span class="icon me-1">${callIconCode}</span>06.0000.0000</a>
      </div>
    </div>
  </div>
`

const secondContact = hasSecondContact
  ? figma.code`
  <div class="row mt-2">
    <div class="col-xs-12 col-sm-8 col-lg-9">
      <h4 id="call-subtitle-02" class="cards-text-heading">Sottotitolo secondo contatto</h4>
      <div class="cards-content">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div class="col-xs-12 col-sm-4 col-lg-3 border-sm-left">
      <div class="cards-content py-2 ps-0 ps-sm-1">
        <a class="callnumber-elem" href="tel:0645263160" title="Chiama il numero 06.4526.3160" aria-labelledby="call-title-01 call-subtitle-02">
          <span class="icon me-1">${callIconCode}</span>06.4526.3160</a>
      </div>
    </div>
  </div>
`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) DEI CONTATTI SI PUÒ DIRE SOLO QUANTI SONO. `has second contact` governa la
//    presenza della seconda riga, ma nessuno dei dati che la riempiono ha una
//    property: sottotitolo, testo esplicativo, numero di telefono e `href="tel:"`
//    sono tutti segnaposto. Servono, per ciascuna riga, tre property TEXT
//    (`subtitle`, `p`, `phone`) — oppure il contatto va estratto in un
//    `.building-blocks/card/call/contact` con uno slot ripetibile, che è la
//    forma giusta visto che il kit ne mostra da uno a due.
// 2) L'illustrazione non ha property per `src`/`srcset`/`alt`: l'INSTANCE_SWAP
//    sceglie l'asset in Figma ma il nome del componente non è un percorso.
//    Emetto gli asset del kit (`ico-cloud-assistenza-01`). Nel kit l'`alt` è
//    "Lorem impsum" — refuso del kit, non lo riporto: emetto un alt vuoto
//    perché l'immagine è decorativa (è già nascosta sotto i 992px).
// 3) Gli `id` che reggono `aria-labelledby` (`call-title-01`, `call-subtitle-01`)
//    sono per-istanza e non hanno property in Figma: li emetto come segnaposto,
//    vanno sostituiti in integrazione. Senza, due card call nella stessa pagina
//    producono id duplicati.
// 4) `obj-wrap` non ha regole nel DLS: è un hook JS/CMS. Lo mantengo perché è
//    l'idioma del kit su questa card (righe 5 e 40), ma non produce stile.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-default panel-cards-default-call">
      <div class="cards-wrap panel-wrap">
        <div class="row">
          <div class="col-xs-12 col-md-9">
            <div class="cards-content obj-wrap">
              <div class="panel-heading">
                <h3 id="call-title-01" class="h2 cards-text-heading">${title}</h3>
              </div>
              <div class="panel-body">
                ${firstContact}
                ${secondContact}
              </div>
            </div>
          </div>
          <div class="col-xs-12 col-md-3 hidden-sm hidden-xs">
            <div class="obj-wrap flex justify-content-center align-items-center">
              <img loading="lazy" class="img-responsive" src="/assets-da/core/img/ico/ico-cloud-assistenza-01.png" srcset="/assets-da/core/img/ico/ico-cloud-assistenza-01@2x.png 2x" alt="">
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'card-call-default',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
      hasSecondContact,
      imageType: heroImageName,
    },
  },
}
