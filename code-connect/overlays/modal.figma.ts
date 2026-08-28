// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2610-35267
// source=kit_posteit_current/includes-da/object/pills-light-genericform-modal.html
// component=modal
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

// L'intestazione è un'istanza figlia, e il BOOLEAN dice se c'è: la modale di
// `login.shtml` non ne ha. Prima questo template la emetteva sempre.
const showHeader = instance.getBoolean('show-header')
const header = showHeader ? child('atoms-modal-header') : ''

// DUE ASSI, e cadono su due ELEMENTI diversi del markup — è la ragione per cui
// non basta una stringa sola:
//   `size=lg` -> `modal-lg` sulla `.modal-dialog`
//                (pills-light-genericform-modal.html riga 77): 900 contro 600;
//   `basic`   -> `modal-basic` sulla `.modal` esterna
//                (cerca-spedizioni.shtml riga 1110), da cui discendono
//                `.modal-basic .modal-header` e `.modal-basic .modal-body`
//                (core.css 9800-9808).
// Fino al 14/08 erano i tre valori di un asse solo, `form`, che li rendeva
// mutuamente esclusivi — vedi DIVERGENZE punto 10, ora chiuso.
const size = instance.getEnum('size', {
  default: 'default',
  lg: 'lg',
})
const basic = instance.getEnum('basic', {
  false: false,
  true: true,
})
const modalClasses = ['modal', basic ? 'modal-basic' : '', 'fade'].filter(Boolean).join(' ')
const dialogClasses = ['modal-dialog', size === 'lg' ? 'modal-lg' : ''].filter(Boolean).join(' ')

// Il corpo e le azioni sono SLOT: `getSlot` torna `ResultSection[]`, che va
// interpolato dentro `figma.code` e mai concatenato. Prima questo template
// scriveva a mano sia il corpo sia i due bottoni — contro la regola «niente
// contenuto di slot cablato», e per di più sopra property che esistevano già.
const body = instance.getSlot('Body')
const actions = instance.getSlot('Actions')

// `basic` non ha footer: nel kit quella forma non lo rende.
const footer = basic ? '' : figma.code`<div class="modal-footer">${actions}</div>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON APPARTIENE A QUESTA PAGE. `template-modale` sta fra i template di
//    pagina, ma è un componente vero e proprio — l'unico dei trenta. Va spostato
//    in Section o in Feedback, e il prefisso `template-` va tolto.
// 2) COMPLETA `.atoms/modal-header`. Quell'atomo emette la sola intestazione e
//    da solo non è utilizzabile (vedi il suo punto 5): questo componente è il
//    contenitore che gli mancava. `.modal-body` e `.modal-footer` sono ora i due
//    SLOT (v. punto 5), non più markup cablato.
// 2b) ⚠ QUATTRO PROPERTY ERANO DESCRITTE QUI E MAI LETTE — riallineamento del
//    14/08. I punti 3, 4, 4b e 5 raccontavano come `form`, `show-header`, `Body`
//    e `Actions` fossero state costruite in Figma il 05/08, ma il template
//    continuava a emettere una modale sola, sempre con intestazione e coi
//    bottoni scritti a mano. Nessun gate poteva vederlo: leggere MENO di quanto
//    il componente dichiara non produce nessun errore. È il difetto che ha fatto
//    nascere `tools/check_template_props_unread.mjs`.
//    La lezione oltre il caso: **una nota che dice «fatto» parla di Figma, non
//    del codice.** Le due metà di una modifica bidirezionale vanno chiuse nello
//    stesso passaggio, o la prima diventa la prova che la seconda esiste.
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
// 10) ✅ CHIUSO il 14/08 — `basic` E `lg` NON SI ESCLUDONO NEL KIT, e ora
//    nemmeno in Figma. Erano due valori dell'asse `form`, quindi una modale
//    non poteva essere entrambe; ma `cerca-spedizioni.shtml` righe 1110-1111
//    rende `<div class="modal modal-basic fade"><div class="modal-dialog
//    modal-lg">`, cioè tutte e due insieme, ed è l'unica modale di PRODUZIONE
//    del kit. `form` è stato scisso in `size = default | lg` e `basic`.
//    Il fatto che ha reso la correzione facile: le due varianti `form=basic` a
//    md e lg avevano il dialogo a **900**, cioè la larghezza `lg`, mentre le
//    `default` fanno 600. La coppia giusta era già disegnata — mancava il
//    nome. Prima di costruire una variante, guarda se non sia già lì sotto
//    un'altra etichetta.
// 7b) MANCA LA GESTIONE DEL FOCUS. Una modale ha bisogno di
//    `.modal-backdrop`, del focus trap e del ritorno del focus all'elemento che
//    l'ha aperta: nel kit li gestisce Bootstrap, in Figma non sono modellati. Da
//    documentare come contratto di integrazione.
export default {
  example: figma.code`
    <div class="${modalClasses}" id="modal-01" tabindex="-1" role="dialog" aria-labelledby="modal-01-label" aria-hidden="true">
      <div class="${dialogClasses}" role="document">
        <div class="modal-content">
          ${header}
          <div class="modal-body">${body}</div>
          ${footer}
        </div>
      </div>
    </div>
  `,
  id: 'page-template-modale',
  metadata: {
    nestable: true,
    props: { breakpoint, size, basic, showHeader },
  },
}
