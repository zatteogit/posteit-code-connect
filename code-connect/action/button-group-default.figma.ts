// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-14807
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-group
import figma from 'figma'

const instance = figma.selectedInstance

// `.btn-container` — il contenitore dei bottoni di fine blocco. Nel kit non ha
// quasi CSS proprio: due margini (`core.css:9118` dà 8px sopra ogni `.btn`,
// `:12744` dà 8px sotto al container **solo a xs**) e tutto il resto lo fanno le
// utility che la pagina gli scrive addosso — `clearfix`, `mt-*`, `text-xs-center`,
// `btn-container-center`, `btn-container-right`, `block-xs` sui figli.
//
// ⚠ I BOTTONI SONO UNO SLOT dal 19/08, non due istanze figlie fisse. Il
// censimento che ha deciso il cambio: su un quarto delle bande, 171 istanze
// producevano **20 firme di contenuto distinte** — uno o due bottoni, tre
// famiglie diverse (`building-block-button-solid`, `building-block-button-default`, `building-block-button-icon`),
// etichette per pagina. Quante ce ne sono, di che famiglia e con che etichetta
// lo decide la PAGINA. `getSlot` torna un `ResultSection[]`: va solo
// interpolato, mai concatenato con `+` o `.join()`.

// `responsive` = i bottoni portano `.btn-responsive` (36 a xs e sm, 52 da md,
// `core.css` media query :6393). ⚠ La classe va sul singolo `.btn`, non sul
// contenitore, e un template genitore non può iniettare classi nell'output dei
// figli: in Figma la stessa rampa è portata dalla property `Size` delle istanze
// nello slot, legata a `component/button/group/responsive-size` (STRING per modo:
// `xs` fino a sm, `default` da md). Il figlio emette quindi `btn-xs` dove il kit
// scrive `btn-responsive` — stessa altezza, classe diversa. Vedi DIVERGENZE 2.
const responsive = instance.getEnum('responsive', {
  false: false,
  true: true,
})

// `layout` NON HA UNA CLASSE SUL CONTENITORE: i bottoni stanno affiancati perché
// `.btn` è `inline-block`, e a impilarli è **un wrapper per bottone** —
// `<span class="block-xs">`, `display: block !important` sotto 767
// (`core.css:2449`). Nel kit sono 22 occorrenze, sempre attorno a un singolo
// `.btn`; i consumatori veri sono le **5 pagine con due span** (`a03`, `b01`,
// `b03`, `gamma`, `menu`): le altre 16 ne hanno uno solo, che diventa a tutta
// larghezza e non impila niente, perché non ha con chi.
const layout = instance.getEnum('layout', {
  inline: 'inline',
  stacked: 'stacked',
})
const impila = layout === 'stacked'

// [11/09] `align` = le classi di allineamento del contenitore, censite sui 54
// assemblati: `btn-container` 237 (flusso a sinistra) · `-left` 71 · `-center` 20
// · `-right` 6 (core.css:9885-9930). `left` non emette classe (e' il default del
// kit; `-left` e' un float che rende uguale). ⚠ `-xs-center` (13) e `-xs-left`/`-xs-right`
// (core.css:12744-12770) valgono a xs soltanto e non sono modellati: chi ne ha bisogno
// usa `align=center` sulla sola banda xs. In Figma l'allineamento vive sullo SLOT
// (primaryAxisAlignItems), perche' lo slot deve essere FILL per impilare a xs e con lo
// slot FILL quello della radice e' inerte.
const align = instance.getEnum('align', {
  left: '',
  center: 'btn-container-center',
  right: 'btn-container-right',
  // [28/09] `flow` = `.btn-container-flow` dei funnel di form (4 pagine: form-01,
  // form-privacy, form-02, vol-01): il primario float a destra, gli altri a sinistra
  // (core.css:9921-9929), e a xs tutti a tutta larghezza con `.btn-xs-expand`
  // (core.css:13477). Nel kit porta sempre anche `btn-container-xs-center`.
  flow: 'btn-container-xs-center btn-container-flow',
})
const flow = align === 'btn-container-xs-center btn-container-flow'
const classiContenitore = ['btn-container', align, 'clearfix'].filter(Boolean).join(' ')

