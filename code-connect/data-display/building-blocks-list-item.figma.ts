// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10725-95
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=.building-blocks/list/item
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const meta = instance.getString('meta')
const showMeta = instance.getBoolean('show-meta')

// `family` seleziona la famiglia di lista del DLS. Tutti e SETTE i valori del
// set sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
// ATTENZIONE: nel kit la classe di famiglia sta sull'<ul>, non sul <li> — vedi
// DIVERGENZE punto 1. Qui la uso solo per scegliere la FORMA del <li>, che è
// l'unica cosa che cambia davvero nel markup dell'item:
//   check        -> `.list-check li`        (_base-element.scss 3471): testo nudo,
//                   spunta disegnata da ::before/::after.
//   arrow        -> `.list-arrow li a`      (_base-element.scss 3544): link,
//                   freccia da ::before.
//   file         -> `.list-file li a`       (_base-element.scss 3738): link con
//                   background-image, più il modificatore di tipo sul <li>.
//   bordered     -> `.list-bordered li`     (_base-element.scss 3367): testo nudo,
//                   il filetto è un border-top.
//   icon         -> `.list-icon li`         (_base-element.scss 3405): il <li>
//                   porta un background-image inline.
//   inline       -> `.list-inline-basic li` (_base-element.scss 3429): testo nudo.
//   applfunction -> `.list-applfunction li a` (_base-element.scss 3460): il <li>
//                   contiene un bottone.
// `arrow-large` e `arrow-bordered` sono due MODIFICATORI di `arrow`, non due
// famiglie nuove: nel kit non compaiono mai da soli, sempre in coppia con
// `.list-arrow` (`class="list-arrow list-arrow-large"`, 6 occorrenze;
// `class="list-arrow list-bordered"`, 1). `.list-arrow-large` ingrandisce il
// bollino e allarga il rientro (core.css 10931-10951: `background-size: 1.5rem`,
// `padding: .25rem 0 .25rem 1.875rem` sul <li>), `.list-bordered` aggiunge il
// filetto. Entrambe le regole cadono sul <li>, ma la CLASSE sta sull'<ul>:
// per l'item la forma del markup resta quella di `arrow`, cioè il <li> con
// dentro un <a>. Li mappo con un valore proprio — non su `'arrow'` — così
// metadata.props non perde quale delle tre rese è stata scelta.
const family = instance.getEnum('family', {
  check: 'check',
  arrow: 'arrow',
  'arrow-large': 'arrow-large',
  'arrow-bordered': 'arrow-bordered',
  file: 'file',
  bordered: 'bordered',
  icon: 'icon',
  inline: 'inline',
  applfunction: 'applfunction',
})

// Nessuno dei quattro stati ha una classe sull'item — vedi DIVERGENZE punto 2.
// Sono mappati tutti e quattro a stringa vuota per non produrre `undefined`.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
  first: '',
  rest: '',
})

// `tone` distingue link colorati (primary) da link neri (neutral) ed è la classe
// `list-black` — che però sta sull'<ul>. Vedi DIVERGENZE punto 3.
const tone = instance.getEnum('tone', {
  neutral: 'neutral',
  primary: 'primary',
})

// `link` dice se il <li> avvolge il proprio contenuto in un <a>. Nel kit è un
// caso reale e documentato: `.list-check li` contiene una voce-link in
// includes-da/object/pills-light-description.html (riga 6) e in
// pages/posteit-area/form-generic/vol-01.shtml. Non è una property del CSS —
// è la forma del markup, che il DLS lascia libera.
//
// Esiste solo per le famiglie che senza di essa emettono un <li> di solo testo:
// `arrow`, `file` e `applfunction` producono già un <a> (o un bottone) per conto
// loro, quindi lì l'asse è dichiarato ma inerte. Delle altre, solo `check` ha
// riscontro nel kit — cercate `<li><a` dentro `list-bordered`, `list-inline-basic`
// e `list-icon`: zero occorrenze. Per questo in Figma la variante `link=yes`
// esiste per la sola `family=check`.
const isLink = instance.getEnum('link', {
  no: false,
  yes: true,
})

