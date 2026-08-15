// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2030-5760
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle/element/checkbox-radio
import figma from 'figma'

const instance = figma.selectedInstance

// Il solo controllo, senza etichetta: nel kit è l'`<input>` dentro
// `.form-check` (pills-light-genericform.html righe 850-853 per i radio,
// 906-909 per i checkbox). Il quadrato/cerchio disegnato è tutto CSS
// sull'input stesso — non c'è nessuno <span> decorativo da emettere.
// Entrambi i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const type = instance.getEnum('type', {
  radio: 'radio',
  checkbox: 'checkbox',
})

// `selected` è l'attributo `checked`, non una classe.
const selected = instance.getEnum('selected', {
  false: false,
  true: true,
})

// `state` porta i tre stati che il kit rende davvero su questo segno:
//   enabled / disabled -> l'attributo `disabled` sull'input;
//   error              -> la classe `has-error`, che però sta sul `.form-check`
//                         genitore (riga 891), non sull'input.
// Tutti e tre i valori sono mappati.
const isDisabled = instance.getEnum('state', {
  enabled: false,
  disabled: true,
})

// `error` è una VARIANT con i valori stringa `true`/`false`, non un BOOLEAN:
// va letta con `getEnum` come le sorelle `selected` e `state`.
const hasError = instance.getEnum('error', {
  false: false,
  true: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ~~`state` con il valore scritto con lo spazio ("enabled error")~~ CHIUSA il
//    05/08: il valore è stato rinominato `error` e tutta la catena toggle usa
//    ora un solo vocabolario. E il 05/08, misurata la coppia, gli assi sono
//    diventati **due e ortogonali**: `state = enabled|disabled` più un BOOLEAN
//    `error`. Sul SEGNO l'errore vale solo da abilitato — a disabilitato vince il
//    grigio, per **specificità** sul radio (0,4,2 contro 0,3,2) e per **ordine di
//    sorgente** sul checkbox, dove `:not(:checked)` porta la specificità del suo
//    argomento e le due regole pareggiano. Per questo la matrice dell'atomo resta
//    **sparsa**: `disabled + error` non esiste, perché renderebbe come `disabled`.
// 2) L'ERRORE NON È ESPRIMIBILE QUI. `has-error` sta sul `.form-check`, che è
//    emesso dal genitore `toggle/single/checkbox-radio`: un atomo che emette solo
//    l'<input> non può dichiararlo. Espongo il valore in metadata.props e lo
//    faccio leggere al genitore, ma la property andrebbe spostata lì.
// 3) `id` e `name` sono per-istanza e non hanno property in Figma: li emetto come
//    segnaposto. Sui radio il `name` è ciò che rende le opzioni mutuamente
//    esclusive e appartiene al GRUPPO (`toggle/group`), non al singolo controllo:
//    finché non c'è una property sul gruppo, va corretto in integrazione.
// 4) Nel kit l'input porta sempre `aria-labelledby` con DUE id — quello della
//    propria label e quello della legend del gruppo (riga 851) — così lo screen
//    reader annuncia "Radio di esempio 1, Label relative 1". Nessuno dei due è
//    modellato in Figma: qui emetto solo il primo, che il genitore conosce.
export default {
  example: figma.code`<input type="${type}" id="toggle-01" name="toggle-group"${
    selected ? ' checked' : ''
  }${isDisabled ? ' disabled' : ''} aria-labelledby="toggle-01-label">`,
  id: 'toggle-element-checkbox-radio',
  metadata: {
    nestable: true,
    props: { type, selected, disabled: isDisabled, error: hasError },
  },
}
