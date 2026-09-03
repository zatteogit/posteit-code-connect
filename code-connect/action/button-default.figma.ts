// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-59572
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-solid
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// .btn-xs esiste nel DLS (riga 2578); la size "default" non porta classe.
const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

const typeClass = instance.getEnum('Type', {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
})

// hover/pressed nel kit sono pseudo-classi CSS (:hover / :active), non hanno
// una classe dedicata: mappano a stringa vuota. Solo disabled ha `.disabled`.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
})

const hasIcon = instance.getBoolean('Has Icon')
const icon = hasIcon ? instance.getInstanceSwap('Icon Type') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// DUE MODIFICATORI CHE AGISCONO SUL CONTENITORE, NON SUL BOTTONE — e per
// questo sono property NON VISIVE, come `Is Link`, invece che assi variante.
//
// `btn-xs-expand` (`core.css:13477`, dentro `@media (max-width:767)`) mette
// `width: 100%`: misurato a 375·414·600·767 il bottone vale **sempre il
// contenitore**, e da 768 torna alla larghezza naturale. In Figma una variante
// non può dire «FILL solo sotto 768» — la sizing mode non si lega a un modo —
// quindi il pieno lo dichiara chi compone, mettendo l'istanza a FILL nelle
// board xs, e questa property serve a **emettere la classe**.
// Nel kit: 14 occorrenze di produzione su 8 file, 13 delle quali su `button`.
//
// ⚠ LA PROPERTY ERA SPARITA DAL SET, ed è stata rimessa il 14/08. Il set
// dichiarava `Label Text`, `Has Icon`, `Icon Type`, `Is Link`, `Truncate
// Label`, `Focus Ring`, `Size`, `Type`, `State`: il gemello `Truncate Label`
// era sopravvissuto, questa no. Leggerla restituiva `undefined`, cioè un
// valore falso — la classe `btn-xs-expand` non veniva emessa MAI, e il difetto
// non si vedeva perché il markup restava valido, semplicemente senza il pieno
// a xs. È lo stesso silenzio del `getEnum('state', …)` della testata (05/08),
// con la differenza che qui il ramo perso non è mezzo componente ma un
// modificatore, e che nessuno dei due gate di allora lo vedeva: `parse` guarda
// la forma del file, `tsc` tratta i nomi di property come stringhe.
// ⚠ E IL 27/08 HA CAMBIATO TIPO: da BOOLEAN a **asse VARIANTE**, perché una
// BOOLEAN di componente pilota `visible`, `characters` e `mainComponent` — non
// `layoutSizingHorizontal`. Per una differenza di SIZING l'unico portatore che
// Figma offre è la variante, e le 16 varianti sono diventate 32 (il `wrap` è
// `HUG` sulle `false` e `FILL` sulle `true`). Chi l'aveva dichiarata BOOLEAN
// aveva individuato il fatto del kit e scelto il carrier che non poteva
// portarlo: l'orfana era la diagnosi, non il difetto.
// Per il template cambia solo il metodo — `getBoolean` su un asse variante
// restituisce `undefined`, cioè di nuovo la classe mai emessa.
const fullWidthAtXs = instance.getEnum('Full Width At Xs', {
  false: false,
  true: true,
})

// `btn-ellipsis` (`core.css:9990`) è `max-width: 100%` + `overflow: hidden` +
// `text-overflow: ellipsis`. Misurato in un contenitore da 200px: senza la
// classe il bottone esce a 325,75; con la classe si ferma a 200 e tronca.
// Anche qui l'effetto è un rapporto col contenitore, e in Figma si ottiene
// mettendo l'istanza a FILL e il TEXT a troncamento: la property emette la
// classe. Nel kit: 7 occorrenze di produzione, tutte `btn-ellipsis btn-secondary`
// su `assistenza-home.shtml`.
//
// ⚠ `Truncate Label` È SPARITA DI NUOVO dal set (dichiarate oggi: Label Text,
// Has Icon, Icon Type, Focus Ring, Is Link, Size, Type, State, Full Width At
// Xs — non c'è). È già successo una volta (v. sopra, 14/08): leggerla oggi
// darebbe sempre `undefined`, cioè la stessa classe mai emessa in silenzio.
// Non è un caso "sempre/mai": nel kit la classe c'è solo su 7 bottoni di una
// pagina sola, contro la maggioranza che non tronca — quindi tolgo la
// lettura ed emetto il caso più frequente (nessun troncamento), in attesa
// che la property torni. Non è un valore inventato: è il caso che il kit
// mostra ovunque tranne in quei 7 bottoni, dichiarati qui come residuo.

// Ordine classi allineato al markup del kit: btn, size, state, type
// (es. "btn btn-xs btn-primary", "btn disabled btn-primary").
const classes = ['btn', sizeClass, stateClass, typeClass, fullWidthAtXs ? 'btn-xs-expand' : '']
  .filter(Boolean)
  .join(' ')

