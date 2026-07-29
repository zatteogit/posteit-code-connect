// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2724-29160
// source=kit_posteit_current/pages/ui-elements-applicative-components.shtml
// component=cosa-ti-serve
import figma from 'figma'

const instance = figma.selectedInstance

// La sezione "Cosa ti serve per…": un titolo, poi una o più voci con
// illustrazione a sinistra e testo a destra, infine le CTA.
//
// ATTENZIONE — NON È UN COMPONENTE NEL KIT. Esiste in un solo punto
// (ui-elements-applicative-components.shtml righe 109-218), non ha un include
// dedicato né una classe propria: è una composizione ad hoc di `main-pills` +
// `h2.area-heading` + `h3` + `span.tag` + `.media`. Vedi DIVERGENZE punto 1.
//
// ATTENZIONE — varianti breakpoint.
// Il responsive è quello di `.media`, che sotto 768px impila immagine e testo:
// è CSS sullo stesso markup. Tutti i valori mappano quindi a stringa vuota —
// mappati TUTTI, così nessuno resta `undefined` — e la property resta esposta
// in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il tag accanto al titolo di una voce è un figlio già mappato (`.atom/tag`,
// page Display): lo riuso invece di riscrivere lo <span>.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const tag = instance.findConnectedInstance('atom-tag')
let tagCode
if (tag && tag.type === 'INSTANCE') {
  tagCode = tag.executeTemplate().example
}

const ASSETS = '/assets-da/app/generic/img'
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT NON È UN COMPONENTE. Nessun include, nessuna classe `cosa-ti-serve`,
//    una sola occorrenza in una pagina di esempio. Quello che emetto è la
//    composizione che quella pagina usa — quindi markup reale — ma non è
//    riusabile: se il componente deve entrare nella libreria, va estratto in un
//    include del kit. Finché non lo è, ogni istanza va ricomposta a mano.
// 2) IL COMPONENTE HA UNA SOLA PROPERTY, `breakpoint`, che non produce markup.
//    Titolo della sezione, titoli delle voci, testi, illustrazioni e label delle
//    CTA sono tutti cablati nel disegno: emetto segnaposto. Servono property
//    TEXT e uno slot per le voci — che nel kit sono da una a tre.
// 3) LE VOCI SONO RAGGRUPPATE IN MODO NON OVVIO. Nel kit la prima voce sta sotto
//    il proprio `<h3>` ("Identità SPID"), le altre tre sotto un secondo `<h3>`
//    ("Oppure"): non è "una voce per titolo" ma "un gruppo di alternative per
//    titolo". Emetto un gruppo con una voce; la struttura a gruppi va modellata
//    o documentata.
// 4) `single-button/on-light` è dichiarato fra le dipendenze ma è di una LIBRERIA
//    ESTERNA, senza Code Connect. Nel kit le CTA sono due — `btn-primary` e
//    `btn-secondary` con icona — dentro `.btn-container.btn-container-right`,
//    cioè `button-group/default` di questo file. Va sostituito; nel frattempo
//    emetto il markup del kit.
// 5) `.media-object` NON HA UNA TAGLIA DICHIARATA in questo uso: le illustrazioni
//    del kit (`ico-generic-spid-logo`, `ico-generic-documento`,
//    `ico-generic-smartphone`, `ico-generic-cam`) sono png con srcset ma senza
//    width/height nel markup. Chi fornisce gli asset deve conoscerne le misure.
export default {
  example: figma.code`
    <div class="main-pills">
      <div class="main-pills-wrap">
        <div class="row">
          <div class="col-xs-12"><h2 class="area-heading mt-0">Cosa ti serve</h2></div>
        </div>
        <div class="row row-space">
          <div class="col-xs-12">
            <h3>Titolo del gruppo ${tagCode}</h3>
            <div class="media">
              <div class="media-left">
                <div class="media-wrap">
                  <img loading="lazy" class="media-object" src="${ASSETS}/ico-generic-documento.png" srcset="${ASSETS}/ico-generic-documento@2x.png 2x" alt="">
                </div>
              </div>
              <div class="media-body vam">
                <div class="media-wrap">
                  <div class="row">
                    <div class="col-xs-12">
                      <div class="box-editable-area">
                        <p class="m-0">Descrizione di cosa serve.</p>
                        <p class="fs-small"><a href="#" title="Cosa significa?">Cosa significa?</a></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-sm-12">
            <div class="btn-container btn-container-right mt-4 my-sm-2 clearfix">
              <a href="#" class="btn btn-primary btn-xs-expand" title="Richiedi online">Richiedi online</a>
              <a href="#" class="btn btn-secondary btn-xs-expand" title="Ti richiamiamo noi"><span class="icon"><svg focusable="false"><title></title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span>Ti richiamiamo noi</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'cosa-ti-serve',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
