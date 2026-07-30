// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8847-27602
// source=kit_posteit_current/includes-da/object/cards-default-news.html
// component=.pattern/card/news
import figma from 'figma'

const instance = figma.selectedInstance

// Questo componente NON HA NESSUNA PROPERTY in Figma: data, titolo e testo sono
// cablati nel disegno. Vedi DIVERGENZE punto 1.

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
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY. Una card notizia senza data, titolo
//    e sommario configurabili non è usabile: servono tre property TEXT
//    (`date`, `heading`, `p`). Finché non ci sono, emetto testo segnaposto.
// 2) `.news-date` è un semplice `<span>` dentro `.panel-heading-subinfo`
//    (riga 6): non è un componente Figma, quindi non c'è modo di distinguerlo
//    da un occhiello generico. Se la data deve essere un dato strutturato,
//    andrebbe emessa come `<time datetime="…">` — cosa che il kit oggi non fa.
// 3) L'`aria-labelledby` della CTA punta all'id dell'<h3> della card
//    (`cards-text-heading-news-01`, riga 9 e 23): è ciò che rende leggibile
//    "Leggi la notizia" fuori contesto. Quel legame attraversa DUE componenti —
//    l'id sta qui, l'attributo dentro `button-group/default` — e nessuno dei due
//    lo modella. Emetto l'id ma non posso iniettare l'`aria-labelledby`
//    nell'output del figlio: va aggiunto in integrazione, altrimenti la CTA
//    resta generica per gli screen reader.
// 4) Il kit usa i marcatori SSI `<!--#echo var="id" -->` dentro gli id (righe 9
//    e 23) per renderli unici quando la card è ripetuta in una lista. Non li
//    emetto — sono un dettaglio del motore di include del kit, non del markup —
//    ma il problema dell'unicità resta: serve una property TEXT `card-id`.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-basic panel-cards-default panel-cards-default-news">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="panel-heading-subinfo mb-4 clearfix">
            <span class="news-date">17 Ottobre 2022</span>
          </div>
          <h3 id="cards-text-heading-news-01" class="cards-text-heading">Titolo della notizia</h3>
        </div>
        <div class="panel-body">
          <div class="cards-content">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'pattern-card-news',
  metadata: { nestable: true },
}
