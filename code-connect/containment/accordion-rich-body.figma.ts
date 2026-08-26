// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=15595-5262
// source=kit_posteit_current/includes-da/object/pills-light-accordion-more.html
// component=.building-blocks/accordion/rich-body
import figma from 'figma'

// Corpo riusabile inserito nello SLOT `Content` di
// `.building-blocks/accordion/item`: non è un secondo accordion. Il kit ripete
// lo stesso corpo nei sette pannelli di `pills-light-accordion-more.html`.
export default {
  example: figma.code`
    <div class="box-editable-area">
      <p>Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.</p>
      <ul class="list-check">
        <li>Maggiore efficacia della consegna grazie a due tentativi di recapito.</li>
        <li>Giacenza gratuita di 15 gg presso l'ufficio postale indicato nell'avviso.</li>
      </ul>
      <p>Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.</p>
    </div>
  `,
  id: 'building-blocks-accordion-rich-body',
  metadata: { nestable: true },
}
