// url=https://www.figma.com/design/wh4cIS4loTocyflgpCl1ce/UI-Library---Illustrazioni--icone--brand?node-id=8584-1436
// source=kit_posteit_current/assets-da/core/img/iconset/sprite.svg
// component=dettaglio/063a-map-m
import figma from 'figma'

// Icona senza property: il markup dipende solo dall'id nello sprite,
// che coincide col nome del componente Figma.
// Emette il solo <svg>: il wrapper <span class="icon"> lo mette il genitore
// (vedi i template in code-connect/action/), altrimenti si raddoppia.
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const ID = '063a-map-m'

export default {
  example: figma.code`<svg focusable="false"><title>Descrizione icona</title><use xlink:href="${SPRITE}#${ID}" href="${SPRITE}#${ID}"></use></svg>`,
  id: 'icon-063a-map-m',
  metadata: { nestable: true },
}
