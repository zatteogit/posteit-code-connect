// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12357-2958
// source=kit_posteit_current/pages/posteit/scheda-concept-a01-elenco.shtml
// component=hero-intro
import figma from 'figma'

const instance = figma.selectedInstance

// L'INTRODUZIONE delle pagine prodotto — l'hero delle 11 pagine `scheda-concept`
// (`#content-abstract.concept-a`, core.css 8709; `.concept-b`, :8718;
// `.mode-promo`, :12939 e :12961).
//
// Il «concept» è una proprietà di QUESTA sezione e di nient'altro: nessuna
// regola `.concept-a` / `.concept-b` tocca i blocchi sotto. È la ragione per
// cui è un asse di questo componente e non una classe di pagina.
const titolo = instance.getString('Titolo')
const sottotitolo = instance.getString('Sottotitolo')

// TRE RESE COMPLETE E DIVERSE (44 e 45 regole CSS), non tre skin.
// `mode-promo` NON è di concept A: nel kit sta su `a06` (A) e su `b05` (B),
// quindi è un modificatore che si incrocia coi concept. `a-promo` è la
// combinazione che il kit rende davvero; il promo di B non ha una variante
// propria perché a xs differisce solo per l'asset.
const concept = instance.getEnum('concept', {
  a: 'concept-a',
  'a-promo': 'concept-a mode-promo',
  b: 'concept-b',
  'b-promo': 'concept-b mode-promo',
})

// LA RIPARTIZIONE DELLE COLONNE È UN ASSE, e morde SOLO a lg: a sm e md tutte
// e dodici le pagine rendono uguale. Misurato dal DOM su 12 pagine × 3
// larghezze, 36 confronti a delta 0.
//   5+7 -> default, otto pagine su dodici;
//   5+6 -> a03 e a04: cambia solo la colonna di testo, e la riga NON si chiude
//          (485+582 = 1067 su 1164, 97px vuoti). È il kit: le colonne Bootstrap
//          flottano e non devono riempire la riga;
//   6+6 -> b03 e b05, con `col-lg-6` su entrambe: 582+582+24 = 1140 = la riga.
const colonne = instance.getEnum('colonne', {
  '5+7': ['col-sm-5 col-sm-push-7', 'col-sm-7 col-sm-pull-5'],
  '5+6': ['col-sm-5 col-sm-push-7', 'col-sm-7 col-sm-pull-5 col-lg-6 col-lg-pull-5'],
  '6+6': ['col-sm-5 col-sm-push-7 col-lg-6', 'col-sm-7 col-sm-pull-5 col-lg-6'],
})
const [colImmagine, colTesto] = colonne || ['col-sm-5 col-sm-push-7', 'col-sm-7 col-sm-pull-5']

// ⚠ TRE BANDE, NON QUATTRO, E LA RAGIONE NON È IL LAYOUT. La struttura cambia
// una volta sola, a sm: sotto le colonne si impilano, sopra stanno affiancate.
// Tutto il resto che varia dentro sm-md-lg lo portano le variabili per modo.
// Resta una cosa: il `.btn.btn-responsive` è alto 36 a xs e sm, 52 da md — e
// quel valore NON si può portare con un alias su `Size`, perché **un alias su
// una property VARIANTE rende dipendente dal modo il valore di TUTTE le altre
// property di quell'istanza** (misurato: impostando `Label Text` mentre l'alias
// risolve a `xs`, a md e lg la property torna al default del set). Da qui la
// terza banda, con `Size` letterale.
// Nel markup nessuna delle bande cambia niente: tutte a stringa vuota.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Le bolle sono `.animation-objgroup`, un'animazione infinita: il booleano
// dice solo se il gruppo c'è. Nel markup sono `<span>` vuoti dentro
// `.animation-objgroup`.
const mostraBolle = instance.getBoolean('mostra-bolle')

