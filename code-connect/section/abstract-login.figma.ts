// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2958-18847
// source=kit_posteit_current/pages/posteit-area/login/login.shtml
// component=abstract-login
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione della pagina di accesso: titolo, sottotitolo e un link
// secondario, tutti centrati (login.shtml righe 35-63).
//
// A differenza degli hero di scheda prodotto qui il `.content` non ha né
// `display-pop` né `concept-*`, e il blocco occupa una `col-sm-12` intera senza
// immagine. `text-center` sull'`.abstract-heading` è ciò che centra il testo.
const hasSubtitle = instance.getBoolean('has subtitle')
const hasCta = instance.getBoolean('has cta')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: il blocco è a larghezza piena e centrato in tutti i
// breakpoint. Tutti i valori mappano quindi a stringa vuota — mappati TUTTI,
// così nessuno resta `undefined` — e la property resta esposta in metadata.props.
// 25/09 (RESIDUI §121): le varianti che differivano solo per la larghezza sono state fuse.
const breakpoint = instance.getEnum('breakpoint', {
  'md-lg': '',
  'xs-sm': '',
})

const subtitle = hasSubtitle
  ? figma.code`<span class="abstract-subtitle">Sottotitolo della pagina.</span>`
  : ''

// La CTA nel kit è un `btn-link` con un'icona che è un `<img>` verso un asset
// dell'app di login, non un simbolo dello sprite — vedi DIVERGENZE punto 2.
const cta = hasCta
  ? figma.code`<a class="btn btn-xs btn-default btn-link" title="Cliente Business? Accedi qui" href="#"><span class="icon me-1"><img src="/assets-da/app/login/img/business-account.svg" alt=""></span>Cliente Business? Accedi qui</a>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUN TESTO HA UNA PROPERTY: né il titolo — che è l'`<h1>` della pagina —
//    né il sottotitolo, né la label della CTA. Emetto segnaposto. Servono tre
//    property TEXT.
// 2) L'ICONA DELLA CTA È UN ASSET DI APPLICAZIONE. Nel kit è
//    `<img src="/assets-da/app/login/img/business-account.svg">`, non un simbolo
//    dello sprite: e infatti la versione con lo sprite è lasciata COMMENTATA
//    accanto (login.shtml righe 47-53), segno di un cambio di rotta a metà. In
//    Figma la dipendenza dichiarata è `CTA`, di libreria esterna e non
//    risolvibile. Va deciso quale delle due forme è quella buona, e nel kit va
//    rimosso il codice commentato.
// 3) `CTA` è dichiarato fra le dipendenze ma è un componente di una LIBRERIA
//    ESTERNA a questo file, senza Code Connect. Nel kit quel posto è occupato da
//    `<a class="btn btn-xs btn-default btn-link">`, cioè `button/text/on-white`
//    di questo file, che un template ce l'ha. Va sostituito.
// 4) IL SOTTOTITOLO NEL KIT CONTIENE TESTO SEGNAPOSTO in produzione ("Sed
//    adescevit ut MyPoste nunc aduviet ic ubisque registrato"): da sostituire nel
//    kit, non in Figma.
export default {
  example: figma.code`
    <div class="content" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12">
              <div class="abstract">
                <div class="abstract-heading text-center">
                  <h1>Accedi</h1>
                  ${subtitle}
                  ${cta}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-login',
  metadata: {
    nestable: true,
    props: { breakpoint, hasSubtitle, hasCta },
  },
}