// Nella famiglia `icon` il kit NON usa lo sprite <svg> ma un background-image
// inline sul <li> che punta al singolo .svg dell'iconset
// (right-side-offcanvas-profilo.html righe 57, 63 e 69). Mappo quindi i tre
// valori della variante ai nomi file corrispondenti, senza risolvere l'istanza
// icona di Figma: emetterla come <svg> sarebbe markup inesistente nel kit.
// Tutti i valori sono mappati. Vedi DIVERGENZE punto 5.
//
// `none` è il valore per le famiglie che un'icona non ce l'hanno. Esiste perché
// Figma non ammette property condizionali: `icon` non può comparire solo quando
// `family=icon`, e finché non compariva su tutte le varianti l'intero component
// set era in stato di errore. Mappa a stringa vuota, e il `background-image` non
// viene emesso.
// IL GLIFO ARRIVA DALLA PROPERTY, E IL NOME DEL FILE SI DERIVA DAL LEGAME.
// Storia, perché la forma di questo blocco è la conclusione: fino al 05/08 qui
// c'era un `getEnum('icon', …)` su una property che NON ESISTEVA — restituiva
// `undefined` e l'emissione finiva con `background-image: url(…/undefined.svg)`,
// markup rotto e non incompleto. Trovato dal controllo
// `tools/check_template_props.mjs`.
//
// La property è stata aggiunta come INSTANCE_SWAP `Icon Type`, e agganciata
// alla SOLA variante `family=icon`: nelle altre famiglie il glifo non è
// contenuto ma semantica della famiglia (`check` porta il segno di spunta,
// `arrow` la freccia, `file` il documento), e lasciarlo scambiare sarebbe stato
// un parametro che invita a sbagliare.
//
// Il kit qui NON usa lo sprite: mette un `<li style="background-image:
// url(/assets-da/core/img/iconset/<nome>.svg)">`, cioè un file separato il cui
// nome coincide con l'id dell'icona. Misurato il 05/08: nel kit i glifi sono
// TRE — `064a-sim-card-m`, `066a-credit-card-m`, `070a-local-shipping-2-m`,
// quattro occorrenze ciascuno, in `right-side-offcanvas-profilo.html` e nelle
// pagine `form-generic` — cioè esattamente i tre che il vecchio enum elencava:
// i valori erano giusti, mancava la property.
// Il nome si ricava dal `codeConnectId()` dell'istanza scambiata (`icon-<id>`)
// invece di essere riscritto qui: così una rinomina dell'icona non lascia
// dietro una stringa morta.
const ICONSET = '/assets-da/core/img/iconset'
const iconSwap = instance.getInstanceSwap('Icon Type')
let iconFile = ''
if (iconSwap && iconSwap.type === 'INSTANCE') {
  const ccId = iconSwap.codeConnectId()
  if (ccId && ccId.indexOf('icon-') === 0) iconFile = ccId.slice(5)
}

// La famiglia `applfunction` contiene un bottone. Lo risolvo per id Code Connect
// invece che per nome layer, così il template non si rompe se in Figma il layer
// viene rinominato (in Figma si chiama "Scarica"). `findConnectedInstance`
// torna un ErrorHandle truthy in caso di fallimento, non `null`: per questo il
// controllo è su `type === 'INSTANCE'` e non sulla sola verità del valore.
const button = instance.findConnectedInstance('button-default-on-light')
let buttonCode
if (button && button.type === 'INSTANCE') {
  buttonCode = button.executeTemplate().example
}

// Il `meta` ha due rese diverse a seconda della famiglia:
//   file -> <span class="block note fs-extrasmall"> dentro l'<a>
//           (pills-light-genericform-list.html righe 20-21)
//   icon -> <p class="form-control-static text-break"> dentro il .form-group
//           (right-side-offcanvas-profilo.html riga 60)
// Nelle altre famiglie il kit non ha nessun testo secondario.
const fileMeta = showMeta ? figma.code`<span class="block note fs-extrasmall">${meta}</span>` : ''
const iconMeta = showMeta ? figma.code`<p class="form-control-static text-break">${meta}</p>` : ''

// Default = check / bordered / inline: tutte e tre nel kit sono un <li> di solo
// testo, la differenza la fa la classe dell'<ul>. Con `link=yes` il contenuto
// viene avvolto in un <a>, che è la seconda forma che il kit usa per `list-check`.
let example = isLink
  ? figma.code`<li><a href="#" title="${label}">${label}</a></li>`
  : figma.code`<li>${label}</li>`

