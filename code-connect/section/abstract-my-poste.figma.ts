// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3447-63563
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=abstract/my-poste
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione dell'area clienti: saluto a sinistra e box del consulente a
// destra (myposte/index.shtml righe 40-89).
//
// La struttura del saluto è particolare — vedi DIVERGENZE punto 1:
//   <h1 class="sr-only">Benvenuto nella tua area clienti</h1>
//   <span class="title-small hidden-xs hidden-sm">Ciao</span>
//   <span class="h1 block my-1 my-md-2"><span class="visible-xs-inline visible-sm-inline">Ciao </span>Nome</span>
//   <span class="fs-small">Ultimo accesso il …</span>
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')

// LA SAGOMA AZZURRA, e qui è un'altra sagoma. `content-pattern` accende lo
// `::after` di `#content-abstract`, ma la sua forma dipende da una classe che
// in Figma non ha property: `mode-reverse`.
//   senza  -> 120px a `bottom: -120px`, `bg-pattern-cyan-0N.png`: la banda
//             sborda SOTTO la fascia (core.css 8669-8688);
//   con    -> 28px a `bottom: 0`, `background-position: top center`,
//             `bg-pattern-content-01-white.png` (core.css 8695-8703): un
//             filetto BIANCO dentro il bordo basso, non una banda azzurra.
// Le due pagine dell'area clienti — `myposte/index.shtml` riga 37 e
// `profilo.shtml` riga 37 — sono entrambe `mode-reverse`, quindi per QUESTO
// componente la seconda forma è l'unica, e `mode-reverse` fa parte del markup
// del componente invece di essere un parametro. Vedi DIVERGENZE punto 5.
//
// In Figma il booleano governa **due nodi diversi a seconda della banda**, ed è
// una cosa da sapere prima di giudicarlo da un conteggio di property:
//   xs      -> un VECTOR bianco 704×100, perché la forma di xs è fatta di
//              `box-shadow` e non di immagine;
//   sm·md·lg -> un'istanza di `.atom/content-pattern/reverse`, il filetto alto 28.
// Una property, due disegni: contare le istanze accese non dice cosa rendono.
const hasContentPattern = instance.getBoolean('content-pattern')
// IL NUMERO DEL PATTERN NON VA INDOVINATO: sta sull'istanza annidata. Dentro
// ogni variante da sm in su c'è un'istanza di `.atom/content-pattern`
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

const abstractClasses = [
  'content',
  hasContentPattern ? `concept-app mode-reverse content-pattern ${patternClass}` : '',
  'display-pop',
]
  .filter(Boolean)
  .join(' ')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: le differenze responsive sono tutte classi di visibilità
// già presenti (`hidden-xs hidden-sm` sul "Ciao" grande,
// `visible-xs-inline visible-sm-inline` su quello piccolo). Tutti i valori
// mappano quindi a stringa vuota — mappati TUTTI, così nessuno resta `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il box del consulente è un figlio già mappato (`box-message/head-my-poste`,
// page Feedback): lo risolvo per id Code Connect invece di riscriverlo.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const headBox = instance.findConnectedInstance('box-message-head-my-poste')
let headBoxCode
if (headBox && headBox.type === 'INSTANCE') {
  headBoxCode = headBox.executeTemplate().example
}

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7 hidden-sm hidden-xs">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
                  <li class="active" aria-current="page"><span>Area clienti</span></li>
                </ol>
              </nav>
            </div>
          </div>`
  : ''

const subtitle = hasSubtitle
  ? figma.code`<span class="fs-small">Ultimo accesso il mercoled&igrave; 22 agosto 2023 alle 15:39.</span>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL TITOLO VISIBILE NON È L'`<h1>`. Nel kit l'`<h1>` è `sr-only`
//    ("Benvenuto nella tua area clienti") e quello che l'utente legge è uno
//    `<span class="h1">` con dentro il nome. È una scelta consapevole — il nome
//    dell'utente non è un buon titolo di pagina — ma non è modellata in Figma,
//    dove si vede un solo blocco di testo. Va documentata sul componente,
//    altrimenti in integrazione si finisce per usare un `<h1>` col nome dentro.
// 2) IL "CIAO" È DUPLICATO nel markup: una volta in uno `<span
//    class="title-small hidden-xs hidden-sm">` sopra il nome, una volta dentro
//    lo `<span class="h1">` con `visible-xs-inline visible-sm-inline`. Sotto sm
//    saluto e nome stanno sulla stessa riga, sopra sm su due righe. È markup
//    duplicato per un cambio di layout: si potrebbe fare in CSS. Da segnalare al
//    kit, non a Figma.
// 3) NESSUN TESTO HA UNA PROPERTY: né il saluto, né il nome, né la data
//    dell'ultimo accesso — che sono tutti dati applicativi. Emetto segnaposto.
// 4) `has subtitle` GOVERNA LA DATA DELL'ULTIMO ACCESSO, non un sottotitolo:
//    il nome della property non dice cosa mostra. Da rinominare.
// 5) Il box del consulente occupa `col-xs-12 col-md-5` e sotto md finisce
//    sotto al saluto: la colonna è parte di questo componente e la emetto, ma
//    non è modellata come property.
// 6) `mode-reverse` NON HA PROPERTY, e cambia il disegno della sagoma. È la
//    classe che trasforma la banda azzurra sporgente in un filetto bianco alto
//    28 dentro il bordo (vedi la nota su `content-pattern`). Entrambe le pagine
//    dell'area clienti ce l'hanno, quindi qui la emetto come parte del markup;
//    ma se il componente deve servire anche la forma non-reverse, serve un asse
//    invece di una costante.
export default {
  example: figma.code`
    <div class="${abstractClasses}" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-xs-12 col-md-7">
              <div class="abstract-wrap mt-4 mt-sm-6">
                <h1 class="sr-only">Benvenuto nella tua area clienti</h1>
                <span class="title-small hidden-xs hidden-sm">Ciao</span>
                <span class="h1 block my-1 my-md-2"><span class="visible-xs-inline visible-sm-inline">Ciao </span>Nome</span>
                ${subtitle}
              </div>
            </div>
            <div class="col-xs-12 col-md-5">
              <div class="abstract-wrap mt-4 mt-sm-6 flex flex-column justify-content-between">${headBoxCode}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-my-poste',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle, contentPattern: hasContentPattern },
  },
}