// Il contenuto sotto il titolo è uno SLOT, non un asse: come contenuto
// costerebbe 30 varianti. Ci va un'istanza di
// `building-block-abstract-advantage`, che porta i cinque template del CMS.
// ⚠ LO SLOT E' PER VARIANTE, e fino al 03/09 le sei property si chiamavano
// TUTTE «Advantage»: Figma segnalava l'asset come non valido per «Conflicting
// property names», e il template ne leggeva una a caso. E' il debito di
// `createSlot()`, che genera un id di property nuovo a ogni chiamata — le
// varianti clonate ne hanno preso una propria.
//
// Misurato variante per variante: cinque combinazioni hanno uno slot proprio
// (xs con a-promo e b, sm con a, a-promo e b) e le altre tredici condividono
// quello originale. I nomi seguono ora la convenzione gia' usata su
// `pill-showcase` («Corpo XS Left») e `banner-campagna» («Slide Left XS»).
// ⚠ E SERVONO I VALORI GREZZI DELLE VARIANTI, non quelli gia' mappati: sopra
// `breakpoint` mappa TUTTE le bande a stringa vuota (nel markup non cambia
// nulla) e `concept` mappa a una classe CSS. Confrontare quelli darebbe sempre
// il ramo di default, cioe' lo slot sbagliato su cinque varianti su diciotto —
// e senza nessun errore.
const bandaGrezza = instance.getEnum('breakpoint', { lg: 'lg', md: 'md', sm: 'sm', xs: 'xs' })
const conceptGrezzo = instance.getEnum('concept', {
  a: 'a', 'a-promo': 'a-promo', b: 'b', 'b-promo': 'b-promo',
})
const slotAdvantage =
  bandaGrezza === 'xs' && conceptGrezzo === 'a-promo' ? 'Advantage XS A-Promo' :
  bandaGrezza === 'xs' && conceptGrezzo === 'b'       ? 'Advantage XS B' :
  bandaGrezza === 'sm' && conceptGrezzo === 'a'       ? 'Advantage SM A' :
  bandaGrezza === 'sm' && conceptGrezzo === 'a-promo' ? 'Advantage SM A-Promo' :
  bandaGrezza === 'sm' && conceptGrezzo === 'b'       ? 'Advantage SM B' :
                                                        'Advantage Default'
const advantage = instance.getSlot(slotAdvantage)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'IMMAGINE NON OCCUPA SPAZIO, ed è la parte che si sbaglia. Nel kit
//    `<picture>` è sempre `position: absolute` e `.picture-wrap` è alta **0**
//    da sm in su. In concept A la colonna è alta **1px** e la sezione ha
//    `overflow: visible` — il pallone sborda sopra e sotto; in concept B la
//    colonna è alta davvero (`min-height` 290/356), la riga è
//    `align-items: stretch` e la sezione ha `overflow: hidden`. La differenza
//    strutturale fra i due concept **non si vede guardando l'immagine: si vede
//    guardando la colonna.**
// 2) A xs L'ORDINE CAMBIA, e nessuna proprietà CSS lo dice: in A l'immagine sta
//    **sopra** il testo, in B **sotto**. Nel kit è l'ordine nel DOM — A usa
//    `push`/`pull` per invertire da sm in su. Emetto l'ordine di A.
// 3) NESSUN `alt` HA UNA PROPERTY, e nel kit vale «Lorem ipsum» su tutte e
//    undici le pagine: un segnaposto rimasto in produzione. Emetto un testo
//    sensato e segnalo il difetto al kit.
// 4) IL BREADCRUMB È UNA RIGA A SÉ dentro questa sezione (`col-sm-7 hidden-sm
//    hidden-xs`), non un componente esterno: sotto md sparisce e basta. In
//    Figma non è un asse.
// 5) IL CERCHIO CELESTE DI A È DEL COMPONENTE, NON DELL'ASSET
//    (`bg-circle-source.png`), e così la sagoma ellittica di A-promo a xs — che
//    per giunta è fatta di due pseudo-elementi **trasparenti** la cui unica
//    resa è una `box-shadow` senza sfocatura, cioè una copia solida bianca
//    spostata. Leggere i numeri dell'elemento descrive con precisione una
//    figura che non c'è.
// 6) `.mode-img-{top,middle,bottom}` (core.css 3312-3323) è un modificatore
//    dichiarato che **nessuna delle 11 pagine usa**: l'immagine è un livello
//    absolute e si sposta a mano. Non lo emetto.
// 7) IL FONDO DI CONCEPT B È EDITORIALE: `bg-color-custom-0N` sono sei
//    gradienti SVG 4096×470, uno per pagina, e `mode-light`/`mode-dark` è la
//    collection `Theme`, non un asse. Non lo emetto: lo mette chi compone.
const immagine = figma.code`
                        <div class="picture-wrap">
                          <picture>
                            <source srcset="/assets-da/publisher/img/prodotto/generic/content-abstract-01.webp" type="image/webp">
                            <img loading="lazy" src="/assets-da/publisher/img/prodotto/generic/content-abstract-01.png" alt="${titolo}">
                          </picture>
                        </div>`

const bolle = mostraBolle ? figma.code`<div class="animation-objgroup"><span></span><span></span><span></span><span></span><span></span><span></span></div>` : ''

export default {
  example: figma.code`
    <div class="content display-pop ${concept}" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-7 hidden-sm hidden-xs">
              <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
                <li class="active" aria-current="page"><span>${titolo}</span></li>
              </ol>
            </div>
          </div>
          <div class="row">
            <div class="abstract-wrap ${colImmagine}">${immagine}</div>
            <div class="abstract-wrap ${colTesto}">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1>${titolo}</h1>
                  <span class="abstract-subtitle">${sottotitolo}</span>
                </div>
              </div>
              ${advantage}
            </div>
          </div>
        </div>
      </div>
      ${bolle}
    </div>
  `,
  id: 'hero-intro',
  metadata: {
    nestable: true,
    props: { concept, colonne, breakpoint, mostraBolle },
  },
}
