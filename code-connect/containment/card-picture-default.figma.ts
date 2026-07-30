// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2-16846
// source=kit_posteit_current/includes-da/object/cards-picture-01.html
// component=Card/picture/default
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// NOME DELLA PROPERTY — CORRETTO (vedi DIVERGENZE 4). La variante si
// chiamava `Mode` con la M maiuscola (su `Card/simple/default` è `mode`
// minuscolo); è stata rinominata `mode` in Figma, per coerenza col resto
// della famiglia.
//   default -> nessuna classe (cards-picture-01.html riga 1)
//   center  -> `mode-center`: _base-element.scss 1975-1979
//              (`.panel-cards-picture.mode-center:not(...stretch) .cards-text-heading /
//              .cards-content / .btn-container { text-align: center }`),
//              cards-picture-00.html riga 1.
// Entrambi i valori dell'enum sono mappati.
const modeClass = instance.getEnum('mode', {
  default: '',
  center: 'mode-center',
})

const panelClasses = ['panel', 'panel-cards', 'panel-cards-picture', modeClass]
  .filter(Boolean)
  .join(' ')

// L'immagine è l'istanza `.building-blocks/media/picture/image`, già mappata:
// la risolvo per id Code Connect ed eseguo il suo template, che emette
// `<picture><img ...></picture>`. Il wrapper `.cards-wrap.picture-wrap`
// (_base-element.scss 1921-1938) appartiene alla card, non al building block.
// `executeTemplate().example` è un ResultSection[]: solo interpolato, mai
// concatenato con `+` o `.join()`.
const picture = instance.findConnectedInstance('building-blocks-media-picture-image')
let pictureCode
if (picture && picture.type === 'INSTANCE') {
  pictureCode = picture.executeTemplate().example
}

// Gruppo di bottoni del footer, anch'esso già mappato. Variabile separata dalla
// picture: due figli non vanno mai uniti in un unico valore.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma / da verificare col team.
// 1) SPAZIATURA DEL FOOTER. Nel kit il contenitore dei bottoni è
//    `btn-container mt-2 clearfix` (cards-picture-01.html riga 24), mentre
//    `button-group/default` emette `btn-container clearfix`. `mt-2` è deciso
//    dalla card e un genitore non può iniettare classi nell'output di un figlio:
//    va aggiunto in integrazione (stessa nota di `card-simple-default`).
// 2) LA GRIGLIA INTERNA NON HA PROPERTY. Nel kit body e footer avvolgono il
//    contenuto in `<div class="row"><div class="col-xs-12">` (righe 12-14 e
//    21-23). È struttura fissa dell'include, non modellata in Figma: la emetto
//    così com'è nel kit.
// 3) `picture-wrap-left` / `panel-wrap-right` NON VANNO QUI. Compaiono in
//    cards-picture-center-01.html e in tutte le `cards-picture-stretch-*`, ma
//    servono solo al layout affiancato (_base-element.scss 6136-6168 e
//    7197-7222): nella card `picture/default` non stretch il kit usa i wrapper
//    semplici (cards-picture-00/01/02/03/04.html). Da notare che
//    cards-picture-center-01.html combina `mode-center` CON i wrapper -left/
//    -right: è un terzo layout ("center affiancato") che in Figma non esiste
//    come variante.
// 4) NAMING DELLA VARIANTE — CORRETTO. `Card/picture/default` usava `Mode`
//    con la maiuscola mentre `Card/simple/default` usa `mode` e
//    `Card/picture/stretch` usa `breakpoint`: è stata rinominata `mode`
//    in Figma, uniformandola al resto della famiglia.
// 5) `formato` DELL'IMMAGINE SENZA CONTROPARTE. Il figlio espone `formato`
//    (qui solo `estesa`) ma nel kit `<img>` non ha classi modificatrici — vedi
//    la nota in building-blocks-media-picture-image.figma.ts.
// 6) `src` / `alt` dell'immagine e `href` / `title` dei bottoni non hanno
//    property in Figma: restano i segnaposto dei rispettivi template figli.
export default {
  example: figma.code`<div class="${panelClasses}"><div class="cards-wrap picture-wrap">${pictureCode}</div><div class="cards-wrap panel-wrap"><div class="panel-heading"><h3 class="cards-text-heading">${heading}</h3></div><div class="panel-body"><div class="row"><div class="col-xs-12"><div class="cards-content"><p>${paragraph}</p></div></div></div></div><div class="panel-footer"><div class="row"><div class="col-xs-12">${buttonGroupCode}</div></div></div></div></div>`,
  id: 'card-picture-default',
  metadata: {
    nestable: true,
    props: { mode: modeClass },
  },
}
