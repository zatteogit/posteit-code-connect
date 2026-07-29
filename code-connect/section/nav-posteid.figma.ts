// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3666-89640
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas-profilo.html
// component=nav-posteID
import figma from 'figma'

const instance = figma.selectedInstance

// IL COMPONENTE NON HA CONTROPARTE NEL KIT.
//
// Ricerca esaustiva: `nav-posteID`, `nav-poste`, `posteid-nav`, `navposteid` →
// zero risultati in tutto il kit. La cartella includes-da/navigation/ contiene
// cinque file e nessuno è legato a PosteID: `drilldown-menu.html`,
// `left-side-offcanvas-sites.html`, `right-side-offcanvas.html`,
// `right-side-offcanvas-bacheca.html`, `right-side-offcanvas-profilo.html`.
// La pagina posteid.shtml riusa i tre offcanvas generici senza averne uno
// proprio (righe 798-808).
//
// Emetto quindi la struttura dell'offcanvas generico più vicino — il pannello
// profilo — che è ciò che le dipendenze dichiarate in Figma (una lista di link,
// un'icona di chiusura, uno stato vuoto) lasciano intendere. È una
// RICOSTRUZIONE, non markup del kit — vedi DIVERGENZE punto 1.
//
// ATTENZIONE — varianti breakpoint.
// Non essendoci markup di riferimento non c'è nulla di responsive da esprimere:
// entrambi i valori mappano a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  'md-lg': '',
  'sm-xs': '',
})

// `user` ha UN SOLO valore — vedi DIVERGENZE punto 3. È mappato.
const user = instance.getEnum('user', {
  'rapp-legale': 'rapp-legale',
})

// L'icona di chiusura è un'istanza dello sprite già mappata: la risolvo per id
// Code Connect. `findConnectedInstance` torna un ErrorHandle truthy in caso di
// fallimento, non `null`: per questo il controllo è su `type === 'INSTANCE'`.
const closeIcon = instance.findConnectedInstance('icon-009a-close-m')
let closeIconCode
if (closeIcon && closeIcon.type === 'INSTANCE') {
  closeIconCode = closeIcon.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON C'È MARKUP DI RIFERIMENTO. Come `card/codice-sicurezza`, questo
//    template emette una ricostruzione: il kit non ha un pannello PosteID. Va
//    deciso col team se implementarlo nel DLS — e allora questo template va
//    riscritto sul markup vero — o se rimuoverlo da Figma. Quello che emetto
//    NON è verificato.
// 2) TRE DIPENDENZE SU QUATTRO SONO DI LIBRERIE ESTERNE e non risolvibili:
//    `list-link/item`, `list/bullet-link/lg-md-sm/5` e
//    `Empty State - Ora sei pronto per migliorare_yellow`. Quest'ultimo, per
//    inciso, ha un nome che contiene una frase di interfaccia e un colore: è un
//    componente da rinominare a prescindere da questo lavoro.
// 3) `user` HA UN SOLO VALORE (`rapp-legale`). Un pannello di navigazione che
//    esiste in una sola versione utente non ha bisogno di una variante: o si
//    aggiungono gli altri profili, o va rimossa.
// 4) LO STATO VUOTO È UN COMPONENTE ESTERNO CON UN NOME PARLANTE. `Empty State -
//    Ora sei pronto per migliorare_yellow` suggerisce che il pannello abbia un
//    caso "nessun elemento", ma in Figma non c'è nessuna property che lo governi:
//    non si può disegnare il pannello pieno e quello vuoto. Serve una VARIANT.
// 5) POSTEID NON È PARTE DEL DESIGN SYSTEM — vedi il punto 6 di
//    header-posteid.figma.ts. Prima di mappare questo pannello va deciso se
//    PosteID entra nella libreria o resta un prototipo.
export default {
  example: figma.code`
    <div class="side-offcanvas side-offcanvas-right" id="nav-posteid" role="region" aria-label="Menu PosteID">
      <div class="side-offcanvas-wrap">
        <div class="side-offcanvas-heading">
          <button type="button" class="close offcanvas-dismiss" aria-label="Chiudi"><span class="icon">${closeIconCode}</span></button>
          <h2>PosteID</h2>
        </div>
        <div class="side-offcanvas-body">
          <div class="side-offcanvas-obj">
            <ul class="list-arrow list-arrow-large">
              <li><a href="#" title="Voce del menu">Voce del menu</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'nav-posteid',
  metadata: {
    nestable: true,
    props: { breakpoint, user },
  },
}
