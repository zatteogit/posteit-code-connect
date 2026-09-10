// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2885-36225
// source=kit_posteit_current/includes-da/object/content-hero-00.html
// component=.carousel-b
// cc-gate: nodo-assente-dichiarato
// ⚠ IL NODO 2885:36225 NON RISOLVE PIU', E NON VA RIPUNTATO A `.carousel-dots`.
// Misurato il 10/09: a sparire e' il CONTENITORE della barra di controlli; il suo
// item `carousel-b-item` (2885:36222) e' vivo e ha il proprio template
// (`atoms-carousel-b-item.figma.ts`). I puntini di questa famiglia sono quelli
// PROGRESSIVI dell'hero (assi `state`, `completion`), che non sono i puntini di
// `.carousel-dot` (assi `state=current|other`, `hover`): ripuntare qui
// `.carousel-dots` attaccherebbe la barra dell'hero alla famiglia dei puntini
// di campagna, cioe' un modello sbagliato con il gate verde.
// L'ancora nel kit e' viva — `hero-h-scroll-controls`, `content-hero-00.html` —
// quindi il buco non e' il markup: e' che nessun componente Figma modella piu'
// questa barra. E' il punto 5 delle DIVERGENZE qui sotto, ora senza contenitore.
// Residuo aperto in RESIDUI.md; il template resta come specifica del markup.
import figma from 'figma'

const instance = figma.selectedInstance

// La barra di controlli del carosello hero: puntini progressivi a sinistra e —
// generato da slick — il bottone di pausa dell'autoplay.
//
// Nel markup del kit è SOLO un contenitore vuoto (content-hero-00.html
// righe 460-474):
//   <div class="hero-h-scroll-controls">
//     <div class="content-wrap p-0"><div class="container"><div class="row">
//       <div class="col-sm-6 col-md-7">
//         <div class="controls-wrap controls-wrap-bottom clearfix">
//           <div class="relative">
//             <div id="slick-dots-hero" class="slick-dots-hero-progressive"></div>
//           </div>
//         </div>
//       </div>
//     </div></div></div>
//   </div>
// Slick ci appende dentro l'`<ul class="slick-dots">` e, separatamente, il
// bottone di pausa in cima allo slider. Vedi DIVERGENZE punti 1 e 2.
//
// ATTENZIONE — varianti breakpoint.
// Il contenitore non cambia markup fra le bande: cambiano la geometria del
// puntino e la posizione del bottone pausa, che sono CSS
// (core.css 7304 per xs, 7356 sm, 7394 md, 7456 lg). Tutti i valori mappano a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la property
// resta esposta in metadata.props.
// I valori erano `sm`/`xs`, che sull'asse NON esistono: erano due mappature
// morte e le tre reali restavano `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  'sm-lg': '',
  md: '',
})

// I puntini sono ospitati nello SLOT `Dots`: quanti puntini ci sono lo decide
// l'istanza di carosello che li ospita.
// `getSlot` torna `ResultSection[]`: si interpola, mai concatenato con `+` o
// `.join()`.
//
// ⚠ LO SLOT È PER VARIANTE — una per banda. È il debito noto di `createSlot()`
// (un `clone()` degrada lo SLOT a FRAME, quindi ogni variante ha il suo slot e
// il suo id di property). A runtime non è ambiguo, perché un'istanza risolve
// una variante sola.
// Fino al 03/09 le tre si chiamavano TUTTE `Dots`, e Figma le contava come nomi
// in conflitto — il pannello «Invalid assets» non lo mostrava solo perché
// questo è un atom, quindi non pubblicato. Rinominate per banda: il template
// non deve più leggere una property a caso fra tre omonime.
const bandaDots = instance.getEnum('breakpoint', { xs: 'Dots XS', 'sm-lg': 'Dots SM-LG', md: 'Dots MD' })
const dots = instance.getSlot(bandaDots ?? 'Dots SM-LG')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL BOTTONE DI PAUSA NON USA L'ICONA DELLO SPRITE. Il componente dichiara
//    `dettaglio/057a-pause-m` fra le dipendenze, ma quell'id nel kit compare SOLO
//    dentro lo sprite: nessun markup lo usa. Il bottone reale è generato da slick
//    come `<button class="slick-autoplay-toggle-button">` e l'icona è un CARATTERE
//    UNICODE (`⏸`, `$slick-pause-character: "\23f8"`,
//    accessible-slick-theme.scss riga 23 e 155-170). Non risolvo l'istanza
//    dell'icona ed emetto la forma generata: va deciso se allineare il tema slick
//    allo sprite — che sarebbe più coerente — o togliere la dipendenza da Figma.
// 1-bis) IL GLIFO DI PAUSA È DIVERSO PER COSTRUZIONE:
//    nel kit è il carattere del font `slick` (18px, #0047bb),
//    inchiostro 15,5 x 15,5, due barre da 6,5 con 2,5 di stacco; in Figma è
//    `dettaglio/057a-pause-m` della library esterna, inchiostro 15.
//    Il bottone del kit è 30x26 con padding 1px 6px.
// 2) NEL DOM IL BOTTONE PAUSA NON STA QUI. Slick lo mette in cima allo slider
//    (`prependTo(_.$slider)`, slick.js riga 623), non dentro
//    `.hero-h-scroll-controls`: è il CSS a portarlo visivamente accanto ai
//    puntini (`position: absolute`, _campaign.scss 349-354). Lo emetto insieme ai
//    puntini perché è così che il componente Figma lo disegna, ma la posizione
//    reale nel DOM è un'altra.
// 3) Il numero di puntini è modellato: `Dots` è uno SLOT e il puntino è
//    `.atoms/carousel-b-item`. Nel kit i puntini non stanno nel markup, li conta e
//    li genera slick. Il componente li modella perché il disegno deve mostrarli.
// 4) IL NOME È OPACO. `.atoms/carousel-b` non dice che è la barra dei controlli
//    dell'hero: "b" distingue questo carosello da un altro, ma solo per chi
//    conosce la convenzione. Da rinominare, per esempio `hero/carousel-controls`.
// 5) MANCA IL CAROSELLO. Questo componente disegna i controlli; il pannello è
//    `hero-homepage`; il contenitore `.hero-h-scroll` che li lega non è modellato
//    da nessuna parte — vedi il punto 1 di hero-homepage.figma.ts.
export default {
  example: figma.code`
    <div class="hero-h-scroll-controls">
      <div class="content-wrap p-0">
        <div class="container">
          <div class="row">
            <div class="col-sm-6 col-md-7">
              <div class="controls-wrap controls-wrap-bottom clearfix">
                <div class="relative">
                  <button type="button" class="slick-autoplay-toggle-button"><span class="slick-pause-icon" aria-hidden="true"></span><span class="slick-pause-text slick-sr-only">Metti in pausa il carosello</span></button>
                  <div id="slick-dots-hero" class="slick-dots-hero-progressive">
                    <ul class="slick-dots">${dots}</ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'atoms-carousel-b',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