if (family === 'arrow' || family === 'arrow-large' || family === 'arrow-bordered') {
  example = figma.code`<li><a href="#" title="${label}">${label}</a></li>`
} else if (family === 'file') {
  example = figma.code`<li class="list-file-pdf"><a href="#" title="${label}">${label}${fileMeta}</a></li>`
} else if (family === 'icon') {
  example = figma.code`<li style="background-image: url(${ICONSET}/${iconFile}.svg);"><div class="form-group p-0 m-0"><span class="label-like stable">${label}</span>${iconMeta}</div></li>`
} else if (family === 'applfunction') {
  example = figma.code`<li><span class="applfunction">${buttonCode}</span></li>`
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `family` NON è una property dell'item. Nel kit TUTTE le classi di famiglia
//    (`list-check`, `list-arrow`, `list-file`, `list-bordered`, `list-icon`,
//    `list-inline-basic`, `list-applfunction`) stanno sull'<ul>, mai sul <li>
//    (_base-element.scss 3367, 3391, 3447, 3467, 3520, 3724 — tutti i selettori
//    sono nella forma `.list-X li`). L'item da solo non può dichiarare la
//    propria famiglia: la eredita dal contenitore, che è `List/Default`
//    (list-default.figma.ts) e porta già `family` sull'<ul>. Poiché `family`
//    esiste su ENTRAMBI, i due valori vanno tenuti allineati a mano: va tolta da
//    qui, lasciando all'item solo label/meta e la forma del <li>. Fuori dall'<ul>
//    corretto il markup emesso qui non ha resa.
// 2) `state` non ha nessuna controparte nel markup, per tutti e quattro i valori:
//    - `hover` è la pseudo-classe `.list-file li a:hover` / `.list-arrow li a:hover`
//      (_base-element.scss 3749, 3548);
//    - `first` / `rest` sono la posizione nella lista, resa da
//      `.list-bordered li:first-child` (_base-element.scss 3376).
//    Tutti mappati a stringa vuota: utili in Figma per documentare, inerti nel
//    codice. La variante andrebbe eliminata o marcata come documentativa.
// 3) `tone` non è esprimibile sull'item: nel kit il tono neutro è `list-black`
//    sull'<ul> (`.list-file.list-black li a` — _base-element.scss 3755), che
//    cambia anche l'icona di sfondo (076a-description-m.svg invece della
//    variante -primary33). Anche questa property va spostata sul contenitore.
//    Il valore resta esposto in metadata.props ma non produce markup.
// 4) La famiglia `file` ha nel kit tre modificatori sul <li>
//    (`list-file-pdf`, `list-file-doc`, `list-file-excel`) che in Figma non hanno
//    property: emetto `list-file-pdf` come default. Da notare che oggi i tre
//    modificatori sono VISIVAMENTE IDENTICI — puntano tutti allo stesso
//    background-image `076a-description-m-primary33.svg` (_base-element.scss
//    3767, 3783, 3799): o si differenziano le icone nel CSS, o si collassano in
//    una sola classe. Servirebbe comunque una property `file-type` in Figma.
// 5) Nella famiglia `icon` i tre valori della variante non corrispondono alle
//    icone agganciate in Figma: `icon=card` punta a `dettaglio/038a-call-m` (una
//    cornetta) e `icon=shipping` a `dettaglio/062a-my-location-m` (un segnaposto).
//    Ho mappato sui file che il kit usa davvero e che corrispondono ai NOMI delle
//    varianti (064a-sim-card-m, 066a-credit-card-m, 070a-local-shipping-2-m,
//    right-side-offcanvas-profilo.html 57/63/69). Le istanze icona in Figma vanno
//    corrette. In più la lista di icone disponibili è chiusa a tre valori: nel kit
//    è un URL libero, quindi l'ideale sarebbe una property INSTANCE_SWAP.
// 6) Nella famiglia `applfunction` il markup del kit avvolge il bottone in
//    <span class="applfunction applfunction-download"> (cerca-spedizioni.shtml
//    riga 252). Il modificatore (-print / -download / -share) non ha property in
//    Figma, quindi emetto la sola classe base `applfunction`. Nota: `.applfunction`
//    non ha NESSUNA regola CSS nel DLS — è un hook di markup legacy. Inoltre in
//    Figma il bottone è Type=secondary (`btn-secondary`) mentre nel kit è
//    `btn btn-xs btn-default`: da allineare lato Figma.
// 7) Il link in linea nel testo — `Disponibile anche con <a>Prova di consegna</a>
//    e in <a>Contrassegno</a>` (pills-light-description.html riga 14) — NON è
//    esprimibile. `link` copre la sola voce-intera-link. Per il link in linea
//    servirebbe uno slot al posto di `label`, che però l'API non permette di
//    combinare con una property TEXT: `Cannot set component property references
//    on slot sublayer`. Lacuna nota, non dimenticanza.
export default {
  example,
  id: 'building-blocks-list-item',
  metadata: {
    nestable: true,
    props: { family, state: stateClass, tone, icon: iconFile, link: isLink },
  },
}
