// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=20368-676
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table-row_pacchetti
import figma from 'figma'

const instance = figma.selectedInstance

// La riga della tabella «Pacchetti assicurativi» (righe 120-236): la prima cella
// dell'intestazione è un `<td>` vuoto, le colonne sono `text-center w-25`, e le
// celle di corpo portano l'icona di incluso (`icon-success`, 010a-check-m) o di
// non incluso (`icon-error`, 009a-close-m).
const ok = figma.code`<td class="text-center"><span class="icon icon-success"><svg focusable="false"><title>Presente</title><use xlink:href="/assets-da/core/img/iconset/sprite.svg#010a-check-m" href="/assets-da/core/img/iconset/sprite.svg#010a-check-m"></use></svg></span></td>`
const no = figma.code`<td class="text-center"><span class="icon icon-error"><svg focusable="false"><title>Non incluso</title><use xlink:href="/assets-da/core/img/iconset/sprite.svg#009a-close-m" href="/assets-da/core/img/iconset/sprite.svg#009a-close-m"></use></svg></span></td>`
const row = instance.getEnum('type', {
  header: figma.code`<tr><td>&nbsp;</td><th scope="col" class="text-center w-25">Piano sanitario base</th><th scope="col" class="text-center w-25">Piano integrativo</th><th scope="col" class="text-center w-25">Polizza infortuni</th></tr>`,
  'row-header': figma.code`<tr><th scope="row">Check-up assistenza</th>${ok}${no}${ok}</tr>`,
})

export default {
  example: figma.code`${row}`,
  id: 'table-row_pacchetti',
  metadata: { nestable: true },
}
