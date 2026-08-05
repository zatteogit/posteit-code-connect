// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2882-34954
// source=kit_posteit_current/pages/posteit/home.shtml
// component=Homepage
import figma from 'figma'

const instance = figma.selectedInstance

// La homepage pubblica. Vedi `README.md` in questa cartella per lo scheletro
// comune a tutte le pagine e per il motivo per cui quasi nessuna dipendenza è
// risolvibile.
//
// Nel kit la homepage ha quattro blocchi dentro `<main>` (home.shtml righe
// 54-452): `#content-abstract-hero` (il carosello hero), poi `#content-main` con
// i servizi in evidenza, le card e le notizie.
//
// ATTENZIONE — varianti breakpoint.
// Una pagina non ha un markup per breakpoint: il responsive è tutto nelle
// colonne e nelle media query dei componenti che la compongono. Tutti i valori
// mappano quindi a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Risolvo per id Code Connect i soli figli che questo file ha mappato.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
function child(id: string) {
  const node = instance.findConnectedInstance(id)
  if (node && node.type === 'INSTANCE') {
    return node.executeTemplate().example
  }
  return ''
}

const header = child('header')
const hero = child('hero-homepage')
const heroControls = child('atoms-carousel-b')
const services = child('carousel-servizi')
const banner = child('banner-campagna')
const footer = child('footer')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) VENTINOVE DIPENDENZE, LA MAGGIOR PARTE DA LIBRERIE ESTERNE. Di queste
//    risolvo `header` (la famiglia unica, ex `header/pubblica`), `hero-homepage`, `carousel-servizi`,
//    `banner-campagna`, `.atoms/carousel-b` e `Footer`. Tutte le altre —
//    `pattern/hero/homepage`, `pattern/homepage/in-primo-piano/3-card`,
//    `pattern/homepage/1-row-2-cards`, `pattern/homepage/notizie`,
//    `card-trendy/*`, `card/bg/lg/*`, `atoms/carousel-dots`, `news` — vengono da
//    altri file Figma e non sono mappabili da qui.
// 2) LO STESSO COMPONENTE È DICHIARATO DUE VOLTE, CON DUE NOMI. `Footer` e
//    `footer` compaiono entrambi nell'elenco delle dipendenze, così come
//    `banner-campaign-alfa/left/lg` e `banner-campagna`, e `card/bg` insieme a
//    `card/bg/lg/default` e `card/bg/lg/flush`. Sono istanze dello stesso
//    elemento prese da file diversi: è il sintomo più chiaro del doppione fra
//    questa libreria e quelle esterne.
// 3) `card-trendy/trendy/{lg,md,sm,xs}/dark` SONO QUATTRO COMPONENTI PER UN
//    BREAKPOINT. Nel kit `.panel-cards-trendy` è un solo componente con media
//    query: la taglia non è una variante, tantomeno un componente separato. Sono
//    già mappati in questo file come `card/trendy/single` e `card/trendy/stretch`.
// 4) IL CAROSELLO HERO NON HA UN CONTENITORE. `hero-homepage` è il pannello e
//    `.atoms/carousel-b` sono i controlli, ma `.hero-h-scroll` che li lega non è
//    modellato — vedi il punto 1 di hero-homepage.figma.ts. Li emetto entrambi
//    dentro `#content-abstract-hero`, che è dove il kit li mette.
// 5) GLI SKIP LINK, `tabindex="-1"` SUL `<main>` E GLI `<aside>` OFFCANVAS non
//    sono modellati in nessun componente — vedi `README.md`. Li emetto perché
//    senza, la pagina non è navigabile da tastiera.
export default {
  example: figma.code`
    <body id="homepage" class="no-js">
      <nav id="skiplink" aria-label="Navigazione di pagina">
        <ul>
          <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
          <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
        </ul>
      </nav>
      ${header}
      <main id="accessibility-anchor" tabindex="-1">
        <div class="content display-pop content-multiwrap" id="content-abstract-hero">
          <div class="hero-h-scroll">${hero}</div>
          ${heroControls}
        </div>
        <div class="content display-pop content-multiwrap content-multiwrap-pattern pattern-02 mosaic-content" id="content-main">
          <div class="content-wrap">
            <div class="container">${services}</div>
          </div>
          <div class="content-wrap">
            <div class="container">${banner}</div>
          </div>
        </div>
      </main>
      ${footer}
    </body>
  `,
  id: 'page-homepage',
  metadata: {
    nestable: false,
    props: { breakpoint },
  },
}
