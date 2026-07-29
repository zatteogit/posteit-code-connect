// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3969-30230
// source=kit_posteit_current/includes-da/header/navbar-content-default-logged.html
// component=progress-livello-profilo
import figma from 'figma'

const instance = figma.selectedInstance

// L'indicatore di completamento del profilo: il cerchio di avanzamento con
// accanto il nome dell'utente. Nel kit è l'oggetto profilo della navbar
// (navbar-content-default-logged.html righe 56-66): un `.navbar-object` che
// contiene `.icon-circle-progress` e la `.obj-label`.
//
// ATTENZIONE — varianti breakpoint.
// Il responsive non cambia il markup: è la classe `sr-xs-only sr-sm-only` sul
// nome (riga 64) a nasconderlo visivamente sotto md, lasciandolo agli screen
// reader. Entrambi i valori mappano quindi a stringa vuota — mappati TUTTI, così
// nessuno resta `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  'lg-md-sm': '',
  xs: '',
})

// Il cerchio è un figlio già mappato (`progress-bar-circle`): lo risolvo per id
// Code Connect invece di riscrivere lo `<span class="circle-progress">`.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const circle = instance.findConnectedInstance('progress-bar-circle')
let circleCode
if (circle && circle.type === 'INSTANCE') {
  circleCode = circle.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE È NELLA PAGE SBAGLIATA. Sta in "Feedback" ma nel kit è un
//    oggetto della barra di navigazione: il suo CSS vive nel blocco navbar e
//    quasi tutte le regole che lo fanno funzionare sono nella forma
//    `#content-navbar .navbar .nav>li .navbar-object …` (_base-element.scss
//    1085-1114). Fuori da quel contenitore resta solo il cerchio. Va spostato in
//    "Navigation" — insieme a `button/text/on-brand` della page Action, che ha
//    esattamente lo stesso problema.
// 2) MANCA IL NOME UTENTE. Non c'è nessuna property TEXT: emetto un segnaposto.
//    È il dato più importante del componente.
// 3) MANCA IL LIVELLO. Il componente si chiama "livello profilo" ma la
//    percentuale di completamento sta tutta dentro `progress-bar-circle`, che ha
//    quattro valori fissi (vedi il suo punto 1). Qui non c'è nulla che dica a che
//    livello si è, né un'etichetta che lo spieghi all'utente.
// 4) `<a>` O `<button>`? Nel kit l'oggetto profilo è un `<button type="button">`
//    perché apre un pannello laterale, con `aria-controls`, `aria-expanded`,
//    `aria-haspopup` e `data-menu-pnl` (righe 57-58). Nessuno di questi è
//    modellato in Figma. Emetto il `<button>` con gli attributi del kit, ma i
//    valori sono segnaposto e vanno ricuciti in integrazione.
// 5) `.obj-label` non ha nessuna regola CSS propria: è agganciata dal CSS solo
//    per posizione (`> span:nth-child(2)`). Stesso problema già documentato in
//    button-text-on-brand.figma.ts, punto 3.
export default {
  example: figma.code`<button class="navbar-object offcanvas-toggle ms-1" aria-labelledby="profilo-01" aria-controls="menu-profilo" aria-expanded="false" aria-haspopup="true" data-menu-pnl="panel-profilo-default">${circleCode}<span class="obj-label"><span id="profilo-01" class="navbar-object-login sr-xs-only sr-sm-only" title="profilo di Nome">Nome</span></span></button>`,
  id: 'progress-livello-profilo',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
