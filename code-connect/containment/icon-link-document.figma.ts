// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12135-10803
// source=kit_posteit_current/pages/posteit-area/form-generic/form-privacy.shtml
// component=.icon-link-document ⛔ DEPRECATO
import figma from 'figma'

// Il glifo documento del link di file, **blu**.
//
// ⚠ NON È UN ELEMENTO DEL DOM, ed è la cosa da sapere prima di usarlo: nel kit
// è un `background-image` sull'`<a>` dentro il `<li>`
// (`.list-file li.list-file-pdf|doc|excel a`, core.css 11103-11140), non un
// `<svg>` né un `<img>`. Non c'è nessun markup da emettere: il template
// documenta la regola e il file, perché è tutto ciò che esiste.
//
// ⚠ E IL COLORE LO DECIDE L'ANTENATO, non la classe della riga. `list-file-excel`
// rende questo glifo **blu** (`076a-description-m-primary33.svg`) dentro una
// `.list-file` normale, e **nero** (`076a-description-m`, core.css 11093-11140)
// dentro una `.list-file.list-black`. La stessa classe, due immagini. Il caso
// nero è modellato da `box-message-rack-file`; questo componente è solo il blu.
// Attenzione a `bacheca.shtml:285`, che è citato fra i markup di produzione ma
// è `list-black`, cioè il caso NERO.
//
// In Figma il glifo è un'**istanza di main remoto** della library
// `wh4cIS4loTocyflgpCl1ce`, come da direttiva, e il colore è un legame sul fill
// del Vector — non un glifo ridisegnato.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) UN COMPONENTE PER UNA COSA CHE NON HA MARKUP. È legittimo — serve a
//    disegnare il glifo e a tenerne il colore legato — ma chi lo trascina in
//    una composizione ottiene un nodo che nel codice non esiste. Va scritto
//    sul componente che è un ATOMO DI DISEGNO e non di markup, come
//    `.pattern/page-background` e `.content-pattern`.
// 2) I TRE TIPI CONDIVIDONO IL GLIFO. `list-file-pdf`, `-doc` e `-excel`
//    puntano tutti allo stesso `076a-description-m`: il kit non distingue
//    visivamente pdf da excel. Non è un difetto di Figma, ma spiega perché il
//    componente è uno solo e non tre.
export default {
  example: figma.code`<li class="list-file-excel"><a href="#" title="Scarica il documento">Nome del file</a></li>`,
  id: 'icon-link-document',
  metadata: {
    nestable: true,
  },
}
