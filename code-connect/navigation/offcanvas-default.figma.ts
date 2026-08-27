// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11315-81023
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas.html
// component=offcanvas/default
import figma from 'figma'

const instance = figma.selectedInstance

// Il pannello laterale: 548px (a mobile `calc(100vw - 24px)`), bianco, z-1041
// sopra l'`#overlay` (#1A1C1E al 50%), padding 84/24/24/48, con la chiusura
// `009a-close-m` a top 36 / right 22 (core.css 11996-12119; SPEC-NAVIGATION.md
// § 2).
//
// ⚠ IL LATO NON È UNA VARIANTE, ed è la cosa che il nome non dice. Il kit ha
// `right-side-offcanvas` (assistenza, bacheca, profilo) e la forma sinistra
// (menu dei siti): sono la **posizione** del pannello, non la sua resa — stessa
// larghezza, stesso padding, stessa chiusura. Per questo in Figma non c'è un
// asse `lato`: è una scelta di chi compone la pagina.
//
// L'asse che c'è invece cambia la testa del pannello:
//   default -> il titolo `title-large` in cima al contenuto;
//   profilo -> un blocco fisso alto 220 su #F2F8FF con nome, livello e
//              un'immagine decorativa, e il corpo che parte sotto
//              (`calc(100% - 220)`).
const header = instance.getEnum('header', {
  default: 'default',
  profilo: 'profilo',
  sites: 'sites',
  bacheca: 'bacheca',
})
const isProfilo = header === 'profilo'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL CONTENUTO NON È UNO SLOT. Le quattro forme del kit — accordion e card
//    per l'assistenza, `panel-tile` per la bacheca, il menu di navigazione per
//    i siti, `box-rack` per il profilo — sono composizioni di componenti che
//    esistono già (SPEC-NAVIGATION § 2.4-2.7). Senza uno slot, il componente
//    disegna un contenuto che nel codice va riscritto a mano ogni volta.
//    Emetto il guscio e lascio il posto vuoto.
// 2) `side-offcanvas-close` E `offcanvas-panel-show` SONO STATO, non forma.
//    Il pannello nel markup nasce chiuso (`side-offcanvas-close`,
//    `aria-hidden="true"`) e il JS le scambia; il disegno mostra l'aperto. Se
//    il template emettesse lo stato del disegno emetterebbe markup che il kit
//    non ha a riposo: emetto quello del kit e lo dichiaro qui.
// 3) IL TITOLO NON HA PROPERTY, e ha un doppio ruolo: è l'`<h2 class="title-large">`
//    visibile **e** l'`id` a cui punta l'`aria-labelledby` dell'`<aside>` che
//    lo contiene (`side-help-title`). Cambiarlo senza cambiare l'id rompe il
//    legame. Emetto segnaposto coerenti.
// 4) L'OMBRA IN FIGMA È ILLUSTRATIVA: il kit non ne ha, usa solo l'overlay.
//    Va tolta o dichiarata, altrimenti chi implementa la riproduce.
// 5) IL PANNELLO STA FUORI DAL `<main>`, prima del footer, dentro un `<aside
//    aria-labelledby>`: non è modellato qui né in `layout/page-shell`, che per
//    scelta non lo contiene (è una sovrapposizione, non un blocco del flusso).
//    Il legame lo tiene il secondo skip link, che punta a `#assistenza-side`.
export default {
  example: figma.code`
    <div id="assistenza-side" class="side-offcanvas right-side-offcanvas side-offcanvas-close" role="complementary" tabindex="-1" aria-hidden="true" aria-label="Area assistenza">
      <button type="button" class="close close-side-offcanvas" aria-controls="assistenza-side" data-menu-pnl="assistenza-default-panel">
        <span aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><use xlink:href="/assets-da/core/img/iconset/sprite.svg#009a-close-m"></use></svg></span>
        <span class="sr-only">Chiudi il pannello</span>
      </button>
      <div class="side-offcanvas-content">
        <div id="assistenza-default-panel" class="offcanvas-panel offcanvas-panel-show">
          <div class="side-offcanvas-content-wrap">
            <div class="row">
              <div class="col-sm-12">${isProfilo ? '' : figma.code`
                <h2 class="title-large" id="side-help-title">Titolo del pannello</h2>`}
                <div class="side-offcanvas-obj"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'offcanvas-default',
  metadata: {
    nestable: true,
    props: { header },
  },
}
