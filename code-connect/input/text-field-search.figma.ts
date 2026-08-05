// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3993-6893
// source=kit_posteit_current/pages/posteit-area/cerca/cerca.shtml
// component=text-field/search
import figma from 'figma'

const instance = figma.selectedInstance

const value = instance.getString('value')
const placeholder = instance.getString('placeholder')

// `state=filled` significa che il campo contiene un valore: non c'è nessuna
// classe, cambia solo l'attributo `value` dell'input.
//
// `state=active` è il FUOCO, aggiunto al set il 05/08 perché il kit lo rende e
// i due fratelli (`select`, `text-field`) ce l'avevano già. Come `filled` non
// porta nessuna classe — è la pseudo-classe `:focus` — e per il markup si
// comporta come `default`: campo vuoto.
//
// ⚠ Misurato dal DOM, e non era ovvio: la regola specifica della searchbar
// `.form-searchbar .form-control:focus` (`core.css:5130`) è **vuota**, ma il
// campo a fuoco passa comunque a `2px #0047BB` — il blu arriva dalla regola
// generica `.form-group:not(.has-error,.has-warning,.has-success)
// .form-control:focus` (`:4949`). Una regola vuota non è l'assenza di una
// regola: è l'assenza di una *specializzazione*, e la cascata continua a valere.
//
// Tutti e tre i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime, ed è la classe di difetto che
// `tools/check_template_props.mjs` non vede (la property esiste, è il VALORE a
// mancare).
const isFilled = instance.getEnum('state', {
  default: false,
  filled: true,
  active: false,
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
