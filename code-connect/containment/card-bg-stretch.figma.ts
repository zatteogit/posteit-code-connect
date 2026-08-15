// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9403-14532
// source=kit_posteit_current/includes-da/object/cards-bg-01.html
// component=Card/bg/stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')

// ATTENZIONE — varianti breakpoint.
// NOME DELLA PROPERTY — CORRETTO. Si chiamava `Breakpoint` con la maiuscola,
// unica in tutta la libreria dove le altre ~65 occorrenze usano `breakpoint`
// minuscolo; è stata rinominata `breakpoint` in Figma.
// Come sulle altre `panel-cards-bg`, il kit NON ha classi per breakpoint: il
// comportamento responsive è tutto media query CSS sullo STESSO markup
// (_base-element.scss 1888-1922 per lg, 6196-6218 per xs, 6810-6820 per sm,
// 7164-7186 per md). Tutti i valori mappano quindi alla stessa stringa vuota
// — mappati TUTTI, così nessuno resta `undefined` — e la property resta
// esposta in metadata.props perché l'informazione di layout non si perda.
// ⚠ IL TAGLIO, NON L'ETICHETTA: il set è stato collassato a `xs | sm` (giro
// del 06/08 sugli assi responsive). Con la cascata Bootstrap la variante `sm`
// vale sm-md-lg, quindi due varianti coprono le quattro bande. `md` e `lg`
// qui erano chiavi morte: nessuna istanza può risolverle.
const breakpoint = instance.getEnum('breakpoint', {
  sm: '',
  xs: '',
})

// L'illustrazione: nel kit NON è un elemento del DOM ma una `background-image`
// inline su `.cards-wrap.panel-wrap` (cards-bg-01.html riga 2), quindi non è
// interpolabile come markup. Ne leggo solo il nome per esporlo in metadata.props
// come indicazione dell'asset, ed emetto l'URL segnaposto del kit — stessa
// scelta fatta in card-bg-default.figma.ts.
const heroImage = instance.getInstanceSwap('Image Type')
const heroImageName = heroImage && heroImage.type === 'INSTANCE' ? heroImage.name : ''

// `mode-stretch` è la classe che distingue questa card da `Card/bg/default`:
// _base-element.scss 1888-1922 (e 6196 per xs) le dà altezza piena nella riga.
// Non è pilotata da nessuna property: è intrinseca al componente "stretch",
// quindi costante nel template. `bg-config-default` è la configurazione di
// sfondo di base, la stessa di cards-bg-00/01/02.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL CORPO DELLA CARD NON HA PROPERTY. Nel kit il `.panel-body` contiene un
//    SECONDO titolo (`<h3 class="cards-text-heading mt-2 mt-sm-4">`) e un
//    paragrafo (cards-bg-01.html righe 8-10); in Figma l'unica property di testo
//    è `heading`, che è il titolo del `.panel-heading`. Emetto entrambi i blocchi
//    con testo segnaposto perché senza di essi il markup non è quello del kit,
//    ma servono due property TEXT (`subheading`, `p`).
// 2) LA CTA NON È RISOLVIBILE. In Figma il figlio è un'istanza del componente
//    `link`, che appartiene a una LIBRERIA ESTERNA a questo file e quindi non ha
//    (e non può avere qui) un Code Connect: `findConnectedInstance` non la
//    troverebbe. Emetto perciò il markup del kit
//    (`<a class="btn btn-xs btn-primary">`, riga 15) con label segnaposto. Da
//    notare che nel kit quella CTA è un BOTTONE primario, non un link: il
//    componente Figma corretto sarebbe `button-group/default`, come su
//    `Card/bg/default`. Va sostituito in Figma; finché resta `link` esterno,
//    questo template non può riusare il figlio.
// 3) Non essendoci property per la CTA (né per la sua presenza né per la label),
//    il footer è sempre emesso. Su `Card/bg/default` esiste `has-cta`: qui manca.
// 4) `obj-wrap` non ha regole nel DLS (nessuna occorrenza in assets-da/core/css/dls):
//    è un hook usato dal JS/CMS. Lo mantengo perché è l'idioma di casa — presente
//    su cards-bg-00/01/02/04 — ma non produce stile.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-bg mode-stretch bg-config-default">
      <div class="cards-wrap panel-wrap obj-wrap" style="background-image: url('/assets-da/core/img/ico/ico-cloud-scrivi@2x.png');">
        <div class="panel-heading">
          <h2 class="cards-text-heading">${heading}</h2>
        </div>
        <div class="panel-body">
          <div class="cards-content">
            <h3 class="cards-text-heading mt-2 mt-sm-4">Sottotitolo</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <div class="panel-footer">
          <div class="btn-container mt-2 clearfix">
            <a class="btn btn-xs btn-primary" href="#" title="Label">Label</a>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'card-bg-stretch',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
      imageType: heroImageName,
    },
  },
}
