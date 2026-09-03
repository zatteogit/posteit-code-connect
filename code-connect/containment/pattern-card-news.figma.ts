// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8847-27602
// source=kit_posteit_current/includes-da/object/cards-default-news.html
// component=card-default-news
import figma from 'figma'

const instance = figma.selectedInstance

const date = instance.getString('data')
const heading = instance.getString('heading')
const summary = instance.getString('p')
const body = instance.getSlot('Corpo')
// ⚠ `Card ID` NON C'È come property dichiarata (dichiarate: Corpo, data,
// heading, p): leggerla darebbe `undefined`, cioè letteralmente
// "…-news-undefined" nell'id emesso sotto. Nel kit il valore non è nemmeno
// un contenuto statico: è `01<!--#echo var="id" -->`
// (cards-default-news.html riga 7), dove "01" è la parte letterale della
// demo e il resto lo scrive il motore SSI per rendere l'id unico quando la
// card si ripete in lista — un valore che Figma non può rappresentare
// senza una property dedicata (v. DIVERGENZA 3, sotto). Emetto solo la
// parte letterale del kit, non un valore inventato.
const cardId = '01'

// Gruppo bottoni riusato via id Code Connect: `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`, quindi qui va avvolto solo
// nel `.panel-footer`.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const footer = buttonGroupCode
  ? figma.code`<div class="panel-footer">${buttonGroupCode}</div>`
  : ''

// `panel-cards-basic` + `panel-cards-default-news` sono le due classi che
// caratterizzano la card notizia nel kit (cards-default-news.html riga 2).
// Nessuna è pilotata da property: sono intrinseche al componente, costanti qui.
//
// DIVERGENZE FIGMA/CODICE residue.
// 1) `.news-date` è un semplice `<span>` dentro `.panel-heading-subinfo`
//    (riga 6): non è un componente Figma, quindi non c'è modo di distinguerlo
//    da un occhiello generico. Se la data deve essere un dato strutturato,
//    andrebbe emessa come `<time datetime="…">` — cosa che il kit oggi non fa.
// 2) L'`aria-labelledby` della CTA punta all'id dell'<h3> della card
//    (`cards-text-heading-news-01`, riga 9 e 23): è ciò che rende leggibile
//    "Leggi la notizia" fuori contesto. Quel legame attraversa DUE componenti —
//    l'id sta qui, l'attributo dentro `button-group` — e nessuno dei due
//    lo modella. Emetto l'id ma non posso iniettare l'`aria-labelledby`
//    nell'output del figlio: va aggiunto in integrazione, altrimenti la CTA
//    resta generica per gli screen reader.
// 3) Il kit usa i marcatori SSI `<!--#echo var="id" -->` dentro gli id (righe 9
//    e 23) per renderli unici quando la card è ripetuta in una lista. Non li
//    emetto — sono un dettaglio del motore di include del kit, non del markup —
//    ma il problema dell'unicità resta: serve una property TEXT `card-id`.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-basic panel-cards-default panel-cards-default-news">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="panel-heading-subinfo mb-4 clearfix">
            <span class="news-date">${date}</span>
          </div>
          <h3 id="cards-text-heading-news-${cardId}" class="cards-text-heading">${heading}</h3>
        </div>
        <div class="panel-body">
          <div class="cards-content">
            <p>${summary}</p>
            ${body}
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'pattern-card-news',
  metadata: { nestable: true },
}
