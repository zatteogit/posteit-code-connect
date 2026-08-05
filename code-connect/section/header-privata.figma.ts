// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6127-12946
// source=kit_posteit_current/includes-da/header/navbar-content-default-logged.html
// component=header/privata
import figma from 'figma'

const instance = figma.selectedInstance

// La navbar dell'area riservata. Rispetto a quella pubblica
// (navbar-content-default.html) cambiano tre cose:
//   - `id="nav-def-logged"` invece di `nav-def-pi`;
//   - a SINISTRA un link "Vai a Poste.it" (`btn btn-xs btn-default btn-link`,
//     icona `001a-arrow-back-m`, nascosto su xs) al posto del bottone hamburger;
//   - a DESTRA tre oggetti — Assistenza, Bacheca, Profilo — invece della sola
//     ricerca.
// (navbar-content-default-logged.html righe 1-75).
//
// `state` ha UN SOLO valore — vedi DIVERGENZE punto 1. È mappato: un valore non
// mappato diventerebbe `undefined` a runtime.
const state = instance.getEnum('state', {
  default: 'default',
})

// L'icona della freccia indietro è un'istanza dello sprite già mappata: la
// risolvo per id Code Connect. `findConnectedInstance` torna un ErrorHandle
// truthy in caso di fallimento, non `null`: per questo il controllo è su
// `type === 'INSTANCE'`.
const backIcon = instance.findConnectedInstance('icon-001a-arrow-back-m')
let backIconCode
if (backIcon && backIcon.type === 'INSTANCE') {
  backIconCode = backIcon.executeTemplate().example
}

// Gli oggetti di destra sono istanze figlie già mappate: le azioni
// (`.atom/top-menu-action`) e il profilo (`.atom/user`). `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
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

const user = instance.findConnectedInstance('atom-user')
let userCode
if (user && user.type === 'INSTANCE') {
  userCode = user.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `state` HA UN SOLO VALORE (`default`). Una variante con un valore solo non
//    è una variante: o si aggiungono gli stati che mancano, o va rimossa. Stesso
//    problema su `header/VOL-dispositive-preventivi` e su `list/content`.
// 2) LA BACHECA NON È UN COMPONENTE. Nel kit fra Assistenza e Profilo c'è un
//    terzo oggetto — le notifiche, con `<span class="icon icon-alert">` e
//    l'icona `082a-notifications-m` (righe 43-53) — dove `icon-alert` è ciò che
//    disegna il pallino di notifica non letta. In Figma il componente dichiara
//    solo `.atom/top-menu-action` e `.atom/user`: la bacheca e il suo stato di
//    notifica non sono modellati. La emetto con il markup del kit.
// 3) IL LINK "VAI A POSTE.IT" NON È UN `.navbar-object`. È un `btn btn-xs
//    btn-default btn-link`, cioè un bottone testuale, dentro la lista della
//    navbar: forma diversa da tutti gli altri oggetti di barra. Non è modellato
//    in Figma — dove la dipendenza dichiarata è la sola icona
//    `base/001a-arrow-back-m` — quindi lo emetto cablato.
// 4) `Poste Italiane` (il logo) viene da una LIBRERIA ESTERNA e non è
//    risolvibile: emetto l'`<img id="logo">` del kit.
// 5) MANCA IL CONTENITORE. Come per `header/pubblica`, il `.content` con
//    `id="content-navbar"` e il `<header class="sticky">` non sono modellati ma
//    sono indispensabili: quasi tutto il CSS degli oggetti di barra è scritto
//    come `#content-navbar …`. Li emetto.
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
                        <nav class="navbar navbar-default" id="nav-def-logged" aria-label="barra di navigazione: menu e ricerca del sito, assistenza">
                          <div class="navbar-header">
                            <div class="navbar-wrap w-100 justify-content-start hidden-xs">
                              <ul class="nav navbar-nav">
                                <li><a class="btn btn-xs btn-default btn-link m-0" href="/" title="Vai a Poste.it"><span class="icon">${backIconCode}</span>Vai a Poste.it</a></li>
                              </ul>
                            </div>
                            <div class="navbar-wrap">
                              <a class="navbar-brand" href="/" title="Torna a Poste.it">
                                <img id="logo" alt="Logo PosteItaliane" src="/assets-da/core/img/loghi/logo-poste-italiane.png" srcset="/assets-da/core/img/loghi/logo-poste-italiane@2x.png 2x">
                              </a>
                            </div>
                            <div class="navbar-wrap w-100 justify-content-end">
                              <ul class="nav navbar-nav">${actionAt(0)}${actionAt(1)}${userCode}</ul>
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
  id: 'header-privata',
  metadata: {
    nestable: true,
    props: { state },
  },
}
