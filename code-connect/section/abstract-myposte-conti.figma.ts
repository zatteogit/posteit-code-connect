// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4028-131786
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=abstract/myposte-conti
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione della sezione conti: breadcrumb, titolo a sinistra e — a
// destra — un blocco meta con il canale e la data dell'ultimo accesso
// (conti.shtml righe 40-80). Le due colonne sono `col-xs-12 col-sm-7` e
// `col-xs-12 col-sm-5`, con il meta allineato a destra e in `fs-small`.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')
const hasBodyText = instance.getBoolean('has body text')
const hasButton = instance.getBoolean('has button')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: le differenze sono nelle colonne già presenti e in
// `hidden-sm hidden-xs` sul breadcrumb. Tutti e cinque i valori mappano quindi a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props. Sui due valori `xs-1` e `xs-2` vedi
// DIVERGENZE punto 2.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  'xs-1': '',
  'xs-2': '',
})

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Torna a MyPoste"><span>My Poste</span></a></li>
                  <li class="active" aria-current="page"><span>Conti</span></li>
                </ol>
              </nav>
            </div>
          </div>`
  : ''

// Nel kit il blocco a destra non è un sottotitolo ma due righe di metadati
// (canale e ultimo accesso) — vedi DIVERGENZE punto 1.
const metaBlock = hasSubtitle
  ? figma.code`
            <div class="col-xs-12 col-sm-5">
              <div class="abstract-wrap mt-0 mt-md-4">
                <div class="text-sm-right fs-small">
                  <p>
                    <span class="block">Canale di accesso</span>
                    <span class="block">Ultimo accesso: 00 mese 0000 ore 00:00</span>
                  </p>
                </div>
              </div>
            </div>`
  : ''

const bodyText = hasBodyText
  ? figma.code`<div class="box-editable-area mt-3"><p>Testo di corpo dell'intestazione.</p></div>`
  : ''

const buttons = hasButton
  ? figma.code`<div class="btn-container clearfix mt-3"><a href="#" title="Azione" class="btn btn-responsive btn-primary">Azione</a></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `has subtitle` NON GOVERNA UN SOTTOTITOLO. Nel kit il blocco a destra è
//    fatto di due metadati — il canale ("BancoPosta online - Internet Banking")
//    e la data dell'ultimo accesso — allineati a destra e in corpo piccolo: non
//    è un sottotitolo né per posizione né per funzione. La property va rinominata
//    (`has-meta`) e servono due property TEXT per i due valori, che sono dati
//    applicativi.
// 2) `breakpoint` HA DUE VALORI `xs`. `xs-1` e `xs-2` distinguono presumibilmente
//    due stati del layout mobile, ma nel markup non c'è nulla che cambi fra i
//    due: nessuna classe, nessuna struttura diversa. Vanno chiariti o unificati.
// 3) `has body text` E `has button` NON HANNO RISCONTRO su questa pagina.
//    L'intestazione dei conti nel kit ha solo breadcrumb, titolo e meta: niente
//    corpo, niente CTA. Emetto il markup dell'abstract generico per quei due
//    casi, ma la combinazione non è validata.
// 4) IL SELETTORE DI CONTO NON È MODELLATO. Subito dopo l'intestazione il kit ha
//    un `#content-filter` con una `ul.list-inline-basic` di `a.link-lever` per
//    scegliere il conto (conti.shtml righe 82-103): è la stessa struttura di
//    `abstract/myposte-bacheca`, e come là andrebbe estratta in un componente
//    riusabile invece di essere ridisegnata ogni volta.
// 5) QUATTRO DIPENDENZE SU QUATTRO SONO DI LIBRERIE ESTERNE: `breadcrumb/2`,
//    `Link-switch`, `back-sm-xs` e
//    `.context-specific/accordion-header/search/parent` — quest'ultima però è un
//    componente della page Display di QUESTO file, quindi la dipendenza esterna
//    è probabilmente un'istanza duplicata da sostituire.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-xs-12 col-sm-7">
              <div class="abstract-wrap">
                <div class="abstract">
                  <div class="abstract-heading"><h1>Conti</h1></div>
                  ${bodyText}
                  ${buttons}
                </div>
              </div>
            </div>
            ${metaBlock}
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-myposte-conti',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle, hasBodyText, hasButton },
  },
}
