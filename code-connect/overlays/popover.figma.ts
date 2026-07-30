// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2131-5104
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=popover
import figma from 'figma'

const instance = figma.selectedInstance

// Il popover del DLS è quello di Bootstrap: nel sorgente del kit NON esiste come
// markup: si dichiara sul TRIGGER con `data-toggle="popover"`,
// `data-placement="…"` e `data-content="…"` (pills-light-genericform.html righe
// 191 e 222), e il JS costruisce il pannello a runtime. Il CSS lo ritocca in
// `_base-element.scss` 2432-2457 (`.popover`, `.popover-title`,
// `.popover-content` e le quattro frecce `.popover.top>.arrow::after` e sorelle).
//
// Emetto quindi la struttura che Bootstrap genera, che è l'unica forma in cui il
// popover esiste nel DOM. Vedi DIVERGENZE punto 1.
//
// La property è la posizione. Si chiamava `Property 1` — il nome automatico di
// Figma — ed è stata rinominata `placement`; il valore `botton` era un refuso ed
// è ora `bottom`. Vedi DIVERGENZE punto 2.
//
// Tutti e quattro i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Prima della rinomina `left` — che è il valore di
// DEFAULT della property — non era mappato affatto, mentre lo era un `bottom`
// che in Figma non esisteva.
const placement = instance.getEnum('placement', {
  left: 'left',
  top: 'top',
  right: 'right',
  bottom: 'bottom',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL POPOVER NON SI SCRIVE, SI DICHIARA. Nel kit non c'è nessun `.popover` nel
//    sorgente: chi integra scrive gli attributi `data-*` sul bottone che lo apre,
//    non il pannello. Questo template emette il markup generato, che serve a
//    capire com'è fatto ma NON va copiato in pagina. La cosa utile da mappare
//    sarebbe il TRIGGER — un bottone con `data-toggle`, `data-placement` e
//    `data-content` — che in Figma non è modellato come componente.
// 2) `Property 1` È UN NOME AUTOMATICO, quello che Figma assegna a una variante
//    senza nome: va rinominata `placement`. Il valore `botton` è inoltre un
//    refuso per `bottom`: lo mappo sulla stessa posizione perché altrimenti
//    resterebbe `undefined`, ma va corretto in Figma. Manca anche il valore
//    `left`, che il CSS del DLS supporta (`.popover.left>.arrow::after`, riga
//    2450) e che il kit usa (`data-placement="left"`).
// 3) NESSUN TESTO HA UNA PROPERTY: né il titolo né il contenuto. Emetto
//    segnaposto. Nel kit il contenuto arriva da `data-content` sul trigger, il
//    titolo da `title` o `data-original-title`.
// 4) Il popover di Bootstrap non è raggiungibile da tastiera senza
//    configurazione aggiuntiva (`data-trigger="focus"` o gestione manuale): è un
//    problema di accessibilità del costrutto, da valutare col team prima di
//    diffonderne l'uso.
export default {
  example: figma.code`<div class="popover ${placement}" role="tooltip"><div class="arrow"></div><h3 class="popover-title">Titolo</h3><div class="popover-content">Testo del popover.</div></div>`,
  id: 'popover',
  metadata: {
    nestable: true,
    props: { placement },
  },
}
