// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3993-6893
// source=kit_posteit_current/pages/posteit-area/cerca/cerca.shtml
// component=text-field/search
import figma from 'figma'

const instance = figma.selectedInstance

const value = instance.getString('value')
const placeholder = instance.getString('placeholder')

// `state=filled` significa che il campo contiene un valore: non c'è nessuna
// classe, cambia solo l'attributo `value` dell'input. Entrambi i valori del set
// sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
const isFilled = instance.getEnum('state', {
  default: false,
  filled: true,
})

// Il bottone di ricerca è un figlio già mappato (`button/icon/on-light`): lo
// risolvo per id Code Connect invece di riscriverlo. `findConnectedInstance`
// torna un ErrorHandle truthy in caso di fallimento, non `null`: per questo il
// controllo è su `type === 'INSTANCE'`.
const searchButton = instance.findConnectedInstance('button-icon-on-light')
let searchButtonCode
if (searchButton && searchButton.type === 'INSTANCE') {
  searchButtonCode = searchButton.executeTemplate().example
}

// `.form-searchbar` è la barra di ricerca del kit: input a tutta larghezza con il
// bottone circolare sovrapposto a destra. Compare in otto pagine (cerca.shtml
// riga 76, cerca-risultati, cerca-mappa, assistenza-home, bacheca…), sempre con
// la stessa struttura: label sr-only, input, button.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ETICHETTA È OBBLIGATORIA E NON È MODELLATA. Nel kit c'è sempre una
//    `<label class="control-label sr-only">` ("Cerca in Poste Italiane",
//    cerca.shtml righe 77-78): invisibile ma indispensabile, perché il campo non
//    ha altro nome accessibile. In Figma non esiste nessuna property per quel
//    testo: emetto il testo del kit come segnaposto. Serve una property TEXT
//    `label`.
// 2) IL BOTTONE NEL KIT È UN `<button type="submit">`, non un `<a>`. Il template
//    di `button/icon/on-light` emette `<a class="btn …" href="#">`, che dentro un
//    form non invia nulla: cliccarlo non fa partire la ricerca. Riuso comunque il
//    figlio mappato — mai markup hardcoded — e segnalo lo scarto: serve una
//    variante `element` su `button/icon/on-light`, oppure un componente bottone
//    di submit dedicato.
// 3) `single-button/on-light` è dichiarato fra le dipendenze in Figma ma è un
//    componente di una LIBRERIA ESTERNA a questo file, senza Code Connect. Non è
//    risolvibile e nel kit non gli corrisponde nulla di distinto dal bottone
//    icona: va rimosso dal componente o sostituito con `button/icon/on-light`.
// 4) MANCA IL `<form>`. Nel kit `.form-searchbar` sta sempre dentro un
//    `<form aria-label="…">` con la sua action: senza, il campo non è inviabile.
//    Non lo emetto perché appartiene alla pagina, non al componente, ma va
//    aggiunto in integrazione.
// 5) `state` NON COPRE IL CAMPO IN FOCUS né quello disabilitato, che gli altri
//    campi di questa page modellano. Se la barra di ricerca non li prevede va
//    bene, ma è una scelta da confermare col team.
export default {
  example: figma.code`
    <div class="form-group form-searchbar">
      <label id="search-01-label" class="control-label sr-only" for="search-01">Cerca in Poste Italiane</label>
      <input type="text" class="form-control" id="search-01" value="${
        isFilled ? value : ''
      }" placeholder="${placeholder}">
      ${searchButtonCode}
    </div>
  `,
  id: 'text-field-search',
  metadata: {
    nestable: true,
    props: { filled: isFilled },
  },
}
