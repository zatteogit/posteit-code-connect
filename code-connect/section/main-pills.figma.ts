// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11765-3880
// source=kit_posteit_current/includes-da/object/pills-light-wizard-04.html
// component=panel
import figma from 'figma'

const instance = figma.selectedInstance

// `main-pills` possiede superficie, padding e comportamento responsive. Il
// contenuto resta composabile: getSlot restituisce ResultSection[] e va solo
// interpolato nel template, senza concatenazioni o join.
const content = instance.getSlot('Content')

// La variante neutra conserva la card su desktop ma la rende basic a xs. La
// variante accent usa la superficie clear cyan a tutti i breakpoint.
//
// ⚠ FORME NEL KIT (su `menu.shtml`, `banner.shtml` e `ui-elements-applicative-components.shtml` a 375·768·992·1200):
//
//   | forma                  | fondo/bordo        | padding del wrap | raggio |
//   |------------------------|--------------------|------------------|--------|
//   | `.main-pills`          | da sm bianco+1px   | 16 xs / 24 sm+   | 8      |
//   | `.main-pills-xs-basic` | **niente a xs**,   | **16/0** a xs,   | 8      |
//   |   (core.css 13360)     | da sm come sopra   | 24 da sm         |        |
//   | `.main-pills-basic`    | **niente, sempre** | **0, sempre**    | 8      |
//   |   (core.css 9529)      |                    |                  |        |
//
// `tone=xs-basic` modella la forma con padding `16/0` e niente fondo a xs, identica
// a `default` da sm. `tone=default` ha fondo bianco già a xs (`.main-pills` semplice).
//
// `lead` è la forma `.main-pills.main-pills-lead` (core.css 9652-9666, e 13451-13462
// per xs): fondo `#f2f8ff` proprio — non `bg-cyan` — raggio **8rem** che a xs
// torna `.5rem`, wrap con padding `3.5rem 6rem` (16 a xs) e i `<p>` a 20/28
// (16/24 a xs). Nel markup compare **sempre accoppiata a `main-pills-clear`**
// (`landing.shtml:83`, `premium.shtml:71`, due occorrenze in tutto il kit), che
// spegne ombra e bordo: la regola dell'ancora vale sulla combinazione, quindi la
// emetto tutta e due.
//
// ⚠ È anche una delle tre escluse dal `pop`:
// `.display-pop .main-pills:not(.main-pills-collection-link, .main-pills-lead,
// :has(.panel-group-accordion))` (core.css 14419 e 14425) — dentro una pillola
// `lead` i `<p>` e le `li` NON salgono a 18/26 a lg.
const toneClass = instance.getEnum('tone', {
  default: '',
  'xs-basic': 'main-pills-xs-basic',
  basic: 'main-pills-basic',
  accent: 'main-pills-clear bg-cyan',
  lead: 'main-pills-lead main-pills-clear',
})

// `separator` è un MODIFICATORE, non un tono, ed è per questo che in Figma è un
// booleano accanto a `tone` e non un suo valore: nel kit è la classe
// `.separator` — filetto grigio `8px #f0f0f3` sotto la pillola, `padding-bottom: 8`
// e lo sfondamento a tutta larghezza coi margini negativi da 12 — e vale **solo
// sotto 768** (core.css 6677-6685).
//
// ⚠ IL SELETTORE NE NOMINA DUE, IL MARKUP NE USA UNA. La regola è
// `.main-pills-basic.separator, .main-pills-xs-basic.separator`, ma nel kit
// `separator` compare **due volte in tutto e sempre su `.main-pills-xs-basic`**
// (`main-pills main-pills-xs-basic separator` e `… mode-light separator`), mai
// su `.main-pills-basic`. Leggere il CSS dice cosa è POSSIBILE, non cosa il kit
// RENDE — e la regola dell'ancora vale sulle combinazioni di classe come sulle
// famiglie. Nel kit `separator` si applica a `tone=xs-basic`.
//
// ⚠ [16/09] E FINO A OGGI IN FIGMA NON ERA COSÌ, senza che nessuna misura potesse
// vederlo. I quattro pannelli di `form-01` e `form-privacy` — gli unici del kit con
// `main-pills-xs-basic` — erano composti come `tone=basic` sui frame xs, con un
// override di padding `16/0/16/0` scritto a mano, e come `tone=default` sui frame
// sm/md/lg. La RESA era giusta a tutte e quattro le bande, perché quei due toni più
// l'override sono esattamente ciò che `xs-basic` fa da solo: sbagliato era il
// carrier, e il markup che ne usciva diceva `main-pills-basic` o `main-pills`.
// Sedici istanze portate a `tone=xs-basic`, padding tornato sui legami per modo,
// cancello identico 4/4 — che è la firma della classe «valore giusto sul carrier
// sbagliato»: non la trova nessun cancello, la trova il kit.
const hasSeparator = instance.getBoolean('separator')

// [11/09] L'INTESTAZIONE DEL PANNELLO come property: nel kit e' la prima
// `.row > .col-sm-12 > h2.area-heading.mt-0` del `.main-pills`
// (pills-light-genericform-summary.html:4-6), con un `<p>` opzionale sotto e —
// nelle tavole dei funnel — un avatar/illustrazione a destra (slot `Media`, senza
// ancora nel kit: lo emetto dopo il titolo, nella stessa colonna).
const hasTitle = instance.getBoolean('has-title')
const title = instance.getString('Title')
const hasDescription = instance.getBoolean('has-description')
const description = instance.getString('Description')
const hasMedia = instance.getBoolean('has-media')
// [11/09] has-content: lo slot Content si spegne per il pannello di sola intestazione
// (.main-pills.bg-cyan con la sola riga del titolo, 15.01): uno slot vuoto in Figma rende 100 px.
const hasContent = instance.getBoolean('has-content')
const media = instance.getSlot('Media')
const heading = !hasTitle
  ? ''
  : figma.code`
      <div class="row">
        <div class="col-sm-12">
          <h2 class="area-heading mt-0">${title}</h2>
          ${hasDescription ? figma.code`<p>${description}</p>` : ''}
          ${hasMedia ? media : ''}
        </div>
      </div>`

// [16/09] L'ASSE `breakpoint` NON C'È PIÙ, e la ragione è che non portava niente.
// Le venti varianti (5 tone × 4 bande) differivano per la sola larghezza di
// anteprima: padding, raggio, superficie e bordo erano già legati a variabili per
// modo, che risolvono sulla banda del FRAME e non sulla variante — misurato sulle
// otto istanze che avevano la banda discordante dal frame, e che rendevano lo
// stesso i 24 della banda giusta. Restano cinque varianti, una per `tone`.
const classes = ['main-pills', toneClass, hasSeparator ? 'separator' : ''].filter(Boolean).join(' ')

// Tutte e cinque le varianti condividono la stessa property SLOT `Content#11765:0`, con cardinalità 1..n. Il componente
// padre possiede il wrapper e il suo padding; nello slot entrano direttamente
// i blocchi editoriali o compositivi, senza un secondo `main-pills-wrap`.

export default {
  example: figma.code`
    <div class="${classes}">
      <div class="main-pills-wrap">${heading}${hasContent ? content : ''}</div>
    </div>
  `,
  id: 'main-pills',
  metadata: {
    nestable: true,
    props: { tone: toneClass, separator: hasSeparator, hasTitle, title, hasDescription, description },
  },
}
