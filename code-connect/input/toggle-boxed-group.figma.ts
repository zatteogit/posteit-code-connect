// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2076-4704
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle/boxed-group
import figma from 'figma'

const instance = figma.selectedInstance

const subtitle = instance.getString('subtitle')

const hasSubtitle = instance.getBoolean('has-subtitle')

// `has-acceptance-marks` mostra la fila di loghi dei circuiti di pagamento sotto
// l'etichetta (pills-light-genericform.html righe 1011-1032).
const hasAcceptanceMarks = instance.getBoolean('has-acceptance-marks')

// `selected` è l'attributo `checked` sull'input, non una classe: il bordo blu
// della box è disegnato dal CSS a partire dallo stato del radio.
const selected = instance.getEnum('selected', {
  false: false,
  true: true,
})

// REFUSO NEL VALORE — CORRETTO (vedi DIVERGENZE punto 1). Il valore
// dell'enum `type` si chiamava `reccomended`; è stato rinominato `recommended`
// in Figma. Aggiunge il tag accanto all'etichetta: nel kit
// `<span class="tag fs-extrasmall ms-2">Più rapido</span>` DENTRO la <label>
// (riga 1010). Entrambi i valori sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
const isRecommended = instance.getEnum('type', {
  default: false,
  recommended: true,
})

// Il tag è un figlio già mappato: lo riuso invece di riscrivere lo <span>.
// L'etichetta e' il `value` del controllo annidato: nel kit il testo sta DENTRO
// la <label> del `.form-check`, che e' emessa dal figlio. Lo risolvo per id Code
// Connect. `findConnectedInstance` torna un ErrorHandle truthy in caso di
// fallimento, non `null`: per questo il controllo e' su `type === 'INSTANCE'`.
const control = instance.findConnectedInstance('toggle-single-checkbox-radio')
const label =
  control && control.type === 'INSTANCE' ? control.getString('value') : 'Etichetta opzione'

const tag = instance.findConnectedInstance('atom-tag')
let tagCode
if (isRecommended && tag && tag.type === 'INSTANCE') {
  tagCode = tag.executeTemplate().example
}
const labelTag = tagCode ? figma.code` ${tagCode}` : ''

// Nel kit i loghi dei circuiti sono sei <img> in una lista inline (righe
// 1012-1031). In Figma sono istanze di `Carte/Conto BancoPosta` e
// `Carte/Circuiti`, componenti di una LIBRERIA ESTERNA a questo file, che non
// hanno (e non possono avere qui) un Code Connect — vedi DIVERGENZE punto 3.
// Emetto quindi il markup del kit con un logo segnaposto.
const PAYMENTS = '/assets-da/app/generic/img'
const acceptanceMarks = hasAcceptanceMarks
  ? figma.code`<div class="ms-5 ps-1"><ul class="list-unstyled list-inline"><li class="px-0 pb-1"><img alt="Paga con Postepay" src="${PAYMENTS}/payments-PagaPp.png" srcset="${PAYMENTS}/payments-PagaPp@2x.png 2x"></li></ul></div>`
  : ''

// Il sottotitolo nel kit è un <div> di solo testo, senza classe di tipografia
// (righe 1046 e 1058): porta solo il rientro che lo allinea all'etichetta.
const subtitleBlock = hasSubtitle ? figma.code`<div class="ms-5 ps-1">${subtitle}</div>` : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) REFUSO NEL VALORE — CORRETTO. Il valore dell'enum `type` si chiamava
//    `reccomended`; è stato rinominato `recommended` (due `m`) in Figma.
//    Stesso refuso già corretto su `Card/detailed/bg` (property, non valore).
// 2) ~~Manca l'etichetta~~ RISOLTA il 05/08 senza aggiungere una property: il
//    testo principale vive nel controllo annidato `toggle/single/checkbox-radio`,
//    che ha gia' la sua property TEXT `value`, e lo leggo da li'. Aggiungerne una
//    seconda sul genitore avrebbe creato l'ennesima property duplicata fra
//    genitore e figlio (`DIVERGENZE-FIGMA.md` A5), da tenere allineata a mano.
// 2b) NOTA STORICA. Il componente ha una property TEXT per il SOTTOTITOLO ma
//    non per il testo principale dell'opzione ("Paga ora", "Paga con una ricarica
//    SIM"), che è la cosa che l'utente sceglie. Emetto un segnaposto. Serve una
//    property TEXT `label`.
// 3) I LOGHI DEI CIRCUITI VENGONO DA UNA LIBRERIA ESTERNA (`Carte/Conto
//    BancoPosta`, `Carte/Circuiti`) e non sono risolvibili da qui, mentre nel kit
//    sono sei <img> con `srcset` in una `ul.list-unstyled.list-inline`. Emetto un
//    solo logo segnaposto: l'elenco reale è un dato applicativo (quali circuiti
//    sono accettati), non una scelta di design, e andrebbe trattato come tale.
// 4) IL GRUPPO NON C'È. Questo componente si chiama "boxed-GROUP" ma disegna UNA
//    SOLA opzione: nel kit sono n `.box-rack` fratelli dentro un `<fieldset>` con
//    la sua `<legend>` (righe 1000-1064), ed è la legend a dare il nome al gruppo
//    per gli screen reader. Qui emetto il singolo `.box-rack`. Va rinominato in
//    `toggle/boxed` e creato un vero gruppo, oppure aggiunto uno slot `Items`.
// 5) Il controllo NON è un'istanza di `toggle/element/checkbox-radio`, benché sia
//    lo stesso `<input type="radio">`: in Figma è disegnato a parte. Non posso
//    quindi riusare quel template e scrivo l'input qui. Va sostituito con
//    l'istanza dell'atomo.
// 6) `id` e `name` sono per-istanza e non hanno property: come su tutti i gruppi
//    di radio di questa libreria, il `name` condiviso è ciò che rende le opzioni
//    mutuamente esclusive e va ricucito in integrazione.
export default {
  example: figma.code`
    <div class="box-rack">
      <div class="box-wrap">
        <div class="box-body">
          <div class="form-check form-boxed">
            <input name="boxed-group-01" type="radio" id="boxed-01"${
              selected ? ' checked' : ''
            } aria-labelledby="boxed-01-label boxed-group-01-legend">
            <label id="boxed-01-label" class="control-label" for="boxed-01">${label}${labelTag}</label>
            ${acceptanceMarks}
            ${subtitleBlock}
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'toggle-boxed-group',
  metadata: {
    nestable: true,
    props: { selected, recommended: isRecommended, hasSubtitle, hasAcceptanceMarks },
  },
}
