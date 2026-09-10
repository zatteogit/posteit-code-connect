// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2276-11142
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=slider
import figma from 'figma'

const instance = figma.selectedInstance

// La range bar completa. Nel kit
// (pills-light-genericform-otherelements.html righe 720-734):
//   <div class="container-range-slider">
//     <label class="control-label mb-4" for="…">…</label>
//     <div class="form-range [form-range-disabled]">
//       <input type="range" min max value step list="…">
//       <output class="form-range-rangeBubble" for="…" aria-label="…"></output>
//       <div class="form-range-track"></div>
//       <datalist id="…">…option…</datalist>
//     </div>
//   </div>
// L'`<output>` è la bolla che mostra il valore corrente e la riempie il JS;
// `.form-range-track` è il binario disegnato sopra a quello nativo.

// `state` mescola due assi — vedi DIVERGENZE punto 2. Solo `disabled` ha una
// controparte: `form-range-disabled` sul `.form-range` (riga 754) più
// l'attributo `disabled` sull'input. Tutti e tre i valori sono mappati: un
// valore non mappato diventerebbe `undefined` a runtime.
const isDisabled = instance.getEnum('state', {
  default: false,
  enabled: false,
  disabled: true,
})

// `value` in Figma è un ENUM a cinque valori, non un numero — vedi DIVERGENZE
// punto 1. Tutti e cinque sono mappati: `getEnum` su un valore non mappato
// restituisce `undefined`, quindi l'attributo uscirebbe `value=""` senza che
// nessun gate se ne accorga (il markup resta valido). ⚠ `25` e `75` sono nati
// dopo questo template, e sono proprio i due che il kit rende davvero.
const value = instance.getEnum('value', {
  0: '0',
  25: '25',
  50: '50',
  75: '75',
  100: '100',
})

// Il binario è un figlio già mappato: lo risolvo per id Code Connect.
const track = instance.findConnectedInstance('atom-slider-item-track')
let trackCode
if (track && track.type === 'INSTANCE') {
  trackCode = track.executeTemplate().example
}

// Le tacche sono istanze figlie ripetute: le risolvo tutte per id Code Connect —
// condividono il nome del layer, quindi `findConnectedInstance` restituirebbe
// sempre la prima. `executeTemplate()` torna `ResultSection[]`: le sezioni vanno
// solo interpolate, mai concatenate con `+` o `.join()`.
const items = instance.findConnectedInstances((node) => node.codeConnectId() === 'atom-slider-item')

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const item1 = itemAt(0)
const item2 = itemAt(1)
const item3 = itemAt(2)
const item4 = itemAt(3)
const item5 = itemAt(4)

const rangeClasses = ['form-range', isDisabled ? 'form-range-disabled' : ''].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `value` È UN ENUM A CINQUE VALORI (0 / 25 / 50 / 75 / 100), ma nel DOM è
//    un numero qualsiasi fra `min` e `max`. Le cinque varianti documentano
//    cinque posizioni del cursore, non le uniche possibili; il kit ne rende TRE
//    (25, 75 e 50). Serve una property TEXT (o NUMBER) `value`, più `min`,
//    `max` e `step`, che oggi non esistono affatto: senza `step` la barra a
//    tacche non è configurabile.
// 2) `state` HA TRE VALORI DI CUI DUE UGUALI: `default` ed `enabled` producono
//    lo stesso markup. Va ridotto a `enabled|disabled`, oppure `default` va
//    ridefinito se doveva indicare qualcos'altro.
// 3) MANCA L'ETICHETTA. Non c'è nessuna property TEXT per la
//    `<label class="control-label mb-4">` che nel kit precede ogni range bar
//    (riga 721) e senza la quale il controllo non ha nome accessibile. Emetto un
//    segnaposto.
// 4) MANCA L'`aria-label` DELLA BOLLA. Nel kit l'`<output>` porta un aria-label
//    esplicito ("Valore indicato nella rangebar microstep 01…", riga 723) perché
//    il valore corrente sia annunciato. Non è modellato: emetto un testo
//    generico, da sostituire in integrazione.
// 5) IL NUMERO DI TACCHE È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo
//    fino a cinque istanze figlie, quante ne hanno tutti gli esempi del kit
//    (0/25/50/75/100). Se in Figma ce ne sono di più, le successive NON vengono
//    emesse. Serve una property SLOT.
// 6) Il rapporto fra tacche e `step` non è modellato in nessuna delle due parti:
//    nel kit `step="0.1"` con cinque marcatori produce una barra continua con
//    tacche solo decorative, mentre `step="25"` la rende davvero a scatti. Sono
//    due controlli diversi che condividono il markup — da distinguere con una
//    variante. ⚠ E i tre slider del kit hanno `step` 25 / 0.1 / 5 sui valori
//    25 / 75 / 50: una corrispondenza value→step su tre casi è una coincidenza
//    del campione, non una regola, quindi qui `step` resta cablato a 25 e
//    dichiarato invece che dedotto.
export default {
  example: figma.code`
    <div class="container-range-slider">
      <label class="control-label mb-4" for="range-01">Etichetta</label>
      <div class="${rangeClasses}">
        <input id="range-01" type="range" min="0" max="100" value="${value}" step="25" list="range-01-markers"${
          isDisabled ? ' disabled' : ''
        }>
        <output class="form-range-rangeBubble" for="range-01" aria-label="Valore indicato nella barra"></output>
        ${trackCode}
        <datalist id="range-01-markers">${item1}${item2}${item3}${item4}${item5}</datalist>
      </div>
    </div>
  `,
  id: 'slider',
  metadata: {
    nestable: true,
    props: { value, disabled: isDisabled },
  },
}