// LO SLOT E' UNO SOLO, e si chiama `Buttons` (18/09). Fino a quel giorno erano
// QUATTRO — `Buttons Inline`, `Buttons Inline Responsive`, `Buttons Stacked`,
// `Buttons Stacked Responsive` — perche' `createSlot()` genera un id di property
// nuovo a ogni chiamata e le varianti nate per clone avevano preso il loro. Il
// template componeva il nome dai due assi, e quella composizione e' una LETTURA
// INDIRETTA: `check_template_props` la salta, quindi se i nomi cambiano nessun
// gate se ne accorge e `getSlot` torna `undefined` col gruppo VUOTO in uscita.
// Adesso il nome e' costante, quindi il gate lo vede.
// ⚠ E la fusione delle quattro property in una NON fa seguire il contenuto
// autorato al cambio di variante: misurato il 18/09 su un'istanza usa-e-getta,
// il bottone messo a mano sparisce passando a `stacked` e TORNA rimettendo
// `inline`. Figma parcheggia il contenuto PER VARIANTE, e il nome dello slot non
// c'entra. Verbale: RESIDUI 72z-gamma.
const bottoni = instance.getSlot('Buttons')

// Con `align=flow` gli slot sono DUE, perché il primario sta a destra e i secondari a
// sinistra (un `button-group` dentro lo slot di un altro solleverebbe per ciclo). Nel
// markup del kit il primario viene PRIMA: è il float a destra a spostarlo. `has-secondary`
// spegne lo slot dei secondari (form-02 ha il solo «Prosegui»): senza, uno slot vuoto in
// Figma rende 100×100. I figli emettono da sé `btn-xs-expand` se hanno `Full Width At Xs`.
const primario = instance.getSlot('Primary')
const secondari = instance.getSlot('Secondary')
const haSecondari = instance.getBoolean('has-secondary')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `layout=stacked` NON È UNO STATO STABILE, È UNA BANDA. Il `block-xs` che
//    impila vale solo sotto 767: da sm i due bottoni tornano affiancati comunque.
//    In Figma `layout` è un asse senza breakpoint, quindi una variante `stacked`
//    guardata a lg descrive una resa che il kit non ha — e infatti i consumatori
//    la montano sulla sola banda xs. O l'asse diventa responsive, o va detto sul
//    componente che vale a xs.
// 2) IL WRAPPER È PER BOTTONE, LO SLOT È UNO SOLO. `getSlot` restituisce il
//    contenuto in blocco, quindi non posso avvolgere ogni figlio nel suo
//    `<span class="block-xs">`: emetto il wrapper attorno all'insieme e lo
//    dichiaro qui. Per emetterlo bottone per bottone servirebbe uno slot che
//    esponga i figli singolarmente, oppure il wrapper come componente a sé.
// 3) `.btn-responsive` CONTRO `Size` (vedi sopra): la rampa è la stessa, la
//    classe emessa no. Chiuderla vuol dire far emettere `btn-responsive` al
//    figlio quando il genitore è `responsive=true` — cioè un'informazione che
//    oggi il figlio non riceve.
// 4) LE UTILITY DEL CONTENITORE NON HANNO PROPERTY. `clearfix`, `mt-*`,
//    `text-xs-center`, `btn-container-center|right` sono la metà del
//    comportamento di questo elemento e in Figma sono padding e allineamenti
//    scritti sull'istanza. Emetto `clearfix`, che è la più frequente.
//    ⚠ Misurato il 20/08 su 453 contenitori × 4 bande: **294 allineati a
//    sinistra a tutte e quattro le bande, 92 centrati, 67 misti** — nel kit
//    l'allineamento non è del componente, è il `text-align` ereditato, cioè lo
//    decide il consumatore.
export default {
  example: flow
    ? haSecondari
      ? figma.code`<div class="${classiContenitore}">${primario}${secondari}</div>`
      : figma.code`<div class="${classiContenitore}">${primario}</div>`
    : impila
    ? figma.code`<div class="${classiContenitore}"><span class="block-xs">${bottoni}</span></div>`
    : figma.code`<div class="${classiContenitore}">${bottoni}</div>`,
  id: 'button-group-default',
  metadata: {
    nestable: true,
    props: { responsive, layout, align, haSecondari },
  },
}
