// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11315-454
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas.html
// component=offcanvas
import figma from 'figma'

const instance = figma.selectedInstance

// Il pannello laterale: 548px (a xs 100vw), bianco, z-1041 sopra l'`#overlay`
// (#1A1C1E al 50%), padding 84/24/24/48 e 60/0/24/24 a xs, con la chiusura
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
const hasIntro = instance.getBoolean('show-intro')
const hasSecondary = instance.getBoolean('show-panel-1')
const showBack = instance.getBoolean('show-back')
const diskClose = instance.getBoolean('close-disc')
const profileName = instance.getString('Profile name')
const profileLevel = instance.getString('Profile level')

// ⚠ `close-icon` NON si legge più. I due booleani in Figma esistono perché il
// motore non sa legare un nodo alla NEGAZIONE di un booleano; nel MARKUP la
// differenza è una sola classe sullo `<span>` interno — `icon icon-round
// icon-round-white` per il disco da 32 (profilo e bacheca), niente per la X
// nuda da 24 (assistenza e sites). Le classi `close-disk` / `close-icon` che
// questo template emetteva prima non esistono in nessun foglio del kit.

// ⚠ `Panel ID`, `Accessible name` e `Title` NON CI SONO come property, e le
// quattro forme del kit ne vogliono quattro combinazioni distinte. Finché non
// tornano, il template le deriva dall'unico segnale che ha: la BANDA INTRO
// esiste nel kit su un pannello solo (profilo, 14 pagine), quindi `show-intro`
// discrimina profilo da tutti gli altri. Per gli altri tre emetto la
// combinazione del consumatore citato in testa (assistenza), che è anche
// quella dello screenshot Figma di questo componente.
const panelId = hasIntro ? 'menu-profilo' : 'assistenza-side'
const panelDefault = hasIntro ? 'panel-profilo-default' : 'assistenza-default-panel'
const accessibleName = hasIntro ? 'lorem ipsum menu profilo' : 'lorem ipsum area assistenza'
const closeLabel = hasIntro ? 'Chiudi lorem ipsum profilo' : "Chiudi la barra dell'assistenza"

// DIVERGENZE FIGMA/CODICE residue.
// 1) `side-offcanvas-close` E `offcanvas-panel-show` SONO STATO, non forma.
//    Il pannello nel markup nasce chiuso (`side-offcanvas-close`,
//    `aria-hidden="true"`) e il JS le scambia; il disegno mostra l'aperto. Se
//    il template emettesse lo stato del disegno emetterebbe markup che il kit
//    non ha a riposo: emetto quello del kit e lo dichiaro qui.
// 2) `data-menu-pnl` NON segue un pattern unico: è `assistenza-default-panel`
//    per assistenza e `panel-<nome>-default` per gli altri tre. Sopra sono
//    scritti verbatim, non composti.
// 3) L'OMBRA IN FIGMA È ILLUSTRATIVA: il kit non ne ha, usa solo l'overlay.
// 4) IL PANNELLO STA FUORI DAL `<main>`, prima del footer, dentro un `<aside
//    aria-labelledby>`: non è modellato qui né in `layout/page-shell`, che per
//    scelta non lo contiene (è una sovrapposizione, non un blocco del flusso).
//    Il legame lo tiene il secondo skip link, che punta a `#assistenza-side`.
export default {
  example: figma.code`
    <div id="${panelId}" class="side-offcanvas right-side-offcanvas side-offcanvas-close" role="complementary" tabindex="-1" aria-hidden="true" aria-label="${accessibleName}">
      <button type="button" class="close close-side-offcanvas" aria-controls="${panelId}" data-menu-pnl="${panelDefault}">
        <span aria-hidden="true"${diskClose ? ' class="icon icon-round icon-round-white"' : ''}><svg viewBox="0 0 24 24" focusable="false"><use xlink:href="/assets-da/core/img/iconset/sprite.svg#009a-close-m"></use></svg></span>
        <span class="sr-only">${closeLabel}</span>
      </button>
      ${hasIntro ? figma.code`
        <div class="side-offcanvas-content side-offcanvas-content-fixed" style="background-image: url(/assets-da/core/img/bg/bg-sidebar-profilo@2x.png);">
          <div class="side-offcanvas-content-wrap">
            <div class="row">
              <div class="col-xs-9">
                <div class="side-offcanvas-obj side-offcanvas-obj-intro">
                  <span class="fs-small mb-2">La tua area personale</span>
                  <h2 class="title-large mb-2 mb-sm-3" id="side-profile-title">${profileName}</h2>
                  <span class="block">Il tuo profilo &egrave; di</span>
                  <span class="block mb-3"><strong>${profileLevel}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>` : ''}
      <div class="side-offcanvas-content">
        <div id="${panelDefault}" class="offcanvas-panel offcanvas-panel-show">
          <div class="side-offcanvas-content-wrap">
            <div class="row">
              <div class="col-sm-12">
                ${showBack ? figma.code`<button type="button" class="back" data-menu-back><span class="sr-only">Torna indietro</span></button>` : ''}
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
    props: { hasIntro, hasSecondary, showBack, diskClose },
  },
}
