// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4503-3934
// source=kit_posteit_current/includes-da/object/pills-light-posteid.html
// component=abstract/logo-PosteID-Prelogin
import figma from 'figma'

const instance = figma.selectedInstance

// Il blocco "Accedi con PosteID" prima del login: logo a sinistra, testo e CTA a
// destra. Nel kit è `.main-pills-wrap.extra-service-content`
// (pills-light-posteid.html righe 1-31), incluso da login.shtml riga 196.
//
// Le colonne sono `col-xs-12 col-sm-3` per il logo e `col-sm-9 col-xs-12` per il
// resto, con `equalize-group` / `equalize-1` a pareggiare le altezze.
//
// REFUSO NEL NOME — CORRETTO (vedi DIVERGENZE punto 3). La property si
// chiamava `has-breacrumb-back`; è stata rinominata `has-breadcrumb-back` in
// Figma. Governa il breadcrumb o il link "indietro" sopra il blocco.
const hasBreadcrumbBack = instance.getBoolean('has-breadcrumb-back')

// ATTENZIONE — varianti breakpoint.
// Sotto sm le due colonne si impilano e il testo si centra: sono classi già
// presenti nel markup (`mt-3 mt-sm-0 ms-sm-3`). Tutti i valori mappano quindi a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const POSTEID_LOGO = '/assets-da/app/login/img/posteID'

const breadcrumbBlock = hasBreadcrumbBack
  ? figma.code`
      <div class="row">
        <div class="col-sm-12 hidden-sm hidden-xs">
          <nav aria-label="Percorso di navigazione">
            <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
              <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
              <li class="active" aria-current="page"><span>Accedi con PosteID</span></li>
            </ol>
          </nav>
        </div>
      </div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON È UN'INTESTAZIONE DI PAGINA. Il componente si chiama `abstract/…` come
//    gli altri dodici, ma nel kit è un blocco di contenuto dentro la pagina di
//    login — un `.main-pills-wrap`, non un `#content-abstract`. La famiglia di
//    nomi induce in errore: va rinominato, per esempio `pill/posteid-login`.
// 2) IL LOGO POSTEID NON STA FRA I LOGHI DEL DLS ma in
//    `/assets-da/app/login/img/`, fra gli asset dell'applicazione di login. Se
//    deve essere un componente di libreria va spostato — vedi anche il punto 4
//    di header-posteid.figma.ts, dove il problema si ripresenta.
// 3) REFUSO NEL NOME — CORRETTO. La property si chiamava `has-breacrumb-back`
//    invece di `has-breadcrumb-back`; è stata rinominata in Figma. Resta
//    valido che governa due cose diverse (il breadcrumb e il link indietro),
//    che andrebbero separate.
// 4) NESSUN TESTO HA UNA PROPERTY: titolo, descrizione e label della CTA sono
//    cablati. Emetto segnaposto.
// 5) L'`alt` DEL LOGO È VUOTO NEL KIT (`alt=""`, riga 5), quindi il logo è
//    trattato come decorativo — ma è l'unica cosa che identifica il servizio a
//    cui si sta accedendo, e il titolo `<h2>Accedi con PosteID</h2>` accanto lo
//    dice già. In questo caso `alt=""` è la scelta giusta: la mantengo.
// 6) `single-button/on-light` e `back-sm-xs` sono dichiarati fra le dipendenze
//    ma sono di LIBRERIE ESTERNE, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-responsive btn-secondary">`, cioè
//    `button/default/on-light` di questo file. Va sostituito; nel frattempo
//    emetto il markup del kit.
// 7) `equalize-group` / `equalize-1` NON SONO MODELLATE. Sono gli hook JS che
//    pareggiano l'altezza fra colonna logo e colonna testo: senza, il logo non
//    resta centrato verticalmente. Le emetto, ma il numero del gruppo dipende da
//    quanti gruppi ci sono nella pagina — è un contratto di integrazione.
export default {
  example: figma.code`
    <div class="main-pills main-pills-basic">${breadcrumbBlock}
      <div class="main-pills-wrap extra-service-content">
        <div class="row equalize-group">
          <div class="col-xs-12 col-sm-3">
            <div class="extra-service-content-logo text-left flex justify-content-center align-items-center equalize-1">
              <img loading="lazy" class="img-responsive" width="172" height="48" src="${POSTEID_LOGO}@1x.png" srcset="${POSTEID_LOGO}@2x.png 2x" alt="">
            </div>
          </div>
          <div class="col-sm-9 col-xs-12 equalize-1">
            <div class="row mt-3 mt-sm-0 ms-sm-3">
              <div class="col-xs-12 col-md-7">
                <div class="box-editable-area">
                  <h2>Accedi con PosteID</h2>
                  <div class="box-body"><p>Descrizione del servizio.</p></div>
                </div>
              </div>
              <div class="col-xs-12 col-md-5">
                <p class="btn-container equalize-1 height-sm-auto height-xs-auto flex justify-content-xs-start justify-content-sm-start justify-content-md-center align-items-center mt-3 mt-md-0">
                  <a href="#" title="Accedi con PosteID" class="btn btn-responsive btn-secondary">Accedi con PosteID</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-logo-posteid-prelogin',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumbBack },
  },
}
