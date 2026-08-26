// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-6299
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=.building-blocks/list/file/item
import figma from 'figma'

const instance = figma.selectedInstance

const text = instance.getString('Text')
// L'asse si chiama `action` dal 05/08, perché è l'azione a distinguere le tre
// rese del kit, non uno «stato» della riga: `download` e `downloaded` variano il
// bottone (e il tag d'esito), `delete` è la riga del file CARICATO
// (pills-light-genericform.html:719-760), che ha un link con l'icona invece di un
// bottone e una geometria di riga sua — 63,64 contro 68 a sm+, 88 contro 106 a xs.
const action = instance.getEnum('action', {
  download: 'download',
  downloaded: 'downloaded',
  delete: 'delete',
})

// ⚠ NIENTE ASSE `breakpoint`, e non è una dimenticanza.
// La differenza xs/sm è già espressa dalle utility Bootstrap sul markup
// (`mt-2 mt-sm-0`), quindi l'asse è stato tolto dal componente (giro «quante
// varianti responsive servono», 06/08). Fino all'08/08 questo template
// continuava a leggerlo: `getEnum` tornava `undefined` senza errore. Trovato da
// `tools/check_template_props.mjs`.

// Le tre azioni sono fisse nella forma del componente: il kit ne rende esattamente
// tre e non un numero arbitrario, quindi restano un asse e non uno slot. Il wrap
// dell'azione porta `align-items-center mt-2 mt-sm-0` SOLO nella lista download —
// misurato: 8px fra titolo e azione a xs lì, 0 ovunque sulla riga caricata.
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// La riga caricata non ha un bottone: ha un <a> con l'icona nascosta a xs e la
// parola «elimina» al suo posto (`.hidden-xs` / `.visible-xs`), ed è una regola di
// modo vera — misurato 767 ≠ 768, mentre 375 e 414 coincidono.
const deleteCode = figma.code`<a href="#" title="Elimina il documento ${text}"><span class="icon hidden-xs"><svg focusable="false"><title>Elimina il documento</title><use xlink:href="${SPRITE}#036a-delete-m" href="${SPRITE}#036a-delete-m"></use></svg></span><span class="visible-xs fs-small fw-semibold">elimina</span></a>`

const actionCode =
  action === 'delete'
    ? deleteCode
    : action === 'download'
      ? figma.code`<button class="btn btn-xs btn-primary m-0" aria-label="Scarica ${text}">Scarica</button>`
      : figma.code`<button class="btn btn-xs btn-default m-0" aria-label="Scarica di nuovo ${text}">Scarica di nuovo</button>`

// È l'unico esito previsto dall'include del kit (righe 111-117). L'asset è
// intenzionalmente quello autonomo del kit, non l'icona dello sprite.
const statusTag = action === 'downloaded'
  ? figma.code`<span class="tag tag-success fs-extrasmall m-2 me-3"><span class="icon"><img src="/assets-da/app/generic/img/input-state-success.svg" alt="File scaricato correttamente"></span>File scaricato</span>`
  : ''

export default {
  example: figma.code`
    <li class="list-file-excel">
      <div class="box-rack flex flex-column flex-sm-row box-cyan">
        <div class="box-wrap flex justify-content-sm-start flex-sm-grow-1">
          <div class="box-body"><a href="#" title="${text}">${text}</a></div>
        </div>
        <div class="box-wrap flex justify-content-end${
          action === 'delete' ? '' : ' align-items-center mt-2 mt-sm-0'
        }">
          ${statusTag}${actionCode}
        </div>
      </div>
    </li>
  `,
  id: 'list-file-item',
  metadata: {
    nestable: true,
    props: { action },
  },
}
