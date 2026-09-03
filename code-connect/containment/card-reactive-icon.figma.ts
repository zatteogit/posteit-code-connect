// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8773-190534
// source=kit_posteit_current/includes-da/object/cards-reactive-07.html
// component=card-reactive-icon
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')
// Corpo è lo slot editoriale opzionale condiviso dalle due varianti. Nel kit
// serve soprattutto per ul.list-check; quando viene usato al posto del testo,
// la property p dell'istanza va lasciata vuota.
const body = instance.getSlot('Corpo')
const hasCtas = instance.getBoolean('has-CTAs')

// I due valori del set producono due strutture diverse nel kit, non solo una
// classe diversa: "center" (cards-reactive-07/08.html) usa un heading
// nascosto (sr-only) legato via aria-labelledby al CTA; "center basic"
// (cards-reactive-basic-01/02.html) usa un heading visibile normale e non ha
// il wrapper "equalize-2" sul picture-wrap. Entrambi i valori sono mappati.
const mode = instance.getEnum('mode', {
  center: 'center',
  'center basic': 'center-basic',
})
const isBasic = mode === 'center-basic'

// NOME DELLA PROPERTY — CORRETTO. Si chiamava "Image type" (t minuscola); è
// stata rinominata "Image Type" in Figma, allineandola ai componenti fratelli
// che usano già questa capitalizzazione. È una property INSTANCE_SWAP: si
// risolve con getInstanceSwap, mai con findInstance (che si romperebbe se
// l'istanza collegata cambiasse nome) — vedi DIVERGENZE punto 1 per il
// disallineamento, ancora valido, col markup reale.
const image = instance.getInstanceSwap('Image Type')
let imageCode
if (image && image.type === 'INSTANCE') {
  imageCode = image.executeTemplate().example
}

const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// ID fisso di esempio per l'heading sr-only (nel kit cards-reactive-07/08.html
// usano un id iniettato lato server via SSI `<!--#echo var="id" -->`, non
// rappresentabile qui). Vedi DIVERGENZE punto 2: l'aria-labelledby verso il
// CTA non è riproducibile da questo template, perché il CTA vive dentro il
// markup opaco restituito da button-group-default.
const headingId = 'cards-text-heading-icon'

const headingBlock = isBasic
  ? figma.code`<h2 class="h3 cards-text-heading">${heading}</h2>`
  : figma.code`<h2 id="${headingId}" class="cards-text-heading sr-only">${heading}</h2>`

const footer = hasCtas
  ? figma.code`
      <div class="panel-footer">
        <div class="row">
          <div class="col-xs-12">
            <div class="btn-container btn-container-center${isBasic ? '' : ' mt-2'} clearfix">${buttonGroupCode}</div>
          </div>
        </div>
      </div>
    `
  : ''

const pictureWrapClass = isBasic ? 'picture-wrap' : 'picture-wrap equalize-2'

// Ordine classi fedele agli esempi reali del kit: "basic" mette
// panel-cards-basic prima di panel-cards-reactive (cards-reactive-basic-01/02
// riga 1); la versione non basic non ha panel-cards-basic
// (cards-reactive-07/08 riga 1).
const classes = isBasic
  ? ['panel', 'panel-cards', 'panel-cards-basic', 'panel-cards-reactive', 'mode-icon', 'mode-center']
  : ['panel', 'panel-cards', 'panel-cards-reactive', 'mode-center', 'mode-icon']

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) "Image Type" punta al componente `Badge-80x80/Prodotti`
//    (varianti Type= Gas/Luce/RTP/Telefonia/…): nel kit questa card usa invece
//    sempre una semplice `<picture><img loading="lazy" src="…"
//    class="img-responsive"></picture>` (icona statica, cards-reactive-07/08
//    .html righe 3-7, cards-reactive-basic-01/02.html righe 3-7), mai un badge
//    prodotto. Risolviamo comunque l'istanza dinamicamente (mai hardcoded):
//    finché `Badge-80x80/Prodotti` non ha un proprio Code Connect, il runtime
//    userà il suo fallback di default al posto dell'icona reale — da
//    segnalare come gap. La property "Image Type" andrebbe probabilmente
//    sostituita con uno swap su un componente icona semplice, coerente col
//    markup.
// 2) Nel kit l'heading sr-only e il CTA sono legati da un aria-labelledby
//    reciproco su due id generati lato server via SSI
//    (cards-reactive-07/08.html righe 12, 27-28). Il CTA qui arriva dal
//    markup opaco di button-group-default (ResultSection[], non ispezionabile
//    né estendibile con attributi da questo template), quindi l'attributo
//    aria-labelledby non è riproducibile in composizione: l'heading emette
//    solo il proprio id statico di esempio, senza il collegamento. Andrebbe
//    risolto dando a button-group-default (o al bottone) un modo per
//    ricevere un id/aria-labelledby dal genitore.
// 3) "mt-2" sul button-container compare in cards-reactive-07/08.html e in
//    cards-reactive-basic-01.html ma non in cards-reactive-basic-02.html:
//    nessuna property distingue i due casi. Ho scelto "mt-2" per la
//    variante non-basic e la sua assenza per "basic", coerente con la
//    maggioranza degli esempi basic disponibili, ma è una scelta arbitraria
//    da confermare lato design.
export default {
  example: figma.code`
    <div class="${classes.join(' ')}">
      <div class="cards-wrap panel-wrap-pre">
        <div class="${pictureWrapClass}">${imageCode}</div>
      </div>
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          ${headingBlock}
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <div class="cards-content">
                <p>${paragraph}</p>
                ${body}
              </div>
            </div>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'card-reactive-icon',
  metadata: {
    nestable: true,
    props: { mode },
  },
}
