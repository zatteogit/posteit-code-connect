// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2054-1303
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle-single-checkbox-radio
import figma from 'figma'

const instance = figma.selectedInstance

// Controllo + etichetta: nel kit è il `.form-check` completo
// (pills-light-genericform.html righe 849-853). È il contenitore che
// `.form-check` richiede — tutto il CSS dei radio/checkbox del DLS è scritto
// come `.form-check input` / `.form-check label`.
const label = instance.getString('value')

const type = instance.getEnum('type', {
  radio: 'radio',
  checkbox: 'checkbox',
})

const selected = instance.getEnum('selected', {
  false: false,
  true: true,
})

// `state` porta i tre stati misurati dal DOM il 05/08. Il valore che qui si
// chiamava `warning` è sempre stato l'errore del kit — istanziava la variante
// rossa dell'atomo e dipingeva #BA1B1B — ed è stato rinominato `error` in Figma.
// Tutti e tre i valori sono mappati.
const isDisabled = instance.getEnum('state', {
  enabled: false,
  disabled: true,
})

// `error` è un asse a sé: il kit rende la coppia disabilitato+errore, e la rende
// con il SEGNO grigio (vince il disabled) e l'ETICHETTA rossa. Il rosso del testo
// non è una regola di `.form-check`: è `.has-error .control-label`
// (core.css:5027 → 5035-5037), e arriva solo perché il <label> porta quella classe.
// `error` è una VARIANT con i valori stringa `true`/`false`, non un BOOLEAN:
// va letta con `getEnum` come le sorelle `selected` e `state`. Con `getBoolean`
// il valore non arriva, e la classe `has-error` non veniva mai emessa.
const hasError = instance.getEnum('error', {
  false: false,
  true: true,
})
const feedbackClass = hasError ? 'has-error' : ''

// Il controllo è un figlio già mappato: lo risolvo per id Code Connect invece di
// riscrivere l'<input>, così il template non si rompe se in Figma il layer viene
// rinominato. `findConnectedInstance` torna un ErrorHandle truthy in caso di
// fallimento, non `null`: per questo il controllo è su `type === 'INSTANCE'`.
const element = instance.findConnectedInstance('toggle-element-checkbox-radio')
let elementCode
if (element && element.type === 'INSTANCE') {
  elementCode = element.executeTemplate().example
}

const classes = ['form-check', feedbackClass].filter(Boolean).join(' ')

// L'ASSE `width` (fill|hug) NON SI LEGGE, DI PROPOSITO — non è una property
// dimenticata. Nel kit la distinzione inline/stacked la porta il CONTENITORE
// (`.form-inline .form-check { display: inline-block; max-width: 100% }`,
// core.css:4912-4916), non l'item: `<div class="form-check">` è identico nei due
// casi, e a cambiare è la classe del genitore, che emette `toggle-group`.
// In Figma l'asse serve perché il testo è FILL dentro un item che hugga e Figma
// risolve la circolarità sulla larghezza CORRENTE del figlio: senza l'asse l'item
// restava 232 col testo fermo a 196 qualunque etichetta ci si scrivesse.
// cc-gate: property-non-letta-dichiarata (width)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Lo stato di errore corrisponde a `.form-check.has-error` (core.css:5417-5424, 5510-5517).
// 2) Gli assi `state = enabled|disabled` ed `error = false|true` sono ortogonali:
//    il segno segue il `disabled` (grigio) e l'etichetta segue l'`error` (rossa).
// 3) `type` esiste sia qui sia sull'atomo, ma NON è duplicazione di emissione:
//    l'`<input type>` lo scrive solo l'atomo, e la property di questo
//    componente serve a scegliere quale variante dell'atomo mostrare. È il
//    modo normale in cui un genitore pilota un figlio.
// 4) L'`id` della label e quello dell'input devono corrispondere (`for` /
//    `aria-labelledby`) e sono per-istanza: emetto segnaposto coerenti fra i due
//    template (`toggle-01` / `toggle-01-label`). Vanno sostituiti in
//    integrazione, altrimenti due controlli nella stessa pagina collidono.
export default {
  example: figma.code`<div class="${classes}">${elementCode}<label id="toggle-01-label" class="control-label" for="toggle-01">${label}</label></div>`,
  id: 'toggle-single-checkbox-radio',
  metadata: {
    nestable: true,
    props: { type, selected, disabled: isDisabled, error: hasError, feedback: feedbackClass },
  },
}
