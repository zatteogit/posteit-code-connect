// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-6299
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=list/file/item
import figma from 'figma'

const instance = figma.selectedInstance

const text = instance.getString('Text')
const state = instance.getEnum('state', {
  ready: 'ready',
  downloaded: 'downloaded',
})

// La differenza xs/sm è già espressa dalle utility Bootstrap sul markup.
// Entrambi i valori sono gestiti per evitare un valore `undefined` a runtime.
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
})

// Le azioni sono fisse nella forma del componente e il kit le rende come
// `<button>` (non link). Le istanze Figma dei bottoni sono rappresentazione
// visiva: non esiste una property che le esponga come slot/prop del markup.
const actionCode = state === 'ready'
  ? figma.code`<button class="btn btn-xs btn-primary m-0" aria-label="Scarica ${text}">Scarica</button>`
  : figma.code`<button class="btn btn-xs btn-default m-0" aria-label="Scarica di nuovo ${text}">Scarica di nuovo</button>`

// È l'unico esito previsto dall'include del kit (righe 111-117). L'asset è
// intenzionalmente quello autonomo del kit, non l'icona dello sprite.
const statusTag = state === 'downloaded'
  ? figma.code`<span class="tag tag-success fs-extrasmall m-2 me-3"><span class="icon"><img src="/assets-da/app/generic/img/input-state-success.svg" alt="File scaricato correttamente"></span>File scaricato</span>`
  : ''

export default {
  example: figma.code`
    <li class="list-file-excel">
      <div class="box-rack flex flex-column flex-sm-row box-cyan">
        <div class="box-wrap flex justify-content-sm-start flex-sm-grow-1">
          <div class="box-body"><a href="#" title="${text}">${text}</a></div>
        </div>
        <div class="box-wrap flex justify-content-end align-items-center mt-2 mt-sm-0">
          ${statusTag}${actionCode}
        </div>
      </div>
    </li>
  `,
  id: 'list-file-item',
  metadata: {
    nestable: true,
    props: { state, breakpoint },
  },
}
