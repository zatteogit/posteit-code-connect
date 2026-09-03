// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11315-454
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas.html
// component=offcanvas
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
const primaryItems = instance.getSlot('Primary items')
const secondaryItems = instance.getSlot('Secondary items')
const hasIntro = instance.getBoolean('mostra-intro')
const hasSecondary = instance.getBoolean('mostra-pannello-1')
const showBack = instance.getBoolean('mostra-back')
const iconClose = instance.getBoolean('chiusura-icona')
const diskClose = instance.getBoolean('chiusura-disco')
const profileName = instance.getString('Profile name')
const profileLevel = instance.getString('Profile level')

// ⚠ `Panel ID`, `Accessible name` e `Title` NON CI SONO PIÙ come property
// (dichiarate oggi: Primary items, Secondary items, mostra-intro,
// mostra-pannello-1, mostra-back, chiusura-icona, chiusura-disco, Profile
// name, Profile level): leggerle darebbe `undefined`, cioè id e aria-label
// letteralmente "undefined". Questo guscio ne serve QUATTRO diversi nel
// kit (assistenza-side / bacheca-side / menu-profilo / siti-navigazione,
// ognuno col proprio id, `data-menu-pnl` e aria-label — v. DIVERGENZE 2),
// quindi non c'è un unico valore letterale corretto per tutti: emetto
// quello del consumatore citato in testa a questo file
// (right-side-offcanvas.html riga 1, il pannello Assistenza), che è anche
// l'unico rappresentato dallo screenshot Figma di questo componente.
const panelId = 'assistenza-side'
const accessibleName = 'lorem ipsum area assistenza'
const title = 'Assistenza'

// DIVERGENZE FIGMA/CODICE residue.
// 1) `side-offcanvas-close` E `offcanvas-panel-show` SONO STATO, non forma.
//    Il pannello nel markup nasce chiuso (`side-offcanvas-close`,
//    `aria-hidden="true"`) e il JS le scambia; il disegno mostra l'aperto. Se
//    il template emettesse lo stato del disegno emetterebbe markup che il kit
//    non ha a riposo: emetto quello del kit e lo dichiaro qui.
// 2) ID, TITOLO E NOME ACCESSIBILE ERANO PROPERTY, E SONO STATE TOLTE. Il kit
//    ne ha bisogno di quattro combinazioni distinte, una per pannello:
//      assistenza: id `assistenza-side`, pnl `assistenza-default-panel`,
//        aria-label "lorem ipsum area assistenza", titolo "Assistenza"
//        (right-side-offcanvas.html, quello emesso qui);
//      bacheca:    id `bacheca-side`, pnl `panel-bacheca-default`,
//        aria-label "lorem ipsum side bacheca" (right-side-offcanvas-bacheca.html);
//      profilo:    id `menu-profilo`, pnl `panel-profilo-default`,
//        aria-label "lorem ipsum menu profilo" (right-side-offcanvas-profilo.html);
//      siti:       id `siti-navigazione`, pnl `panel-default-sites`,
//        aria-label "Menu di navigazione siti poste lorem ipsum"
//        (left-side-offcanvas-sites.html).
//    Da notare che negli ultimi tre `data-menu-pnl` non segue il pattern
//    `${id}-default-panel` che questo template ancora emette: è
//    `panel-<nome>-default`. Finché le property non tornano, questo
//    template può emettere una sola di queste quattro combinazioni.
// 3) L'OMBRA IN FIGMA È ILLUSTRATIVA: il kit non ne ha, usa solo l'overlay.
//    Va tolta o dichiarata, altrimenti chi implementa la riproduce.
// 4) IL PANNELLO STA FUORI DAL `<main>`, prima del footer, dentro un `<aside
//    aria-labelledby>`: non è modellato qui né in `layout/page-shell`, che per
//    scelta non lo contiene (è una sovrapposizione, non un blocco del flusso).
//    Il legame lo tiene il secondo skip link, che punta a `#assistenza-side`.
export default {
  example: figma.code`
    <div id="${panelId}" class="side-offcanvas right-side-offcanvas side-offcanvas-close" role="complementary" tabindex="-1" aria-hidden="true" aria-label="${accessibleName}">
      <button type="button" class="close close-side-offcanvas${diskClose ? ' close-disk' : ''}${iconClose ? ' close-icon' : ''}" aria-controls="${panelId}" data-menu-pnl="${panelId}-default-panel">
        <span aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><use xlink:href="/assets-da/core/img/iconset/sprite.svg#009a-close-m"></use></svg></span>
        <span class="sr-only">Chiudi il pannello</span>
      </button>
      <div class="side-offcanvas-content">
        <div id="${panelId}-default-panel" class="offcanvas-panel offcanvas-panel-show">
          <div class="side-offcanvas-content-wrap">
            <div class="row">
              <div class="col-sm-12">
                ${showBack ? figma.code`<button type="button" class="back" data-menu-back><span class="sr-only">Torna indietro</span></button>` : ''}
                ${hasIntro ? figma.code`<h2 class="title-large" id="${panelId}-title">${title}</h2><p><strong>${profileName}</strong><br>${profileLevel}</p>` : ''}
                ${primaryItems}
              </div>
            </div>
          </div>
        </div>
        ${hasSecondary ? figma.code`
          <div id="${panelId}-secondary-panel" class="offcanvas-panel offcanvas-panel-hide">
            <div class="side-offcanvas-content-wrap">
              <div class="row"><div class="col-sm-12">${secondaryItems}</div></div>
            </div>
          </div>` : ''}
      </div>
    </div>
  `,
  id: 'offcanvas-default',
  metadata: {
    nestable: true,
    props: { hasIntro, hasSecondary, showBack, iconClose, diskClose },
  },
}
