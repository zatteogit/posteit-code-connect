// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8841-166211
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=text-field
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const placeholder = instance.getString('placeholder')
const value = instance.getString('value')
const supportingText = instance.getString('supporting-text')
const cents = instance.getString('cents')
const centPlaceholder = instance.getString('cent-placeholder')

const hasSupportingText = instance.getBoolean('has-supporting-text')
const hasTrailingIcon = instance.getBoolean('has-trailing-icon')
const hasPrefix = instance.getBoolean('has-prefix')
const hasCentsField = instance.getBoolean('has-cents-field')
const hasSuffix = instance.getBoolean('has-suffix')

// `state` produce due cose diverse: `disabled` è sia la classe sul `.form-group`
// (pills-light-genericform.html riga 86) sia l'attributo sull'input; `active` è
// il focus, che è una pseudo-classe
// (`.form-group:not(.has-error,.has-warning,.has-success) .form-control:focus`,
// _forms.scss 178-183) e non ha classe. Tutti e tre i valori sono mappati: un
// valore non mappato diventerebbe `undefined` a runtime.
const isDisabled = instance.getEnum('state', {
  default: false,
  active: false,
  disabled: true,
})

// `feedback` è la famiglia `has-*` sul `.form-group` (_forms.scss 185-243):
// colora bordo dell'input e addon. Tutti e quattro i valori sono mappati.
const feedbackClass = instance.getEnum('feedback', {
  none: '',
  error: 'has-error',
  warning: 'has-warning',
  valid: 'has-success',
})

// `content` decide cosa mostra il campo. `none` è il campo vuoto SENZA
// placeholder: nel kit è il caso più comune (`placeholder=""`, righe 30 e 36).
const content = instance.getEnum('content', {
  none: 'none',
  placeholder: 'placeholder',
  value: 'value',
})

// L'icona di stato è un figlio già mappato (`.input-state`): la riuso invece
// di riscrivere lo <span class="icon"><img>. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo è
// su `type === 'INSTANCE'`.
const stateAtom = instance.findConnectedInstance('atom-input-state')
let stateIconCode
if (feedbackClass && stateAtom && stateAtom.type === 'INSTANCE') {
  stateIconCode = stateAtom.executeTemplate().example
}

// Prefisso e suffisso sono lo STESSO atom (`.text-input-input-field-prefix`,
// cioè `.input-group-addon`), in due posti: prima e dopo l'input. Il suffisso è
// nato il 23/09 dallo stress «senza detach»: nel kit l'addon sta anche DOPO
// (`€` di «Importo parziale 1», pills-light-genericform.html riga 240), e in
// Figma l'unico modo di ottenerlo era staccare il componente.
// `findConnectedInstances` li restituisce in ordine di documento; il ramo regge
// sia se l'API include i nodi spenti (due elementi) sia se li esclude (uno).
const addonAtoms = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'atom-text-input-input-field-prefix')
  .filter((node) => node.type === 'INSTANCE')
let prefixAtom
let suffixAtom
if (addonAtoms.length >= 2) {
  prefixAtom = addonAtoms[0]
  suffixAtom = addonAtoms[1]
} else if (addonAtoms.length === 1) {
  if (hasSuffix && !hasPrefix) suffixAtom = addonAtoms[0]
  else prefixAtom = addonAtoms[0]
}
const prefixCode = hasPrefix && prefixAtom ? prefixAtom.executeTemplate().example : ''
const suffixCode = hasSuffix && suffixAtom ? suffixAtom.executeTemplate().example : ''

// L'icona in coda: nel kit sta dentro un `.input-group-addon` ed è quasi sempre
// cliccabile — calendario (riga 286), occhio della password (riga 337), popover
// dei dati extra (riga 194). L'icona stessa è un'istanza dello sprite, già
// mappata: la risolvo e la avvolgo io nell'<a> e nell'addon, che appartengono al
// campo e non all'icona. Vedi DIVERGENZE punto 3.
// `Icon Type` è stata AGGIUNTA al componente il 05/08 e questa emissione è
// tornata viva. Prima non esisteva: c'era il booleano `has-trailing-icon` che
// accende l'icona ma non l'INSTANCE_SWAP che dice QUALE, quindi
// `getInstanceSwap` restituiva `undefined`, `trailingIconCode` restava vuoto e
// con esso l'INTERO `.input-group-addon` — accendere il booleano non emetteva
// niente. Un parametro a metà che sembra funzionare, trovato dal controllo
// `tools/check_template_props.mjs`. Il nodo `Icon` c'era già in tutte e 16 le
// varianti, identico e non esposto: mancava solo la property.
const trailingIcon = hasTrailingIcon ? instance.getInstanceSwap('Icon Type') : null
let trailingIconCode
if (trailingIcon && trailingIcon.type === 'INSTANCE') {
  trailingIconCode = trailingIcon.executeTemplate().example
}
const trailingAddon = trailingIconCode
  ? figma.code`<div class="input-group-addon${
      isDisabled ? ' input-group-addon-disabled' : ''
    }"><a href="#" title="Apri"${isDisabled ? ' tabindex="-1"' : ''}><span class="icon">${trailingIconCode}</span></a></div>`
  : ''

