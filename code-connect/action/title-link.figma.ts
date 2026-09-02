// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18625-592
// source=kit_posteit_current/includes-da/object/cards-default-icon-01.html
// component=building-block-title-link
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')

// PERCHÉ NON È `building-block-link`. Quella famiglia modella `.btn.btn-link`,
// che azzera padding e raggio e fissa `height: 1.5rem` = 24 (core.css:10322):
// scatola 24, corpo 16/24. Questo è un `<a>` dentro un `<h3 class="cards-text-heading">`
// senza nessuna classe `.btn`: scatola 30, corpo 20/30 Semi Bold. Due ancore
// diverse, due famiglie — e i sette nodi che lo usavano erano stati SCOLLEGATI da
// `link/default` proprio per cambiarne la tipografia, che è il sintomo del
// componente mancante.
//
// IL CORPO NON VIENE DA UNA CLASSE. `.panel-cards .cards-text-heading`
// (core.css:9073) dichiara solo `margin-top: 0` e `color: inherit`: il 20/30
// Semi Bold è la regola base di `h3`, il blu è la regola generica `a`, e l'hover
// (#4270E4 + underline) è `a:hover` (core.css:153). Quindi IL MARKUP VALE SOLO
// DENTRO `h3.cards-text-heading`: fuori da lì il testo cade a 16 e il link non è
// più un titolo. L'`<h3>` lo emette la card, non questo componente.

// Nel kit gli stati sono pseudo-classi, quindi nessuno porta una classe.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
})

const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}
// `.panel-cards .cards-text-heading .icon` è alta 1.75rem con line-height 1.75rem
// (core.css:9083): 24×28, inline-block, DENTRO l'`<a>` — non accanto.
const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

const iconPosition = instance.getEnum('Icon Position', {
  leading: 'leading',
  trailing: 'trailing',
})
const hasIcon = instance.getBoolean('Has Icon')
const hasLeadingIcon = hasIcon && iconPosition === 'leading'
const hasTrailingIcon = hasIcon && iconPosition === 'trailing'

// [Is Link] Stessa property non visiva delle altre famiglie che emettono un
// elemento interattivo: true → `<a href>`, false → `<button type="button">`.
// Nel kit il titolo della card è sempre un `<a>` (è un link di navigazione),
// quindi il default true è anche l'unico caso osservato; la property resta per
// coerenza con le sorelle e perché il markup del titolo non è vincolato.
const isLink = instance.getBoolean('Is Link')

const classes = [stateClass].filter(Boolean).join(' ')
const classAttr = classes ? figma.code` class="${classes}"` : ''

export default {
  example: isLink
    ? figma.code`<a${classAttr} href="#" title="${label}">${
        hasLeadingIcon ? iconMarkup : ''
      }${label}${hasTrailingIcon ? iconMarkup : ''}</a>`
    : figma.code`<button type="button"${classAttr} title="${label}">${
        hasLeadingIcon ? iconMarkup : ''
      }${label}${hasTrailingIcon ? iconMarkup : ''}</button>`,
  id: 'title-link',
  metadata: { nestable: true, props: { element: isLink ? 'a' : 'button' } },
}
