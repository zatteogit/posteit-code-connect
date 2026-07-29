// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3155-74312
// source=kit_posteit_current/pages/posteit/approfondimento.shtml
// component=abstract/default-12col
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione generica di pagina, senza immagine, su dodici colonne:
// breadcrumb, titolo, sottotitolo e — quando ci sono — testo di corpo e CTA
// (approfondimento.shtml righe 62-90).
//
// `display-pop` sul `.content` è la classe che gli dà lo stacco di sfondo
// rispetto al contenuto sotto.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')
const hasBodyText = instance.getBoolean('has body text')
const hasButton = instance.getBoolean('has button')
const hasSecondButton = instance.getBoolean('has second button')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: la sola differenza responsive è `hidden-sm hidden-xs`
// sul breadcrumb, già presente nel markup. Tutti i valori mappano quindi a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il breadcrumb in Figma è un'istanza di `breadcrumb/2`, di LIBRERIA ESTERNA e
// non risolvibile da qui — vedi DIVERGENZE punto 1. Emetto il markup del kit.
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

// Il testo di corpo nel kit sta FUORI dall'`.abstract-heading`, in un
// `.box-editable-area` dentro l'`.abstract` — vedi DIVERGENZE punto 2.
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
// 1) TRE DIPENDENZE VENGONO DA LIBRERIE ESTERNE e non sono risolvibili da qui:
//    `breadcrumb/2` (benché questo file abbia `breadcrumbs` e
//    `.atom/breadcrumbs-item` mappati), `single-button/on-light` (nel kit è
//    `button/default/on-light`) e `back-sm-xs`. Vanno sostituiti con gli
//    equivalenti interni.
// 2) `back-sm-xs` NON HA RISCONTRO IN QUESTA PAGINA. È il link "torna indietro"
//    che il kit mostra al posto del breadcrumb sotto sm, ma
//    approfondimento.shtml non lo ha: il breadcrumb sparisce e basta
//    (`hidden-sm hidden-xs`). Se il comportamento previsto è la sostituzione, va
//    aggiunto al kit; se no, la dipendenza va tolta da Figma.
// 3) `has second button` E `has button` SONO SLEGATI. In Figma si può avere il
//    secondo bottone senza il primo, che nel kit non ha senso — il
//    `.btn-container` esiste solo se c'è almeno una CTA. Qui il secondo è emesso
//    solo dentro il primo, ma il modello Figma andrebbe vincolato.
// 4) NESSUN TESTO HA UNA PROPERTY: titolo (che è l'`<h1>` della pagina),
//    sottotitolo, corpo, label dei due bottoni, voci del breadcrumb. Emetto
//    segnaposto. Sono cinque property TEXT mancanti.
// 5) `12col` E `6col` DIFFERISCONO SOLO PER LA COLONNA. `abstract/default-6col`
//    ha esattamente le stesse property e lo stesso markup, a meno di
//    `col-sm-12` contro `col-sm-6`. Con una VARIANT `width` sarebbero un
//    componente solo — e la larghezza è comunque una responsabilità della
//    pagina che ospita l'intestazione, non dell'intestazione.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-sm-12">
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
  id: 'abstract-default-12col',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle, hasBodyText, hasButton, hasSecondButton },
  },
}