// Il campo dei centesimi è un secondo <input> dentro un addon dedicato
// (`input-group-addon-decimals`, righe 262-266), con `maxlength="2"` e un
// `aria-label` proprio perché non ha label visibile.
const centsField = hasCentsField
  ? figma.code`<div class="input-group-addon input-group-addon-decimals${
      isDisabled ? ' input-group-addon-disabled' : ''
    }"><input type="text" maxlength="2" value="${cents}" placeholder="${centPlaceholder}" id="text-field-01-cents" class="form-control" aria-label="importo decimale"${
      isDisabled ? ' disabled' : ''
    }></div>`
  : ''

// `.stable` disattiva l'animazione dell'etichetta ed è obbligatoria quando il
// campo mostra un placeholder, altrimenti label e placeholder si sovrappongono:
// è scritto nella documentazione dell'include stesso
// (pills-light-genericform.html righe 100-104) e confermato da tutti i campi con
// placeholder del kit (righe 66, 240, 288, 336).
const labelClasses = ['control-label', content === 'placeholder' ? 'stable' : '']
  .filter(Boolean)
  .join(' ')

const groupClasses = ['form-group', 'form-group-abs', feedbackClass, isDisabled ? 'disabled' : '']
  .filter(Boolean)
  .join(' ')

const inputValue = content === 'value' ? value : ''
const inputPlaceholder = content === 'placeholder' ? placeholder : ''

const supporting = hasSupportingText
  ? figma.code`<small id="text-field-01-help" class="note">${supportingText}</small>`
  : ''

const input = figma.code`<input type="text" class="form-control" id="text-field-01" value="${inputValue}" placeholder="${inputPlaceholder}"${
  hasSupportingText ? ' aria-describedby="text-field-01-help"' : ''
}${isDisabled ? ' disabled' : ''}>`

// L'`.input-group` serve SOLO se c'è qualcosa attorno all'input: prefisso, icona
// in coda o campo centesimi. Un campo semplice nel kit non lo ha (righe 28-31):
// aggiungerlo cambierebbe il layout.
const needsGroup = Boolean(prefixCode) || Boolean(suffixCode) || Boolean(trailingAddon) || hasCentsField

const control = needsGroup
  ? figma.code`<div class="input-group">${prefixCode}${input}${suffixCode}${trailingAddon}${centsField}</div>`
  : input

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA IL TIPO DI CAMPO. C'è una sola property per il contenuto ma nessuna
//    per l'`<input type>`: nel kit lo stesso componente copre `text`, `tel`
//    (righe 113, 178), `number` (righe 245, 261) e `password` (riga 334). Emetto
//    `text` per tutti. Il tipo cambia la tastiera sui dispositivi mobili e la
//    validazione del browser: serve una VARIANT `type`.
// 2) `has-cents-field` HA SENSO SOLO CON UN PREFISSO MONETARIO. Nel kit il campo
//    decimale compare sempre insieme all'addon "€" e a `type="number"` (righe
//    258-266). In Figma le tre property sono indipendenti, quindi si può disegnare
//    un campo con i centesimi ma senza valuta. Andrebbero legate in un'unica
//    VARIANT `type=monetary`.
// 3) L'ICONA IN CODA È SEMPRE UN'AZIONE, MA NON HA MODO DI DIRLO. Nel kit
//    l'addon contiene un <a> (calendario, password) o un <button> (popover), con
//    `title` e `data-*` propri. In Figma c'è solo l'INSTANCE_SWAP dell'icona:
//    emetto un <a> generico con `title="Apri"`. Servono una VARIANT per
//    l'elemento e una property TEXT per il titolo, altrimenti l'azione non ha
//    nome accessibile.
// 4) (RISOLTA il 23/09) LO STATO DISABILITATO SCENDE NEGLI ATOMI. L'atom ha
//    `state=enabled|disabled` e dal 23/09 le varianti `state=disabled` del campo
//    portano prefisso e suffisso a `state=disabled` (prima restavano `enabled`,
//    e il prefisso di un campo disabilitato si disegnava attivo). Il template
//    dell'atom emette `input-group-addon-disabled` da solo. Dal 24/09 (giro 416)
//    anche il feedback scende: le varianti `feedback=error|warning|valid` portano
//    gli addon a `state=feedback`, che in Figma e' il colore del testo ereditato
//    (`color: inherit`, core.css 5012-5017) e nel markup non aggiunge classi.
// 5) `form-group-abs` è la classe dell'etichetta flottante ed è su TUTTI i campi
//    del kit: non è modellata in Figma, la emetto sempre. Se esistesse un campo
//    con etichetta fissa servirebbe una variante.
// 6) `id` e `aria-describedby` sono per-istanza e non hanno property: emetto
//    segnaposto. Il legame `label[for]` / `input[id]` è ciò che rende cliccabile
//    l'etichetta — l'include del kit lo segnala in grassetto come requisito
//    (righe 20-21) — e va ricucito in integrazione.
export default {
  example: figma.code`<div class="${groupClasses}"><label for="text-field-01" class="${labelClasses}">${stateIconCode}${label}</label>${control}${supporting}</div>`,
  id: 'text-field',
  metadata: {
    nestable: true,
    props: {
      content,
      feedback: feedbackClass,
      disabled: isDisabled,
      hasPrefix,
      hasSuffix,
      hasTrailingIcon,
      hasCentsField,
      hasSupportingText,
    },
  },
}
