// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2610-35267
// source=kit_posteit_current/includes-da/object/pills-light-genericform-modal.html
// component=template-modale
import figma from 'figma'

const instance = figma.selectedInstance

// La modale completa. È l'unico componente di questa page che NON è una pagina:
// è un pannello sovrapposto, e come tale è davvero riusabile.
//
// Nel kit è `.modal.fade > .modal-dialog > .modal-content` con header, body e
// footer (pills-light-genericform-modal.html righe 46-72).
const breakpoint = instance.getEnum('breakpoint', {
  md: '',
  xs: '',
})

function child(id: string) {
  const node = instance.findConnectedInstance(id)
  if (node && node.type === 'INSTANCE') {
    return node.executeTemplate().example
  }
  return ''
}

const header = child('atoms-modal-header')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON APPARTIENE A QUESTA PAGE. `template-modale` sta fra i template di
//    pagina, ma è un componente vero e proprio — l'unico dei trenta. Va spostato
//    in Section o in Feedback, e il prefisso `template-` va tolto.
// 2) COMPLETA `.atoms/modal-header`. Quell'atomo emette la sola intestazione e
//    da solo non è utilizzabile (vedi il suo punto 5): questo componente è il
//    contenitore che gli mancava. Restano però fuori `.modal-body` e
//    `.modal-footer`, che qui emetto cablati perché nessuna property li governa.
// 3) MANCA LA VARIANTE `modal-lg`. Nel kit esiste `.modal-dialog.modal-lg`
//    (righe 77 e seguenti) per le modali che contengono un form: in Figma non
//    c'è nessuna variante di larghezza. Serve una VARIANT `size`.
// 4) MANCA LA VARIANTE `modal-basic`, che toglie sfondo e bordo all'header
//    (_base-element.scss 2417-2423) — vedi il punto 4 di
//    atoms-modal-header.figma.ts.
// 5) NESSUN TESTO HA UNA PROPERTY: né il contenuto del body né le label dei due
//    bottoni del footer. Emetto segnaposto. E nel kit quei bottoni sono in
//    inglese ("Close", "Save changes"): li emetto in italiano e segnalo la
//    correzione al kit.
// 6) `single-button/on-light` è dichiarato fra le dipendenze ma è di una LIBRERIA
//    ESTERNA, senza Code Connect. Nel kit i bottoni del footer sono
//    `btn btn-default` e `btn btn-primary`, cioè `button-group/default` di questo
//    file.
// 7) MANCA IL BACKDROP E LA GESTIONE DEL FOCUS. Una modale ha bisogno di
//    `.modal-backdrop`, del focus trap e del ritorno del focus all'elemento che
//    l'ha aperta: nel kit li gestisce Bootstrap, in Figma non sono modellati. Da
//    documentare come contratto di integrazione.
export default {
  example: figma.code`
    <div class="modal fade" id="modal-01" tabindex="-1" role="dialog" aria-labelledby="modal-01-label" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          ${header}
          <div class="modal-body">
            <h3>Sottotitolo</h3>
            <p>Contenuto della modale.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-default" data-dismiss="modal">Annulla</button>
            <button type="button" class="btn btn-primary">Conferma</button>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'page-template-modale',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
