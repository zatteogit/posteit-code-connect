// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=899-4973
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=.input-state
import figma from 'figma'

const instance = figma.selectedInstance

// L'indicatore di stato che il kit mette DENTRO la <label>, prima del testo
// (pills-light-genericform.html righe 41-44 per error, 52-55 per warning,
// 63-66 per success). Non è un'icona dello sprite ma un file .svg autonomo
// caricato con <img> — vedi DIVERGENZE punto 1.
//
// La classe che colora il campo (`has-error` / `has-warning` / `has-success`)
// sta sul `.form-group`, non qui: la mette il componente genitore
// (text-field, text-area, select, OTP). Questo atomo emette solo l'icona.
// Tutti e tre i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const stateFile = instance.getEnum('state', {
  error: 'error',
  warning: 'warning',
  success: 'success',
})

// L'`alt` NON è decorativo: è l'unica cosa che comunica lo stato a chi non vede
// il colore del bordo. Il kit usa questi tre testi esatti (righe 43, 54, 65).
const stateAlt = instance.getEnum('state', {
  error: 'Errore',
  warning: 'Attenzione',
  success: 'Campo valido',
})

const ASSETS = '/assets-da/app/generic/img'

// IL BADGE, MISURATO (06/09). I tre file non sono simboli dello sprite ma SVG
// autonomi di 18x13, e ognuno e' una pillola piu' un GLIFO NUDO — nessun
// contenitore, nessun cerchio:
//   error    rect 18x13 rx 6,5 #BA1B1B + due rect 1,5x9 ruotati ±45° = una X
//   warning  ... #E47701 + rect 1,5x5 a (8,25 2) e rect 1,5x2 a (8,25 9) = un
//            punto esclamativo, asta piu' punto
//   success  ... #047B42 + polyline stroke 1,5 (5,32 6,72 → 7,584 8,924 →
//            12,68 3,828) = una spunta
// `rx 6,5` e' meta' dell'altezza, quindi la pillola e' uno STADIO: il rapporto
// 18:13 e' l'invariante da cui discendono tutte le misure rese.
// Il kit lo rende in due ancore, e sono due misure diverse:
//   label .icon img { width: 1.25rem } (core.css:4968) piu' padding-bottom 2
//     dentro un .form-group (core.css:5712) → inchiostro 20 x 14,4375
//   .object-state::after { width: 1rem; background-size: 1rem; top: .35rem;
//     left: 0 } (core.css:7959-7979) → inchiostro 16 x 11,5556, fuori flusso,
//     e il posto glielo fa il padding-left 1,5rem del genitore
// In Figma le tre varianti sono ora 20 x 14,4375 e le dodici istanze di
// `.object-state` 16 x 11,5556 in ABSOLUTE a (0, 5,6): 94 istanze su 94 alla
// misura del kit, e i due rapporti sono 18:13 alla cifra.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) I GLIFI SONO ICONE DI LIBRERIA, NON I TRE ASSET DEL KIT. Le varianti
//    montano `dettaglio/009a-close-m`, `dettaglio/053a-priority-high-m` e
//    `dettaglio/010a-check-m`, che hanno un Code Connect proprio (emettono
//    `<svg><use href="…sprite.svg#id">`); il kit disegna i tre .svg qui sopra
//    con un <img>. Sono due asset set diversi, quindi NON risolvo le istanze
//    figlie: emetterle produrrebbe markup che nel kit non esiste.
//    I glifi sono ora della FORMA giusta — nudi — e restano di proporzioni
//    diverse, perche' un'icona di libreria non e' il glifo del kit: resi a
//    larghezza 20, il kit da' X 8,25x8,25, esclamativo 1,67x10, spunta
//    9,84x7,33; la libreria da' 7,52x7,53, 2,19x10,16, 8,83x6,39.
//    La scelta e' aperta e vale il gradino della cascata degli asset: o si
//    tengono le equivalenti di libreria, o i tre .svg entrano nella page
//    `Asset` e le varianti li istanziano. Decisione di chi possiede il sistema.
// 2) Manca lo stato "info": il DLS colora `has-error`, `has-warning` e
//    `has-success` (_forms.scss 185-243) e nient'altro, quindi i tre valori sono
//    completi rispetto al CSS — ma vale la pena confermarlo col team, perché il
//    `feedback` dei campi genitori espone gli stessi tre valori più `none`.
export default {
  example: figma.code`<span class="icon"><img src="${ASSETS}/input-state-${stateFile}.svg" alt="${stateAlt}"></span>`,
  id: 'atom-input-state',
  metadata: {
    nestable: true,
    props: { state: stateFile },
  },
}
