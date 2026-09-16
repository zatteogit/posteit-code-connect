// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2438-28389
// source=kit_posteit_current/includes-da/object/pills-light-genericform-esito.html
// component=outcome
import figma from 'figma'

const instance = figma.selectedInstance

// La pagina di esito di un'operazione. Nel kit è
// `pills-light-genericform-esito.html`, dentro un `#content-outcome`
// (form-esito-01.shtml righe 66-79).
//
// L'ordine reale è: TITOLO → ILLUSTRAZIONE → TESTO → CTA. Il titolo viene prima
// dell'immagine, non dopo — vedi DIVERGENZE punto 3.
//
// `#content-outcome` non è decorativo: porta il padding verticale della sezione
// e, sotto 768px, lo sfondo giallo (_forms.scss 7-10 e 1949-1952).
const hasSecondaryButton = instance.getBoolean('has-secondary-button')

// [16/09] TITOLO, TESTO E CORPO sono property, e fino a oggi il template non ne
// leggeva nessuna: emetteva quattro segnaposto (era il punto 4 delle divergenze,
// e `tools/check_template_props_unread.mjs` lo elencava).
//
// ⚠ E la domanda dell'utente sul thread — «la description non dovrebbe essere nel
// body?» — ha una risposta nel kit, non nel gusto: quel paragrafo sta dentro
// `<div class="box-editable-area">` (pills-light-genericform-esito.html riga 8),
// cioè dentro un'AREA EDITABILE da CMS, che per definizione può contenere più di
// un `<p>`. Quindi il corpo è il carrier giusto — ma il `<p>` singolo è l'unica
// forma che il kit pubblica, e toglierlo costringerebbe a comporre uno slot per
// scrivere una riga di testo. Restano tutti e due, nello stesso ordine in cui
// stanno in Figma: il `<p>` di `Description` e, quando `has-body` è acceso, il
// contenuto libero dello slot — l'uno accanto all'altro DENTRO la stessa
// `box-editable-area`, che è ciò che il kit chiama corpo.
const title = instance.getString('Title')
const description = instance.getString('Description')
const hasBody = instance.getBoolean('has-body')
const body = instance.getSlot('Body')

// Il kit pubblicato usa un solo carrier orizzontale (`btn-container-center`).
// La presenza della CTA è governata dal boolean `has-cta`.
const hasCta = instance.getBoolean('has-cta')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: la sola differenza responsive è lo sfondo di
// `#content-outcome` sotto 768px, che è CSS. Tutti i valori mappano quindi a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const ASSETS = '/assets-da/app/generic/img'

const secondaryButton = hasSecondaryButton
  ? figma.code`<a href="#" title="Azione secondaria" class="btn btn-default">Azione secondaria</a>`
  : ''

// `btn-container-center` gestisce già la spaziatura fra più `.btn` fratelli
// (_base-element.scss 2524-2545), quindi la disposizione orizzontale non ha
// bisogno di altro. Per quella verticale il DLS non ha una classe — vedi
// DIVERGENZE punto 2.
const ctaBlock = hasCta
  ? figma.code`<p class="btn-container btn-container-center clearfix"><a href="#" title="Torna alla home" class="btn btn-primary">Torna alla home</a>${secondaryButton}</p>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA CTA SECONDARIA NON ESISTE NEL KIT. L'include ha una sola
//    `<a class="btn btn-primary">`: nessun `btn-secondary`, nessun
//    `btn-default`, nessun link secondario. `btn-container-center` la
//    supporterebbe già, quindi il markup che emetto è plausibile — ma nessuna
//    pagina lo mostra. Da validare col team.
// 2) IL LAYOUT CTA VERTICALE NON ESISTE NELL'INCLUDE. Figma lo rappresentava
//    con un secondo gruppo visibile sul solo breakpoint xs, ma il mapping non
//    poteva distinguerlo da quello orizzontale. Il contratto canonico segue il
//    kit: un solo gruppo `btn-container-center`, governato da `has-cta`.
// 3) NON ESISTE UN ESITO NEGATIVO. In tutta la cartella
//    `/assets-da/app/generic/img/` c'è solo `form-esito-confirm.png`: nessuna
//    illustrazione di errore o di operazione non riuscita. Un componente "esito"
//    che sa rappresentare solo il successo è incompleto — serve almeno una
//    VARIANT `state` e l'asset corrispondente.
// 4) ✅ CHIUSA A META' (16/09). Titolo, testo e corpo ORA hanno una property e il
//    template le legge (`Title`, `Description`, `has-body`, `Body`). Restano senza
//    property le label delle due CTA e l'`alt` dell'illustrazione: quelle sono
//    ancora segnaposto.
// 5) IL TITOLO È UN `<h1 class="h2">`. Nel kit l'esito porta l'`<h1>` della
//    pagina con l'aspetto di un h2 — ma la pagina che lo include ha GIÀ un
//    `<h1 class="sr-only">` (form-esito-01.shtml riga 33): due `<h1>` nella
//    stessa pagina. Da correggere nel kit; io emetto il markup dell'include.
// 6) IL MARKUP DELL'INCLUDE HA I `</div>` DISALLINEATI (righe 9-11): il
//    `.box-editable-area` non è chiuso correttamente rispetto alla `.col-sm-8`.
//    Lo emetto corretto e segnalo il bug al kit.
// 7) `single-button/on-light` è dichiarato fra le dipendenze ma è di una LIBRERIA
//    ESTERNA, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-primary">`, cioè `button/default/on-light` di questo
//    file. Va sostituito.
export default {
  example: figma.code`
    <div class="content" id="content-outcome">
      <div class="content-wrap">
        <div class="container">
          <div class="row row-fix">
            <div class="col-xs-12 col-sm-10 col-sm-push-1">
              <div class="main-pills main-pills-xs-basic">
                <div class="main-pills-wrap">
                  <div class="text-xs-center">
                    <h1 class="h2">${title}</h1>
                    <img loading="lazy" class="mt-2 mb-4" src="${ASSETS}/form-esito-confirm.png" srcset="${ASSETS}/form-esito-confirm@2x.png 2x" alt="">
                    <div class="row my-3">
                      <div class="col-sm-8 col-sm-push-2">
                        <div class="box-editable-area">
                          <p>${description}</p>
                          ${hasBody ? body : ''}
                        </div>
                      </div>
                    </div>
                    ${ctaBlock}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'outcome',
  metadata: {
    nestable: true,
    props: { breakpoint, hasSecondaryButton, hasCta, title, description, hasBody },
  },
}
