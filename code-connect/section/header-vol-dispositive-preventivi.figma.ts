// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6127-14048
// source=kit_posteit_current/includes-da/header/navbar-content-app-flusso.html
// component=header/VOL-dispositive-preventivi
import figma from 'figma'

const instance = figma.selectedInstance

// La navbar ridotta dei flussi dispositivi e di preventivo: solo logo al centro,
// assistenza e chiusura a destra, nessun menu. La classe che la distingue è
// `navbar-flow` (navbar-content-app-flusso.html riga 4), e il
// `.navbar-header` porta `justify-content-sm-end`.
//
// È la forma giusta per un flusso: togliere la navigazione riduce le vie di
// uscita accidentali, lasciando solo "Chiudi".
//
// `state` ha UN SOLO valore — vedi DIVERGENZE punto 2. È mappato: un valore non
// mappato diventerebbe `undefined` a runtime.
const state = instance.getEnum('state', {
  default: 'default',
})

// Gli oggetti di destra sono istanze figlie di `.atom/top-menu-action`, già
// mappato: le risolvo per id Code Connect — condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
// NOTA — `.atom/top-menu-action` è stato RITIRATO il 01/08 (atto 26): non era più
// consumato dal set `header` rifatto il 31/07 (che usa `.atom/top-menu-item` e
// `.atom/user`) e non aveva nessuna istanza viva. La classe del kit
// `.fedbar-object` resta viva: a modellarla è ora la famiglia `header`. Questo
// template appartiene ai vecchi header, anch'essi ritirati, e rientra nella
// passata di rename Code Connect ancora aperta (PIANO.md cap. 5).
// L'array resta VUOTO PER COSTRUZIONE, quindi la funzione restituisce sempre
// stringa vuota. Scritta cosi' e non come `never[]` + ramo `if`: indicizzare
// un `never[]` da' `never`, e leggerne `.type` faceva fallire `tsc --noEmit`
// con 10 errori su 4 template (rilevato il 05/08 — il gate diceva "nessun
// errore" e non lo era piu').
function actionAt(_index: number) {
  return ''
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT QUESTA NAVBAR ESISTE DUE VOLTE, QUASI IDENTICA.
//    `navbar-content-app.html` (id `nav-def-app`) e
//    `navbar-content-app-flusso.html` (id `nav-def-flux`) differiscono solo per:
//    l'id, una parola nell'`aria-label`, un `title="lorem Chiudi"` con un
//    segnaposto rimasto dentro, e `sr-xs-only` contro `sr-xs-only sr-sm-only`
//    sull'etichetta "Chiudi". Sono la stessa cosa duplicata: da unificare nel
//    kit. In Figma ce n'è giustamente una sola.
// 2) `state` HA UN SOLO VALORE (`default`), come su `header/privata`: o si
//    aggiungono gli stati mancanti, o la variante va rimossa.
// 3) IL BOTTONE "CHIUDI" NON HA CONFERMA. In un flusso dispositivo — dove
//    l'utente sta compilando dati — un link diretto alla home senza chiedere
//    conferma fa perdere il lavoro fatto. Nel kit è un `<a href>` semplice
//    (riga 30). Non è un problema di Figma, ma va segnalato a chi progetta il
//    flusso.
// 4) LA BARRA CARRELLO NON È MODELLATA. Nei preventivi il kit affianca a questa
//    navbar un `#content-cart` con `navbar-content-carrello.html` — un accordion
//    che mostra cosa si sta acquistando (vol-01.shtml riga 34). In Figma non c'è
//    nessun componente corrispondente, benché sia parte integrante
//    dell'intestazione di un flusso di acquisto.
// 5) `Poste Italiane` (il logo) viene da una LIBRERIA ESTERNA e non è
//    risolvibile: emetto l'`<img id="logo">` del kit.
export default {
  example: figma.code`
    <header class="sticky">
      <div class="sticky-wrap">
        <div class="content" id="content-navbar">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-sm-12">
                  <div class="content-navbar-wrap">
                    <div class="row">
                      <div class="col-sm-12">
                        <nav class="navbar navbar-default navbar-flow" id="nav-def-flux" aria-label="barra di navigazione: menu, ricerca del sito e assistenza">
                          <div class="navbar-header justify-content-sm-end">
                            <div class="navbar-wrap">
                              <a class="navbar-brand" href="/" title="Torna a Poste.it">
                                <img id="logo" alt="Logo PosteItaliane" src="/assets-da/core/img/loghi/logo-poste-italiane.png" srcset="/assets-da/core/img/loghi/logo-poste-italiane@2x.png 2x">
                              </a>
                            </div>
                            <div class="navbar-wrap w-100 justify-content-end">
                              <ul class="nav navbar-nav text-right">${actionAt(0)}${actionAt(1)}</ul>
                            </div>
                          </div>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  id: 'header-vol-dispositive-preventivi',
  metadata: {
    nestable: true,
    props: { state },
  },
}
