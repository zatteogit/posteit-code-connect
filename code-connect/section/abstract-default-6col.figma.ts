// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4289-38891
// source=kit_posteit_current/pages/posteit/approfondimento.shtml
// component=abstract/default-6col
import figma from 'figma'

const instance = figma.selectedInstance

// Gemello di `abstract/default-12col` su sei colonne: STESSE property, STESSO
// markup, a meno della classe di colonna (`col-sm-6` invece di `col-sm-12`).
// Vedi DIVERGENZE punto 1 — e il punto 5 di abstract-default-12col.figma.ts,
// che è la stessa osservazione dall'altro lato.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')
const hasBodyText = instance.getBoolean('has body text')
const hasButton = instance.getBoolean('has button')
const hasSecondButton = instance.getBoolean('has second button')

// ATTENZIONE — varianti breakpoint: vale la stessa nota di
// abstract-default-12col.figma.ts. Tutti i valori sono mappati a stringa vuota,
// così nessuno resta `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7 hidden-sm hidden-xs">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
                  <li class="active" aria-current="page"><span>Titolo pagina</span></li>
                </ol>
              </nav>
            </div>
          </div>`
  : ''

const subtitle = hasSubtitle
  ? figma.code`<span class="abstract-subtitle">Sottotitolo della pagina.</span>`
  : ''

const bodyText = hasBodyText
  ? figma.code`<div class="box-editable-area mt-3"><p>Testo di corpo dell'intestazione.</p></div>`
  : ''

const secondButton = hasSecondButton
  ? figma.code`<a href="#" title="Azione secondaria" class="btn btn-xs btn-default btn-link">Azione secondaria</a>`
  : ''

const buttons = hasButton
  ? figma.code`<div class="btn-container clearfix mt-3"><a href="#" title="Azione principale" class="btn btn-responsive btn-primary">Azione principale</a>${secondButton}</div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) È LO STESSO COMPONENTE DI `abstract/default-12col`. L'unica differenza è la
//    classe di colonna, che nel kit è comunque una responsabilità della PAGINA
//    che ospita l'intestazione, non dell'intestazione stessa — come già
//    documentato per le card in `card-bg-default.figma.ts`. I due vanno unificati
//    con una VARIANT `width`, o meglio ancora la larghezza va tolta dal
//    componente. Finché restano due, questo template e
//    abstract-default-12col.figma.ts sono volutamente gemelli: non è una svista.
// 2) Valgono anche qui i punti 1-4 di abstract-default-12col.figma.ts: tre
//    dipendenze da librerie esterne (`breadcrumb/2`, `single-button/on-light`,
//    `back-sm-xs`), `back-sm-xs` senza riscontro nel kit, `has second button`
//    slegata da `has button`, e nessun testo con una property.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-sm-6">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1>Titolo pagina</h1>
                  ${subtitle}
                </div>
                ${bodyText}
                ${buttons}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-default-6col',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle, hasBodyText, hasButton, hasSecondButton },
  },
}