// QUESTA FAMIGLIA COPRE ANCHE IL TEMA SCURO, dal 05/08: il gemello
// `button/default/on-dark` è stato **ritirato** e le sue istanze migrate qui col
// modo `Theme=dark` sull'istanza. Non c'è niente da emettere di diverso, ed è il
// punto: nel kit il tema scuro è un CONTESTO, non una variante del bottone. Le
// regole sono tutte nella forma `.mode-dark .btn-*` (`core.css:10069-10085` per i
// fondi, `:10121` per il fill degli svg, `:10260-10275` per hover e active), e
// `.mode-dark` sta sulla SEZIONE che contiene il bottone — nel kit su
// `.content-wrap`, `.content`, `.panel-cards-trendy`, `.main-pills` — mai sul
// bottone stesso. Un wrapper `.mode-dark` per singolo bottone sarebbe markup che
// non sta in nessuna pagina, quindi non lo invento: il tema lo dichiara il
// contenitore, e in Figma lo dichiara il modo.
//
// Il ritiro è stato possibile solo dopo una correzione: `on-light` legava il
// fondo del secondary a `Theme:surface`, che a dark vale #000000, mentre il kit
// rende trasparente (enabled) e #FFFFFF (disabled). Misurato dal DOM sulla
// vetrina scura e corretto con due token di ruolo. **Prima di eliminare un
// duplicato, chiedi quale dei due è giusto.**

// [Focus Ring] Property BOOLEAN (default false): accende l'anello di focus,
// `outline: 3px solid #E47701` con offset 0 (`core.css:1380-1392`, ripetuta a
// `:1428` per `:focus-visible`; `:1405` la spegne col mouse). Non emette nessuna
// classe — `:focus` è una pseudo-classe — quindi si comporta come `hover` e
// `pressed` nella mappa di `State`.
//
// ⚠ REGOLA DI COMPOSIZIONE, MISURATA — E NON VALE PER TUTTE LE FAMIGLIE.
// Su QUESTA famiglia (`.btn-primary` / `.btn-secondary`) `:focus` NON è solo
// l'anello: `.btn-primary:hover` e `.btn-primary:focus` **condividono la stessa
// dichiarazione** (`core.css:10126-10130`), quindi a fuoco il bottone rende i
// colori dell'HOVER più l'anello — misurato ogni elemento da solo, `btn-primary`
// passa da #0047BB a #4270E4 su fondo e bordo, `btn-secondary` diventa pieno
// #4270E4 con etichetta bianca. La combinazione fedele è quindi
// **`State=hover` + `Focus Ring=true`**.
//
// Per questo l'anello NON ESISTE sulle 4 varianti `State=enabled`: sarebbe una
// resa che il kit non produce mai. Esiste invece su `hover`, `pressed` e
// **`disabled`** — quest'ultimo verificato con un controllo positivo, perché un
// `<a class="btn disabled">` resta focalizzabile e conserva i colori disabled.
//
// LA REGOLA VALE PIÙ LARGAMENTE DI QUANTO CREDESSI, e la correzione è
// istruttiva. Avevo scritto qui che `button/text/*` a `Size=default` e
// `building-block-button-icon` `Type=tertiary` avessero una «terza resa» a fuoco (bordo da
// trasparente a #0047BB) diversa sia da `enabled` sia da `hover`. **Falso**:
// avevo confrontato il fuoco con `enabled` e mai con `hover`. Rimisurato
// confrontando i due stati sulle stesse classi, `fuoco == hover` anche lì —
// quel bordo blu È la resa dell'hover, già modellata. Anche su quelle famiglie
// l'anello è stato tolto da `State=enabled`.
//
// L'unica famiglia dove il fuoco NON è l'hover è `button/text/*` a `Size=xs`
// (`.btn-xs.btn-default`): l'hover **sottolinea** e il fuoco no. Lì il fuoco è
// davvero «enabled + anello», l'anello resta su `enabled`, e — attenzione —
// `hover` + anello sarebbe **sbagliato**, perché aggiungerebbe una
// sottolineatura che il fuoco non ha. La composizione giusta dipende dalla
// taglia:
//   · `Size=default` → **`State=hover` + `Focus Ring`**
//   · `Size=xs`      → **`State=enabled` + `Focus Ring`**
//
// E `link/*` (`.btn-link`) a fuoco aggiunge la sottolineatura, che in Figma ha
// solo `building-block/link/base/base`.
//
// L'anello è un BOOLEANO e non un valore di `State` perché il fuoco è ortogonale
// a taglia, tipo e stato: un asse avrebbe moltiplicato
// Size × Type × State × Icon Position per dire una cosa sola.
const focusRing = instance.getBoolean('Focus Ring')

// [Is Link] Property BOOLEAN NON VISIVA (default true): true emette <a href>,
// false emette <button type="button"> (88 <a> / 22 <button> nel markup del kit). Non è un asse variante perché
// non cambia la resa: nel DOM, su 23 combinazioni di classe per 4 larghezze
// (375/768/992/1200), ogni elemento da solo nel contenitore ha proprietà
// calcolate identiche (22 su 23). L'unica differenza è `.btn-overlay`, che su
// <button> lascia passare il fondo UA #EFEFEF perché la classe non dichiara
// background: nel kit quella classe compare solo su <a> (1 occorrenza).
// Due elementi affiancati non isolano il tag, perché
// `.btn + .btn-xs.btn-default:not(.btn-cta)` (core.css:9974) dà padding
// 2px 4px al secondo: la differenza segue la posizione, non il tag, ed è
// modellata dall'asse Margin.
const isLink = instance.getBoolean('Is Link')

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#" title="${label}">${
        iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''
      }${label}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''
      }${label}</button>`,
  id: 'button-default',
  metadata: {
    nestable: true,
    props: { size: sizeClass, type: typeClass, state: stateClass, element: isLink ? 'a' : 'button', focus: focusRing },
  },
}
