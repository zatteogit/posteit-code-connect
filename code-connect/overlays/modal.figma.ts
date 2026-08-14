// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2610-35267
// source=kit_posteit_current/includes-da/object/pills-light-genericform-modal.html
// component=Modal
import figma from 'figma'

const instance = figma.selectedInstance

// La modale completa. È l'unico componente di questa page che NON è una pagina:
// è un pannello sovrapposto, e come tale è davvero riusabile.
//
// Nel kit è `.modal.fade > .modal-dialog > .modal-content` con header, body e
// footer (pills-light-genericform-modal.html righe 46-72).
//
// ATTENZIONE — varianti breakpoint. Il set le ha tutte e quattro, e il markup
// non cambia con nessuna: l'unica proprietà che si muove col breakpoint è
// l'ombra (`0 3px 9px` a xs, `0 5px 15px` da 768 — vedi il punto 7 più sotto),
// che è CSS sullo stesso markup. Tutti i valori mappano quindi a stringa vuota
// — mappati TUTTI, così nessuno resta `undefined` — e la property resta
// esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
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
// 3) ~~Manca la variante `modal-lg`~~ AGGIUNTA il 05/08 come valore dell'asse
//    `form`, e la matrice è volutamente **sparsa**: `form=lg` esiste solo a `md`
//    e `lg`, perché sotto 992 una `.modal-lg` è larga **quanto una normale**
//    (600) e due varianti identiche alle sorelle sarebbero copertura inventata.
//    È la banda 768-991, la divergenza più probabile e la meno visibile.
// 4) ~~Manca la variante `modal-basic`~~ AGGIUNTA il 05/08 come terzo valore di
//    `form`. Non è «l'header senza il giallo»: toglie il fondo E il
//    `border-bottom`, porta il `padding-bottom` dell'header da 16 a 8 e quello
//    del body da 16 a 8 (core.css:9800-9808), e nel kit non ha footer. È l'unica
//    forma che una pagina di **produzione** renda davvero.
// 4b) La modale **senza header** (login.shtml) è il BOOLEAN `show-header`.
// 5) ~~Nessun testo ha una property~~ RISOLTA il 05/08, e non con delle property
//    TEXT ma con **due SLOT**: `Body` e `Actions`. Una modale può contenere
//    qualunque cosa — nel kit `.modal-body` e `.modal-footer` non hanno nessun
//    contratto sul contenuto — quindi la differenza è «cosa ci metti dentro»,
//    che è la definizione di uno slot e non di una property. Il contenuto della
//    demo (h3 + p, e i due bottoni) resta come default dello slot.
//    Nota: nel kit quei bottoni sono in inglese ("Close", "Save changes"): li
//    emetto in italiano e segnalo la correzione al kit.
//    `form=basic` non ha `Actions`, perché nel kit quella forma non ha footer.
// 6) `single-button/on-light` è dichiarato fra le dipendenze ma è di una LIBRERIA
//    ESTERNA, senza Code Connect. Nel kit i bottoni del footer sono
//    `btn btn-default` e `btn btn-primary`, cioè `button-group/default` di questo
//    file.
// 7) ~~Manca il backdrop~~ MODELLATO il 05/08 (#000000 all'opacità 0.5,
//    z-index 1040 contro i 1050 della modale: è la cornice del componente).
//    Restano fuori il focus trap e il ritorno del focus.
//    Corretti nello stesso passaggio, tutti misurati: raggio del riquadro **6**
//    (Bootstrap) contro **8** dell'header (kit), col riquadro che NON ritaglia →
//    la falce bianca agli angoli alti, larga fino a 1,75px, è nel kit; bordo
//    1px `rgba(0,0,0,0.2)`; ombra `0 3px 9px` a xs e **`0 5px 15px` da 768`,
//    l'unica altra proprietà che cambia col breakpoint; footer con `gap` **5**
//    (`.btn + .btn { margin-left: 5px }`) e padding 16/24 + gli 8 di
//    `margin-bottom` del primo bottone; body con i margini dei suoi figli
//    (24 sopra l'h3, 8 sotto ciascun blocco).
// 8) LA CENTRATURA VERTICALE È JS DEL KIT (`utilita.js:161-177`), non CSS: un
//    `margin-top` inline ricalcolato come `max(0,(H−h)/2)`, che va a 0 quando il
//    contenuto supera la finestra. Modellarla come «30px dall'alto» è sbagliato.
// 9) IL FOOTER MISURA 90 INVECE DI 92 perché i bottoni della famiglia sono alti
//    50 e nel kit sono **52**; e nel kit i due bottoni sono **disallineati di
//    4px** (Bootstrap azzera il `margin-bottom` solo sul secondo). Entrambe le
//    cose stanno sulla famiglia bottoni — Ciclo Action — non qui.
// 7b) MANCA LA GESTIONE DEL FOCUS. Una modale ha bisogno di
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
