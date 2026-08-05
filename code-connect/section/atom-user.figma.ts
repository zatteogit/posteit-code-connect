// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3018-16861
// source=kit_posteit_current/includes-da/header/navbar-content-default-logged.html
// component=.atom/user
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// L'oggetto profilo della navbar da loggati: nel kit è un `.navbar-object` con
// dentro il cerchio di avanzamento del profilo e il nome dell'utente
// (navbar-content-default-logged.html righe 56-66). È lo STESSO markup di
// `progress-livello-profilo` della page Feedback — vedi DIVERGENZE punto 1.
//
// `position` dice in QUALE BARRA sta l'oggetto: `top` è la barra federata,
// `main` la navbar principale. Nel kit la differenza non è una classe
// sull'oggetto ma la posizione nel DOM, dentro l'una o l'altra barra
// (navbar-content-default.html righe 8 e 29) — vedi DIVERGENZE punto 2.
// Entrambi i valori sono mappati a stringa vuota per non produrre `undefined`
// a runtime.
const positionClass = instance.getEnum('position', {
  top: '',
  main: '',
})

// `state` NON ESISTE su questo componente — le property dichiarate sono `label`
// e `position`. Il template lo leggeva lo stesso, e `getEnum` restituiva
// `undefined`: qui era innocuo perché entrambi i valori mappavano a stringa
// vuota (hover è una pseudo-classe e non ha classe nel kit), ma era una lettura
// che descriveva un componente immaginario. Rimossa il 05/08, trovata dal
// controllo `tools/check_template_props.mjs`.
const stateClass = ''

// Il cerchio di avanzamento è un figlio già mappato (`progress-bar-circle`,
// page Feedback): lo risolvo per id Code Connect invece di riscriverlo.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const circle = instance.findConnectedInstance('progress-bar-circle')
let circleCode
if (circle && circle.type === 'INSTANCE') {
  circleCode = circle.executeTemplate().example
}

// Se il cerchio non è risolvibile emetto la pastiglia bianca senza anello, che è
// la forma minima dell'oggetto profilo.
const avatar =
  circleCode || figma.code`<span class="icon icon-round icon-round-white"></span>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) È LO STESSO COMPONENTE DI `progress-livello-profilo`. Quello sta in
//    "Feedback", questo in "Section", ma nel kit sono lo stesso `.navbar-object`
//    con lo stesso cerchio e lo stesso nome utente. Uno dei due va eliminato: il
//    candidato è `progress-livello-profilo`, che è per di più nella page
//    sbagliata (vedi il suo punto 1).
// 2) `position` NON È UNA PROPERTY DI QUESTO COMPONENTE. Nel kit la posizione la
//    decide il `.navbar-wrap` che lo contiene, con `justify-content-start` o
//    `justify-content-end`: l'oggetto non sa dove si trova. La property va
//    spostata sul componente header.
// 3) MANCA IL LIVELLO DI PROFILO. Il cerchio ha `--p1`/`--p2`, ma qui non c'è
//    nessuna property che li piloti: dipendono interamente dall'istanza figlia,
//    che ha quattro valori fissi (vedi il punto 1 di
//    progress-bar-circle.figma.ts).
// 4) GLI ATTRIBUTI DEL PANNELLO SONO PER-ISTANZA: `aria-controls`,
//    `data-menu-pnl` e l'id che regge l'`aria-labelledby` non hanno property.
//    Emetto i valori del kit come segnaposto.
// 5) LE CLASSI DI VISIBILITÀ DEL NOME (`sr-xs-only sr-sm-only`, riga 64) non sono
//    modellate: sotto md il nome resta solo per gli screen reader. Le emetto come
//    nel kit.
export default {
  example: figma.code`<li><button class="navbar-object offcanvas-toggle ms-1${
    stateClass ? ' ' + stateClass : ''
  }" aria-labelledby="user-01" aria-controls="menu-profilo" aria-expanded="false" aria-haspopup="true" data-menu-pnl="panel-profilo-default">${avatar}<span class="obj-label"><span id="user-01" class="navbar-object-login sr-xs-only sr-sm-only" title="profilo di ${label}">${label}</span></span></button></li>`,
  id: 'atom-user',
  metadata: {
    nestable: true,
    props: { position: positionClass, state: stateClass },
  },
}
