// url=https://www.figma.com/design/wh4cIS4loTocyflgpCl1ce/UI-Library---Illustrazioni--icone--brand?node-id=15094-151
// source=kit_posteit_current/assets-da/core/img/iconset/sprite.svg
// component=dettaglio/066a-credit-card-m
import figma from 'figma'

// Icona senza property: il markup dipende solo dall'id nello sprite,
// che coincide col nome del componente Figma.
// Emette il solo <svg>: il wrapper <span class="icon"> lo mette il genitore
// (vedi i template in code-connect/action/), altrimenti si raddoppia.
//
// NOTA: questo componente Figma è stato creato il 29 luglio 2026 perché non
// esisteva — lo sprite e il kit avevano `066a-credit-card-m` (più le varianti
// `-neutral100` e `-primary33`), la libreria icone no, e la sequenza saltava da
// `065a-phone-iphone-m` a `067a-redeem-m`. Costruito dal file
// `066a-credit-card-m.svg` con `createNodeFromSvg`, quindi la geometria è quella
// del kit e non una ricostruzione: Vector 19,9×15,95 a (2, 4).
//
// Pubblicata il 30 luglio 2026 e agganciata: `.building-blocks/list/item`
// `icon=card` punta ora qui invece che a `038a-call-m`, la cornetta.
// Da sapere se si ricrea un'icona: finché il componente resta `UNPUBLISHED`,
// `importComponentByKeyAsync` risponde `Component with key ... not found` dagli
// altri file — e nel dialogo di pubblicazione i componenti NUOVI vanno spuntati
// a parte, quindi una pubblicazione può riuscire senza includerli.
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const ID = '066a-credit-card-m'

export default {
  example: figma.code`<svg focusable="false"><title>Descrizione icona</title><use xlink:href="${SPRITE}#${ID}" href="${SPRITE}#${ID}"></use></svg>`,
  id: 'icon-066a-credit-card-m',
  metadata: { nestable: true },
}
