// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2894-47135
// source=kit_posteit_current/pages/posteit/brand.shtml
// component=abstract-logo
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di una pagina di brand: al posto del titolo testuale c'è il
// logo del prodotto, con il nome in `sr-only` per gli screen reader, e sotto il
// sottotitolo (brand.shtml righe 54-71).
//
// La struttura è particolare — vedi DIVERGENZE punto 1:
//   <h1>
//     <img class="h-brand-standard img-responsive m-auto m-sm-0" alt="Postepay" …>
//     <span class="sr-only">Postepay Lorem Ipsum</span>
//   </h1>
//   <span class="abstract-subtitle">…</span>
// Il logo sta DENTRO l'`<h1>`: è l'idioma corretto, perché il logo *è* il titolo
// della pagina. `h-brand-standard` ne fissa l'altezza (_base-element.scss 1399).
//
// ATTENZIONE — varianti breakpoint.
// L'unica differenza responsive è `m-auto m-sm-0` sull'immagine, che la centra
// sotto sm: è una classe già presente nel markup. Tutti i valori mappano quindi
// a stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la
// property resta esposta in metadata.props.
// 25/09 (RESIDUI §121): le varianti che differivano solo per la larghezza sono state fuse.
const breakpoint = instance.getEnum('breakpoint', {
  'md-lg': '',
  sm: '',
  xs: '',
})

const LOGHI = '/assets-da/core/img/loghi'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'`alt` E LO `sr-only` DICONO COSE DIVERSE. Nel kit l'immagine ha
//    `alt="Postepay"` e accanto c'è `<span class="sr-only">Postepay Lorem
//    Ipsum</span>`: uno screen reader legge entrambi, quindi annuncia "Postepay
//    Postepay Lorem Ipsum". O l'immagine è decorativa (`alt=""`) e il nome sta
//    nello `sr-only`, o viceversa — non entrambi. Emetto l'`alt` vuoto, che è la
//    forma corretta visto che il testo completo è già nello span, e segnalo la
//    correzione al kit.
// 2) IL LOGO È CABLATO. Nessuna property per `src`, `srcset` o per il nome del
//    prodotto: emetto quello del kit (`logo-postepay-brand`). Per un componente
//    che esiste per mostrare un logo di brand è la mancanza principale — e ce ne
//    sarebbe bisogno, perché i loghi di prodotto sono più d'uno.
// 3) IL COMPONENTE HA UNA SOLA PROPERTY, `breakpoint`, che non produce markup.
//    Né il sottotitolo né il testo alternativo sono configurabili.
// 4) `Carta postepay` È DICHIARATO FRA LE DIPENDENZE ma è un componente di
//    LIBRERIA ESTERNA, e per di più rappresenta una CARTA, non un logo: nel kit
//    qui c'è solo l'`<img>` del logo. L'istanza va sostituita o rimossa.
// 5) IL SOTTOTITOLO NEL KIT È TESTO SEGNAPOSTO in produzione ("Semplicemente il
//    futuro. Lorem, ipsum dolor sit amet."): da sostituire nel kit.
// 6) ESISTE UNA SOLA OCCORRENZA di questo pattern in tutto il kit. Prima di
//    trattarlo come componente di libreria vale la pena confermare che serva su
//    più pagine di brand.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1>
                    <img class="h-brand-standard img-responsive m-auto m-sm-0" alt="" src="${LOGHI}/logo-postepay-brand.png" srcset="${LOGHI}/logo-postepay-brand@2x.png 2x">
                    <span class="sr-only">Nome del prodotto</span>
                  </h1>
                  <span class="abstract-subtitle">Sottotitolo della pagina.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-logo-postepay-text',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
