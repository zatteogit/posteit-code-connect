// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-11862
// source=kit_posteit_current/pages/posteit-area/iniziative/posteid/posteid.shtml
// component=posteid-user-link
// ⚠ RIPUNTATO il 06/09. Il nodo 15959:4455 e' CANCELLATO (getNodeByIdAsync risponde
// NULL) e il gemello vivo porta lo stesso nome, dentro il proprio sample tray su
// Containment. Autorizzato dal confronto property per property: `label:TEXT` di qua e
// `label:TEXT` di la', ed e' l'unica che questo template legge.
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')

export default {
  example: figma.code`
    <a class="btn btn-xs btn-default btn-link m-0" title="Cliente Business? Accedi qui" href="/pages/posteit-area/private/myposte/">
      <span class="icon me-1">
        <svg focusable="false">
          <title>${label}</title>
          <use xlink:href="/assets-da/core/img/iconset/sprite.svg#080a-person-m" href="/assets-da/core/img/iconset/sprite.svg#080a-person-m"></use>
        </svg>
      </span>
      ${label}
    </a>
  `,
  id: 'posteid-user-link',
  metadata: { nestable: true, props: { label } },
}
