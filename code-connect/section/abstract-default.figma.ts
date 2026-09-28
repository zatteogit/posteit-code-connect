// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3155-74312
// source=kit_posteit_current/pages/posteit/approfondimento.shtml
// component=abstract-default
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

// LA RIGA DEL TITOLO SI PUÒ TOGLIERE (12/09). `has-title` governa la
// visibilità del WRAPPER `row`, non del solo blocco di testo: un frame HUG i
// cui figli sono tutti invisibili non collassa a zero, quindi spegnere il
// contenuto lasciava la riga alta quanto il testo nascosto. L'ancora è
// `bacheca-messaggio.shtml`, il cui `#content-abstract` ha il solo breadcrumb.
const hasTitle = instance.getBoolean('has-title')

// LA COLONNA DESTRA (12/09). Nel kit l'intestazione è una `.row` e può avere
// una seconda colonna accanto al titolo: `col-xs-12 col-sm-7` + `col-xs-12
// col-sm-5` su conti.shtml e carte.shtml (righe 56-76), dove la seconda porta
// il canale di accesso e la data dell'ultimo accesso in `fs-small`, allineati a
// destra da sm. Il contenuto è uno SLOT perché cambia da pagina a pagina, e il
// `margin-top` della colonna (`mt-0 mt-md-4`) sta nel contenuto autorato, che è
// dove il kit lo mette.
//
// ⚠ LA SOGLIA DI WRAP LA DETTA IL CONTENUTO DELLO SLOT, non un morsetto: il
// blocco titolo è FILL senza minimo, quindi la riga va a capo quando la colonna
// destra non ci sta. È ciò che permette a `conti` (colonna 286/378/461, in
// linea da sm) e a una colonna piena (impilata) di convivere nella stessa
// variante.
const hasSide = instance.getBoolean('has-side')
const side = instance.getSlot('Side')

// LA SAGOMA AZZURRA SOTTO LA FASCIA. `content-pattern` è la classe che accende
// lo `::after` di `#content-abstract`: 120px di altezza a `bottom: -120px`, cioè
// una banda che **sborda sotto** la fascia e su cui la card si appoggia
// (core.css 8669-8688). Il disegno è un PNG, `bg-pattern-cyan-0{1,2}.png`.
//
// ⚠ DUE COSE CHE LA PROPERTY DA SOLA NON DICE, e senza le quali la classe è
// inerte:
// 1) `concept-app` È UN PREREQUISITO, non un contorno. Il selettore è
//    `#content-abstract.concept-app.content-pattern::after`: senza
//    `concept-app` la regola non aggancia e non si vede niente. Nel kit le due
//    classi compaiono sempre insieme, quindi le emetto insieme.
// 2) IL NUMERO DEL PATTERN CE L'HA L'ISTANZA ANNIDATA, non questo componente.
//    Il kit ha due disegni — `pattern-01` su assistenza-recupero-credenziali,
//    myposte/index e profilo, `pattern-02` su form-02 — e il booleano qui non
//    sa sceglierli; ma l'asse `pattern` sta su `.content-pattern`, di cui
//    ogni variante da sm in su contiene un'istanza. Il template la legge.
const hasContentPattern = instance.getBoolean('content-pattern')
// IL NUMERO DEL PATTERN NON VA INDOVINATO: sta sull'istanza annidata. Dentro
// ogni variante da sm in su c'è un'istanza di `.content-pattern`
// (`content-pattern ::after`), che porta l'asse `pattern = 01 | 02` — e il
// booleano qui sopra ne governa la visibilità. La leggo per id Code Connect
// invece di emettere `pattern-01` per maggioranza: il carrier esisteva già, e
// cercarlo era il lavoro. `findConnectedInstance` torna un ErrorHandle truthy
// in caso di fallimento, non `null`.
const patternInstance = instance.findConnectedInstance('atom-content-pattern')
let patternClass = 'pattern-01'
if (patternInstance && patternInstance.type === 'INSTANCE') {
  patternClass =
    patternInstance.getEnum('pattern', {
      '01': 'pattern-01',
      '02': 'pattern-02',
    }) || 'pattern-01'
}

const abstractClasses = ['content', hasContentPattern ? `concept-app content-pattern ${patternClass}` : '', 'display-pop']
  .filter(Boolean)
  .join(' ')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: la sola differenza responsive è `hidden-sm hidden-xs`
// sul breadcrumb, già presente nel markup. Tutti i valori mappano quindi a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props.
// 25/09 (RESIDUI §121): le varianti che differivano solo per la larghezza sono state fuse.
const breakpoint = instance.getEnum('breakpoint', {
  'md-lg': '',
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
//    `.breadcrumbs-item` mappati), `single-button/on-light` (nel kit è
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
// 5) IL CASO A SEI COLONNE NON HA UN COMPONENTE PROPRIO, ed è la risoluzione
//    della divergenza che questa nota portava fino al 04/09. `abstract-default-6col`
//    aveva le stesse property e lo stesso markup a meno di `col-sm-12` contro
//    `col-sm-6`, ed è stato CANCELLATO: il censimento sui quattro carrier dava
//    zero istanze su tutte le page (16 di libreria più le 200 bande), e le 40
//    istanze vive di questo componente sono tutte `FILL`, cioè prendono già la
//    larghezza dal contenitore. Nel kit a distinguere i due casi non è un
//    componente ma la colonna che ospita l'intestazione, che è contenuto di
//    pagina — quindi `col-sm-6` si ottiene mettendo l'istanza in una colonna da
//    sei, e questo template emette `col-sm-12` perché è ciò che rende ogni
//    consumatore vivo.
//    ⚠ Le varianti portano un `minWidth` di radice (360 · 768 · 992 · 1200): in
//    una colonna più stretta va azzerato sull'istanza, che è contenuto di pagina
//    e quindi scrivibile.
// La colonna del titolo è piena quando non c'è la colonna destra, e
// `col-xs-12 col-sm-7` quando c'è — le due classi del kit su conti.shtml.
const colonnaTitolo = hasSide ? 'col-xs-12 col-sm-7' : 'col-sm-12'

const colonnaDestra = hasSide
  ? figma.code`
            <div class="col-xs-12 col-sm-5">
              <div class="abstract-wrap mt-0 mt-md-4">${side}</div>
            </div>`
  : ''

const rigaTitolo = hasTitle
  ? figma.code`
          <div class="row">
            <div class="${colonnaTitolo}">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1>Titolo pagina</h1>
                  ${subtitle}
                </div>
                ${bodyText}
                ${buttons}
              </div>
            </div>${colonnaDestra}
          </div>`
  : ''

export default {
  example: figma.code`
    <div class="${abstractClasses}" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}${rigaTitolo}
        </div>
      </div>
    </div>
  `,
  id: 'abstract-default',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasTitle, hasSubtitle, hasBodyText, hasButton, hasSecondButton, hasSide, contentPattern: hasContentPattern },
  },
}
