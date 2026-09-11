// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2930-20443
// source=kit_posteit_current/pages/posteit/home.shtml
// component=footer
import figma from 'figma'

const instance = figma.selectedInstance

// Il footer del sito. Nel kit è un `<footer id="footer">` che contiene DUE
// blocchi `.content.content-footer` distinti (home.shtml righe 466-492):
//   .content-footer-info  -> footer-content-info.html  (logo, social, colonne
//                            di link; sotto sm le colonne diventano un accordion)
//   .content-footer-extra -> footer-content-extra.html (logo sostenibilità,
//                            copyright, preferenze cookie, back-to-top)
// L'`id="footer"` non è decorativo: è la destinazione dello skip-link in cima
// alla pagina (home.shtml riga 13).
//
// `area` dice per quale AREA DI SITO è il footer, e il kit conferma la
// distinzione: `home.shtml` (pubblica) include `footer-content-info.html` +
// `footer-content-extra.html`, mentre `vol-01.shtml` (dispositive) include
// `footer-content-main.html` + `footer-content-extra.html`. E
// `footer-content-main.html` non compare in NESSUNA pagina sotto
// `pages/posteit/`, cioè in nessuna pagina pubblica.
// Tutti i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
// ⚠ IL VALORE SI CHIAMA `privata` DALL'11/09, non più
// `privata-dispositive-VOL-preventivatori`. Qui era rimasto il nome vecchio, e
// una chiave morta non fallisce: la variante viva `privata` non era mappata e
// rendeva `undefined`. Trovato il 12/09 rigenerando lo snapshot del gate enum.
const area = instance.getEnum('area', {
  pubblica: 'pubblica',
  privata: 'privata',
  // `funnel` (11/09): il footer dei funnel dispositivi — la SOLA coda, senza il
  // marchio «Crescere sostenibili». Spostato qui da footer_milano-cortina.
  // ⚠ Senza ancora nel kit: le 54 pagine includono footer-content-extra.html col
  // marchio; il valore esiste per le tavole dei colleghi (provamatteoVOL).
  funnel: 'funnel',
})

// ATTENZIONE — varianti breakpoint.
// Il responsive del footer NON è solo CSS: sotto sm le colonne di link
// scompaiono (`hidden-sm hidden-xs` sulla riga, footer-content-info.html riga
// 67) e al loro posto compare un `.panel-group.panel-group-accordion` con le
// stesse voci. Sono due markup diversi per lo stesso contenuto — vedi DIVERGENZE
// punto 2. Tutti i valori sono comunque mappati a stringa vuota, perché la
// scelta non è esprimibile con una classe.
// Il set ha solo `xs`, `sm` e `md`: la variante `lg` NON esiste — vedi
// DIVERGENZE punto 4.
const breakpoint = instance.getEnum('breakpoint', {
  md: 'md',
  sm: 'sm',
  xs: 'xs',
})

// Le icone social sono istanze figlie ripetute di `.atoms/social-icons`, già
// mappato: le risolvo per id Code Connect — condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
const socialBar = instance.findConnectedInstance('footer-social-bar')
const socialBarCode =
  socialBar && socialBar.type === 'INSTANCE' ? socialBar.executeTemplate().example : ''

const accordion = instance.findConnectedInstance('footer-accordion')
const accordionCode =
  accordion && accordion.type === 'INSTANCE' ? accordion.executeTemplate().example : ''

const publicLinks =
  breakpoint === 'md'
    ? figma.code`
                <div class="row hidden-sm hidden-xs mt-2">
                  <div class="col-sm-4">
                    <h3 class="h6 block">Titolo colonna</h3>
                    <ul class="footer-column list-unstyled">
                      <li><a title="Voce" href="#">Voce</a></li>
                    </ul>
                  </div>
                </div>`
    : accordionCode

const LOGHI = '/assets-da/core/img/loghi'

const infoBlock = figma.code`
      <div class="content content-footer content-footer-info">
        <div class="content-wrap">
          <div class="container">
            <h2 class="sr-only">Collegamenti e informazioni di Poste Italiane</h2>
            <div class="row my-4 my-md-3">
              <div class="col-md-2">
                <div class="row mb-3 mb-sm-4 mb-md-0">
                  <div class="col-sm-12 clearfix">
                    <div class="text-xs-center text-md-left pull-sm-left pull-md-not wrap-logo pt-md-1 my-sm-2 my-md-3 me-sm-5 me-md-2">
                      <img src="${LOGHI}/logo-poste-italiane-medium.png" srcset="${LOGHI}/logo-poste-italiane-medium@2x.png 2x" alt="Poste Italiane" class="pull-sm-left pull-md-not img-responsive m-auto m-sm-0">
                    </div>
                    <div class="text-xs-center text-sm-left pull-sm-left pull-md-not social-bar-container">
                      ${socialBarCode}
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-md-10">
                ${publicLinks}
              </div>
            </div>
          </div>
        </div>
      </div>`

const extraBlock = figma.code`
      <div class="content content-footer content-footer-extra">
        <div class="content-wrap">
          <div class="container">
            <div class="row my-4">
              <div class="col-sm-4">
                <div class="text-xs-center text-md-left clearfix">
                  <a class="pull-sm-left" href="#" title="Sostenibilit&agrave;"><img loading="lazy" src="${LOGHI}/crescere-sostenibili.png" srcset="${LOGHI}/crescere-sostenibili@2x.png 2x" alt="Crescere Sostenibili"></a>
                </div>
              </div>
              <div class="col-sm-8">
                <div class="clearfix">
                  <div class="base-footer mt-3 mt-sm-0">
                    <div class="clearfix">
                      <ul class="list-unstyled pull-sm-right">
                        <li><span class="block fs-small text-xs-center text-sm-right">&copy; Poste Italiane 2025 - Partita iva : 01114601006</span></li>
                        <li><a class="block fs-small text-xs-center text-sm-right" href="#" title="Preferenze Cookie">Preferenze Cookie</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`

