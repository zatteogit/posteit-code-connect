// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=590-5096
// source=kit_posteit_current/includes-da/object/pills-light-infotabs.html
// component=building-blocks/list/content-item
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// Una voce della navigazione verticale a tab: nel kit è un `<li>` con dentro un
// `<a role="button">` che porta `rel` al pannello e `data-toggle="tab"`, e il
// testo avvolto in uno `<span>` (pills-light-infotabs.html righe 33-35).
//
// `state` distingue la voce corrente dalle altre. `hover` è la pseudo-classe
// `.vertical-nav-tabs>li>a:hover` e non ha classe dedicata; `selected` è
// `active` sul <li>. Tutti e tre i valori sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
const isActive = instance.getEnum('state', {
  default: false,
  hover: false,
  selected: true,
})

// L'icona è una property INSTANCE_SWAP. Nel kit però le voci della navigazione
// verticale sono di SOLO TESTO — vedi DIVERGENZE punto 1. Ne leggo il nome per
// esporlo in metadata.props senza emetterla.
const iconHandle = instance.getInstanceSwap('icon-variant')
const iconName = iconHandle && iconHandle.type === 'INSTANCE' ? iconHandle.name : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ICONA NON ESISTE NEL KIT. `icon-variant` è una INSTANCE_SWAP, ma le voci
//    di `.vertical-nav-tabs` sono `<a><span>testo</span></a>` e basta
//    (pills-light-infotabs.html righe 33-46): nessun `<span class="icon">`. Non la
//    emetto, perché sarebbe markup che nel kit non c'è. Va deciso da che parte
//    allineare: o il DLS accetta l'icona, o la property va rimossa.
// 2) GLI ID DI AGGANCIO SONO PER-ISTANZA e non hanno property: nel kit il legame
//    voce-pannello passa da `rel="#vtabs1"` — un attributo non standard usato dal
//    JS del kit al posto di `href` — e dall'`aria-controls` che sta sulla
//    `<select>` gemella, non qui. Emetto un segnaposto `#vtabs1`; va sostituito in
//    integrazione.
// 3) `rel` PER UN ANCORAGGIO NON È HTML VALIDO: `rel` serve a descrivere la
//    relazione di un link, non a puntare a un elemento. Il kit lo usa perché
//    `href="#"` è già occupato per non far saltare la pagina. È un problema del
//    DLS, non di Figma, ma va segnalato: l'idioma corretto sarebbe
//    `data-target` (Bootstrap) o `aria-controls`.
// 4) `role="button"` su un `<a href="#">` è l'idioma che il kit usa per dire che
//    il link non naviga: lo riproduco, ma se il tab non ha un URL proprio
//    l'elemento giusto è un `<button>`.
export default {
  example: figma.code`<li${
    isActive ? ' class="active"' : ''
  }><a role="button" href="#" rel="#vtabs1" data-toggle="tab" title="${label}"><span>${label}</span></a></li>`,
  id: 'atom-list-content-item',
  metadata: {
    nestable: true,
    props: { selected: isActive, iconVariant: iconName },
  },
}
