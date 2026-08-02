// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11696-282
// source=kit_posteit_current/assets-da/core/css/core.css
// component=link/lever
import figma from 'figma'

const instance = figma.selectedInstance

// `a.link-lever` — core.css:5913-5951. Pillola-filtro dei selettori a
// scorrimento orizzontale: conto (bpol/conti.shtml:82-103), carta
// (bpol/carte.shtml:85-102), filtri bacheca (myposte/bacheca.shtml:92-111),
// filtri hub (hub-content/hub-indice.shtml:97-108), categorie
// (posteit/brand.shtml:228-248). Cinque pagine di PRODUZIONE.
//
// Misurato dal DOM il 02/08 su quelle 5 pagine x 10 larghezze
// (360·375·414·767·768·900·992·1100·1200·1400):
//   altezza  31.265625 = 1 + 0.125 + 29.008 + 0.125 + 1
//   larghezza  testo + 42  (delta 0.0000 su 52 misure) — testo + 74 con icona
//   padding 0.125px/20px · bordo 1px · raggio 30px · 14/29.008 peso 600
//   gap fra pillole 8 (`.list-inline-basic li`, margin-left/right 4)
//
// NESSUNA REGOLA RESPONSIVE, provato in due modi che concordano: nessun blocco
// @media di core.css cita .link-lever, .scroll-content-x, .list-inline-basic o
// .container-switch; e la firma misurata ha un solo valore a tutte e 10 le
// larghezze. Nessun asse breakpoint.

const label = instance.getString('Label Text')

// L'asse `State` è UNO SOLO, e non è una semplificazione.
// `.link-lever:hover, .link-lever.active` e `.link-lever.active` hanno la
// stessa specificità e la seconda regola viene dopo: **active vince su hover**
// (misurato forzando :hover su una pillola attiva — resta #0047BB). Un secondo
// asse `Selected` genererebbe `Selected=true, State=hover`, che il kit non
// rende mai. `pressed` manca di proposito: `:active` non ha nessuna regola ed è
// identico allo stato di riposo.
//
// Nel markup lo stato attivo sta su DUE nodi: `class="active"` sull'`<li>` e
// sull'`<a>`. Il template emette solo l'`<a>` — il `<li>` lo mette il
// contenitore.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '', // pseudo-classe, nessuna classe nel markup
  active: 'active',
})

// `.link-lever .icon` (core.css:5929-5933): span.icon 24x24 con margin-right 8,
// svg fill #0047BB che passa a #FFFFFF in hover e active.
// ⚠ SOLO VETRINA: reso unicamente da
// includes-da/object/pills-light-genericform-otherelements.html:632-670,
// incluso solo da pages/ui-elements-form.shtml. Nessuna delle 5 pagine di
// produzione usa l'icona.
const hasIcon = instance.getBoolean('Has icon')
const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}
// Lo spazio dopo `</span>` è nel markup del kit e vale 3.4688px a Inter
// SemiBold 14: in Figma non può stare dentro la stringa (un TEXT che hugga lo
// tronca), quindi lo porta l'itemSpacing insieme agli 8 di margine — da qui il
// token link/lever/icon-gap = 11.4688.
const iconMarkup =
  hasIcon && iconCode ? figma.code`<span class="icon">${iconCode}</span> ` : ''

const classes = ['link-lever', stateClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE
// 1) Il padding verticale è 0.125**px**, non 0.125rem: è un REFUSO DEL KIT, non
//    una scelta. Il gemello `.switch input + span.lever` (core.css:5843-5854) ha
//    lo stesso identico blocco di dichiarazioni con `0.125rem`, e il refuso è
//    nel sorgente (dls/_forms.scss:1156 contro :1129). Da lì e solo da lì i
//    3.75px di differenza in altezza fra le due pillole (31.265625 contro
//    35.015625). Modellato com'è RESO. Se il kit corregge il refuso, il token
//    link/lever/padding-y va a 2.
// 2) `border-color` è `currentcolor`: la dichiarazione `border-color:#0047bb`
//    di riga 5915 è resettata dallo shorthand `border:1px solid` della riga
//    successiva. Si vede solo in :focus, dove il testo va a #4270E4 e il bordo
//    lo segue senza che nessuna regola lo dica. Nei tre stati modellati i due
//    colori coincidono comunque, quindi il legame separato non mente.
// 3) Il fuoco NON è modellato: `:focus-visible` accende un outline 3px #E47701,
//    e `:focus` da mouse porta testo e bordo a #4270E4 con outline TRASPARENTE
//    — cioè cambia colore senza indicatore di fuoco. È un difetto del kit
//    (arriva da `a:hover, a:focus{color:#4270e4}`, core.css:153-157), da
//    segnalare a chi lo mantiene, non da riprodurre.
// 4) La resa Figma è 31.25 contro 31.265625 del kit (0.0156): Figma arrotonda a
//    29 l'altezza di un TEXT a interlinea 29.008.
export default {
  example: figma.code`<a class="${classes}" href="#" title="${label}">${iconMarkup}${label}</a>`,
  id: 'link-lever',
  metadata: { nestable: true },
}