// Il footer dell'area privata: logo e barra social, SENZA le colonne di link
// (footer-content-main.html, avvolto da `.content-footer-main` in vol-01.shtml
// righe 312-321).
const mainBlock = figma.code`
      <div class="content content-footer content-footer-main">
        <div class="content-wrap">
          <div class="container">
            <div class="row">
              <div class="col-sm-12">
                <h2 class="sr-only">Lorem ipsum footer titulum</h2>
                <div class="row my-3 my-sm-4">
                  <div class="col-sm-12">
                    <div class="row">
                      <div class="col-sm-12 clearfix">
                        <div class="text-xs-center pull-sm-left wrap-logo mb-3 my-sm-2 me-sm-5">
                          <img loading="eager" src="${LOGHI}/logo-poste-italiane-medium.png" srcset="${LOGHI}/logo-poste-italiane-medium@2x.png 2x" alt="Poste Italiane" class="pull-sm-left">
                        </div>
                        <div class="text-xs-center text-sm-left pull-sm-left social-bar-container">
                          ${socialBarCode}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`

// LA FASCIA SUPERIORE SI PUÒ TOGLIERE, e il booleano è indipendente dall'area:
// dice se il footer ha la sua banda alta — `.content-footer-info` per la
// pubblica, `.content-footer-main` per la privata — oppure la sola coda.
// Misurato sul kit: dei 54 file, **due rendono solo la coda**,
// `posteit/banner.shtml` e `posteit-area/login/login.shtml`. Sono una pagina
// pubblica e una di accesso, cioè il taglio NON segue l'area: per questo in
// Figma è un booleano accanto ad `area` e non un suo terzo valore.
const mostraFasciaSuperiore = instance.getBoolean('show-top-band')

// Pubblica: colonne di link (info) + coda. Privata: solo logo e social (main) +
// la stessa coda, che è l'unico pezzo comune alle due aree — ed è anche l'unico
// che resta quando la fascia superiore è spenta.
const fasciaSuperiore =
  !mostraFasciaSuperiore || area === 'funnel' ? '' : area === 'privata' ? mainBlock : infoBlock

// `funnel`: la coda senza il marchio — stesso `.base-footer` di footer-content-extra.html
// (righe 10-18), senza la colonna `col-sm-4` del logo. Dichiarato: non e' un include del kit.
const extraFunnelBlock = figma.code`
      <div class="content content-footer content-footer-extra">
        <div class="content-wrap">
          <div class="container">
            <div class="row my-4">
              <div class="col-sm-12">
                <div class="base-footer">
                  <ul class="list-unstyled pull-sm-right">
                    <li><span class="block fs-small text-xs-center text-sm-right">&copy; Poste Italiane 2025 - Partita iva : 01114601006</span></li>
                    <li><a class="block fs-small text-xs-center text-sm-right" href="#" title="Preferenze Cookie">Preferenze Cookie</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`
const body = area === 'funnel' ? extraFunnelBlock : figma.code`${fasciaSuperiore}${extraBlock}`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `area` sceglie l'area di sito (`pubblica` vs `privata`),
//    e le porzioni ne discendono: `footer-content-main.html` compare nell'area privata
//    mentre `footer-content-info.html` nell'area pubblica.
// 2) SOTTO sm LE COLONNE DIVENTANO UN ACCORDION. Il kit nasconde la riga di
//    colonne con `hidden-sm hidden-xs` (footer-content-info.html riga 67) e ne
//    mostra una seconda con un `.panel-group.panel-group-accordion`. La forma
//    mobile è ora modellata da `footer-accordion`; resta nel kit la duplicazione
//    dei contenuti fra colonne desktop e item mobile.
// 3) LE COLONNE DI LINK NON HANNO PROPERTY. Né i titoli, né le voci, né il numero
//    di colonne: emetto una colonna segnaposto. È il contenuto principale del
//    footer e serve uno slot.
// 4) `dettaglio/019a-plus-m` è dichiarata fra le dipendenze come indicatore
//    dell'accordion mobile, ma nel kit il segno è uno pseudo-elemento del toggle,
//    non un'icona nel markup (vedi il punto 1 di
//    building-blocks-accordion-item.figma.ts).
// 5) `Poste Italiane` (il logo) viene da una LIBRERIA ESTERNA e non è
//    risolvibile: emetto l'`<img>` del kit.
// 6) IL BACK-TO-TOP NON È MODELLATO. Il kit chiude il footer con
//    `<button class="btn btn-cta btn-primary back-to-top">`
//    (footer-content-extra.html righe 23-27): non compare fra le dipendenze in
//    Figma. Non lo emetto.
// 7) IL BREAKPOINT `lg` NON È MODELLATO: il set espone `xs`, `sm` e `md`.
export default {
  example: figma.code`<footer id="footer">${body}</footer>`,
  id: 'footer',
  metadata: {
    nestable: true,
    props: { area, breakpoint, mostraFasciaSuperiore },
  },
}
