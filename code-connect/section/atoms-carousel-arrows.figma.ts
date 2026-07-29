// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6251-104558
// source=kit_posteit_current/includes-da/object/content-hero-double-01.html
// component=.atoms/carousel-arrows
import figma from 'figma'

const instance = figma.selectedInstance

// Le frecce di scorrimento di un carosello. ATTENZIONE — nel kit esistono in DUE
// forme completamente diverse, e solo una è markup:
//
//   a) SLICK (la forma prevalente): le frecce NON sono nell'HTML. Le genera il
//      JavaScript come `<button class="slick-prev">` con dentro uno
//      `<span class="slick-prev-icon">` la cui icona è un background-image
//      (accessible-slick/js/slick.js righe 48-55). Nel markup ci sono solo
//      contenitori VUOTI dove slick le appende: `<div class="hero-arrows"></div>`
//      (content-hero-00.html riga 8) e `<div class="campaign-arrows"></div>`
//      (pills-campaign-alfa-01.html riga 73).
//
//   b) BOOTSTRAP (un solo caso): frecce scritte a mano come `.btn.btn-cta` con
//      `data-slide`, in content-hero-double-01.html righe 107-134. È l'unica
//      forma letterale nel kit, e quella che questo template emette — vedi
//      DIVERGENZE punto 1.
//
// `active` dice quale delle due frecce è attiva. Nella forma Bootstrap non c'è
// nessuna classe di disabilitazione (in slick sarebbe `.slick-disabled`) — vedi
// DIVERGENZE punto 2. Tutti e tre i valori sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
const active = instance.getEnum('active', {
  previous: 'previous',
  next: 'next',
  both: 'both',
})

// Le due icone sono istanze dello sprite già mappate: le risolvo per id Code
// Connect invece di riscrivere gli <svg>. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo
// è su `type === 'INSTANCE'`.
const backIcon = instance.findConnectedInstance('icon-001a-arrow-back-m')
let backIconCode
if (backIcon && backIcon.type === 'INSTANCE') {
  backIconCode = backIcon.executeTemplate().example
}

const forwardIcon = instance.findConnectedInstance('icon-001b-arrow-forward-m')
let forwardIconCode
if (forwardIcon && forwardIcon.type === 'INSTANCE') {
  forwardIconCode = forwardIcon.executeTemplate().example
}

const prevArrow =
  active === 'next'
    ? ''
    : figma.code`<a href="#carousel-01" class="btn btn-xs btn-cta btn-primary m-0" data-slide="prev"><span class="icon">${backIconCode}</span><span class="sr-only">Slide precedente</span></a>`

const nextArrow =
  active === 'previous'
    ? ''
    : figma.code`<a href="#carousel-01" class="btn btn-xs btn-cta btn-primary m-0" data-slide="next"><span class="icon">${forwardIconCode}</span><span class="sr-only">Slide successiva</span></a>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT LE FRECCE DI SLICK NON SI SCRIVONO. Su tutti i caroselli slick —
//    l'hero di homepage, i banner campagna, i caroselli di servizi — le frecce
//    sono generate dal JS e stilate con background-image
//    (`001a-arrow-back-m-primary33.svg` e sorelle,
//    accessible-slick-theme.scss 314-336): non sono componenti che si compongono
//    in pagina. Emetto la forma BOOTSTRAP, l'unica scritta a mano nel kit, ma va
//    chiarito quale delle due il componente Figma rappresenta. Se rappresenta
//    quelle di slick, il template corretto sarebbe stringa vuota — come per
//    `.atom/tab/line` e `progress-bar/divider`.
// 2) LO STATO DISABILITATO NON È MODELLATO. `active` dice quale freccia è
//    attiva, ma nel kit la freccia inattiva non sparisce: slick le mette
//    `.slick-disabled`, che le sbiadisce (`opacity: 0.33`,
//    accessible-slick-theme.scss 328-336). Emettere l'assenza è diverso da
//    emettere la disabilitazione — e nella forma Bootstrap non c'è nemmeno la
//    classe. Serve una property `disabled` per ciascuna freccia.
// 3) LE ICONE IN FIGMA SONO DELLO SPRITE, NEL CSS DI SLICK SONO FILE AUTONOMI.
//    `base/001a-arrow-back-m` esiste come istanza in Figma, ma slick usa
//    `/assets-da/core/img/iconset/001a-arrow-back-m-primary33.svg` come
//    background — con tre varianti di colore per default, hover e disabled. È lo
//    stesso disallineamento fra sprite e file singoli già visto su
//    `.atom/input/state`.
// 4) L'`href` DEL CAROSELLO È PER-ISTANZA. Nella forma Bootstrap le frecce
//    puntano all'id del carosello (`#carousel-hero-double`): senza quello non
//    controllano nulla. Non c'è property in Figma: emetto un segnaposto.
export default {
  example: figma.code`<div class="carousel-control-wrap"><div class="container"><div class="btn-container m-0 clearfix">${prevArrow}${nextArrow}</div></div></div>`,
  id: 'atoms-carousel-arrows',
  metadata: {
    nestable: true,
    props: { active },
  },
}
