// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3000-36060
// source=kit_posteit_current/pages/posteit-area/private/myposte/profilo.shtml
// component=abstract/profilo-PosteId
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione della pagina profilo. È la più decorata delle intestazioni
// MyPoste: il `.content` porta cinque classi in più
//   concept-app mode-reverse mode-xs-basic content-pattern pattern-01 profile
// che insieme danno fondo scuro e trama (profilo.shtml righe 37-65).
// Le colonne sono `col-sm-7 col-md-8`.
const hasBreadcrumb = instance.getBoolean('has-breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')
const hasBodyText = instance.getBoolean('has body text')
const hasButton = instance.getBoolean('has-button')
const hasIllustration = instance.getBoolean('has-illustration')
const hasRenewalPanel = instance.getBoolean('has-panel-RinnovoServizio-PosteID')

// ATTENZIONE — varianti breakpoint.
// `mode-xs-basic` toglie la decorazione sotto sm, ma è una classe già presente
// nel markup: la struttura non cambia. Tutti i valori mappano quindi a stringa
// vuota — mappati TUTTI, così nessuno resta `undefined` — e la property resta
// esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7 col-md-8">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Torna a MyPoste"><span>MyPoste</span></a></li>
                  <li class="active" aria-current="page"><span>Il tuo profilo</span></li>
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

const buttons = hasButton
  ? figma.code`<div class="btn-container clearfix mt-3"><a href="#" title="Azione" class="btn btn-responsive btn-primary">Azione</a></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) TRE PROPERTY SU SEI NON HANNO RISCONTRO NEL KIT. L'intestazione del profilo
//    ha solo breadcrumb e titolo: niente sottotitolo, niente corpo, niente CTA,
//    niente illustrazione, nessun pannello di rinnovo. Emetto il markup
//    dell'abstract generico per sottotitolo, corpo e CTA — sono forme standard —
//    ma per `has-illustration` e `has-panel-RinnovoServizio-PosteID` non c'è
//    niente da emettere: vedi punti 2 e 3.
// 2) `has-illustration` NON È EMETTIBILE. In Figma la dipendenza dichiarata è
//    `Profilo`, un componente di LIBRERIA ESTERNA senza Code Connect, e nel kit
//    non c'è nessuna immagine in questa intestazione. Espongo il valore in
//    metadata.props ma non emetto nulla: inventare un `<img>` produrrebbe markup
//    inesistente.
// 3) `has-panel-RinnovoServizio-PosteID` NON È EMETTIBILE. La dipendenza è
//    `card/dashboard`, anch'essa di libreria esterna, e nel kit non esiste
//    nessun pannello di rinnovo in questa pagina. Il nome della property mescola
//    per di più italiano e inglese con il CamelCase: da rinominare a prescindere.
// 4) IL NOME DELLA PROPERTY BREADCRUMB È DIVERSO DAGLI ALTRI ABSTRACT. Qui è
//    `has-breadcrumb` col trattino, altrove `has breadcrumb` con lo spazio; e
//    `has-button` contro `has button`. Sono gli stessi concetti scritti in due
//    modi su componenti fratelli: da uniformare.
// 5) LE CINQUE CLASSI DECORATIVE NON SONO MODELLATE. `concept-app`,
//    `mode-reverse`, `mode-xs-basic`, `content-pattern pattern-01` e `profile`
//    sono ciò che rende questa intestazione diversa da tutte le altre — fondo
//    scuro, trama, inversione dei colori — e in Figma non c'è nessuna property
//    che le governi. Le emetto cablate, ma se servono altre combinazioni non
//    sono esprimibili.
// 6) NEL KIT IL BREADCRUMB DICE "MyPoste" SENZA SPAZIO, mentre nelle altre due
//    pagine dell'area dice "My Poste" con lo spazio. Incoerenza del kit, da
//    correggere lì.
export default {
  example: figma.code`
    <div class="content concept-app mode-reverse mode-xs-basic content-pattern pattern-01 profile display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-sm-7 col-md-8">
              <div class="abstract-wrap">
                <div class="abstract">
                  <div class="abstract-heading">
                    <h1>Il tuo profilo</h1>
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
    </div>
  `,
  id: 'abstract-profilo-posteid',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
      hasBreadcrumb,
      hasSubtitle,
      hasBodyText,
      hasButton,
      hasIllustration,
      hasRenewalPanel,
    },
  },
}
