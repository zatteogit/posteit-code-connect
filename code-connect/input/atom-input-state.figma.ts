// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=899-4973
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=.atom/input/state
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

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LE ICONE NON SONO QUELLE DELLO SPRITE. In Figma questo componente contiene
//    istanze di `base/003a-error-m`, `dettaglio/006a-success-m` e
//    `dettaglio/009a-close-m`, che hanno un Code Connect (emettono
//    `<svg><use href="…sprite.svg#id">`). Nel kit però lo stato del campo è un
//    <img> che punta a tre file autonomi — `input-state-error.svg`,
//    `input-state-warning.svg`, `input-state-success.svg` in
//    /assets-da/app/generic/img — e non allo sprite. Sono due asset set diversi.
//    NON risolvo quindi le istanze figlie: emetterle produrrebbe markup che nel
//    kit non esiste. Va deciso da che parte allineare: o il kit passa allo
//    sprite, o le istanze in Figma vanno sostituite con i tre asset reali.
// 2) LO STATO `warning` IN FIGMA È UNA "X". Il terzo figlio è
//    `dettaglio/009a-close-m`, cioè una croce di chiusura, mentre il file del kit
//    è `input-state-warning.svg`. Il segno della X per un avviso è fuorviante e
//    non corrisponde a quello che il kit disegna: da correggere in Figma.
// 3) Manca lo stato "info": il DLS colora `has-error`, `has-warning` e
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
