// url=https://www.figma.com/design/wh4cIS4loTocyflgpCl1ce/UI-Library---Illustrazioni--icone--brand?node-id=8584-1204
// source=kit_posteit_current/assets-da/core/img/iconset/sprite.svg
// component=base/008a-navigate-next-m
import figma from 'figma'

// Icona senza property: il markup dipende solo dall'id nello sprite,
// che coincide col nome del componente Figma.
// Emette il solo <svg>: il wrapper <span class="icon"> lo mette il genitore
// (vedi i template in code-connect/action/), altrimenti si raddoppia.
// Il componente era nominato 008b-navigate-next-m in Figma: rinominato in 008a
// per allinearlo allo sprite (008b era gia' di navigate-before).
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const ID = '008a-navigate-next-m'

export default {
  example: figma.code`<svg focusable="false"><title>Descrizione icona</title><use xlink:href="${SPRITE}#${ID}" href="${SPRITE}#${ID}"></use></svg>`,
  id: 'icon-008a-navigate-next-m',
  metadata: { nestable: true },
}
