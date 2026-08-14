// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11301-80983
// source=kit_posteit_current/includes-da/object/pills-light-media-object-01.html
// component=Media/Default
import figma from 'figma'

const instance = figma.selectedInstance

// L'oggetto media di Bootstrap: illustrazione a sinistra, contenuto a destra
// (`.media` > `.media-left` + `.media-body`, core.css 9845-9862).
const title = instance.getString('title')
const body = instance.getString('body')

// Un asse con UN SOLO valore. `family=object` è l'unica forma che il kit
// renda: non è una property inutile, è il posto dove andranno le altre se ne
// arriveranno. Mappato comunque — un valore non mappato diventa `undefined`.
const family = instance.getEnum('family', {
  object: 'object',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ILLUSTRAZIONE NON È MODELLATA. Nel kit è un `<img class="media-object">`
//    con `srcset` `@2x` e un `alt` che descrive il segmento («Cliente
//    business»): sono tre cose — file, densità, testo alternativo — e in Figma
//    non c'è nessuna property. Emetto il markup con l'immagine del kit; l'`alt`
//    è la più necessaria, perché è l'unica parte che un'immagine decorativa non
//    dovrebbe avere e questa invece sì.
// 2) IL CORPO NON È UN TESTO SOLO. Nel kit `.media-body` contiene una `.row`
//    con due colonne: titolo + occhiello a sinistra, una `list-arrow
//    list-arrow-large` di link a destra. La property `body` copre solo il
//    paragrafo; la lista è un altro componente (`List/Default`, family=
//    arrow-large) che qui non è modellato come slot. Emetto il paragrafo e
//    lascio il posto della lista vuoto: cablarla sarebbe contenuto inventato.
// 3) `hide` NELL'UNICO MARKUP DI RIFERIMENTO. L'include del kit rende
//    `<div class="media hide">`, cioè il blocco è **nascosto**: è una demo
//    tenuta in pagina ma spenta. Non emetto `hide` — sarebbe emettere un
//    componente invisibile — ma va detto che la ground truth di questo
//    componente è una demo disattivata, non una pagina di produzione.
export default {
  example: figma.code`
    <div class="media">
      <div class="media-left">
        <img loading="lazy" class="media-object" src="/assets-da/core/img/ico/ico-generic-business.png" srcset="/assets-da/core/img/ico/ico-generic-business@2x.png 2x" alt="Cliente business">
      </div>
      <div class="media-body">
        <div class="row ms-2">
          <div class="col-sm-6">
            <h2 class="text-left">${title}</h2>
            <p>${body}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'media-default',
  metadata: {
    nestable: true,
    props: { family },
  },
}
