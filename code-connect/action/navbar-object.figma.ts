// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9223-641
// source=kit_posteit_current/includes-da/header/navbar-content-default.html
// component=navbar-object
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')

// `Has Label` decide se l'etichetta è VISIBILE, non se esiste: nel kit i due
// oggetti della navbar hanno entrambi lo `<span class="obj-label">`, ma il menu
// mostra il testo (`sr-xs-only`, visibile sopra xs — navbar-content-default.html
// riga 19) mentre la ricerca lo tiene solo per gli screen reader (`sr-only`,
// riga 38). Un bottone sola-icona senza nome accessibile non è ammissibile,
// quindi `false` produce `sr-only` e non l'assenza dell'etichetta.
const hasLabel = instance.getBoolean('Has Label')

// hover/pressed nel kit sono pseudo-classi CSS — l'underline in hover è
// `#content-navbar .navbar .nav>li .navbar-object:hover span:nth-child(2)::after`
// (_base-element.scss 1106-1114) — quindi non hanno classe dedicata.
// Questo set NON ha `disabled` ne' `pressed`, coerentemente col kit: gli
// oggetti della navbar non hanno uno stato disabilitato, e `:active` non cambia
// nulla — lo stato `pressed` esisteva in Figma ed era VUOTO (le tre varianti
// erano identiche campo per campo), quindi e' stato ritirato il 26/08. Uno
// stato dichiarato che non rende niente e' peggio della sua assenza.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
})

// [icona] ASSE AGGIUNTO IL 02/09. Nel kit il padding della radice dipende da
// che cosa c'è dentro, perché `.navbar-object:not(:has(.icon-round))`
// (core.css:8533) porta 6/10 solo a chi NON ha il cerchio. Tre forme, tre
// combinazioni di classe sullo <span> dell'icona — e la terza aggiunge anche un
// modificatore alla RADICE, perché a xs il cerchio del menu si stringe sul
// glifo (`#content-navbar .navbar .nav > li .navbar-object-mainmenu span.icon`,
// core.css:12721, dentro max-width:767).
const iconaSpan = instance.getEnum('icona', {
  plain: 'icon',
  round: 'icon icon-round icon-round-yellow',
  'round-menu': 'icon icon-round icon-round-yellow icon-round-xs-trasparent',
})
const iconaRoot = instance.getEnum('icona', {
  plain: '',
  round: '',
  'round-menu': ' navbar-object-mainmenu',
})

const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// "on-brand" nel kit è l'oggetto della NAVBAR sul giallo di brand:
//   `.navbar-object` (_base-element.scss 1071-1079): niente bordo, sfondo
//   ereditato dalla barra, testo $color_neutral_10 in semibold, display flex.
//   `.icon.icon-round.icon-round-yellow` (righe 337 e 376): il pastiglia tonda
//   $color_secondary_95 attorno all'icona — è il cerchio giallo chiaro che si
//   vede nel componente Figma.
//   `.obj-label`: il secondo <span>, che il CSS aggancia per posizione
//   (`> span:nth-child(2)`, righe 1089-1096) e non per classe.
const labelMarkup = hasLabel
  ? figma.code`<span class="obj-label">${label}</span>`
  : figma.code`<span class="obj-label"><span class="sr-only">${label}</span></span>`

// AGGIORNAMENTO 02/09: il set aveva ZERO istanze e gli undici bottoni della
// testata erano frame grezzi. Ricomposti: ora ne ha 480 (le quattro bande di
// ogni pagina d'esempio). Il menu e' UNA istanza per tutte e quattro le bande —
// `Has Label` e' legato per alias a component/header/main/show-label-menu, il
// cerchio a component/header/menu-icon/{bg,padding-x}.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Componente `navbar-object`. Non è un bottone:
//    non è un `.btn`, non ha `Size` né `Margin`, non ha `disabled`, e le sue
//    regole CSS stanno nel blocco navbar e non in quello dei bottoni.
//    Va collocato nella sezione Navigation accanto a `header`.
//    non l'ho fatto perché è un movimento fra page che chiede di rieseguire il
//    cancello d'ordine su entrambe.
//    Nota (aggiornata il 28/08): il file e l'`id` Code Connect si chiamano ora
//    `navbar-object`, come il componente. Erano `button-text-on-brand`, e la
//    ragione scritta per non rinominarli — «romperebbe i `findConnectedInstance`
//    che lo cercano» — vale per una rinomina PARZIALE, non per una coordinata:
//    id e chiamanti sono stati rinominati nella stessa passata, con la guardia
//    «zero occorrenze del vecchio nome» e i tre gate verdi. Resta aperta l'altra
//    metà, che è indipendente dal nome: il set sta ancora nella sezione Buttons
//    della page Action e va spostato su Navigation accanto a `header`.
// 2) IL MARKUP VALE SOLO DENTRO `#content-navbar`. Quasi tutte le regole che lo
//    fanno funzionare sono nella forma
//    `#content-navbar .navbar .nav>li .navbar-object …` (righe 1085-1114): fuori
//    da quel contenitore restano solo il flex e il peso del font. Non emetto la
//    catena `#content-navbar > .navbar > ul.nav > li` perché è la pagina, non il
//    componente, ma va tenuto presente in integrazione.
// 3) IL CSS AGGANCIA I FIGLI PER POSIZIONE, non per classe: `> span:nth-child(1)`
//    è l'icona e `> span:nth-child(2)` l'etichetta. Aggiungere o riordinare uno
//    <span> rompe il layout senza che nessuna classe lo segnali. Da irrobustire
//    nel DLS.
// 4) `<a>` O `<button>`? Nel kit l'oggetto è un `<button type="button">` quando
//    apre un pannello (menu, riga 11) e un `<a href>` quando naviga (ricerca,
//    riga 33). In Figma non c'è nessuna property per distinguerli: emetto `<a>`
//    come le altre action di questa libreria. Serve una property `element`.
// 5) `.obj-label` non ha NESSUNA regola CSS propria: è un hook di markup
//    agganciato solo via `:nth-child`. Lo mantengo perché è l'idioma del kit
//    (18 occorrenze), ma non produce stile.
export default {
  example: figma.code`<a class="navbar-object${iconaRoot}" href="#"><span class="${iconaSpan}">${iconCode}</span>${labelMarkup}</a>`,
  id: 'navbar-object',
  metadata: {
    nestable: true,
    props: { state: stateClass, hasLabel, icona: iconaSpan },
  },
}
